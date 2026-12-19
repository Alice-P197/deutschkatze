/* ==========================================================================
   View: Typing Studio · 清晰状态机实现
   模式：meaning 词义回想 / audio 听音拼写 / cloze 语境填空 / sentence 句子打字 /
        dictation 听写 / review 复习本
   规则：
   - 回想模式（meaning/audio/cloze/review）隐藏目标字母为空格框，逐字正确填充；
   - 句子模式显示目标文本做跟打；
   - 听写模式自由输入后可核对；
   - 每题仅结算一次，错题入错题本；自动进入下一题可关闭；
   - 进入每题自动朗读（可全局开关，偏好本地保存）。
   ========================================================================== */
(function () {
  const U = window.Utils;
  const App = new Proxy({}, { get(_, p) { return window.App[p]; } });
  const icon = U.icon;
  const esc = U.escapeHtml;

  let audioCtx = null;
  function beep(freq, dur) {
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq || 680;
      gain.gain.setValueAtTime(0.035, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0008, audioCtx.currentTime + (dur || 0.08));
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + (dur || 0.08));
    } catch (e) {}
  }

  function normDict(s) {
    return (s || '').trim().replace(/\s+/g, ' ').replace(/[.,!?;:]+$/g, '').toLowerCase();
  }

  window.Views.typing = function (root, params) {
    const vocabAll = window.DATA_VOCAB || [];
    const modes = ['meaning', 'audio', 'cloze', 'sentence', 'dictation', 'review'];
    const ST = U.viewState('typing', { state: null, lastTier: null });
    const curTier = String(App.state.tier || 1);
    const launchKeys = ['mode', 'focusWord', 'customSentence', 'customZh', 'level', 'roundSize', 'sentenceSource'];
    const hasLaunch = !!(params && launchKeys.some(k => params[k] !== undefined && params[k] !== null && params[k] !== ''));
    let state;
    if (!hasLaunch && ST.state && ST.lastTier === curTier) {
      state = ST.state;
      if (state.pendingTimer) { clearTimeout(state.pendingTimer); state.pendingTimer = null; }
    } else {
      state = {
        mode: modes.includes(params.mode) ? params.mode : 'meaning',
        tier: params.level ? String(U.tierOf(params.level) || App.state.tier || 1) : String(App.state.tier || 1),
        roundSize: parseInt(params.roundSize || '10', 10) || 10,
        sentenceSource: params.sentenceSource || 'builtin',
        queue: [],
        index: 0,
        typed: '',
        hadError: false,
        hinted: 0,
        dictInput: '',
        dictChecked: false,
        dictCorrect: null,
        correctChars: 0,
        keystrokes: 0,
        okKeystrokes: 0,
        combo: 0,
        maxCombo: 0,
        startTime: null,
        endTime: null,
        finished: false,
        mistakes: [],
        umlautWrong: 0,
        autoNext: true,
        autoSpeak: localStorage.getItem('sk_autospeak') !== '0',
        pendingTimer: null,
        focusWord: params.focusWord || null,
        customSentence: params.customSentence || null,
        customZh: params.customZh || '',
        empty: false
      };
      ST.state = state;
      ST.lastTier = curTier;
      state._fresh = true;
    }
    const freshState = !!state._fresh;
    delete state._fresh;
    App._cleanup = () => {
      if (state.pendingTimer) {
        clearTimeout(state.pendingTimer);
        state.pendingTimer = null;
        // finish the pending advance so returning to the page doesn't leave a locked card
        if (state.index + 1 >= state.queue.length) {
          state.finished = true;
          state.endTime = Date.now();
          persistRound();
        } else {
          state.index++;
          state.typed = ''; state.hadError = false; state.hinted = 0;
          state.dictInput = ''; state.dictChecked = false; state.dictCorrect = null;
        }
      }
    };

    /* -------------------- Pool helpers -------------------- */
    function poolForTier() {
      let pool = vocabAll.filter(v => U.matchTier(v.level, state.tier));
      if (pool.length < 30) pool = vocabAll;
      return pool;
    }
    function hasLocalAudio(v) { return !!(v && v.id); }
    function audioOf(v) {
      const m = window.VOCAB_REAL_AUDIO || {};
      return m[v.id] || m[(v.base || '').toLowerCase()] || `assets/audio/vocab/${v.id}.mp3`;
    }

    function vocabToItem(v, kind) {
      return {
        kind, id: v.id, level: v.level, target: v.de, masked: true,
        zh: v.zh || '', en: v.en || '', ex: v.ex || '', article: v.article || '',
        base: v.base || v.de, plural: v.plural || '', forms: v.forms || '',
        audio: audioOf(v), hasAudio: hasLocalAudio(v)
      };
    }

    function buildQueue() {
      state.empty = false;
      const pool = poolForTier();

      /* ---------- Review ---------- */
      if (state.mode === 'review') {
        const selIds = App.state.progress.vocabReview || [];
        const selItems = vocabAll.filter(v => selIds.includes(v.id)).map(v => vocabToItem(v, 'review'));
        if (selItems.length) return U.shuffle(selItems).slice(0, state.roundSize);

        const saved = App.state.progress.typingMistakes || [];
        if (saved.length) {
          return U.shuffle(saved).slice(0, state.roundSize).map(m => ({
            kind: 'review', id: m.id || '', level: m.level || '', target: m.target, masked: true,
            zh: m.zh || '', en: '', audio: m.audio || '', hasAudio: !!m.audio
          }));
        }
        state.empty = true;
        return [];
      }

      /* ---------- Meaning / Audio ---------- */
      if (state.mode === 'meaning' || state.mode === 'audio') {
        const eligible = pool.filter(v => v.zh && v.zh !== '—' && v.zh !== '（待补充）' && v.base && v.base.length >= 1);
        let items = U.shuffle(eligible).slice(0, state.roundSize).map(v => vocabToItem(v, state.mode));
        if (state.focusWord) {
          const f = vocabAll.find(v => v.de === state.focusWord || v.base === state.focusWord);
          if (f) {
            items = items.filter(x => x.target !== f.de);
            items.unshift(vocabToItem(f, state.mode));
            items = items.slice(0, state.roundSize);
          }
          state.focusWord = null;
        }
        return items;
      }

      /* ---------- Cloze ---------- */
      if (state.mode === 'cloze') {
        const eligible = pool.filter(v => v.ex && v.ex.length >= 14 && v.base && v.base.length >= 3);
        const out = [];
        for (const v of U.shuffle(eligible)) {
          if (out.length >= state.roundSize) break;
          const base = v.base.replace(/^sich\s+/i, '');
          const stem = base.slice(0, Math.max(3, Math.min(5, base.length - 1)));
          const re = new RegExp('(?<![A-Za-zÄÖÜäöüß])' + stem.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '[A-Za-zÄÖÜäöüß]*', 'i');
          const m = v.ex.match(re);
          if (!m) continue;
          const token = m[0];
          if (token.length < 3) continue;
          const clozeText = v.ex.slice(0, m.index) + '______' + v.ex.slice(m.index + token.length);
          out.push({
            kind: 'cloze', id: v.id, level: v.level, target: token, masked: true,
            clozeText, fullSentence: v.ex, zh: v.zh || '', en: '',
            audio: audioOf(v), hasAudio: hasLocalAudio(v)
          });
        }
        return out;
      }

      /* ---------- Sentence ---------- */
      if (state.mode === 'sentence') {
        if (state.customSentence) {
          const cs = state.customSentence, cz = state.customZh;
          state.customSentence = null;
          return [{ kind: 'sentence', level: '', target: cs, masked: false, zh: cz || '自定义句子', en: '', audio: '', hasAudio: false }];
        }
        if (state.sentenceSource === 'cmn') {
          let p = (window.TATOEBA_DE_CMN || []).filter(x => x.zh && x.de.length >= 12 && x.de.length <= 110);
          const matched = p.filter(x => U.matchTier(x.level, state.tier));
          if (matched.length >= 20) p = matched;
          return U.shuffle(p).slice(0, state.roundSize).map(x => ({
            kind: 'sentence', level: x.level, target: x.de, masked: false, zh: x.zh, en: '', audio: '', hasAudio: false
          }));
        }
        if (state.sentenceSource === 'eng') {
          let p = (window.TATOEBA_DE_ENG || []).filter(x => x.en && x.de.length >= 12 && x.de.length <= 110);
          const matched = p.filter(x => U.matchTier(x.level, state.tier));
          if (matched.length >= 20) p = matched;
          return U.shuffle(p).slice(0, state.roundSize).map(x => ({
            kind: 'sentence', level: x.level, target: x.de, masked: false, zh: '', en: x.en, audio: '', hasAudio: false
          }));
        }
        const buildFromGrammar = (onlyTier) => {
          const arr = [];
          (window.DATA_GRAMMAR || []).forEach(g => {
            if (onlyTier && !U.matchTier(g.level, state.tier)) return;
            (g.examples || []).forEach((ex, i) => {
              if (ex.de.length <= 95) arr.push({
                kind: 'sentence', level: g.level, target: ex.de, masked: false, zh: ex.zh, en: ex.en,
                audio: `assets/audio/sentences/${g.id}_${i + 1}.mp3`, hasAudio: true
              });
            });
          });
          return arr;
        };
        let chosen = U.shuffle(buildFromGrammar(true)).slice(0, state.roundSize);
        if (chosen.length < state.roundSize) chosen = U.shuffle(buildFromGrammar(false)).slice(0, state.roundSize);
        return chosen;
      }

      /* ---------- Dictation ---------- */
      const dictPool = pool.filter(v => v.base && v.base.length >= 2);
      const wordCount = Math.min(state.roundSize - 2, Math.max(4, Math.floor(state.roundSize * 0.7)));
      const words = U.shuffle(dictPool).slice(0, wordCount).map(v => ({
        kind: 'dictation', id: v.id, level: v.level, target: v.de, masked: false,
        zh: v.zh || '', en: '', audio: audioOf(v), hasAudio: hasLocalAudio(v)
      }));
      const sPool = [];
      (window.DATA_GRAMMAR || []).forEach(g => {
        if (!U.matchTier(g.level, state.tier)) return;
        (g.examples || []).forEach((ex, i) => {
          if (ex.de.length <= 58) sPool.push({
            kind: 'dictation', level: g.level, target: ex.de, masked: false, zh: ex.zh, en: '',
            audio: `assets/audio/sentences/${g.id}_${i + 1}.mp3`, hasAudio: true
          });
        });
      });
      const sents = U.shuffle(sPool).slice(0, state.roundSize - words.length);
      return U.shuffle([...words, ...sents]).slice(0, state.roundSize);
    }

    function cur() { return state.queue[state.index] || null; }

    /* -------------------- Metrics -------------------- */
    function calcWpm() {
      const st = state.startTime || Date.now();
      const en = state.endTime || Date.now();
      const mins = Math.max((en - st) / 60000, 1 / 60);
      return Math.round((state.correctChars / 5) / mins) || 0;
    }
    function calcAcc() {
      if (state.mode === 'dictation') {
        const done = state.index + (state.dictChecked ? 1 : 0);
        if (!done) return 100;
        return Math.max(0, Math.round(((done - state.mistakes.length) / done) * 100));
      }
      if (!state.keystrokes) return 100;
      return Math.max(0, Math.min(100, Math.round((state.okKeystrokes / state.keystrokes) * 100)));
    }

    function saveMistake(item) {
      if (!item) return;
      state.mistakes.push({ target: item.target, zh: item.zh || item.en || '', level: item.level || '', id: item.id || '', audio: item.audio || '' });
      const p = App.state.progress;
      p.typingMistakes = p.typingMistakes || [];
      if (!p.typingMistakes.find(m => m.target === item.target)) {
        p.typingMistakes.unshift({ target: item.target, zh: item.zh || item.en || '', level: item.level || '', id: item.id || '', audio: item.audio || '' });
        p.typingMistakes = p.typingMistakes.slice(0, 150);
      }
      // 错题自动进入 SRS 复习队列 (C)
      if (item.id && window.SRS && (window.DATA_VOCAB || []).some(v => v.id === item.id)) {
        try {
          window.SRS.add(item.id, { due: Date.now() });
          p.vocabReview = p.vocabReview || [];
          if (!p.vocabReview.includes(item.id)) p.vocabReview.push(item.id);
        } catch (e) {}
      }
    }

    function persistRound() {
      const best = App.state.progress.typingBest || { wpm: 0, accuracy: 0, sessions: 0 };
      best.sessions = (best.sessions || 0) + 1;
      const w = calcWpm(), a = calcAcc();
      if (w > (best.wpm || 0)) best.wpm = w;
      if (a > (best.accuracy || 0)) best.accuracy = a;
      App.state.progress.typingBest = best;
      App.recordActivity('typing', { id: state.mode, title: `打字(${state.mode}) ${w} WPM` });
    }

    /* -------------------- Audio -------------------- */
    function playItemAudio() {
      const item = cur();
      if (!item) return;
      const btn = root.querySelector('#tpPlay');
      const localSrc = item.id ? `assets/audio/vocab/${item.id}.mp3` : '';
      const speakTxt = item.kind === 'cloze' ? (item.fullSentence || item.target) : item.target;
      if (item.audio) {
        window.AudioEngine.playLocal(item.audio, btn).then(ok => {
          if (!ok && !btn?.classList.contains('is-playing')) {
            if (localSrc && localSrc !== item.audio) {
              window.AudioEngine.playLocal(localSrc, btn).then(ok2 => { if (!ok2) window.AudioEngine.speakFallback(speakTxt, btn); });
            } else window.AudioEngine.speakFallback(speakTxt, btn);
          }
        });
      } else {
        window.AudioEngine.speakFallback(speakTxt, btn);
      }
    }
    function autoPlayForItem() {
      if (!state.autoSpeak || state.finished) return;
      if (!cur()) return;
      setTimeout(() => { if (!state.finished && cur()) playItemAudio(); }, 100);
    }

    /* -------------------- State transitions -------------------- */
    function resetItem() {
      state.typed = '';
      state.hadError = false;
      state.hinted = 0;
      state.dictInput = '';
      state.dictChecked = false;
      state.dictCorrect = null;
    }

    function resetRound() {
      if (state.pendingTimer) { clearTimeout(state.pendingTimer); state.pendingTimer = null; }
      state.queue = buildQueue();
      state.index = 0;
      resetItem();
      state.correctChars = 0;
      state.keystrokes = 0;
      state.okKeystrokes = 0;
      state.combo = 0;
      state.maxCombo = 0;
      state.startTime = null;
      state.endTime = null;
      state.finished = false;
      state.mistakes = [];
      state.umlautWrong = 0;
      draw();
      autoPlayForItem();
    }

    function finishCurrent() {
      const item = cur();
      if (!item) return;
      if (state.hadError) saveMistake(item);
      state.combo += 5;
      if (state.combo > state.maxCombo) state.maxCombo = state.combo;

      if (state.index + 1 >= state.queue.length) {
        state.finished = true;
        state.endTime = Date.now();
        if (state.mode === 'dictation') state.correctChars += (item.target || '').length;
        persistRound();
        draw();
        return;
      }

      const nb = root.querySelector('#tpNext');
      if (nb) nb.disabled = false;

      if (state.autoNext) {
        const nextIndex = state.index + 1;
        state.pendingTimer = setTimeout(() => {
          state.pendingTimer = null;
          state.index = nextIndex;
          resetItem();
          draw();
          autoPlayForItem();
        }, 520);
      }
      updateLiveHud();
    }

    function advance() {
      if (state.pendingTimer) { clearTimeout(state.pendingTimer); state.pendingTimer = null; }
      if (state.index + 1 >= state.queue.length) {
        state.finished = true;
        state.endTime = Date.now();
        persistRound();
        draw();
        return;
      }
      state.index++;
      resetItem();
      draw();
      autoPlayForItem();
    }

    function skipCurrent() {
      const item = cur();
      if (!item || state.finished) return;
      state.hadError = true;
      state.combo = 0;
      saveMistake(item);
      if (state.pendingTimer) { clearTimeout(state.pendingTimer); state.pendingTimer = null; }
      if (state.index + 1 >= state.queue.length) {
        state.finished = true;
        state.endTime = Date.now();
        persistRound();
        draw();
        return;
      }
      state.index++;
      resetItem();
      draw();
      autoPlayForItem();
    }

    /* -------------------- Input (strict recall / copy) -------------------- */
    function handleChar(ch) {
      const item = cur();
      if (!item || state.finished || state.mode === 'dictation') return;
      if (state.typed.length >= item.target.length) return;
      if (!state.startTime) state.startTime = Date.now();
      const expected = item.target[state.typed.length];
      state.keystrokes++;
      if (/[äöüßÄÖÜ]/.test(expected) || /[äöüßÄÖÜ]/.test(ch)) {
        if (ch !== expected) state.umlautWrong++;
      }
      if (ch === expected) {
        state.okKeystrokes++;
        state.correctChars++;
        state.typed += ch;
        state.combo++;
        if (state.combo > state.maxCombo) state.maxCombo = state.combo;
        setFeedback('', '');
        renderTarget();
        updateLiveHud();
        if (state.typed.length === item.target.length) {
          beep(780, 0.08);
          showCompleted(item);
          finishCurrent();
        }
      } else {
        state.hadError = true;
        state.combo = 0;
        let hint = `应为 “${expected}”`;
        if (/[äöüßÄÖÜ]/.test(expected)) hint += ' · 可用下方德语键或 Alt 快捷键';
        else if (expected === ' ') hint += ' · 空格';
        else if (expected.toLowerCase() === ch.toLowerCase()) hint += ' · 注意大小写';
        setFeedback(hint, 'err');
        const tgt = root.querySelector('#tpTarget');
        if (tgt) { tgt.classList.remove('shake'); void tgt.offsetWidth; tgt.classList.add('shake'); }
        beep(210, 0.09);
        updateLiveHud();
      }
    }

    function handleBackspace() {
      if (state.mode === 'dictation') {
        if (!state.dictChecked && state.dictInput.length) {
          state.dictInput = state.dictInput.slice(0, -1);
          const inp = root.querySelector('#tpDictInput');
          if (inp) inp.value = state.dictInput;
        }
        return;
      }
      if (state.typed.length > 0) {
        state.typed = state.typed.slice(0, -1);
        setFeedback('', '');
        renderTarget();
        updateLiveHud();
      }
    }

    function useHint() {
      const item = cur();
      if (!item || state.finished || state.mode === 'dictation' || !item.masked) return;
      if (state.typed.length >= item.target.length) return;
      if (!state.startTime) state.startTime = Date.now();
      state.typed += item.target[state.typed.length];
      state.hinted++;
      state.hadError = true; // 使用提示记为需要复习
      renderTarget();
      updateLiveHud();
      if (state.typed.length === item.target.length) {
        beep(680, 0.08);
        showCompleted(item);
        finishCurrent();
      }
    }

    function submitDictation() {
      const item = cur();
      if (!item || state.dictChecked || state.finished) return;
      if (!state.startTime) state.startTime = Date.now();
      if (state.pendingTimer) { clearTimeout(state.pendingTimer); state.pendingTimer = null; }
      const ok = normDict(state.dictInput) === normDict(item.target);
      state.dictChecked = true;
      state.dictCorrect = ok;
      if (ok) {
        state.combo += 5;
        if (state.combo > state.maxCombo) state.maxCombo = state.combo;
        state.correctChars += (item.target || '').length;
        beep(780, 0.09);
      } else {
        state.hadError = true;
        state.combo = 0;
        beep(210, 0.12);
      }
      setFeedback(ok ? `✓ 正确 · ${item.target}` : `正确答案：${item.target}`, ok ? 'ok' : 'err');
      const chk = root.querySelector('#tpCheck');
      if (chk) chk.disabled = true;
      const nb = root.querySelector('#tpNext');
      if (nb) nb.disabled = false;
      updateLiveHud();

      if (state.autoNext) {
        state.pendingTimer = setTimeout(() => {
          state.pendingTimer = null;
          if (state.hadError) saveMistake(item);
          if (state.index + 1 >= state.queue.length) {
            state.finished = true;
            state.endTime = Date.now();
            persistRound();
            draw();
          } else {
            state.index++;
            resetItem();
            draw();
            autoPlayForItem();
          }
        }, ok ? 750 : 1700);
      }
    }

    /* -------------------- DOM rendering -------------------- */
    function renderTarget() {
      const item = cur();
      const tgt = root.querySelector('#tpTarget');
      if (!item || !tgt) return;
      const chars = [...item.target];
      tgt.innerHTML = chars.map((ch, i) => {
        const isDone = i < state.typed.length;
        const isCur = i === state.typed.length;
        if (item.masked && !isDone) {
          if (ch === ' ') return `<span class="mask-space${isCur ? ' cur' : ''}"> </span>`;
          return `<span class="mask-slot${isCur ? ' cur' : ''}">${isCur ? '▁' : '_'}</span>`;
        }
        const vis = ch === ' ' ? ' ' : esc(ch);
        if (isDone) return `<span class="ch-done">${vis === ' ' ? '&nbsp;' : vis}</span>`;
        if (isCur) return `<span class="ch-cur">${vis === ' ' ? '␣' : vis}</span>`;
        return `<span class="ch-wait">${vis === ' ' ? '&nbsp;' : vis}</span>`;
      }).join('');
      const cnt = root.querySelector('#tpTyped');
      if (cnt) cnt.textContent = state.typed.length;
    }

    function showCompleted(item) {
      let fb = root.querySelector('#tpFb');
      if (!fb) return;
      fb.className = 'type-fb ok';
      fb.textContent = `✓ ${item.target}${item.zh ? ' — ' + item.zh : ''}`;
    }

    function setFeedback(msg, cls) {
      const fb = root.querySelector('#tpFb');
      if (!fb) return;
      fb.className = 'type-fb ' + (cls || '');
      fb.textContent = msg || '';
    }

    function updateLiveHud() {
      const wpm = calcWpm(), acc = calcAcc();
      const $ = id => root.querySelector('#' + id);
      if ($('hudWpm')) $('hudWpm').textContent = wpm;
      if ($('hudAcc')) $('hudAcc').textContent = acc + '%';
      if ($('hudCombo')) $('hudCombo').textContent = state.combo;
      if ($('hudBar')) $('hudBar').style.width = Math.min(100, Math.round(wpm / 90 * 100)) + '%';
      if ($('sideMistakes')) $('sideMistakes').textContent = state.mistakes.length + (state.hadError && !state.mistakes.find(m => m.target === cur()?.target) ? 1 : 0);
      if ($('sideUmlaut')) {
        $('sideUmlaut').textContent = state.umlautWrong;
        $('sideUmlaut').style.color = state.umlautWrong ? 'var(--err)' : 'var(--ok)';
      }
      if ($('sideMaxCombo')) $('sideMaxCombo').textContent = state.maxCombo;
    }

    function bindStrictInput() {
      const hidden = root.querySelector('#tpHidden');
      if (!hidden) return;
      try { hidden.focus({ preventScroll: true }); } catch (e) {}
      setTimeout(() => { try { hidden.focus({ preventScroll: true }); } catch (e) {} }, 40);
      root.querySelector('#tpTarget')?.addEventListener('click', () => { try { hidden.focus({ preventScroll: true }); } catch (e) {} });
      hidden.addEventListener('keydown', e => {
        if (e.isComposing) return;
        if (e.altKey && !e.ctrlKey && !e.metaKey) {
          const map = { a: 'ä', o: 'ö', u: 'ü', s: 'ß', A: 'Ä', O: 'Ö', U: 'Ü' };
          if (map[e.key]) { e.preventDefault(); handleChar(map[e.key]); return; }
        }
        if (e.key === 'Backspace') { e.preventDefault(); handleBackspace(); return; }
        if (e.key === 'Enter') { e.preventDefault(); const nb = root.querySelector('#tpNext'); if (nb && !nb.disabled) advance(); return; }
        if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) { e.preventDefault(); handleChar(e.key); }
      });
      hidden.addEventListener('input', () => {
        const val = hidden.value; hidden.value = '';
        if (!val) return;
        for (const ch of val) handleChar(ch);
      });
    }

    function draw() {
      const item = cur();
      const wpm = calcWpm(), acc = calcAcc();
      const mistakeCount = (App.state.progress.typingMistakes || []).length;
      const reviewCount = (App.state.progress.vocabReview || []).length;
      const modeLabel = { meaning: '词义回想', audio: '听音拼写', cloze: '语境填空', sentence: '句子打字', dictation: '听写', review: '复习本' }[state.mode] || '';

      const modeBtn = (id, label, ic) => `<button type="button" class="seg-btn ${state.mode === id ? 'active' : ''}" data-mode="${id}">${icon(ic, 13)} ${label}</button>`;

      root.innerHTML = `
        <div class="page-bar">
          <h2 class="page-title">打字练习<small>Tippen</small></h2>
          <div class="page-tools">
            <span class="meta-text">最佳 ${App.state.progress.typingBest?.wpm || 0} WPM · ${App.state.progress.typingBest?.accuracy || 0}%</span>
            <button type="button" class="ibtn bordered" id="tpRestart" data-tip="重新开始" aria-label="重新开始">${icon('rotate', 16)}</button>
          </div>
        </div>

        <div class="type-layout">
          <section class="panel type-stage">
            <div class="type-bar">
              <div class="seg" role="group" style="flex-wrap:wrap">
                ${modeBtn('meaning', '词义', 'vocab')}
                ${modeBtn('audio', '听音', 'volume')}
                ${modeBtn('cloze', '语境', 'fileText')}
                ${modeBtn('sentence', '句子', 'reading')}
                ${modeBtn('dictation', '听写', 'listening')}
                ${modeBtn('review', '复习', 'star')}
              </div>
              <span class="spacer"></span>
              <button type="button" class="ibtn ${state.autoSpeak ? 'accent' : 'bordered'}" id="tpAutoSpeak" data-tip="${state.autoSpeak ? '自动读音：开' : '自动读音：关'}" aria-label="自动读音" style="width:28px;height:28px">${icon('volume', 14)}</button>
              <label style="display:flex;align-items:center;gap:5px;font-size:0.78rem;color:var(--text-2);cursor:pointer" title="完成后自动下一题">
                <input type="checkbox" id="tpAuto" ${state.autoNext ? 'checked' : ''}> 自动
              </label>
            </div>

            ${state.finished ? renderResult() : (state.empty ? renderEmpty() : renderStage(item))}

            <div class="type-progress-wrap">
              <div class="type-progress-head">
                <span class="meta-text">${modeLabel} · 第 <strong>${state.queue.length ? Math.min(state.index + 1, state.queue.length) : 0}</strong> / ${state.queue.length} 题</span>
                <span class="meta-text">${wpm} WPM · ${acc}% · 连击 ${state.combo}</span>
              </div>
              <div class="hud-bar" style="margin:6px 0 0"><i id="hudBar" style="width:${Math.min(100, Math.round(wpm / 90 * 100))}%"></i></div>
            </div>
          </section>

          <aside class="type-side">
            <div class="panel side-panel">
              <h4>设置</h4>
              <div class="side-field">
                <div class="side-label">等级</div>
                <div class="seg" style="width:100%;display:grid;grid-template-columns:repeat(4,1fr)">
                  ${[['1', 'L1'], ['2', 'L2'], ['3', 'L3'], ['4', 'L4']].map(([v, l]) => `<button type="button" class="seg-btn ${state.tier === v ? 'active' : ''}" data-tier="${v}" style="padding:0 4px">${l}</button>`).join('')}
                </div>
              </div>
              <div class="side-field">
                <div class="side-label">题量</div>
                <div class="seg" style="width:100%;display:grid;grid-template-columns:repeat(3,1fr)">
                  ${[10, 20, 30].map(n => `<button type="button" class="seg-btn ${state.roundSize === n ? 'active' : ''}" data-size="${n}">${n}</button>`).join('')}
                </div>
              </div>
              ${state.mode === 'sentence' ? `
                <div class="side-field">
                  <div class="side-label">语料来源</div>
                  <select class="input side-select" id="tpSource" style="height:30px">
                    <option value="builtin" ${state.sentenceSource === 'builtin' ? 'selected' : ''}>课程例句</option>
                    <option value="cmn" ${state.sentenceSource === 'cmn' ? 'selected' : ''}>Tatoeba 德中</option>
                    <option value="eng" ${state.sentenceSource === 'eng' ? 'selected' : ''}>Tatoeba 德英</option>
                  </select>
                </div>
              ` : ''}
            </div>

            <div class="panel side-panel">
              <h4>数据</h4>
              <div class="stat-line"><span>速度 / 准确率</span><strong>${wpm} WPM · ${acc}%</strong></div>
              <div class="stat-line"><span>连击（最高）</span><strong><span id="hudCombo">${state.combo}</span> / <span id="sideMaxCombo">${state.maxCombo}</span></strong></div>
              <div class="stat-line"><span>本轮错题</span><strong id="sideMistakes">${state.mistakes.length}</strong></div>
              <div class="stat-line"><span>错题本</span><strong>${mistakeCount}</strong></div>
              <div class="stat-line"><span>复习本</span><strong>${reviewCount}</strong></div>
              <div class="stat-line"><span>变音误击</span><strong id="sideUmlaut" style="color:${state.umlautWrong ? 'var(--err)' : 'var(--ok)'}">${state.umlautWrong}</strong></div>
            </div>

            <div class="panel side-panel">
              <h4>快捷键</h4>
              <div class="meta-text" style="line-height:1.8;font-size:0.76rem">
                Alt+A ä · Alt+O ö · Alt+U ü · Alt+S ß<br>
                Enter 下一题 · Backspace 退格
              </div>
            </div>
          </aside>
        </div>
      `;

      /* ---------- bindings ---------- */
      root.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => {
        state.mode = b.dataset.mode;
        resetRound();
      }));
      root.querySelectorAll('[data-tier]').forEach(b => b.addEventListener('click', () => { state.tier = b.dataset.tier; resetRound(); }));
      root.querySelectorAll('[data-size]').forEach(b => b.addEventListener('click', () => { state.roundSize = parseInt(b.dataset.size, 10); resetRound(); }));
      root.querySelector('#tpSource')?.addEventListener('change', e => { state.sentenceSource = e.target.value; resetRound(); });
      root.querySelector('#tpAuto')?.addEventListener('change', e => { state.autoNext = e.target.checked; });
      root.querySelector('#tpAutoSpeak')?.addEventListener('click', () => {
        state.autoSpeak = !state.autoSpeak;
        localStorage.setItem('sk_autospeak', state.autoSpeak ? '1' : '0');
        window.toast(state.autoSpeak ? '自动读音：开' : '自动读音：关');
        draw();
        if (state.autoSpeak) autoPlayForItem();
      });
      root.querySelector('#tpRestart')?.addEventListener('click', resetRound);
      root.querySelector('#tpAgain')?.addEventListener('click', resetRound);
      root.querySelector('#tpReviewMistakes')?.addEventListener('click', () => { state.mode = 'review'; resetRound(); });
      root.querySelector('#tpGoVocab')?.addEventListener('click', () => App.navigate('vocab'));

      if (state.finished || state.empty || !item) return;

      root.querySelector('#tpPlay')?.addEventListener('click', e => { e.stopPropagation(); playItemAudio(); });
      root.querySelector('#tpHintBtn')?.addEventListener('click', () => useHint());

      root.querySelectorAll('.umlaut-key').forEach(k => {
        k.addEventListener('mousedown', e => e.preventDefault());
        k.addEventListener('click', e => {
          e.preventDefault();
          const ch = k.dataset.ch;
          if (ch === 'BACKSPACE') { handleBackspace(); return; }
          if (state.mode === 'dictation') {
            if (state.dictChecked) return;
            if (!state.startTime) state.startTime = Date.now();
            state.dictInput += ch;
            const inp = root.querySelector('#tpDictInput');
            if (inp) { inp.value = state.dictInput; inp.focus(); }
          } else {
            handleChar(ch);
          }
        });
      });

      if (state.mode === 'dictation') {
        const inp = root.querySelector('#tpDictInput');
        inp?.addEventListener('input', e => {
          state.dictInput = e.target.value;
          if (!state.startTime && e.target.value) state.startTime = Date.now();
        });
        inp?.addEventListener('keydown', e => {
          if (e.key === 'Enter') {
            e.preventDefault();
            if (!state.dictChecked) submitDictation();
            else if (state.pendingTimer) { clearTimeout(state.pendingTimer); state.pendingTimer = null; advance(); }
          }
        });
        root.querySelector('#tpCheck')?.addEventListener('click', submitDictation);
        root.querySelector('#tpReveal')?.addEventListener('click', () => {
          const it = cur();
          if (!it || state.dictChecked) return;
          state.dictChecked = true;
          state.dictCorrect = false;
          state.hadError = true;
          state.combo = 0;
          setFeedback(`答案：${it.target}${it.zh ? ' — ' + it.zh : ''}`, 'err');
          const chk = root.querySelector('#tpCheck'); if (chk) chk.disabled = true;
          const rv = root.querySelector('#tpReveal'); if (rv) rv.disabled = true;
          const nb = root.querySelector('#tpNext'); if (nb) nb.disabled = false;
          updateLiveHud();
        });
        root.querySelector('#tpNext')?.addEventListener('click', () => {
          if (!state.dictChecked) { submitDictation(); return; }
          if (state.pendingTimer) { clearTimeout(state.pendingTimer); state.pendingTimer = null; }
          if (state.hadError) saveMistake(cur());
          advance();
        });
        root.querySelector('#tpSkip')?.addEventListener('click', skipCurrent);
        setTimeout(() => { try { inp?.focus({ preventScroll: true }); } catch (e) {} }, 50);
      } else {
        bindStrictInput();
        root.querySelector('#tpNext')?.addEventListener('click', () => {
          if (state.typed.length >= item.target.length) advance();
        });
        root.querySelector('#tpSkip')?.addEventListener('click', skipCurrent);
      }
      renderTarget();
    }

    function renderEmpty() {
      return `
        <div class="type-empty">
          <div class="tp-main">复习本为空</div>
          <div class="tp-sub">在词汇页打开词卡即可加入复习本，或先做词义练习积累错题。</div>
          <div class="today-row" style="justify-content:center;margin-top:10px">
            <button type="button" class="btn btn-primary btn-sm" id="tpGoVocab">${icon('vocab', 14)} 去词汇页</button>
            <button type="button" class="btn btn-sm" id="tpRestart">切到词义模式</button>
          </div>
        </div>`;
    }

    function renderStage(item) {
      const lvBadge = item.level ? `<span class="tier-tag t${U.tierOf(item.level) || 1}">${esc(item.level)}</span>` : '';

      if (state.mode === 'dictation') {
        return `
          <div class="type-body">
          <div class="type-prompt">
            <div class="tp-meta">
              <span>听写 · 听音频写出完整德语</span>
              <span class="spacer"></span>
              <button type="button" class="ibtn bordered" id="tpPlay" title="播放发音" aria-label="播放发音">${icon('volume', 16)}</button>
              ${lvBadge}
            </div>
            <div class="tp-main">${esc(item.target.length ? '仔细听辨元音长短、词尾与空格' : '')}</div>
            <div class="tp-sub">按 Enter 核对</div>
          </div>
          <div style="position:relative">
            <input type="text" class="input" id="tpDictInput" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" value="${esc(state.dictInput)}" placeholder="输入听到的德语..." style="width:100%;height:64px;font-family:var(--font-mono);font-size:1.5rem;padding:0 20px">
          </div>
          <div class="umlaut-bar">
            ${['ä','ö','ü','ß','Ä','Ö','Ü'].map(c => `<button type="button" class="umlaut-key" data-ch="${c}">${c}</button>`).join('')}
            <button type="button" class="umlaut-key" data-ch=" " title="空格" aria-label="空格" style="min-width:54px">␣</button>
            <button type="button" class="umlaut-key" data-ch="BACKSPACE" title="退格" aria-label="退格">${icon('backspace', 15)}</button>
          </div>
          <div class="type-fb" id="tpFb"></div>
          <div class="type-foot">
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              <button type="button" class="btn btn-primary btn-sm" id="tpCheck" ${state.dictChecked ? 'disabled' : ''}>核对</button>
              <button type="button" class="btn btn-sm" id="tpReveal" ${state.dictChecked ? 'disabled' : ''}>看答案</button>
              <button type="button" class="btn btn-ghost btn-sm" id="tpSkip">跳过</button>
            </div>
            <button type="button" class="btn btn-sm" id="tpNext" ${state.dictChecked ? '' : 'disabled'}>下一题 ${icon('right', 14)}</button>
          </div>
          </div>
        `;
      }

      let promptTitle = '', promptSub = '', titleStyle = '';
      if (state.mode === 'meaning') {
        promptTitle = item.zh || '—';
        promptSub = item.en || '';
        if (item.article) promptSub += (promptSub ? ' · ' : '') + `提示：${item.article === 'der' ? '阳性' : item.article === 'die' ? '阴性' : '中性'}`;
      } else if (state.mode === 'audio') {
        promptTitle = '听音拼写';
        promptSub = state.hadError ? (item.zh || '') : '点击重播或直接听辨拼写';
      } else if (state.mode === 'cloze') {
        promptTitle = item.clozeText || `______（${item.zh}）`;
        promptSub = item.zh ? `词义：${item.zh}` : '';
        titleStyle = 'font-family:var(--font-body);font-weight:600;font-size:1.38rem;';
      } else if (state.mode === 'sentence') {
        promptTitle = item.zh || item.en || '跟打句子';
        promptSub = item.zh && item.en ? item.en : (item.level ? `${item.level} 句子` : '');
      } else if (state.mode === 'review') {
        promptTitle = item.zh || item.en || '—';
        promptSub = item.en || '来自你的复习本';
      }

      const showHintBtn = !!item.masked && state.mode !== 'sentence';

      return `
        <div class="type-body">
        <div class="type-prompt">
          <div class="tp-meta">
            <span>${state.mode === 'meaning' ? '看释义写德语' : state.mode === 'audio' ? '听音拼写' : state.mode === 'cloze' ? '语境填空' : state.mode === 'sentence' ? '句子跟打' : '复习本回想'}</span>
            <span class="spacer"></span>
            <button type="button" class="ibtn bordered" id="tpPlay" title="播放发音" aria-label="播放发音">${icon('volume', 16)}</button>
            ${showHintBtn ? `<button type="button" class="ibtn bordered" id="tpHintBtn" title="提示下一个字母" aria-label="提示下一个字母">${icon('info', 16)}</button>` : ''}
            ${lvBadge}
          </div>
          <div class="tp-main" style="${titleStyle}">${esc(promptTitle)}</div>
          ${promptSub ? `<div class="tp-sub">${esc(promptSub)}</div>` : ''}
        </div>

        <div class="type-target ${item.masked ? 'masked' : 'copy'}" id="tpTarget" tabindex="0" aria-label="输入目标"></div>
        <input type="text" id="tpHidden" class="hidden-input" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" inputmode="latin">

        <div class="umlaut-bar">
          ${['ä','ö','ü','ß','Ä','Ö','Ü'].map(c => `<button type="button" class="umlaut-key" data-ch="${c}">${c}</button>`).join('')}
          <button type="button" class="umlaut-key" data-ch=" " title="空格" aria-label="空格" style="min-width:54px">␣</button>
          <button type="button" class="umlaut-key" data-ch="BACKSPACE" title="退格" aria-label="退格">${icon('backspace', 15)}</button>
        </div>

        <div class="type-fb" id="tpFb"></div>
        <div class="type-foot">
          <span class="meta-text">已输入 <strong id="tpTyped">${state.typed.length}</strong> / ${item.target.length} 字符${state.hinted ? ` · 已用提示 ${state.hinted} 次` : ''}</span>
          <div style="display:flex;gap:8px">
            <button type="button" class="btn btn-ghost btn-sm" id="tpSkip">跳过</button>
            <button type="button" class="btn btn-sm" id="tpNext" ${state.typed.length >= item.target.length ? '' : 'disabled'}>下一题 ${icon('right', 14)}</button>
          </div>
        </div>
        </div>
      `;
    }

    function renderResult() {
      const wpm = calcWpm(), acc = calcAcc();
      const sec = Math.max(1, Math.round(((state.endTime || Date.now()) - (state.startTime || Date.now())) / 1000));
      return `
        <div class="type-result">
          <h4>本轮完成</h4>
          <div class="res-grid">
            <div class="res-cell"><div class="res-v">${wpm}</div><div class="res-k">WPM</div></div>
            <div class="res-cell"><div class="res-v">${acc}%</div><div class="res-k">准确率</div></div>
            <div class="res-cell"><div class="res-v">${sec}s</div><div class="res-k">用时</div></div>
            <div class="res-cell"><div class="res-v">${state.maxCombo}</div><div class="res-k">最高连击</div></div>
            <div class="res-cell"><div class="res-v">${state.mistakes.length}</div><div class="res-k">错题</div></div>
            <div class="res-cell"><div class="res-v">${state.umlautWrong}</div><div class="res-k">变音误击</div></div>
          </div>
          ${state.mistakes.length ? `<div class="mistake-list">${state.mistakes.map(m => `<div class="mistake-item"><strong style="font-family:var(--font-mono)">${esc(m.target)}</strong> — ${esc(m.zh)}</div>`).join('')}</div>` : '<div style="font-size:0.84rem;color:var(--ok);margin-top:4px">零失误</div>'}
          <div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">
            <button type="button" class="btn btn-primary btn-sm" id="tpAgain">${icon('rotate', 14)} 再来一轮</button>
            ${state.mistakes.length ? `<button type="button" class="btn btn-sm" id="tpReviewMistakes">${icon('star', 14)} 重练错题</button>` : ''}
          </div>
        </div>
      `;
    }

    if (freshState) {
      resetRound();
    } else {
      if (!state.queue || !state.queue.length) resetRound();
      else { draw(); }
    }
  };
})();
