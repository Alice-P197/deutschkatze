/* ==========================================================================
   Views: Phonetics, Grammar (cards), Vocabulary (detail modal + select mode),
   Reading (magazine reader), Listening (studio player)
   ========================================================================== */
(function () {
  const U = window.Utils;
  const App = new Proxy({}, { get(_, p) { return window.App[p]; } });
  const icon = U.icon;
  const esc = U.escapeHtml;

  /* ======================================================================
     0. IN-TEXT WORD LOOKUP · 正文点词查词典 / 发音 / 加入复习本 (B)
     ====================================================================== */
  let _vocabIdx = null;
  function vocabIndex() {
    if (_vocabIdx) return _vocabIdx;
    const idx = new Map();
    const add = (k, v) => { k = String(k || '').toLowerCase().trim(); if (k && !idx.has(k)) idx.set(k, v); };
    (window.DATA_VOCAB || []).forEach(v => {
      add(v.de, v);
      if (v.base) add(v.base, v);
      add(String(v.de || '').replace(/^(der|die|das)\s+/i, ''), v);
    });
    _vocabIdx = idx;
    return idx;
  }
  function lookupWord(raw) {
    const idx = vocabIndex();
    const w = String(raw || '').replace(/^[^\p{L}]+|[^\p{L}]+$/gu, '').toLowerCase();
    if (!w) return null;
    if (idx.has(w)) return idx.get(w);
    const sufs = ['en', 'ern', 'eln', 'n', 'e', 's', 'es', 'er', 'em', 'st', 'te', 'ten', 'tet', 'ste', 'sten', 'test', 'et', 'est'];
    for (const suf of sufs) {
      if (w.endsWith(suf) && w.length - suf.length >= 3) {
        const stem = w.slice(0, -suf.length);
        const cands = [stem, stem + 'en', stem + 'e', stem.replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u'), stem.replace(/a/g, 'ä').replace(/o/g, 'ö').replace(/u/g, 'ü')];
        for (const c of cands) if (idx.has(c)) return idx.get(c);
      }
    }
    return null;
  }
  function closeWordPop() {
    const el = document.getElementById('wdPop');
    if (el) el.remove();
  }
  function showWordPop(anchorEl, rawWord, opts) {
    opts = opts || {};
    closeWordPop();
    const w = String(rawWord || '').replace(/^[^\p{L}]+|[^\p{L}]+$/gu, '');
    if (!w) return;
    const v = lookupWord(w);
    const D = window.DICT_FULL || {}, X = window.DICT_EXTRA || {};
    const keys = [w.toLowerCase(), (v && v.base ? v.base : w).toLowerCase()];
    let df = null, dx = null;
    for (const k of keys) {
      if (!df && D[k]) df = D[k];
      if (!dx && X[k]) dx = X[k];
    }
    const zh = (v && v.zh) || (dx && dx.senses && dx.senses[0] && dx.senses[0].zh) || (df && df.zh_wd) || (df && df.zh_hd && df.zh_hd.slice(0, 2).join('；')) || '';
    const en = (df && df.en && df.en.slice(0, 2).join('；')) || (v && v.en) || '';
    const ex = (v && v.ex) || (dx && dx.senses && dx.senses[0] && dx.senses[0].ex) || '';
    const inReview = v && (App.state.progress.vocabReview || []).includes(v.id);
    const pop = document.createElement('div');
    pop.className = 'wd-pop panel';
    pop.id = 'wdPop';
    pop.innerHTML = `
      <div class="wd-pop-head">
        <strong>${esc(v && v.article ? v.article + ' ' + (v.base || w) : w)}</strong>
        ${v ? `<span class="tier-tag t${U.tierOf(v.level) || 1}">${esc(v.level)}</span>` : ''}
        <button type="button" class="ibtn wd-pop-x" id="wdPopClose" aria-label="关闭">${icon('x', 14)}</button>
      </div>
      ${zh ? `<div class="wd-pop-zh">${esc(zh)}</div>` : ''}
      ${en ? `<div class="wd-pop-en">${esc(en)}</div>` : ''}
      ${ex ? `<div class="wd-pop-ex">${esc(ex)}</div>` : ''}
      ${!v && !zh && !en ? '<div class="meta-text">本词典暂未收录该词形，可尝试原形。</div>' : ''}
      <div class="wd-pop-actions">
        <button type="button" class="btn btn-sm" id="wdPopPlay">${icon('volume', 13)} 发音</button>
        ${v ? `<button type="button" class="btn btn-sm ${inReview ? 'btn-primary' : ''}" id="wdPopAdd">${icon(inReview ? 'check' : 'star', 13)} ${inReview ? '已在复习本' : '加入复习本'}</button>` : ''}
        ${opts.onReadFromHere ? `<button type="button" class="btn btn-sm" id="wdPopRead">${icon('play', 13)} 从这里朗读</button>` : ''}
      </div>`;
    document.body.appendChild(pop);
    const r = anchorEl.getBoundingClientRect();
    const pw = pop.offsetWidth || 280, ph = pop.offsetHeight || 150;
    let left = r.left + r.width / 2 - pw / 2;
    left = Math.max(10, Math.min(window.innerWidth - pw - 10, left));
    let top = r.bottom + 8;
    if (top + ph > window.innerHeight - 60) top = Math.max(64, r.top - ph - 8);
    pop.style.left = left + 'px';
    pop.style.top = top + 'px';
    pop.addEventListener('click', e => e.stopPropagation());
    pop.querySelector('#wdPopClose')?.addEventListener('click', closeWordPop);
    pop.querySelector('#wdPopPlay')?.addEventListener('click', e => {
      const btn = e.currentTarget;
      const realMap = window.VOCAB_REAL_AUDIO || {};
      const realSrc = v ? (realMap[v.id] || realMap[(v.base || '').toLowerCase()]) : '';
      const localSrc = v ? `assets/audio/vocab/${v.id}.mp3` : '';
      const fallback = () => window.AudioEngine.speakFallback(w, btn);
      if (realSrc) window.AudioEngine.playLocal(realSrc, btn).then(ok => { if (!ok && !btn.classList.contains('is-playing')) { if (localSrc) window.AudioEngine.playLocal(localSrc, btn).then(ok2 => { if (!ok2) fallback(); }); else fallback(); } });
      else if (localSrc) window.AudioEngine.playLocal(localSrc, btn).then(ok => { if (!ok && !btn.classList.contains('is-playing')) fallback(); });
      else fallback();
    });
    pop.querySelector('#wdPopAdd')?.addEventListener('click', e => {
      if (!v) return;
      const p = App.state.progress;
      p.vocabReview = p.vocabReview || [];
      const was = p.vocabReview.includes(v.id);
      if (was) p.vocabReview = p.vocabReview.filter(x => x !== v.id);
      else { p.vocabReview.push(v.id); if (window.SRS) window.SRS.add(v.id); }
      App.saveState();
      const btn = e.currentTarget;
      btn.classList.toggle('btn-primary', !was);
      btn.innerHTML = `${icon(!was ? 'check' : 'star', 13)} ${!was ? '已在复习本' : '加入复习本'}`;
      window.toast(!was ? `已加入复习本 · ${v.de || w}` : `已移出复习本 · ${v.de || w}`);
    });
    pop.querySelector('#wdPopRead')?.addEventListener('click', () => { closeWordPop(); if (opts.onReadFromHere) opts.onReadFromHere(); });
  }
  // close popover when clicking outside
  if (!window.__wdPopBound) {
    window.__wdPopBound = true;
    document.addEventListener('click', e => {
      const pop = document.getElementById('wdPop');
      if (!pop) return;
      if (e.target.closest('.wd-pop')) return;
      if (e.target.closest('.rt-w') || e.target.closest('.lk-w')) return;
      closeWordPop();
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeWordPop(); });
  }
  function renderLinkedWords(text) {
    const out = []; let last = 0;
    const re = /[\p{L}\p{N}]+(?:[-'’][\p{L}\p{N}]+)*/gu;
    let m;
    while ((m = re.exec(text))) {
      if (m.index > last) out.push(esc(text.slice(last, m.index)));
      out.push(`<span class="lk-w">${esc(m[0])}</span>`);
      last = m.index + m[0].length;
    }
    if (last < text.length) out.push(esc(text.slice(last)));
    return out.join('');
  }

  function pageBar(title, italic, toolsHtml) {
    return `
      <div class="page-bar">
        <h2 class="page-title">${esc(title)}${italic ? `<small>${esc(italic)}</small>` : ''}</h2>
        <div class="page-tools">${toolsHtml || ''}</div>
      </div>
    `;
  }

  /* ======================================================================
     1. PHONETICS
     ====================================================================== */
  window.Views.phonetics = function (root) {
    const items = window.DATA_PHONETICS || [];
    const alphabet = window.PHONETICS_ALPHABET || [];
    const curRate = window.AudioEngine.getRate();
    const st = U.viewState('phonetics', { quiz: null });
    let quiz = st.quiz;

    function buildQuizPool() {
      const pool = [];
      items.forEach(p => (p.examples || []).forEach(ex => {
        const clean = ex.de.replace(/^注意[：:]\s*/, '').replace(/[（(].*?[）)]/g, '').trim();
        if (ex.audio && clean && clean.length <= 28) pool.push({ word: clean, zh: ex.zh || '', audio: ex.audio, pid: p.id });
      }));
      return pool;
    }
    function startQuiz() {
      const pool = U.shuffle(buildQuizPool()).slice(0, 12);
      if (!pool.length) return;
      quiz = { pool, idx: 0, score: 0, answered: false, options: [], current: null, correctIdx: -1 };
      st.quiz = quiz;
      nextQuiz();
    }
    function nextQuiz() {
      if (!quiz) return;
      if (quiz.idx >= quiz.pool.length) { quiz.done = true; draw(); return; }
      const cur = quiz.pool[quiz.idx];
      const others = U.shuffle(quiz.pool.filter(x => x.word !== cur.word)).slice(0, 3);
      const opts = U.shuffle([cur, ...others]);
      quiz.current = cur; quiz.options = opts;
      quiz.correctIdx = opts.findIndex(x => x.word === cur.word);
      quiz.answered = false;
      draw();
      setTimeout(() => window.AudioEngine.playLocal(cur.audio), 150);
    }

    function renderQuizBox() {
      if (!quiz) return '';
      if (quiz.done) {
        return `<div class="panel panel-pad quiz-panel">
          <div class="quiz-panel-head">
            <div><strong>听辨自测完成</strong> <span class="meta-text">得分 ${quiz.score} / ${quiz.pool.length}</span></div>
            <div style="display:flex;gap:6px">
              <button type="button" class="btn btn-sm btn-primary" id="phQuizStart">${icon('rotate', 14)} 再测一轮</button>
              <button type="button" class="btn btn-sm" id="pqClose">关闭</button>
            </div>
          </div>
        </div>`;
      }
      const optsHtml = quiz.options.map((o, i) => {
        let cls = 'quiz-opt pq-opt';
        if (quiz.answered && i === quiz.correctIdx) cls += ' correct';
        return `<button type="button" class="${cls}" data-opt="${i}" ${quiz.answered ? 'disabled' : ''}>${String.fromCharCode(65 + i)}. ${esc(o.word)}</button>`;
      }).join('');
      return `<div class="panel panel-pad quiz-panel">
        <div class="quiz-panel-head">
          <div><strong>${icon('listening', 15)} 听辨自测</strong> <span class="meta-text">第 ${quiz.idx + 1} / ${quiz.pool.length} 题 · 得分 ${quiz.score}</span></div>
          <div style="display:flex;gap:6px">
            <button type="button" class="btn btn-sm" id="pqReplay">${icon('volume', 14)} 重播</button>
            ${quiz.answered ? `<button type="button" class="btn btn-sm btn-primary" id="pqNext">下一题 ${icon('right', 14)}</button>` : ''}
            <button type="button" class="btn btn-ghost btn-sm" id="pqClose">关闭</button>
          </div>
        </div>
        <div class="quiz-opts pq-grid">${optsHtml}</div>
        ${quiz.answered ? `<div class="meta-text" style="margin-top:8px">答案：${esc(quiz.options[quiz.correctIdx].word)} — ${esc(quiz.options[quiz.correctIdx].zh)}</div>` : ''}
      </div>`;
    }

    function draw() {
      root.innerHTML = `
        ${pageBar('语音室', 'Phonetik', `
          <button type="button" class="btn btn-sm btn-primary" id="phQuizStart">${icon('listening', 14)} 听辨自测</button>
          <div class="seg" id="phRate">
            ${[0.75, 1, 1.25].map(r => `<button type="button" class="seg-btn ${curRate === r ? 'active' : ''}" data-rate="${r}">${r}x</button>`).join('')}
          </div>
        `)}
        ${quiz ? renderQuizBox() : ''}

        <div class="sec-head" style="margin-top:2px"><h3>德语字母表</h3><span class="meta-text">点击听原版读音</span></div>
        <div class="alpha-grid">
          ${alphabet.map(a => `
            <button type="button" class="alpha-cell ph-play" data-src="${esc(a.audio)}" data-text="${esc(a.name)}" title="${esc(a.ch)} · ${esc(a.name)} ${esc(a.ipa)} · ${esc(a.hint)}">
              <span class="alpha-ch">${esc(a.ch)}</span>
              <span class="alpha-name">[${esc(a.name)}]</span>
              <span class="alpha-ipa">${esc(a.ipa)}</span>
            </button>
          `).join('')}
        </div>

        <div class="sec-head" style="margin-top:20px"><h3>发音精讲</h3><span class="meta-text">长短元音 · 变元音 · 辅音 · 重音 · 语调</span></div>
        <div class="ph-grid">
          ${items.map(p => {
            const mp = p.minimalPairs && p.minimalPairs[0];
            return `
              <article class="ph-card">
                <div class="ph-head">
                  <span class="ph-ipa">${esc(p.ipa)}</span>
                  <div style="min-width:0"><h4>${esc(p.title)}</h4><div class="ph-sub">${esc(p.subtitle)}</div></div>
                </div>
                <p class="ph-tip">${esc(p.explanation)}</p>
                <div class="chips">
                  ${(p.examples || []).map(ex => {
                    const clean = ex.de.replace(/^注意[：:]\s*/, '').replace(/[（(].*?[）)]/g, '').trim();
                    return `<button type="button" class="chip ph-play" data-src="${esc(ex.audio)}" data-text="${esc(clean)}" title="播放 ${esc(clean)}">
                      ${icon('volume', 12)}<span>${esc(ex.de)}</span><span class="zh">${esc(ex.zh)}</span></button>`;
                  }).join('')}
                </div>
                ${mp ? `<div class="mp-box"><span class="mp-tag">对立</span><span>${esc(mp.a)}</span><span style="opacity:.4">/</span><span>${esc(mp.b)}</span></div>` : ''}
              </article>`;
          }).join('')}
        </div>

        <div class="sec-head" style="margin-top:22px"><h3>COERLL 原版录音库</h3><span class="meta-text">CC BY 4.0</span></div>
        <div class="panel panel-pad">
          <div class="chips">
            ${(window.COERLL_PHONETICS || []).map(tr => `<button type="button" class="chip ph-play" data-src="${esc(tr.path)}" title="${esc(tr.label)}">${icon('volume', 12)} ${esc(tr.label)}</button>`).join('')}
          </div>
        </div>
      `;

      root.querySelectorAll('#phRate .seg-btn').forEach(b => b.addEventListener('click', () => {
        window.AudioEngine.setRate(parseFloat(b.dataset.rate));
        root.querySelectorAll('#phRate .seg-btn').forEach(x => x.classList.toggle('active', x === b));
      }));
      root.querySelectorAll('.ph-play').forEach(btn => btn.addEventListener('click', e => {
        e.stopPropagation();
        const src = btn.dataset.src, text = btn.dataset.text;
        if (src) window.AudioEngine.playLocal(src, btn).then(ok => {
          if (!ok && text && !btn.classList.contains('is-playing')) window.AudioEngine.speakFallback(text, btn);
        });
        else if (text) window.AudioEngine.speakFallback(text, btn);
      }));
      root.querySelector('#phQuizStart')?.addEventListener('click', startQuiz);
      root.querySelector('#pqReplay')?.addEventListener('click', () => quiz?.current && window.AudioEngine.playLocal(quiz.current.audio));
      root.querySelector('#pqNext')?.addEventListener('click', () => { if (quiz) { quiz.idx++; nextQuiz(); } });
      root.querySelector('#pqClose')?.addEventListener('click', () => { quiz = null; st.quiz = null; draw(); });
      root.querySelectorAll('.pq-opt').forEach(b => b.addEventListener('click', () => {
        if (!quiz || quiz.answered) return;
        const chosen = parseInt(b.dataset.opt, 10);
        quiz.answered = true;
        if (chosen === quiz.correctIdx) quiz.score++;
        draw();
      }));
    }
    draw();
  };

  /* ======================================================================
     2. GRAMMAR · 卡片式
     ====================================================================== */
  window.Views.grammar = function (root, params) {
    const all = window.DATA_GRAMMAR || [];
    if (params && params.id) {
      const idx = all.findIndex(g => g.id === params.id);
      if (idx !== -1) return renderGrammarDetail(root, all[idx], idx, all);
    }
    renderGrammarList(root, all);
  };

  function renderGrammarList(root, all) {
    const mastered = new Set(App.state.progress.grammarMastered || []);
    const st = U.viewState('grammarList', { filterLv: 'ALL', filterCat: 'ALL', query: '', ggQuery: '' });
    const cats = ['ALL', ...new Set(all.map(g => g.category))];

    function draw(restoreFocus) {
      const filterLv = st.filterLv, filterCat = st.filterCat, query = st.query;
      const activeId = restoreFocus && document.activeElement ? document.activeElement.id : null;
      const selStart = restoreFocus && document.activeElement && 'selectionStart' in document.activeElement ? document.activeElement.selectionStart : null;
      const filtered = all.filter(g => {
        if (filterLv !== 'ALL') {
          if (filterLv === '1' && g.level !== 'A1') return false;
          if (filterLv === '2' && !['A2', 'B1'].includes(g.level)) return false;
          if (filterLv === '3' && !['B1', 'B2'].includes(g.level)) return false;
          if (filterLv === '4' && g.level !== 'C1') return false;
        }
        if (filterCat !== 'ALL' && g.category !== filterCat) return false;
        if (query && !(g.title + g.enTitle + g.summary + g.category).toLowerCase().includes(query.toLowerCase())) return false;
        return true;
      });

      root.innerHTML = `
        ${pageBar('语法百科', 'Grammatik', `
          <input class="input" id="gSearch" placeholder="搜索语法..." value="${esc(query)}" style="min-width:180px;height:30px">
        `)}
        <div class="filters">
          <div class="seg" role="group">
            ${[['ALL', '全部'], ['1', 'L1 基础'], ['2', 'L2 进阶'], ['3', 'L3 高阶'], ['4', 'L4 精通']].map(([v, l]) => `<button type="button" class="seg-btn ${filterLv === v ? 'active' : ''}" data-lv="${v}">${l}</button>`).join('')}
          </div>
          <select class="input" id="gCat" style="min-width:160px;height:30px">
            ${cats.map(c => `<option value="${esc(c)}" ${c === filterCat ? 'selected' : ''}>${c === 'ALL' ? '全部分类' : esc(c)}</option>`).join('')}
          </select>
        </div>
        <div class="g-cards">
          ${filtered.map(g => {
            const done = mastered.has(g.id);
            return `
              <article class="g-card" data-id="${g.id}">
                <div class="g-card-top">
                  <div style="display:flex;gap:5px;align-items:center;flex-wrap:wrap">
                    <span class="tier-tag t${U.tierOf(g.level)}">${esc(g.level)}</span>
                    <span class="g-cat">${esc(g.category)}</span>
                    ${done ? '<span class="g-done-tag">✓ 已掌握</span>' : ''}
                  </div>
                </div>
                <h3 class="g-card-title">${esc(g.title)}</h3>
                <div class="g-card-en">${esc(g.enTitle)}</div>
                <p class="g-card-sum">${esc(g.summary)}</p>
                <div class="g-card-formula">${esc(g.formula)}</div>
                <div class="g-card-foot">
                  <span class="meta-text">${(g.examples || []).length} 例句 · ${(g.quiz || []).length} 自测</span>
                  <span style="color:var(--accent);font-size:0.78rem;font-weight:600;display:inline-flex;align-items:center;gap:3px">详情 ${icon('arrowRight', 12)}</span>
                </div>
              </article>`;
          }).join('') || `<div class="panel panel-pad meta-text" style="grid-column:1/-1">无匹配结果</div>`}
        </div>

        <div class="sec-head" style="margin-top:22px"><h3>Grimm Grammar 英文参考</h3></div>
        <div class="panel panel-pad">
          <input class="input" id="ggSearch" value="${esc(st.ggQuery || '')}" style="width:100%;margin-bottom:10px" placeholder="检索：accusative / dative / modal / passive / subjunctive ...">
          <div class="gg-res" id="ggRes"><span class="meta-text">98 个离线英文语法主题</span></div>
        </div>
      `;

      root.querySelectorAll('[data-lv]').forEach(b => b.addEventListener('click', () => { st.filterLv = b.dataset.lv; draw(); }));
      root.querySelector('#gCat')?.addEventListener('change', e => { st.filterCat = e.target.value; draw(); });
      const gs = root.querySelector('#gSearch');
      if (gs) {
        gs.addEventListener('input', e => { st.query = e.target.value; draw(true); const n = root.querySelector('#gSearch'); if (n) { n.focus(); if (n.setSelectionRange) n.setSelectionRange(n.value.length, n.value.length); } });
        if (activeId === 'gSearch') { gs.focus(); if (selStart != null && gs.setSelectionRange) gs.setSelectionRange(selStart, selStart); }
      }
      root.querySelectorAll('.g-card').forEach(c => c.addEventListener('click', () => App.navigate('grammar', { id: c.dataset.id })));

      const ggInput = root.querySelector('#ggSearch'), ggRes = root.querySelector('#ggRes'), ggData = window.GRIMM_GRAMMAR || [];
      const runGgSearch = () => {
        const q = ggInput.value.trim().toLowerCase();
        if (!q) { ggRes.innerHTML = '<span class="meta-text">98 个离线英文语法主题</span>'; return; }
        const hits = ggData.filter(x => (x.title + ' ' + x.text).toLowerCase().includes(q)).slice(0, 6);
        ggRes.innerHTML = hits.length ? hits.map(h => {
          const i = h.text.toLowerCase().indexOf(q), st2 = Math.max(0, i - 70);
          return `<div class="gg-item"><h4>${esc(h.title)} <span style="opacity:.5;font-weight:400">${esc(h.id)}</span></h4><p>${esc((st2 > 0 ? '…' : '') + h.text.slice(st2, st2 + 260) + '…')}</p></div>`;
        }).join('') : '<span class="meta-text">无匹配主题</span>';
      };
      ggInput?.addEventListener('input', () => { st.ggQuery = ggInput.value; runGgSearch(); });
      if (ggInput && st.ggQuery) runGgSearch();
    }
    draw();
  }

  function renderGrammarDetail(root, g, idx, all) {
    const mastered = new Set(App.state.progress.grammarMastered || []);
    const isDone = mastered.has(g.id);
    const prev = all[idx - 1], next = all[idx + 1];

    root.innerHTML = `
      <div class="g-detail-head">
        <button type="button" class="ibtn bordered" id="gBack" data-tip="返回" aria-label="返回">${icon('left', 16)}</button>
        <div class="g-detail-title">
          <div style="display:flex;gap:6px;align-items:center;margin-bottom:4px;flex-wrap:wrap">
            <span class="tier-tag t${U.tierOf(g.level)}">${esc(g.level)}</span>
            <span class="meta-text">${esc(g.category)}</span>
          </div>
          <h2>${esc(g.title)}</h2>
          <div class="g-detail-en">${esc(g.enTitle)}</div>
        </div>
        <div style="display:flex;gap:4px">
          ${prev ? `<button type="button" class="ibtn bordered" id="gPrev" data-tip="上一课" aria-label="上一课">${icon('left', 15)}</button>` : ''}
          ${next ? `<button type="button" class="ibtn bordered" id="gNext" data-tip="下一课" aria-label="下一课">${icon('right', 15)}</button>` : ''}
          <button type="button" class="ibtn ${isDone ? 'accent' : 'bordered'}" id="gMaster" data-tip="${isDone ? '取消掌握' : '标记掌握'}" aria-label="掌握">${icon('check', 15)}</button>
        </div>
      </div>

      <div class="panel g-body-wrap">
        <div class="g-summary-line">${esc(g.summary)}</div>
        ${g.explanation.map(p => `<p>${esc(p)}</p>`).join('')}
        <div class="formula">${esc(g.formula)}</div>
        <div class="pitfall"><strong>易错 · 英德对比</strong>${esc(g.pitfalls)}</div>
        ${(g.tables || []).map((t, ti) => `
          <div style="margin-top:14px">
            <div style="font-size:0.88rem;font-weight:700;margin-bottom:6px">${ti + 1}. ${esc(t.title)}</div>
            <div class="tbl-wrap"><table class="de-table">
              <thead><tr>${t.headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>
              <tbody>${t.rows.map(row => `<tr>${row.map((c, ci) => `<td class="${ci === 0 ? 'de' : ''}">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
            </table></div>
          </div>`).join('')}
        <div class="sec-head"><h3>三语例句</h3></div>
        <div class="ex-list">
          ${(g.examples || []).map((ex, ei) => `
            <div class="ex-item">
              <button type="button" class="ibtn" data-src="assets/audio/sentences/${g.id}_${ei + 1}.mp3" data-text="${esc(ex.de)}" title="播放" aria-label="播放">${icon('volume', 15)}</button>
              <div style="flex:1;min-width:0">
                <div class="ex-de">${esc(ex.de)}</div>
                <div class="ex-zh">${esc(ex.zh)}</div>
                <div class="ex-en">${esc(ex.en)}</div>
              </div>
            </div>`).join('')}
        </div>
        <div class="sec-head"><h3>随堂自测</h3></div>
        ${(g.quiz || []).map((q, qi) => `
          <div class="quiz-card gq" data-qi="${qi}">
            <div class="quiz-q">${qi + 1}. ${esc(q.q)}</div>
            <div class="quiz-opts">${q.options.map((o, oi) => `<button type="button" class="quiz-opt" data-opt="${oi}">${String.fromCharCode(65 + oi)}. ${esc(o)}</button>`).join('')}</div>
            <div class="quiz-fb"></div>
          </div>`).join('')}
      </div>
    `;

    root.querySelector('#gBack').addEventListener('click', () => App.navigate('grammar'));
    root.querySelector('#gPrev')?.addEventListener('click', () => App.navigate('grammar', { id: prev.id }));
    root.querySelector('#gNext')?.addEventListener('click', () => App.navigate('grammar', { id: next.id }));
    root.querySelector('#gMaster').addEventListener('click', () => {
      if (mastered.has(g.id)) mastered.delete(g.id);
      else { mastered.add(g.id); App.recordActivity('grammar', { id: g.id, title: g.title }); }
      App.state.progress.grammarMastered = [...mastered];
      App.saveState();
      renderGrammarDetail(root, g, idx, all);
    });
    root.querySelectorAll('.ex-item .ibtn').forEach(btn => btn.addEventListener('click', () => {
      const src = btn.dataset.src, txt = btn.dataset.text;
      window.AudioEngine.playLocal(src, btn).then(ok => {
        if (!ok && !btn.classList.contains('is-playing')) window.AudioEngine.speakFallback(txt, btn);
      });
    }));
    root.querySelectorAll('.gq').forEach(card => {
      const q = g.quiz[parseInt(card.dataset.qi, 10)];
      card.querySelectorAll('.quiz-opt').forEach(btn => btn.addEventListener('click', () => {
        const chosen = parseInt(btn.dataset.opt, 10);
        const opts = card.querySelectorAll('.quiz-opt');
        opts.forEach(o => o.disabled = true);
        opts[q.answer].classList.add('correct');
        if (chosen !== q.answer) btn.classList.add('wrong');
        const fb = card.querySelector('.quiz-fb');
        fb.textContent = (chosen === q.answer ? '✓ 正确 · ' : '✗ 解析 · ') + q.explain;
        fb.classList.add('show');
      }));
    });
  }

  /* ======================================================================
     3. VOCABULARY · 词卡点开详情 + 多选模式 + 首字母/主题/词性
     ====================================================================== */
  function posOf(v) {
    if (v.article) return '名词';
    if (/^sich\s/i.test(v.base || v.de || '')) return '反身动词';
    if (/^(der|die|das)\s/i.test(v.de || '')) return '名词';
    if (/(en|ern|eln)$/.test((v.base || '').toLowerCase()) || /,/.test(v.forms || '')) return '动词';
    if (/(lich|isch|ig|bar|los|voll|sam|reich|ant|ent|iv|al|haft|frei)$/i.test((v.base || '').toLowerCase())) return '形容词/副词';
    return '其他词类';
  }

  window.Views.vocab = function (root) {
    const all = window.DATA_VOCAB || [];
    const st = U.viewState('vocab', { filterLv: 'ALL', filterTopic: 'ALL', filterPos: 'ALL', filterLetter: 'ALL', query: '', page: 1, selectMode: false });
    const pageSize = 48;
    const LETTERS = ['ALL', ...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''), 'Ä', 'Ö', 'Ü'];

    function reviewIds() {
      App.state.progress.vocabReview = App.state.progress.vocabReview || [];
      return App.state.progress.vocabReview;
    }
    function filtered() {
      return all.filter(v => {
        if (st.filterLv !== 'ALL' && v.level !== st.filterLv) return false;
        if (st.filterTopic !== 'ALL' && v.topic !== st.filterTopic) return false;
        if (st.filterPos !== 'ALL' && posOf(v) !== st.filterPos) return false;
        if (st.filterLetter !== 'ALL') {
          const first = (v.base || v.de || '').trim().replace(/^(der|die|das)\s+/i, '').charAt(0).toUpperCase();
          if (first !== st.filterLetter) return false;
        }
        if (st.query) {
          const q = st.query.toLowerCase();
          if (!((v.de || '') + ' ' + (v.zh || '') + ' ' + (v.en || '') + ' ' + (v.ex || '')).toLowerCase().includes(q)) return false;
        }
        return true;
      });
    }

    function playWord(v, btn) {
      const realMap = window.VOCAB_REAL_AUDIO || {};
      const realSrc = realMap[v.id] || realMap[(v.base || '').toLowerCase()];
      const localSrc = `assets/audio/vocab/${v.id}.mp3`;
      const tryLocal = () => window.AudioEngine.playLocal(localSrc, btn).then(ok => {
        if (!ok && !btn?.classList.contains('is-playing')) window.AudioEngine.speakFallback(v.de, btn);
      });
      if (realSrc) window.AudioEngine.playLocal(realSrc, btn).then(ok => { if (!ok) tryLocal(); });
      else tryLocal();
    }

    function openDetail(v) {
      const mastered = new Set(App.state.progress.vocabMastered || []);
      const reviewSet = new Set(reviewIds());
      const ov = document.createElement('div');
      ov.className = 'fc-overlay';
      const renderModal = () => {
        const isRev = reviewSet.has(v.id);
        const isDone = mastered.has(v.id);
        const dx = (window.DICT_EXTRA || {})[v.de] || (window.DICT_EXTRA || {})[v.base] || null;
        const df = (window.DICT_FULL || {})[(v.base || '').toLowerCase()] || (window.DICT_FULL || {})[(v.de || '').toLowerCase()] || null;
        const srsCard = window.SRS ? window.SRS.get(v.id) : null;
        ov.innerHTML = `
          <div class="vd-modal">
            <div class="vd-head">
              <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
                <span class="tier-tag t${U.tierOf(v.level)}">${esc(v.level)}</span>
                <span class="meta-text">${esc(v.topic || '')} · ${esc(posOf(v))}</span>
              </div>
              <div style="display:flex;gap:4px">
                <button type="button" class="ibtn bordered" id="vdPlay" title="播放发音" aria-label="播放发音">${icon('volume', 16)}</button>
                <button type="button" class="ibtn" id="vdClose" title="关闭" aria-label="关闭">${icon('x', 18)}</button>
              </div>
            </div>
            <div class="vd-main">
              <div class="vd-word">${v.article ? `<span class="art">${esc(v.article)}</span> ` : ''}${esc(v.base || v.de)}${v.plural ? `<span class="v-pl">复: ${esc(v.plural)}</span>` : ''}</div>
              <div class="vd-zh">${esc(v.zh || '—')}</div>
              ${v.en ? `<div class="vd-en">${esc(v.en)}</div>` : ''}
            </div>
            ${dx && dx.senses && dx.senses.length ? `<div class="vd-row"><span class="vd-k">义项</span><div class="vd-val">${dx.senses.map(s => `<div style="margin-bottom:4px"><span class="pos-tag">${esc(s.pos)}</span> ${esc(s.zh)}${s.ex ? `<div class="meta-text" style="margin-top:2px">例：${esc(s.ex)} <span style="opacity:.75">${esc(s.exZh || '')}</span></div>` : ''}</div>`).join('')}</div></div>` : ''}
            ${dx && dx.collocations && dx.collocations.length ? `<div class="vd-row"><span class="vd-k">常用搭配</span><div class="vd-val">${dx.collocations.map(c => `<span class="colloc-chip">${esc(c)}</span>`).join('')}</div></div>` : ''}
            ${dx && dx.register ? `<div class="vd-row"><span class="vd-k">语域</span><span class="vd-val">${esc(dx.register)}</span></div>` : ''}
            ${dx && dx.note ? `<div class="vd-row"><span class="vd-k">易错点</span><span class="vd-val">${esc(dx.note)}</span></div>` : ''}
            ${df ? `
              <div class="vd-dict-box">
                <div class="vd-dict-title">专业词典释义 <span class="meta-text">${(df.sources || []).join(' · ')}</span></div>
                <div class="vd-row"><span class="vd-k">词性/性</span><span class="vd-val">${esc([df.pos, df.gen === 'masc' ? '阳性' : df.gen === 'fem' ? '阴性' : df.gen === 'neut' ? '中性' : df.gen].filter(Boolean).join(' · ') || posOf(v))}</span></div>
                ${df.zh_wd ? `<div class="vd-row"><span class="vd-k">维基词典</span><span class="vd-val">${esc(df.zh_wd)}</span></div>` : ''}
                ${df.zh_hd && df.zh_hd.length ? `<div class="vd-row"><span class="vd-k">汉德词典</span><span class="vd-val">${df.zh_hd.map(x => `<span class="colloc-chip">${esc(x)}</span>`).join('')}</span></div>` : ''}
                ${df.en && df.en.length ? `<div class="vd-row"><span class="vd-k">英文释义</span><span class="vd-val">${df.en.map(x => `<span class="colloc-chip">${esc(x)}</span>`).join('')}</span></div>` : ''}
                ${df.ex && df.ex.length && df.ex[0] && df.ex[0][0] ? `<div class="vd-ex"><div class="vd-k" style="margin-bottom:4px">词典例句</div><div class="vd-ex-de">${esc(df.ex[0][0])}</div>${df.ex[0][1] ? `<div class="meta-text">${esc(df.ex[0][1])}</div>` : ''}</div>` : ''}
              </div>` : ''}
            ${!dx && v.article ? `<div class="vd-row"><span class="vd-k">用法要点</span><span class="vd-val">${v.article === 'der' ? '阳性名词' : v.article === 'die' ? '阴性名词' : '中性名词'}，注意背诵时连同冠词与${v.plural && v.plural !== '—' ? '复数形式' : '格变'}一起记忆。</span></div>` : ''}
            ${v.forms ? `<div class="vd-row"><span class="vd-k">变位形式</span><span class="vd-val mono">${esc(v.forms)}</span></div>` : ''}
            ${v.article ? `<div class="vd-row"><span class="vd-k">语法性别</span><span class="vd-val">${v.article === 'der' ? '阳性 (maskulin)' : v.article === 'die' ? '阴性 (feminin)' : '中性 (neutral)'}</span></div>` : ''}
            ${v.plural ? `<div class="vd-row"><span class="vd-k">复数形式</span><span class="vd-val mono">${esc(v.plural)}</span></div>` : ''}
            ${v.ex ? `<div class="vd-ex"><div class="vd-k" style="margin-bottom:4px">例句</div><div class="vd-ex-de">${esc(v.ex)}</div>${v.id && v.hasAudio ? '' : ''}</div>` : ''}
            ${v.source ? `<div class="meta-text" style="margin-top:8px">来源：${esc(v.source)}</div>` : ''}
            <div class="vd-actions">
              <button type="button" class="btn btn-sm ${isDone ? 'btn-primary' : ''}" id="vdMaster">${icon('check', 14)} ${isDone ? '已掌握' : '标记掌握'}</button>
              <button type="button" class="btn btn-sm ${isRev ? 'btn-primary' : ''}" id="vdReview">${icon('star', 14)} ${isRev ? '已在复习本' : '加入复习本'}</button>
              <button type="button" class="btn btn-sm" id="vdPractice">${icon('keyboard', 14)} 练习打字</button>
            </div>
            ${srsCard ? `<div class="meta-text" style="margin-top:8px">SRS 记忆：${srsCard.isNew ? '待首次学习' : `间隔 ${srsCard.interval} 天 · 复习 ${srsCard.reps} 次`}</div>` : ''}
          </div>
        `;
        ov.querySelector('#vdClose').addEventListener('click', close);
        ov.querySelector('#vdPlay').addEventListener('click', e => { e.stopPropagation(); playWord(v, e.currentTarget); });
        ov.querySelector('#vdMaster').addEventListener('click', () => {
          if (mastered.has(v.id)) mastered.delete(v.id); else { mastered.add(v.id); App.recordActivity('vocab', { id: v.id, title: '词汇掌握' }); }
          App.state.progress.vocabMastered = [...mastered];
          App.saveState();
          renderModal();
          draw();
        });
        ov.querySelector('#vdReview').addEventListener('click', () => {
          if (reviewSet.has(v.id)) reviewSet.delete(v.id); else {
            reviewSet.add(v.id);
            if (window.SRS) window.SRS.add(v.id);
          }
          App.state.progress.vocabReview = [...reviewSet];
          App.saveState();
          renderModal();
          draw();
        });
        ov.querySelector('#vdPractice').addEventListener('click', () => {
          close();
          App.navigate('typing', { mode: 'meaning', focusWord: v.de, level: v.level });
        });
      };
      const close = () => { document.removeEventListener('keydown', onKey); ov.remove(); };
      const onKey = e => { if (e.key === 'Escape') close(); };
      document.addEventListener('keydown', onKey);
      ov.addEventListener('click', e => { if (e.target === ov) close(); });
      document.body.appendChild(ov);
      renderModal();
      setTimeout(() => playWord(v, ov.querySelector('#vdPlay')), 160);
    }

    function openFlashcards(list) {
      let deck = U.shuffle(list);
      let pos = 0, flipped = false;
      const ov = document.createElement('div');
      ov.className = 'fc-overlay';
      ov.innerHTML = `
        <div class="fc-box">
          <div class="fc-head">
            <strong style="font-size:0.95rem">复习卡</strong>
            <span id="fcCount" class="meta-text"></span>
            <button type="button" class="ibtn" id="fcClose" title="关闭" aria-label="关闭">${icon('x', 16)}</button>
          </div>
          <div class="fc-face" id="fcFace"></div>
          <div class="fc-ctrl">
            <button type="button" class="ibtn bordered" id="fcPrev" title="上一张" aria-label="上一张">${icon('left', 16)}</button>
            <button type="button" class="ibtn bordered" id="fcPlay" title="播放发音" aria-label="播放发音">${icon('volume', 16)}</button>
            <button type="button" class="ibtn accent" id="fcNext" title="下一张" aria-label="下一张">${icon('right', 16)}</button>
          </div>
        </div>`;
      document.body.appendChild(ov);
      const face = ov.querySelector('#fcFace'), cnt = ov.querySelector('#fcCount');
      const render = () => {
        const v = deck[pos];
        cnt.textContent = `${pos + 1} / ${deck.length}`;
        face.innerHTML = !flipped
          ? `<div class="fc-word">${v.article ? `<span class="art">${esc(v.article)}</span> ` : ''}${esc(v.base || v.de)}</div><span class="meta-text">点卡片翻面</span>`
          : `<div class="fc-zh">${esc(v.zh || '—')}</div>${v.en ? `<div class="v-en">${esc(v.en)}</div>` : ''}${v.ex ? `<div class="fc-ex">${esc(v.ex)}</div>` : ''}`;
      };
      const close = () => { document.removeEventListener('keydown', onKey); ov.remove(); };
      const onKey = e => {
        if (e.key === 'Escape') close();
        else if (e.key === ' ') { e.preventDefault(); flipped = !flipped; render(); }
        else if (e.key === 'ArrowRight') { pos = (pos + 1) % deck.length; flipped = false; render(); }
        else if (e.key === 'ArrowLeft') { pos = (pos - 1 + deck.length) % deck.length; flipped = false; render(); }
      };
      document.addEventListener('keydown', onKey);
      face.addEventListener('click', () => { flipped = !flipped; render(); });
      ov.querySelector('#fcClose').addEventListener('click', close);
      ov.addEventListener('click', e => { if (e.target === ov) close(); });
      ov.querySelector('#fcPrev').addEventListener('click', () => { pos = (pos - 1 + deck.length) % deck.length; flipped = false; render(); });
      ov.querySelector('#fcNext').addEventListener('click', () => { pos = (pos + 1) % deck.length; flipped = false; render(); });
      ov.querySelector('#fcPlay').addEventListener('click', () => playWord(deck[pos]));
      render();
      setTimeout(() => playWord(deck[pos]), 150);
    }

    function draw(restoreFocus) {
      const filterLv = st.filterLv, filterTopic = st.filterTopic, filterPos = st.filterPos, filterLetter = st.filterLetter, query = st.query, selectMode = st.selectMode;
      const activeId = restoreFocus && document.activeElement ? document.activeElement.id : null;
      const selStart = restoreFocus && document.activeElement && 'selectionStart' in document.activeElement ? document.activeElement.selectionStart : null;
      const mastered = new Set(App.state.progress.vocabMastered || []);
      const reviewSet = new Set(reviewIds());
      const list = filtered();
      const totalPages = Math.max(1, Math.ceil(list.length / pageSize));
      if (st.page > totalPages) st.page = totalPages;
      if (st.page < 1) st.page = 1;
      const page = st.page;
      const slice = list.slice((page - 1) * pageSize, page * pageSize);
      const topicPool = all.filter(v => filterLv === 'ALL' || v.level === filterLv);
      const topics = ['ALL', ...new Set(topicPool.map(v => v.topic))].slice(0, 300);

      root.innerHTML = `
        ${pageBar('核心词汇', 'Wortschatz', `
          <button type="button" class="btn btn-sm ${selectMode ? 'btn-primary' : ''}" id="selToggle">${icon('check', 14)} ${selectMode ? '完成' : '多选'}</button>
          <button type="button" class="btn btn-sm" id="reviewOpen">${icon('star', 14)} 复习本${reviewSet.size ? ` (${reviewSet.size})` : ''}</button>
          <button type="button" class="btn btn-sm" id="fcOpen">${icon('card', 14)} 抽认卡</button>
          <button type="button" class="btn btn-sm btn-primary" id="vocabType">${icon('keyboard', 14)} 打字</button>
        `)}

        <div class="letter-bar" role="group" aria-label="首字母">
          ${LETTERS.map(l => `<button type="button" class="letter-btn ${filterLetter === l ? 'active' : ''}" data-letter="${l}">${l === 'ALL' ? '全部' : l}</button>`).join('')}
        </div>

        <div class="filters">
          <div class="seg" role="group">
            ${[['ALL', '全级'], ['A1', 'A1'], ['A2', 'A2'], ['B1', 'B1'], ['B2', 'B2'], ['C1', 'C1']].map(([v, l]) => `<button type="button" class="seg-btn ${filterLv === v ? 'active' : ''}" data-lv="${v}">${l}</button>`).join('')}
          </div>
          <select class="input" id="vTopic" style="min-width:150px;max-width:220px;height:30px">
            ${topics.map(t => `<option value="${esc(t)}" ${t === filterTopic ? 'selected' : ''}>${t === 'ALL' ? '全部主题' : esc(t)}</option>`).join('')}
          </select>
          <select class="input" id="vPos" style="min-width:110px;height:30px">
            ${['ALL', '名词', '动词', '反身动词', '形容词/副词', '其他词类'].map(p => `<option value="${esc(p)}" ${p === filterPos ? 'selected' : ''}>${p === 'ALL' ? '全部词性' : esc(p)}</option>`).join('')}
          </select>
          <input class="input" id="vSearch" placeholder="搜索单词 / 释义..." value="${esc(query)}" style="flex:1;min-width:140px;max-width:220px;height:30px">
          <span class="meta-text" style="margin-left:auto">${list.length} 词</span>
        </div>

        ${selectMode ? `
          <div class="select-bar">
            <span class="meta-text">已选 <strong>${slice.filter(v => reviewSet.has(v.id)).length}</strong> / ${slice.length}</span>
            <span class="spacer"></span>
            <button type="button" class="btn btn-sm" id="selPageAll">全选本页</button>
            <button type="button" class="btn btn-sm" id="selPageClear">取消本页</button>
            <button type="button" class="btn btn-sm" id="selReviewStudy" ${reviewSet.size ? '' : 'disabled'}>${icon('card', 13)} 复习所选 (${reviewSet.size})</button>
            <button type="button" class="btn btn-sm btn-primary" id="selReviewType" ${reviewSet.size ? '' : 'disabled'}>${icon('keyboard', 13)} 打字复习</button>
            <button type="button" class="btn btn-ghost btn-sm" id="selReviewClear" ${reviewSet.size ? '' : 'disabled'}>清空</button>
          </div>` : ''}

        <div class="v-grid">
          ${slice.map(v => {
            const done = mastered.has(v.id);
            const inRev = reviewSet.has(v.id);
            return `
              <article class="v-card ${inRev ? 'selected' : ''} ${selectMode ? 'selecting' : ''}" data-vid="${esc(v.id)}">
                <div class="v-top">
                  ${selectMode ? `<button type="button" class="v-sel ${inRev ? 'on' : ''}" data-sel="${esc(v.id)}" title="${inRev ? '移出复习' : '加入复习'}" aria-label="选择">${inRev ? icon('check', 13) : ''}</button>` : ''}
                  <div class="v-word">${v.article ? `<span class="art">${esc(v.article)}</span> ` : ''}${esc(v.base || v.de)}${v.plural ? `<span class="v-pl">复: ${esc(v.plural)}</span>` : ''}</div>
                  <span class="tier-tag t${U.tierOf(v.level)}">${esc(v.level)}</span>
                </div>
                ${v.forms ? `<div class="meta-text" style="font-family:var(--font-mono);font-size:.68rem">${esc(v.forms)}</div>` : ''}
                <div class="v-zh">${esc(v.zh || '—')}</div>
                ${v.en ? `<div class="v-en">${esc(v.en)}</div>` : ''}
                ${v.ex ? `<div class="v-ex">${esc(v.ex)}</div>` : ''}
                <div class="v-actions">
                  <button type="button" class="ibtn v-play" data-id="${esc(v.id)}" title="播放发音" aria-label="播放发音">${icon('volume', 15)}</button>
                  <button type="button" class="ibtn v-practice" data-id="${esc(v.id)}" title="练习打字" aria-label="练习打字">${icon('keyboard', 15)}</button>
                  <span class="spacer"></span>
                  ${inRev ? `<span class="v-rev-dot" title="已在复习本">${icon('star', 13)}</span>` : ''}
                  <button type="button" class="ibtn ${done ? 'accent' : ''} v-master" data-id="${esc(v.id)}" title="${done ? '取消掌握' : '标记掌握'}" aria-label="掌握">${icon('check', 15)}</button>
                </div>
              </article>`;
          }).join('') || `<div class="panel panel-pad meta-text" style="grid-column:1/-1">无匹配词汇</div>`}
        </div>

        ${totalPages > 1 ? `
          <div class="pager">
            <button type="button" class="ibtn bordered" id="vPrev" ${page <= 1 ? 'disabled' : ''} data-tip="上一页" aria-label="上一页">${icon('left', 15)}</button>
            <span>${page} / ${totalPages}</span>
            <button type="button" class="ibtn bordered" id="vNext" ${page >= totalPages ? 'disabled' : ''} data-tip="下一页" aria-label="下一页">${icon('right', 15)}</button>
          </div>` : ''}
      `;

      const byId = new Map(all.map(v => [v.id, v]));
      const persistSelection = () => { App.state.progress.vocabReview = [...reviewSet]; App.saveState(); };

      root.querySelectorAll('[data-letter]').forEach(b => b.addEventListener('click', () => { st.filterLetter = b.dataset.letter; st.page = 1; draw(); }));
      root.querySelectorAll('[data-lv]').forEach(b => b.addEventListener('click', () => { st.filterLv = b.dataset.lv; st.filterTopic = 'ALL'; st.page = 1; draw(); }));
      root.querySelector('#vTopic')?.addEventListener('change', e => { st.filterTopic = e.target.value; st.page = 1; draw(); });
      root.querySelector('#vPos')?.addEventListener('change', e => { st.filterPos = e.target.value; st.page = 1; draw(); });
      root.querySelector('#vSearch')?.addEventListener('input', e => {
        st.query = e.target.value; st.page = 1; draw(true);
        const n = root.querySelector('#vSearch');
        if (n) { n.focus(); if (n.setSelectionRange) n.setSelectionRange(n.value.length, n.value.length); }
      });
      root.querySelector('#vPrev')?.addEventListener('click', () => { st.page--; draw(); window.scrollTo({ top: 0, behavior: 'instant' }); });
      root.querySelector('#vNext')?.addEventListener('click', () => { st.page++; draw(); window.scrollTo({ top: 0, behavior: 'instant' }); });

      root.querySelector('#selToggle')?.addEventListener('click', () => { st.selectMode = !st.selectMode; draw(); });
      root.querySelectorAll('[data-sel]').forEach(b => b.addEventListener('click', e => {
        e.stopPropagation();
        const id = b.dataset.sel;
        if (reviewSet.has(id)) reviewSet.delete(id); else reviewSet.add(id);
        persistSelection();
        draw();
      }));
      root.querySelector('#selPageAll')?.addEventListener('click', () => { slice.forEach(v => reviewSet.add(v.id)); persistSelection(); draw(); });
      root.querySelector('#selPageClear')?.addEventListener('click', () => { slice.forEach(v => reviewSet.delete(v.id)); persistSelection(); draw(); });
      root.querySelector('#selReviewClear')?.addEventListener('click', () => { reviewSet.clear(); persistSelection(); draw(); });
      root.querySelector('#selReviewStudy')?.addEventListener('click', () => {
        const sel = all.filter(v => reviewSet.has(v.id));
        if (sel.length) openFlashcards(sel);
      });
      root.querySelector('#selReviewType')?.addEventListener('click', () => App.navigate('typing', { mode: 'review' }));

      // Card interactions
      root.querySelectorAll('.v-card').forEach(card => {
        card.addEventListener('click', e => {
          const btn = e.target.closest('button');
          if (btn) return;
          const v = byId.get(card.dataset.vid);
          if (!v) return;
          if (selectMode) {
            if (reviewSet.has(v.id)) reviewSet.delete(v.id); else reviewSet.add(v.id);
            persistSelection();
            draw();
          } else {
            openDetail(v);
          }
        });
      });
      root.querySelectorAll('.v-play').forEach(b => b.addEventListener('click', e => {
        e.stopPropagation();
        const v = byId.get(b.dataset.id); if (v) playWord(v, b);
      }));
      root.querySelectorAll('.v-practice').forEach(b => b.addEventListener('click', e => {
        e.stopPropagation();
        const v = byId.get(b.dataset.id);
        if (v) App.navigate('typing', { mode: 'meaning', focusWord: v.de, level: v.level });
      }));
      root.querySelectorAll('.v-master').forEach(b => b.addEventListener('click', e => {
        e.stopPropagation();
        const id = b.dataset.id;
        if (mastered.has(id)) mastered.delete(id); else { mastered.add(id); App.recordActivity('vocab', { id, title: '词汇掌握' }); }
        App.state.progress.vocabMastered = [...mastered];
        App.saveState();
        draw();
      }));

      root.querySelector('#vocabType')?.addEventListener('click', () => App.navigate('typing', { mode: 'meaning' }));
      root.querySelector('#fcOpen')?.addEventListener('click', () => {
        const sel = all.filter(v => reviewSet.has(v.id));
        const deck = sel.length ? sel : list;
        if (deck.length) openFlashcards(deck);
      });
      root.querySelector('#reviewOpen')?.addEventListener('click', () => {
        st.selectMode = true;
        if (reviewSet.size) draw();
        else window.toast('复习本为空：点击「多选」添加词卡');
      });
    }
    draw();
  };

  /* ======================================================================
     4. READING · 清爽杂志式阅读布局
     ====================================================================== */
  window.Views.reading = function (root, params) {
    const all = window.DATA_READING || [];
    const st = U.viewState('reading', { filterLv: 'ALL', activeId: all[0]?.id, showZh: false, sideScroll: 0 });
    if (params && params.id && all.find(r => r.id === params.id)) { st.activeId = params.id; st.showZh = false; st.sideScroll = 0; }

    function draw() {
      if (window.AudioEngine) window.AudioEngine.stopCurrent();
      closeWordPop();
      const filterLv = st.filterLv, showZh = st.showZh;
      const list = all.filter(r => filterLv === 'ALL' || U.matchTier(r.level, filterLv === '1' ? 'L1' : filterLv === '2' ? 'L2' : filterLv === '3' ? 'L3' : 'L4'));
      if (!list.find(r => r.id === st.activeId)) st.activeId = list[0]?.id;
      const a = all.find(r => r.id === st.activeId) || all[0];
      const doneSet = new Set(App.state.progress.readingDone || []);
      const isDone = doneSet.has(a.id);
      const hasZh = (a.zhParagraphs || []).length > 0;
      const hasAudio = !!a.audio;
      const hasGlossary = (a.glossary || []).length > 0;
      const hasQuestions = (a.questions || []).length > 0;

      const timing = (window.DATA_READING_TIMING || {})[a.id] || null;
      const TOKEN_RE = /[\p{L}\p{N}]+(?:[-'’][\p{L}\p{N}]+)*/gu;

      // Render paragraphs as word-level spans so audio playback can mark the exact word being read.
      let wordBase = 0;
      const renderPara = (txt, pIdx) => {
        const ranges = [];
        (a.glossary || []).forEach(g => {
          const term = (g.de || '').replace(/^(der|die|das)\s+/i, '').trim();
          if (!term) return;
          const pat = term.split(/\s+/).map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('\\s+');
          let re;
          try { re = new RegExp(pat, 'gi'); } catch (e) { return; }
          let m, guard = 0;
          while ((m = re.exec(txt)) && guard++ < 300) {
            if (!m[0].length) { re.lastIndex++; continue; }
            ranges.push({ s: m.index, e: m.index + m[0].length, g });
          }
        });
        let out = '', last = 0, wi = wordBase;
        TOKEN_RE.lastIndex = 0;
        let m;
        while ((m = TOKEN_RE.exec(txt))) {
          if (m.index > last) out += esc(txt.slice(last, m.index));
          const s = m.index, e = s + m[0].length;
          const hit = ranges.find(r => s < r.e && e > r.s);
          const cls = 'rt-w' + (hit ? ' gloss' : '');
          const tip = hit ? ` title="${esc(hit.g.de + '：' + hit.g.zh + (hit.g.en ? ' · ' + hit.g.en : ''))}"` : '';
          out += `<span class="${cls}" data-w="${wi++}"${tip}>${esc(m[0])}</span>`;
          last = e;
        }
        if (last < txt.length) out += esc(txt.slice(last));
        const start = wordBase;
        wordBase = wi;
        return `<p data-p="${pIdx}" lang="de"${wi > start ? ` data-ws="${start}" data-we="${wi - 1}"` : ''}>${out}</p>`;
      };

      root.innerHTML = `
        <div class="page-bar">
          <h2 class="page-title">分级阅读<small>Leseverstehen</small></h2>
          <div class="page-tools">
            <div class="seg" role="group">
              ${[['ALL', '全部'], ['1', 'L1'], ['2', 'L2'], ['3', 'L3'], ['4', 'L4']].map(([v, l]) => `<button type="button" class="seg-btn ${filterLv === v ? 'active' : ''}" data-lv="${v}">${l}</button>`).join('')}
            </div>
          </div>
        </div>
        <div class="ls-layout">
          <aside class="ls-side">
            ${list.map(r => `
              <button type="button" class="ls-item ${r.id === a.id ? 'active' : ''}" data-rid="${r.id}">
                <div class="ls-item-top"><span class="tier-tag t${U.tierOf(r.level)}">${esc(r.level)}</span><span>${esc(r.category)}</span></div>
                <h4>${esc(r.title)}</h4>
                <p>${esc(r.titleZh)}</p>
              </button>`).join('')}
          </aside>

          <article class="panel ls-reader">
            <div class="ls-reader-head">
              <span class="tier-tag t${U.tierOf(a.level)}">${esc(a.level)}</span>
              <span class="meta-text">${esc(a.category)}</span>
              ${a.authentic ? '<span class="g-done-tag">原版真实素材</span>' : ''}
              <span style="flex:1"></span>
              ${hasZh ? `<button type="button" class="ibtn bordered" id="rZh" data-tip="${showZh ? '隐藏译文' : '显示译文'}" aria-label="译文">${icon(showZh ? 'eyeOff' : 'eye', 15)}</button>` : ''}
              <button type="button" class="ibtn ${isDone ? 'accent' : 'bordered'}" id="rDone" data-tip="${isDone ? '已完成' : '标记完成'}" aria-label="完成">${icon('check', 15)}</button>
            </div>
            <h3 class="ls-title">${esc(a.title)}</h3>
            <div class="ls-sub">${esc(a.titleZh)}${a.enSubtitle ? ' · <em>' + esc(a.enSubtitle) + '</em>' : ''}</div>
            ${a.source ? `<div class="meta-text" style="margin-bottom:10px">来源：${esc(a.source)}</div>` : ''}

            ${hasAudio ? `<div class="audio-bar">
              <button type="button" class="audio-play" id="rPlay" title="播放全文" aria-label="播放全文">${icon('play', 15)}</button>
              <div class="audio-info"><div class="audio-title">全文朗读</div><div class="audio-sub">${esc(a.source)}${timing ? ' · 点击正文单词可从该处朗读' : ''}</div></div>
              <div class="seg">
                ${[0.75, 1, 1.25].map(r => `<button type="button" class="seg-btn r-rate ${window.AudioEngine.getRate() === r ? 'active' : ''}" data-rate="${r}">${r}x</button>`).join('')}
              </div>
            </div>` : ''}

            <div class="de-text${timing ? ' has-sync' : ''}" lang="de">${a.paragraphs.map((p, pi) => renderPara(p, pi)).join('')}</div>
            ${(showZh && hasZh) ? `<div class="zh-block">${a.zhParagraphs.map(p => `<p>${esc(p)}</p>`).join('')}</div>` : ''}

            ${hasGlossary ? `<div class="chips" style="margin:10px 0 14px">
              ${(a.glossary || []).map(g => `<button type="button" class="note-chip" data-say="${esc(g.de)}"><strong>${esc(g.de)}</strong> ${esc(g.zh)}</button>`).join('')}
            </div>` : ''}

            ${hasQuestions ? `<div class="sec-head"><h3>理解题</h3></div>
            ${(a.questions || []).map((q, qi) => `
              <div class="quiz-card reading-q" data-qi="${qi}">
                <div class="quiz-q">${qi + 1}. ${esc(q.q)}</div>
                <div class="quiz-opts">${q.options.map((o, oi) => `<button type="button" class="quiz-opt" data-opt="${oi}">${String.fromCharCode(65 + oi)}. ${esc(o)}</button>`).join('')}</div>
                <div class="quiz-fb"></div>
              </div>`).join('')}` : ''}
          </article>
        </div>
      `;

      root.querySelectorAll('[data-lv]').forEach(b => b.addEventListener('click', () => { st.filterLv = b.dataset.lv; st.sideScroll = 0; draw(); }));
      root.querySelectorAll('[data-rid]').forEach(b => b.addEventListener('click', () => { st.activeId = b.dataset.rid; st.showZh = false; draw(); window.scrollTo({ top: 0, behavior: 'instant' }); }));
      root.querySelector('#rZh')?.addEventListener('click', () => { st.showZh = !st.showZh; draw(); });
      const sideEl = root.querySelector('.ls-side');
      if (sideEl) {
        sideEl.scrollTop = st.sideScroll || 0;
        sideEl.addEventListener('scroll', () => { st.sideScroll = sideEl.scrollTop; }, { passive: true });
      }

      const playBtn = root.querySelector('#rPlay');
      const deBox = root.querySelector('.de-text');
      const wordEls = deBox ? [...deBox.querySelectorAll('.rt-w')] : [];
      const normWord = s => s.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '').replace(/ß/g, 'ss');
      const tToEl = [];
      const elToT = new Array(wordEls.length).fill(-1);
      if (timing && wordEls.length) {
        const tNorm = timing.map(w => normWord(w[2] || ''));
        const tokNorm = wordEls.map(el => normWord(el.textContent || ''));
        let ti = 0, ei = 0;
        while (ti < tNorm.length && ei < tokNorm.length) {
          const b = tNorm[ti];
          if (!b) { tToEl[ti] = -1; ti++; continue; }
          if (tokNorm[ei] === b) { tToEl[ti] = ei; ti++; ei++; continue; }
          let found = -1;
          for (let k = ei + 1; k < Math.min(tokNorm.length, ei + 5); k++) {
            if (tokNorm[k] === b) { found = k; break; }
          }
          if (found > ei) { tToEl[ti] = found; ei = found + 1; ti++; continue; }
          // TTS may merge consecutive short words into one boundary ("Frau Bauer" -> "Fraubauer"); match 1-4 tokens.
          let acc = tokNorm[ei] || '', mergedEnd = -1;
          for (let k = ei + 1; k < Math.min(tokNorm.length, ei + 4); k++) {
            acc += tokNorm[k];
            if (acc === b) { mergedEnd = k; break; }
            if (acc.length >= b.length) break;
          }
          if (mergedEnd > ei) { tToEl[ti] = ei; ei = mergedEnd + 1; ti++; continue; }
          tToEl[ti] = -1;
          ti++;
        }
        while (ti < tNorm.length) { tToEl[ti] = -1; ti++; }
        tToEl.forEach((elIdx, tIdx) => { if (elIdx >= 0 && elToT[elIdx] < 0) elToT[elIdx] = tIdx; });
      }

      let session = 0;
      let curTi = -2, curEl = null, curPara = null;
      const clearSpeak = () => {
        if (curEl) curEl.classList.remove('is-speaking');
        if (curPara) curPara.classList.remove('is-speaking-p');
        curEl = null; curPara = null; curTi = -2;
      };
      const setWord = (ti) => {
        if (ti === curTi) return;
        curTi = ti;
        if (curEl) curEl.classList.remove('is-speaking');
        const ei = (ti >= 0 && ti < tToEl.length) ? tToEl[ti] : -1;
        curEl = ei >= 0 ? wordEls[ei] : null;
        if (curEl) {
          curEl.classList.add('is-speaking');
          const p = curEl.closest('p');
          if (p && p !== curPara) {
            if (curPara) curPara.classList.remove('is-speaking-p');
            curPara = p;
            curPara.classList.add('is-speaking-p');
          }
          const r = curEl.getBoundingClientRect();
          if (r.top < 96 || r.bottom > window.innerHeight - 96) {
            curEl.scrollIntoView({ block: 'center', behavior: 'smooth' });
          }
        } else if (curPara) {
          curPara.classList.remove('is-speaking-p');
          curPara = null;
        }
      };
      const onTime = (sec) => {
        if (!timing || !timing.length) return;
        const ms = sec * 1000;
        let lo = 0, hi = timing.length - 1, idx = -1;
        while (lo <= hi) {
          const mid = (lo + hi) >> 1;
          if (timing[mid][0] <= ms) { idx = mid; lo = mid + 1; } else { hi = mid - 1; }
        }
        setWord(idx);
      };

      const startReadingAudio = (startAt) => {
        if (!playBtn) return;
        const wasPlaying = playBtn.classList.contains('is-playing');
        if (startAt != null) window.AudioEngine.stopCurrent();
        clearSpeak();
        const my = ++session;
        const opts = {
          onTime: (t) => { if (my === session) onTime(t); },
          onStop: () => { if (my === session) clearSpeak(); }
        };
        if (startAt != null && startAt > 0) { opts.startAt = startAt; opts.restart = true; }
        window.AudioEngine.playLocal(a.audio, playBtn, opts).then(ok => {
          if (my !== session) return;
          clearSpeak();
          if (!ok && startAt == null && !wasPlaying && !playBtn.classList.contains('is-playing')) {
            window.AudioEngine.speakFallback(a.paragraphs.join(' '), playBtn);
          }
        });
      };
      playBtn?.addEventListener('click', () => startReadingAudio(null));
      deBox?.addEventListener('click', ev => {
        const w = ev.target.closest('.rt-w');
        if (!w) return;
        ev.stopPropagation();
        let onRead = null;
        if (timing) {
          const ei = parseInt(w.dataset.w, 10);
          const ti = elToT[ei];
          if (ti != null && ti >= 0) onRead = () => startReadingAudio(timing[ti][0] / 1000);
        }
        showWordPop(w, w.textContent || '', { onReadFromHere: onRead });
      });
      root.querySelectorAll('.r-rate').forEach(b => b.addEventListener('click', () => {
        window.AudioEngine.setRate(parseFloat(b.dataset.rate));
        root.querySelectorAll('.r-rate').forEach(x => x.classList.toggle('active', x === b));
      }));
      root.querySelector('#rDone').addEventListener('click', () => {
        if (!doneSet.has(a.id)) {
          doneSet.add(a.id);
          App.state.progress.readingDone = [...doneSet];
          App.recordActivity('reading', { id: a.id, title: a.titleZh });
          App.saveState();
          window.toast('已完成 · ' + a.titleZh);
          draw();
        }
      });
      root.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', () => window.AudioEngine.speakFallback(b.dataset.say)));
      root.querySelectorAll('.reading-q').forEach(card => {
        const q = a.questions[parseInt(card.dataset.qi, 10)];
        card.querySelectorAll('.quiz-opt').forEach(btn => btn.addEventListener('click', () => {
          const chosen = parseInt(btn.dataset.opt, 10);
          const opts = card.querySelectorAll('.quiz-opt');
          opts.forEach(o => o.disabled = true);
          opts[q.answer].classList.add('correct');
          if (chosen !== q.answer) btn.classList.add('wrong');
          const fb = card.querySelector('.quiz-fb');
          fb.textContent = (chosen === q.answer ? '✓ 正确 · ' : '✗ 解析 · ') + q.explain;
          fb.classList.add('show');
        }));
      });
    }
    draw();
  };

  /* ======================================================================
     5. LISTENING · 清爽专业听力布局
     ====================================================================== */
  window.Views.listening = function (root, params) {
    const all = window.DATA_LISTENING || [];
    const st = U.viewState('listening', { filterLv: 'ALL', activeId: all[0]?.id, showText: false, showZh: false, sideScroll: 0 });
    if (params && params.id && all.find(l => l.id === params.id)) { st.activeId = params.id; st.showText = false; st.showZh = false; st.sideScroll = 0; }

    function draw() {
      const filterLv = st.filterLv, showText = st.showText, showZh = st.showZh;
      closeWordPop();
      const list = all.filter(l => filterLv === 'ALL' || U.matchTier(l.level, filterLv === '1' ? 'L1' : filterLv === '2' ? 'L2' : filterLv === '3' ? 'L3' : 'L4'));
      if (!list.find(l => l.id === st.activeId)) st.activeId = list[0]?.id;
      const item = all.find(l => l.id === st.activeId) || all[0];
      const doneSet = new Set(App.state.progress.listeningDone || []);
      const isDone = doneSet.has(item.id);
      const hasZh = !!(item.zh || item.en);
      const hasVocab = (item.vocab || []).length > 0;
      const hasQuestions = (item.questions || []).length > 0;

      root.innerHTML = `
        <div class="page-bar">
          <h2 class="page-title">听力训练<small>Hörverstehen</small></h2>
          <div class="page-tools">
            <div class="seg" role="group">
              ${[['ALL', '全部'], ['1', 'L1'], ['2', 'L2'], ['3', 'L3'], ['4', 'L4']].map(([v, l]) => `<button type="button" class="seg-btn ${filterLv === v ? 'active' : ''}" data-lv="${v}">${l}</button>`).join('')}
            </div>
          </div>
        </div>
        <div class="ls-layout">
          <aside class="ls-side">
            ${list.map(l => `
              <button type="button" class="ls-item ${l.id === item.id ? 'active' : ''}" data-lid="${l.id}">
                <div class="ls-item-top"><span class="tier-tag t${U.tierOf(l.level)}">${esc(l.level)}</span><span>${esc(l.category)}</span></div>
                <h4>${esc(l.title)}</h4>
                <p>${esc(l.titleZh)}</p>
              </button>`).join('')}
          </aside>

          <article class="panel ls-reader">
            <div class="ls-reader-head">
              <span class="tier-tag t${U.tierOf(item.level)}">${esc(item.level)}</span>
              <span class="meta-text">${esc(item.category)}</span>
              ${item.authentic ? '<span class="g-done-tag">官方原声</span>' : ''}
              <span style="flex:1"></span>
              <button type="button" class="ibtn bordered" id="lTr" data-tip="${showText ? '隐藏原文' : '显示原文'}" aria-label="原文">${icon(showText ? 'eyeOff' : 'fileText', 15)}</button>
              ${hasZh ? `<button type="button" class="ibtn bordered" id="lZh" data-tip="${showZh ? '隐藏译文' : '显示译文'}" aria-label="译文">${icon('eye', 15)}</button>` : ''}
              <button type="button" class="ibtn ${isDone ? 'accent' : 'bordered'}" id="lDone" data-tip="${isDone ? '已完成' : '标记完成'}" aria-label="完成">${icon('check', 15)}</button>
            </div>
            <h3 class="ls-title">${esc(item.title)}</h3>
            <div class="ls-sub">${esc(item.titleZh)}${item.enTitle ? ' · <em>' + esc(item.enTitle) + '</em>' : ''}</div>
            ${item.source ? `<div class="meta-text" style="margin-bottom:8px">来源：${esc(item.source)}</div>` : ''}

            ${item.audio ? `<div class="audio-bar">
              <button type="button" class="audio-play" id="lPlay" title="播放" aria-label="播放">${icon('play', 15)}</button>
              <div class="audio-info"><div class="audio-title">${esc(item.title)}</div><div class="audio-sub">${esc(item.category)}</div></div>
              <button type="button" class="ibtn bordered" id="lReplay" data-tip="重播" aria-label="重播">${icon('replay', 15)}</button>
              <div class="seg">
                ${[0.75, 1, 1.25, 1.5].map(r => `<button type="button" class="seg-btn l-rate ${window.AudioEngine.getRate() === r ? 'active' : ''}" data-rate="${r}">${r}x</button>`).join('')}
              </div>
            </div>` : ''}

            <div class="transcript ${showText ? '' : 'blurred'}" id="lScript">${renderLinkedWords(item.transcript)}</div>
            ${(showZh && hasZh) ? `<div class="zh-block">${item.zh ? `<p><strong>译文</strong> ${esc(item.zh)}</p>` : ''}${item.en ? `<p style="font-style:italic;opacity:.75"><strong>EN</strong> ${esc(item.en)}</p>` : ''}</div>` : ''}

            ${hasVocab ? `<div class="chips" style="margin:10px 0 14px">
              ${(item.vocab || []).map(v => `<button type="button" class="note-chip" data-say="${esc(v.de)}"><strong>${esc(v.de)}</strong> ${esc(v.zh)}</button>`).join('')}
            </div>` : ''}

            ${hasQuestions ? `<div class="sec-head"><h3>理解题</h3></div>
            ${(item.questions || []).map((q, qi) => `
              <div class="quiz-card listen-q" data-qi="${qi}">
                <div class="quiz-q">${qi + 1}. ${esc(q.q)}</div>
                <div class="quiz-opts">${q.options.map((o, oi) => `<button type="button" class="quiz-opt" data-opt="${oi}">${String.fromCharCode(65 + oi)}. ${esc(o)}</button>`).join('')}</div>
                <div class="quiz-fb"></div>
              </div>`).join('')}` : ''}
          </article>
        </div>
      `;

      root.querySelectorAll('[data-lv]').forEach(b => b.addEventListener('click', () => { st.filterLv = b.dataset.lv; st.sideScroll = 0; draw(); }));
      root.querySelectorAll('[data-lid]').forEach(b => b.addEventListener('click', () => { st.activeId = b.dataset.lid; st.showText = false; st.showZh = false; draw(); window.scrollTo({ top: 0, behavior: 'instant' }); }));
      root.querySelector('#lTr').addEventListener('click', () => { st.showText = !st.showText; draw(); });
      root.querySelector('#lZh')?.addEventListener('click', () => { st.showZh = !st.showZh; draw(); });
      root.querySelector('#lScript').addEventListener('click', ev => {
        if (!st.showText) { st.showText = true; draw(); return; }
        const w = ev.target.closest('.lk-w');
        if (w) { ev.stopPropagation(); showWordPop(w, w.textContent || ''); }
      });
      const sideEl = root.querySelector('.ls-side');
      if (sideEl) {
        sideEl.scrollTop = st.sideScroll || 0;
        sideEl.addEventListener('scroll', () => { st.sideScroll = sideEl.scrollTop; }, { passive: true });
      }

      const playBtn = root.querySelector('#lPlay');
      const doPlay = () => playBtn && window.AudioEngine.playLocal(item.audio, playBtn).then(ok => {
        if (!ok && !playBtn.classList.contains('is-playing')) window.AudioEngine.speakFallback(item.transcript, playBtn);
      });
      playBtn?.addEventListener('click', doPlay);
      root.querySelector('#lReplay')?.addEventListener('click', doPlay);
      root.querySelectorAll('.l-rate').forEach(b => b.addEventListener('click', () => {
        window.AudioEngine.setRate(parseFloat(b.dataset.rate));
        root.querySelectorAll('.l-rate').forEach(x => x.classList.toggle('active', x === b));
      }));
      root.querySelector('#lDone').addEventListener('click', () => {
        if (!doneSet.has(item.id)) {
          doneSet.add(item.id);
          App.state.progress.listeningDone = [...doneSet];
          App.recordActivity('listening', { id: item.id, title: item.title });
          App.saveState();
          window.toast('已完成 · ' + item.titleZh);
          draw();
        }
      });
      root.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', () => window.AudioEngine.speakFallback(b.dataset.say)));
      root.querySelectorAll('.listen-q').forEach(card => {
        const q = item.questions[parseInt(card.dataset.qi, 10)];
        card.querySelectorAll('.quiz-opt').forEach(btn => btn.addEventListener('click', () => {
          const chosen = parseInt(btn.dataset.opt, 10);
          const opts = card.querySelectorAll('.quiz-opt');
          opts.forEach(o => o.disabled = true);
          opts[q.answer].classList.add('correct');
          if (chosen !== q.answer) btn.classList.add('wrong');
          const fb = card.querySelector('.quiz-fb');
          fb.textContent = (chosen === q.answer ? '✓ 正确 · ' : '✗ 解析 · ') + q.explain;
          fb.classList.add('show');
        }));
      });
    }
    draw();
  };
})();
