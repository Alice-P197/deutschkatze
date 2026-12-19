/* ==========================================================================
   Views: Speaking (跟读录音与自评) · Writing (写作诊断) · Report (学习报告/导入导出)
   ========================================================================== */
(function () {
  const U = window.Utils;
  const App = new Proxy({}, { get(_, p) { return window.App[p]; } });
  const icon = U.icon;
  const esc = U.escapeHtml;

  function pageBar(title, italic, toolsHtml) {
    return `<div class="page-bar"><h2 class="page-title">${esc(title)}${italic ? `<small>${esc(italic)}</small>` : ''}</h2><div class="page-tools">${toolsHtml || ''}</div></div>`;
  }

  /* ======================================================================
     1. SPEAKING · 跟读/口语输出与录音自评
     ====================================================================== */
  const SPEAK_SET = [
    { id: 'sp01', lv: 'A1', de: 'Guten Morgen! Wie geht es Ihnen?', zh: '早上好！您好吗？', audio: 'assets/audio/speaking/sp01.mp3', tip: '注意 Guten Morgen 中元音的平稳与句尾降调。' },
    { id: 'sp02', lv: 'A1', de: 'Ich heiße Anna und komme aus China.', zh: '我叫安娜，来自中国。', audio: 'assets/audio/speaking/sp02.mp3', tip: 'heißen 中 ei 读 [aɪ̯]，ch 读 [ç]。' },
    { id: 'sp03', lv: 'A1', de: 'Der Tisch ist neu, die Lampe ist alt und das Fenster ist groß.', zh: '桌子是新的，台灯是旧的，窗户很大。', audio: 'assets/audio/speaking/sp03.mp3', tip: '注意 der/die/das 的清晰区分。' },
    { id: 'sp04', lv: 'A1', de: 'Am Montag stehe ich immer um sieben Uhr auf.', zh: '周一我总是七点起床。', audio: 'assets/audio/speaking/sp04.mp3', tip: '可分动词前缀 auf 在句尾重读。' },
    { id: 'sp05', lv: 'A2', de: 'Gestern habe ich einen Film gesehen.', zh: '昨天我看了一部电影。', audio: 'assets/audio/speaking/sp05.mp3', tip: 'gesehen 第二音节重读，长音 e 要到位。' },
    { id: 'sp06', lv: 'A2', de: 'Kannst du mir bitte helfen?', zh: '你能帮我一下吗？', audio: 'assets/audio/speaking/sp06.mp3', tip: 'helfen 中 h 送气，词尾 -en 轻读。' },
    { id: 'sp07', lv: 'B1', de: 'Ich lerne Deutsch, weil ich in Deutschland studieren möchte.', zh: '我学德语，因为我想去德国读书。', audio: 'assets/audio/speaking/sp07.mp3', tip: 'weil 从句尾位动词 möchte 降调收尾。' },
    { id: 'sp08', lv: 'B1', de: 'In Deutschland wird viel Bier getrunken.', zh: '在德国人们喝很多啤酒。', audio: 'assets/audio/speaking/sp08.mp3', tip: 'getrunken 中 tr 送气、词尾 -en 轻读。' },
    { id: 'sp09', lv: 'B2', de: 'Die ständig steigenden Lebenshaltungskosten belasten viele Familien.', zh: '持续攀升的生活成本让许多家庭不堪重负。', audio: 'assets/audio/speaking/sp09.mp3', tip: '长名词短语要划分意群，steigenden 的 st 读 [ʃt]。' },
    { id: 'sp10', lv: 'B2', de: 'Das Problem lässt sich leicht lösen.', zh: '这个问题很容易解决。', audio: 'assets/audio/speaking/sp10.mp3', tip: 'lösen 中 ö 先发 e 再圆唇。' },
    { id: 'sp11', lv: 'C1', de: 'Streng genommen erfüllt der Entwurf nicht alle Anforderungen der Ausschreibung.', zh: '严格来说，这份方案并未满足招标的所有要求。', audio: 'assets/audio/speaking/sp11.mp3', tip: '注意 erfüllt 中 ü 的圆唇与词尾 t 清音。' },
    { id: 'sp12', lv: 'C1', de: 'Je intensiver man eine Sprache nutzt, desto schneller vergisst man sie nicht.', zh: '一门语言用得越频繁，就越不容易忘记。', audio: 'assets/audio/speaking/sp12.mp3', tip: 'desto 后比较级需重读，注意语速与停顿。' }
  ];

  window.Views.speaking = function (root) {
    const st = U.viewState('speaking', { filterLv: 'ALL', activeId: SPEAK_SET[0].id, sideScroll: 0 });
    let recorder = null, recording = false, recordedUrl = null, recTimer = null, recSec = 0;
    let recTimerEl = null;

    function stopRec(clean) {
      if (recorder && recorder.state !== 'inactive') {
        try { recorder.stop(); } catch (e) {}
      }
      recorder = null; recording = false;
      if (recTimer) { clearInterval(recTimer); recTimer = null; }
      if (clean) recordedUrl = null;
    }
    App._cleanup = () => stopRec(true);

    function draw() {
      const list = SPEAK_SET.filter(s => st.filterLv === 'ALL' || U.matchTier(s.lv, st.filterLv === '1' ? 'L1' : st.filterLv === '2' ? 'L2' : st.filterLv === '3' ? 'L3' : 'L4'));
      if (!list.find(s => s.id === st.activeId)) st.activeId = list[0]?.id;
      const item = SPEAK_SET.find(s => s.id === st.activeId) || SPEAK_SET[0];
      const p = App.state.progress;
      const spDone = new Set(p.speakingDone || []);
      const isDone = spDone.has(item.id);

      root.innerHTML = `
        ${pageBar('跟读练习', 'Sprechen & Schattenlesen', `
          <div class="seg" role="group">
            ${[['ALL', '全部'], ['1', 'L1'], ['2', 'L2'], ['3', 'L3'], ['4', 'L4']].map(([v, l]) => `<button type="button" class="seg-btn ${st.filterLv === v ? 'active' : ''}" data-lv="${v}">${l}</button>`).join('')}
          </div>
        `)}
        <div class="ls-layout">
          <aside class="ls-side">
            ${list.map(s => `
              <button type="button" class="ls-item ${s.id === item.id ? 'active' : ''}" data-sid="${s.id}">
                <div class="ls-item-top"><span class="tier-tag t${U.tierOf(s.lv)}">${esc(s.lv)}</span><span>跟读句</span>${spDone.has(s.id) ? '<span style="color:var(--ok)">✓</span>' : ''}</div>
                <h4>${esc(s.de.slice(0, 42))}${s.de.length > 42 ? '…' : ''}</h4>
                <p>${esc(s.zh)}</p>
              </button>`).join('')}
          </aside>

          <article class="panel ls-reader">
            <div class="ls-reader-head">
              <span class="tier-tag t${U.tierOf(item.lv)}">${esc(item.lv)}</span>
              <span class="meta-text">先听标准音，再录音对比</span>
              <span style="flex:1"></span>
              <button type="button" class="btn btn-sm btn-primary" id="spDoneBtn">${icon('check', 14)} ${isDone ? '已完成' : '标记完成'}</button>
            </div>
            <div class="sp-sentence">${esc(item.de)}</div>
            <div class="ls-sub">${esc(item.zh)}</div>
            <div class="pitfall" style="margin:8px 0 14px"><strong>发音要点</strong>${esc(item.tip)}</div>

            <div class="audio-bar">
              <button type="button" class="audio-play" id="spPlay" title="播放标准音" aria-label="播放标准音">${icon('play', 15)}</button>
              <div class="audio-info"><div class="audio-title">标准德语示范</div><div class="audio-sub">可放慢 0.75x 精细模仿</div></div>
              <div class="seg">
                ${[0.75, 1].map(r => `<button type="button" class="seg-btn sp-rate ${window.AudioEngine.getRate() === r ? 'active' : ''}" data-rate="${r}">${r}x</button>`).join('')}
              </div>
            </div>

            <div class="sp-rec-bar">
              <button type="button" class="btn ${recording ? 'btn-primary' : ''}" id="spRec">${icon('audio', 15)} ${recording ? '停止录音' : '开始录音跟读'}</button>
              <span class="meta-text" id="spRecStatus">${recording ? '录音中 ' + recSec + 's…' : (recordedUrl ? '已录音' : '未录音')}</span>
              ${recordedUrl ? `<audio controls src="${recordedUrl}" style="height:32px;max-width:220px"></audio>` : ''}
            </div>
            <p class="meta-text" style="margin-top:10px">录音仅保存在当前页面内存中，不会上传。对照标准音自查重音、长短元音与语调。</p>
          </article>
        </div>
      `;

      root.querySelectorAll('[data-lv]').forEach(b => b.addEventListener('click', () => { st.filterLv = b.dataset.lv; st.sideScroll = 0; draw(); }));
      root.querySelectorAll('[data-sid]').forEach(b => b.addEventListener('click', () => {
        stopRec(true);
        st.activeId = b.dataset.sid;
        draw();
      }));
      const sideEl = root.querySelector('.ls-side');
      if (sideEl) {
        sideEl.scrollTop = st.sideScroll || 0;
        sideEl.addEventListener('scroll', () => { st.sideScroll = sideEl.scrollTop; }, { passive: true });
      }
      root.querySelector('#spPlay')?.addEventListener('click', e => {
        const btn = e.currentTarget;
        window.AudioEngine.playLocal(item.audio, btn).then(ok => {
          if (!ok && !btn.classList.contains('is-playing')) window.AudioEngine.speakFallback(item.de, btn);
        });
      });
      root.querySelectorAll('.sp-rate').forEach(b => b.addEventListener('click', () => {
        window.AudioEngine.setRate(parseFloat(b.dataset.rate));
        root.querySelectorAll('.sp-rate').forEach(x => x.classList.toggle('active', x === b));
      }));
      root.querySelector('#spDoneBtn')?.addEventListener('click', () => {
        if (!spDone.has(item.id)) {
          spDone.add(item.id);
          App.state.progress.speakingDone = [...spDone];
          App.recordActivity('typing', { id: 'speak-' + item.id, title: '跟读完成' });
          App.saveState();
          window.toast('已完成跟读');
          draw();
        }
      });

      root.querySelector('#spRec')?.addEventListener('click', async () => {
        if (recording) { stopRec(false); draw(); return; }
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          window.toast('当前环境不支持麦克风录音', 'warn');
          return;
        }
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          const chunks = [];
          recorder = new MediaRecorder(stream);
          recorder.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
          recorder.onstop = () => {
            stream.getTracks().forEach(t => t.stop());
            const blob = new Blob(chunks, { type: 'audio/webm' });
            if (recordedUrl) URL.revokeObjectURL(recordedUrl);
            recordedUrl = URL.createObjectURL(blob);
            if (document.body.contains(root)) draw();
          };
          recorder.start();
          recording = true;
          recSec = 0;
          recTimer = setInterval(() => {
            recSec++;
            const el = root.querySelector('#spRecStatus');
            if (el) el.textContent = `录音中 ${recSec}s…`;
          }, 1000);
          draw();
        } catch (e) {
          window.toast('无法访问麦克风：请允许权限或手动跟读', 'warn');
        }
      });
    }
    draw();
  };

  /* ======================================================================
     2. WRITING · 写作诊断室
     ====================================================================== */
  const CONNECTORS = ['weil', 'denn', 'deshalb', 'obwohl', 'trotzdem', 'außerdem', 'zwar', 'jedoch', 'aber', 'dass', 'wenn', 'damit', 'um', 'indem', 'während', 'nachdem', 'sondern', 'hingegen', 'infolgedessen', 'zudem', 'darüber hinaus', 'einerseits', 'andererseits', 'zusammenfassend', 'meiner meinung'];
  const EN_WORDS = ['the ', ' and ', ' is ', ' are ', ' was ', ' were ', ' with ', ' this ', ' that '];

  function diagnoseWriting(text, minWords) {
    const t = (text || '').trim();
    const words = t ? t.split(/\s+/).filter(Boolean) : [];
    const sentences = t ? t.split(/[.!?]+/).map(s => s.trim()).filter(Boolean) : [];
    const wc = words.length;
    const sc = sentences.length;
    const avgLen = sc ? Math.round(wc / sc) : 0;
    const lower = t.toLowerCase();
    const usedConn = CONNECTORS.filter(c => lower.includes(c));
    const enHits = EN_WORDS.filter(w => lower.includes(w));
    const longSent = sentences.filter(s => s.split(/\s+/).length > 28).length;
    // 未大写句子开头
    const uncap = sentences.filter(s => /^[a-zäöü]/.test(s)).length;
    // 重复词（高频实词）
    const freq = {};
    words.forEach(w => {
      const k = w.toLowerCase().replace(/[.,!?;:„“"()]/g, '');
      if (k.length >= 5) freq[k] = (freq[k] || 0) + 1;
    });
    const repeated = Object.entries(freq).filter(([, c]) => c >= 4).map(([k, c]) => `${k}×${c}`);
    // 疑似名词未大写（句中出现常见冠词后小写词）
    const nounLower = (t.match(/\b(der|die|das|ein|eine|einen|einem|einer)\s+[a-zäöü][a-zäöüß]{2,}/g) || []).filter(m => {
      const w = m.split(/\s+/).pop();
      return !['der', 'die', 'das', 'ein', 'eine', 'einen', 'einem', 'einer', 'und', 'oder', 'aber', 'mit', 'von', 'zu', 'im', 'am', 'in', 'an', 'auf', 'für', 'ist', 'sind', 'war', 'hat', 'haben', 'nicht', 'sehr', 'auch', 'noch', 'schon', 'ganz', 'mehr', 'viel', 'gut', 'neu', 'groß', 'klein', 'alt', 'man', 'ich', 'du', 'er', 'sie', 'es', 'wir', 'ihr'].includes(w);
    });

    const issues = [];
    let score = 100;
    if (minWords && wc < minWords) { issues.push(`词数不足：当前 ${wc} 词，要求至少 ${minWords} 词`); score -= 25; }
    if (wc < 8) { issues.push('内容过短，无法形成完整表达'); score -= 25; }
    if (enHits.length) { issues.push(`检测到疑似英语词：${[...new Set(enHits.map(x => x.trim()))].join('、')}`); score -= 15; }
    if (uncap) { issues.push(`有 ${uncap} 个句子首字母未大写`); score -= 10; }
    if (nounLower.length) { issues.push(`疑似名词未大写：${nounLower.slice(0, 4).join('；')}`); score -= 12; }
    if (sc >= 2 && usedConn.length < 2) { issues.push('逻辑连接词较少，建议使用 weil / obwohl / deshalb / außerdem 等衔接句意'); score -= 10; }
    if (longSent) { issues.push(`有 ${longSent} 句超过 28 词，建议拆分长句以提升可读性`); score -= 8; }
    if (!/[.!?]/.test(t) && wc > 5) { issues.push('句末缺少标点'); score -= 8; }
    if (repeated.length) { issues.push(`高频重复词：${repeated.join('、')}，可用同义词替换`); score -= 5; }
    score = Math.max(20, Math.min(100, score));

    const good = [];
    if (wc >= (minWords || 20)) good.push(`字数达标（${wc} 词）`);
    if (sc >= 2) good.push(`共 ${sc} 句，平均句长 ${avgLen} 词`);
    if (usedConn.length) good.push(`使用连接词：${usedConn.slice(0, 8).join(' / ')}`);
    if (!enHits.length) good.push('未检测到英语混写');
    if (!nounLower.length) good.push('名词大写规范良好');

    return { wc, sc, avgLen, score, issues, good, usedConn };
  }

  window.Views.writing = function (root) {
    const samples = [
      { title: 'B1 · 居家办公观点', prompt: 'In deiner Firma wird über Homeoffice diskutiert. Schreibe eine Stellungnahme (ca. 80–100 Wörter): Vorteile, Nachteile und deine Meinung.', minWords: 80 },
      { title: 'B2 · 数字化生活', prompt: 'Schreibe einen Aufsatz zum Thema „Digitalisierung im Alltag – Chance oder Risiko?“ (约 120–160 词).', minWords: 120 },
      { title: 'C1 · 教育与市场', prompt: 'Sollten Universitäten Bildung stärker an wirtschaftlicher Verwertbarkeit ausrichten? (约 180–250 词)', minWords: 180 }
    ];
    let text = localStorage.getItem('sk_writing_draft') || '';
    const st = U.viewState('writing', { idx: 0, speaking: false, activeSp: SPEAK_SET[0].id, report: null, filterLv: 'ALL', sideScroll: 0 });
    let recorder = null, recording = false, recordedUrl = null, recTimer = null, recSec = 0;

    function draw() {
      if (st.speaking) return drawSpeaking();
      const s = samples[st.idx] || samples[0];
      const d = diagnoseWriting(text, s.minWords);
      const history = App.state.progress.writingLog || [];
      root.innerHTML = `
        ${pageBar('写作诊断', 'Schreibwerkstatt', `
          <div class="seg" role="group">
            <button type="button" class="seg-btn active" id="toggleWrite">写作</button>
            <button type="button" class="seg-btn" id="toggleSpeak">跟读</button>
          </div>
        `)}
        <div class="write-layout">
          <section class="panel write-main">
            <div class="filters" style="margin-bottom:14px">
              <div class="seg" role="group">
                ${samples.map((x, i) => `<button type="button" class="seg-btn ${i === st.idx ? 'active' : ''}" data-sample="${i}">${esc(x.title.split(' · ')[0])}</button>`).join('')}
              </div>
              <span style="margin-left:auto;font-size:0.9rem;color:var(--text-2)"><strong>${esc(s.title)}</strong></span>
            </div>
            <p class="write-prompt">${esc(s.prompt)}</p>
            <textarea id="wrText" class="input write-textarea" placeholder="用德语在这里写作…">${esc(text)}</textarea>
            <div class="write-bar">
              <button type="button" class="btn btn-primary" id="wrCheck">${icon('check', 14)} 诊断</button>
              <button type="button" class="btn" id="wrClear">清空</button>
              <span class="meta-text" style="margin-left:auto;font-size:0.88rem">${d.wc} 词 · 目标 ≥ ${s.minWords} 词</span>
            </div>
            ${st.report ? `<div class="type-result" style="margin-top:12px;background:${st.report.score >= 80 ? 'var(--ok-soft)' : 'var(--warn-soft)'};border-color:${st.report.score >= 80 ? 'color-mix(in srgb,var(--ok) 40%,transparent)' : 'color-mix(in srgb,var(--warn) 40%,transparent)'}">
              <h4 style="color:${st.report.score >= 80 ? 'var(--ok)' : 'var(--warn)'}">诊断得分 ${st.report.score} / 100</h4>
              <div class="res-grid">
                <div class="res-cell"><div class="res-v">${st.report.wc}</div><div class="res-k">词数</div></div>
                <div class="res-cell"><div class="res-v">${st.report.sc}</div><div class="res-k">句子数</div></div>
                <div class="res-cell"><div class="res-v">${st.report.avgLen}</div><div class="res-k">平均句长</div></div>
              </div>
              ${st.report.good.length ? `<div style="font-size:0.82rem;color:var(--ok);margin-top:6px">✓ ${st.report.good.join(' · ')}</div>` : ''}
              ${st.report.issues.length ? `<ul style="margin:8px 0 0;padding-left:18px;font-size:0.83rem;color:var(--text);line-height:1.7">${st.report.issues.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '<div style="font-size:0.83rem;color:var(--ok);margin-top:6px">未发现明显格式或规范问题</div>'}
            </div>` : ''}
          </section>

          <aside class="write-side">
            <div class="panel side-panel">
              <h4>诊断规则</h4>
              <div class="rules-text">检查：词数达标、句数与句长、逻辑连接词覆盖、句子首字母大写、名词大写、英语混写、标点与高频重复词。</div>
            </div>
            ${history.length ? `<div class="panel side-panel"><h4>历史记录</h4>${history.slice(0, 6).map(h => `<div class="stat-line"><span>${esc(h.title)}</span><strong>${h.score} 分</strong></div>`).join('')}</div>` : ''}
          </aside>
        </div>
      `;

      root.querySelector('#toggleSpeak')?.addEventListener('click', () => { window.AudioEngine.stopCurrent(); st.speaking = true; draw(); });
      root.querySelectorAll('[data-sample]').forEach(b => b.addEventListener('click', () => { st.idx = parseInt(b.dataset.sample, 10); st.report = null; draw(); }));
      const ta = root.querySelector('#wrText');
      ta?.addEventListener('input', () => { text = ta.value; localStorage.setItem('sk_writing_draft', text); });
      root.querySelector('#wrClear')?.addEventListener('click', () => { text = ''; st.report = null; localStorage.removeItem('sk_writing_draft'); draw(); });
      root.querySelector('#wrCheck')?.addEventListener('click', () => {
        st.report = diagnoseWriting(text, s.minWords);
        const p = App.state.progress;
        p.writingLog = p.writingLog || [];
        p.writingLog.unshift({ t: Date.now(), title: s.title, score: st.report.score, wc: st.report.wc });
        p.writingLog = p.writingLog.slice(0, 20);
        App.recordActivity('typing', { id: 'writing', title: `写作诊断 ${st.report.score} 分` });
        App.saveState();
        draw();
      });
    }

    function stopRec(clean) {
      if (recorder && recorder.state !== 'inactive') { try { recorder.stop(); } catch (e) {} }
      recorder = null; recording = false;
      if (recTimer) { clearInterval(recTimer); recTimer = null; }
      if (clean) recordedUrl = null;
    }
    App._cleanup = () => stopRec(true);

    function drawSpeaking() {
      const item = SPEAK_SET.find(s => s.id === st.activeSp) || SPEAK_SET[0];
      root.innerHTML = `
        ${pageBar('写作与跟读', 'Schreiben & Sprechen', `
          <div class="seg" role="group">
            <button type="button" class="seg-btn" id="toggleWrite">写作</button>
            <button type="button" class="seg-btn active" id="toggleSpeak">跟读</button>
          </div>
        `)}
        <div class="ls-layout">
          <aside class="ls-side">
            ${SPEAK_SET.map(s => `
              <button type="button" class="ls-item ${s.id === item.id ? 'active' : ''}" data-sid="${s.id}">
                <div class="ls-item-top"><span class="tier-tag t${U.tierOf(s.lv)}">${esc(s.lv)}</span><span>跟读句</span></div>
                <h4>${esc(s.de.slice(0, 38))}${s.de.length > 38 ? '…' : ''}</h4>
                <p>${esc(s.zh)}</p>
              </button>`).join('')}
          </aside>
          <article class="panel ls-reader">
            <div class="ls-reader-head">
              <span class="tier-tag t${U.tierOf(item.lv)}">${esc(item.lv)}</span>
              <span class="meta-text">先听标准音，再录音对比</span>
            </div>
            <div class="sp-sentence">${esc(item.de)}</div>
            <div class="ls-sub">${esc(item.zh)}</div>
            <div class="pitfall" style="margin:8px 0 14px"><strong>发音要点</strong>${esc(item.tip)}</div>
            <div class="audio-bar">
              <button type="button" class="audio-play" id="spPlay" title="播放标准音" aria-label="播放标准音">${icon('play', 15)}</button>
              <div class="audio-info"><div class="audio-title">标准德语示范</div><div class="audio-sub">可放慢 0.75x 精细模仿</div></div>
              <div class="seg">
                ${[0.75, 1].map(r => `<button type="button" class="seg-btn sp-rate ${window.AudioEngine.getRate() === r ? 'active' : ''}" data-rate="${r}">${r}x</button>`).join('')}
              </div>
            </div>
            <div class="sp-rec-bar">
              <button type="button" class="btn ${recording ? 'btn-primary' : ''}" id="spRec">${icon('audio', 15)} ${recording ? '停止录音' : '开始录音跟读'}</button>
              <span class="meta-text" id="spRecStatus">${recording ? '录音中 ' + recSec + 's…' : (recordedUrl ? '已录音' : '未录音')}</span>
              ${recordedUrl ? `<audio controls src="${recordedUrl}" style="height:32px;max-width:220px"></audio>` : ''}
            </div>
            <p class="meta-text" style="margin-top:10px">录音仅保存在当前页面内存中，不会上传。</p>
          </article>
        </div>
      `;
      root.querySelector('#toggleWrite')?.addEventListener('click', () => { window.AudioEngine.stopCurrent(); st.speaking = false; draw(); });
      root.querySelectorAll('[data-sid]').forEach(b => b.addEventListener('click', () => { window.AudioEngine.stopCurrent(); stopRec(true); st.activeSp = b.dataset.sid; draw(); }));
      const sideEl = root.querySelector('.ls-side');
      if (sideEl) {
        sideEl.scrollTop = st.sideScroll || 0;
        sideEl.addEventListener('scroll', () => { st.sideScroll = sideEl.scrollTop; }, { passive: true });
      }
      root.querySelector('#spPlay')?.addEventListener('click', e => {
        const btn = e.currentTarget;
        window.AudioEngine.playLocal(item.audio, btn).then(ok => {
          if (!ok && !btn.classList.contains('is-playing')) window.AudioEngine.speakFallback(item.de, btn);
        });
      });
      root.querySelectorAll('.sp-rate').forEach(b => b.addEventListener('click', () => {
        window.AudioEngine.setRate(parseFloat(b.dataset.rate));
        root.querySelectorAll('.sp-rate').forEach(x => x.classList.toggle('active', x === b));
      }));
      root.querySelector('#spRec')?.addEventListener('click', async () => {
        if (recording) { stopRec(false); draw(); return; }
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) { window.toast('当前环境不支持录音', 'warn'); return; }
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          const chunks = [];
          recorder = new MediaRecorder(stream);
          recorder.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
          recorder.onstop = () => {
            stream.getTracks().forEach(t => t.stop());
            const blob = new Blob(chunks, { type: 'audio/webm' });
            if (recordedUrl) URL.revokeObjectURL(recordedUrl);
            recordedUrl = URL.createObjectURL(blob);
            if (document.body.contains(root)) draw();
          };
          recorder.start();
          recording = true; recSec = 0;
          recTimer = setInterval(() => { recSec++; const el = root.querySelector('#spRecStatus'); if (el) el.textContent = `录音中 ${recSec}s…`; }, 1000);
          draw();
        } catch (e) { window.toast('无法访问麦克风', 'warn'); }
      });
    }

    draw();
  };

  /* ======================================================================
     3. REPORT · 学习报告与数据导入导出
     ====================================================================== */
  window.Views.report = function (root) {
    const p = App.state.progress;
    const srs = window.SRS ? window.SRS.stats() : { total: 0, due: 0, new: 0, learned: 0, mature: 0, todayReviewed: 0 };
    const exams = Object.entries(p.examBest || {});
    const examAvg = exams.length ? Math.round(exams.reduce((s, [, v]) => s + (v.pct || 0), 0) / exams.length) : 0;
    const today = new Date(); today.setHours(0, 0, 0, 0);
    // 最近 7 天复习量
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today.getTime() - i * 86400000);
      const nxt = d.getTime() + 86400000;
      const cnt = (p.reviewLog || []).filter(x => x.t >= d.getTime() && x.t < nxt).length;
      days.push({ label: `${d.getMonth() + 1}/${d.getDate()}`, cnt });
    }
    const maxDay = Math.max(1, ...days.map(d => d.cnt));

    root.innerHTML = `
      ${pageBar('学习报告', 'Lernbericht', `
        <button type="button" class="btn btn-sm" id="repExport">${icon('download', 14)} 导出数据</button>
        <button type="button" class="btn btn-sm" id="repImportBtn">${icon('upload', 14)} 导入数据</button>
        <input type="file" id="repImportFile" accept="application/json" style="display:none">
        <button type="button" class="btn btn-sm btn-ghost" id="repReset">重置进度</button>
      `)}
      <div class="stat-row">
        <div class="stat-box"><span class="v">${(p.grammarMastered || []).length}</span><span class="k">掌握语法</span></div>
        <div class="stat-box"><span class="v">${(p.vocabMastered || []).length}</span><span class="k">掌握词汇</span></div>
        <div class="stat-box"><span class="v">${srs.learned}</span><span class="k">SRS 已学</span></div>
        <div class="stat-box"><span class="v">${examAvg}%</span><span class="k">模考均分</span></div>
      </div>

      <div class="report-grid">
        <section class="panel panel-pad">
          <div class="sec-head" style="margin-top:0"><h3>间隔重复（SRS）</h3></div>
          <div class="stat-line"><span>今日到期复习</span><strong>${srs.due}</strong></div>
          <div class="stat-line"><span>待学新卡</span><strong>${srs.new}</strong></div>
          <div class="stat-line"><span>已进入长期记忆（间隔 ≥21 天）</span><strong>${srs.mature}</strong></div>
          <div class="stat-line"><span>今日已复习</span><strong>${srs.todayReviewed}</strong></div>
          <div style="margin-top:10px"><button type="button" class="btn btn-sm btn-primary" id="repGoReview">${icon('card', 14)} 去复习</button></div>
        </section>

        <section class="panel panel-pad">
          <div class="sec-head" style="margin-top:0"><h3>近 7 日复习量</h3></div>
          <div class="spark-bars">
            ${days.map(d => `<div class="spark-col"><div class="spark-bar-wrap"><i style="height:${Math.max(4, Math.round(d.cnt / maxDay * 100))}%"></i></div><span>${d.label}</span><em>${d.cnt}</em></div>`).join('')}
          </div>
        </section>

        <section class="panel panel-pad">
          <div class="sec-head" style="margin-top:0"><h3>四等级覆盖</h3></div>
          ${[1, 2, 3, 4].map(t => {
            const tier = window.TIERS[t];
            const gTotal = (window.DATA_GRAMMAR || []).filter(g => U.matchTier(g.level, 'L' + t)).length;
            const gDone = (window.DATA_GRAMMAR || []).filter(g => U.matchTier(g.level, 'L' + t) && (p.grammarMastered || []).includes(g.id)).length;
            const pct = gTotal ? Math.round(gDone / gTotal * 100) : 0;
            return `<div style="margin-bottom:8px"><div style="display:flex;justify-content:space-between;font-size:0.82rem"><span>${tier.code} ${tier.label} · ${tier.range}</span><span class="meta-text">${gDone}/${gTotal}</span></div><div class="tc-bar"><i style="width:${pct}%"></i></div></div>`;
          }).join('')}
        </section>

        <section class="panel panel-pad">
          <div class="sec-head" style="margin-top:0"><h3>模拟考试记录</h3></div>
          ${exams.length ? exams.slice(0, 8).map(([id, v]) => `<div class="stat-line"><span>${esc(id)}</span><strong>${v.score}/${v.total}（${v.pct}%）</strong></div>`).join('') : '<span class="meta-text">暂无模考记录</span>'}
        </section>
      </div>
    `;

    root.querySelector('#repGoReview')?.addEventListener('click', () => App.navigate('srs'));
    root.querySelector('#repExport')?.addEventListener('click', () => {
      const data = {
        exportedAt: new Date().toISOString(),
        app: '小黑喵德语学习室',
        tier: App.state.tier,
        progress: App.state.progress
      };
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `schwarzkatze-progress-${U.todayStr()}.json`;
      a.click();
      URL.revokeObjectURL(a.href);
      window.toast('已导出学习数据');
    });
    root.querySelector('#repImportBtn')?.addEventListener('click', () => root.querySelector('#repImportFile')?.click());
    root.querySelector('#repImportFile')?.addEventListener('change', e => {
      const f = e.target.files && e.target.files[0];
      if (!f) return;
      const rd = new FileReader();
      rd.onload = () => {
        try {
          const obj = JSON.parse(rd.result);
          if (obj.progress) {
            App.state.progress = Object.assign(App.state.progress, obj.progress);
            if (obj.tier) App.state.tier = obj.tier;
            App.saveState();
            const sel = document.getElementById('tierSelect'); if (sel) sel.value = String(App.state.tier);
            window.toast('导入成功');
            draw();
          } else window.toast('文件格式不正确', 'warn');
        } catch (err) { window.toast('解析失败：不是有效的 JSON', 'warn'); }
      };
      rd.readAsText(f);
    });
    root.querySelector('#repReset')?.addEventListener('click', () => {
      if (!confirm('将清空全部学习进度、SRS 记录与错题本，无法恢复。确定继续？')) return;
      App.state.progress = {
        grammarMastered: [], vocabMastered: [], readingDone: [], listeningDone: [],
        typingBest: { wpm: 0, accuracy: 0, sessions: 0 }, typingMistakes: [], vocabReview: [],
        examBest: {}, srs: {}, reviewLog: [], speakingDone: [], writingLog: [],
        activity: { date: U.todayStr(), count: 0 }, streak: { count: 1, lastDate: U.todayStr() }, checkins: {}, lastVisited: []
      };
      App.saveState();
      window.toast('已重置进度');
      draw();
    });
  };

  /* ======================================================================
     4. SRS REVIEW VIEW · 间隔重复复习队列（词卡）
     ====================================================================== */
  window.Views.srs = function (root) {
    if (!window.SRS) return;
    window.SRS.syncReviewToSrs();
    const vocabAll = window.DATA_VOCAB || [];
    const byId = new Map(vocabAll.map(v => [v.id, v]));
    const st = U.viewState('srs', { queue: [], idx: 0, flipped: false, sessionDone: 0 });

    function buildQueue() {
      if (window.SRS.ensureNewCards) window.SRS.ensureNewCards(10);
      const due = window.SRS.getDue(30);
      const fresh = window.SRS.getNew(10);
      st.queue = [...due, ...fresh].filter(id => byId.has(id));
      st.idx = 0;
      st.flipped = false;
    }

    // reuse the ongoing session if it is still valid
    st.queue = (st.queue || []).filter(id => byId.has(id));
    if (!st.queue.length || st.idx >= st.queue.length) {
      if (!st.queue.length || st.sessionDone > 0) {
        // keep completed state visible only when the last session just finished; otherwise rebuild
        if (st.idx >= st.queue.length && st.sessionDone > 0 && st.queue.length) { /* show completed screen */ }
        else buildQueue();
      }
    }

    function draw() {
      const queue = st.queue, idx = st.idx, flipped = st.flipped, sessionDone = st.sessionDone;
      if (!queue.length || idx >= queue.length) {
        const stats = window.SRS.stats();
        root.innerHTML = `
          ${pageBar('间隔复习', 'Spaced Repetition', `
            <button type="button" class="btn btn-sm" id="srsRefresh">${icon('rotate', 14)} 刷新队列</button>
          `)}
          <div class="panel panel-pad" style="text-align:center;padding:34px 18px">
            <div class="tp-main" style="margin-bottom:6px">${sessionDone ? '本轮复习完成' : '当前没有到期卡片'}</div>
            <div class="tp-sub">今日已复习 ${stats.todayReviewed} 张 · 待到期 ${stats.due} 张 · 待学新卡 ${stats.new} 张</div>
            <div style="display:flex;gap:8px;justify-content:center;margin-top:14px;flex-wrap:wrap">
              <button type="button" class="btn btn-primary btn-sm" id="srsGoVocab">${icon('vocab', 14)} 去词汇本选词</button>
              <button type="button" class="btn btn-sm" id="srsGoReport">${icon('target', 14)} 查看学习报告</button>
            </div>
          </div>`;
        root.querySelector('#srsRefresh').addEventListener('click', () => { st.sessionDone = 0; buildQueue(); draw(); });
        root.querySelector('#srsGoVocab')?.addEventListener('click', () => App.navigate('vocab'));
        root.querySelector('#srsGoReport')?.addEventListener('click', () => App.navigate('report'));
        return;
      }

      const id = queue[idx];
      const v = byId.get(id);
      const c = window.SRS.get(id);
      const stats = window.SRS.stats();

      root.innerHTML = `
        ${pageBar('间隔复习', 'Spaced Repetition', `
          <span class="meta-text">队列 ${idx + 1} / ${queue.length} · 今日已复习 ${stats.todayReviewed}</span>
          <button type="button" class="btn btn-sm" id="srsRefresh">${icon('rotate', 14)} 刷新</button>
        `)}
        <div class="srs-box">
          <div class="srs-meta">
            <span class="tier-tag t${U.tierOf(v.level)}">${esc(v.level)}</span>
            <span class="meta-text">${esc(v.topic || '')}</span>
            <span style="margin-left:auto" class="meta-text">${c && c.isNew ? '新卡' : `间隔 ${c ? c.interval : 0} 天 · 复习 ${c ? c.reps : 0} 次`}</span>
          </div>
          <div class="srs-word" id="srsCard">
            <div class="fc-word">${v.article ? `<span class="art">${esc(v.article)}</span> ` : ''}${esc(v.base || v.de)}${v.plural ? `<span class="v-pl">复: ${esc(v.plural)}</span>` : ''}</div>
            ${flipped ? `<div class="fc-zh">${esc(v.zh || '—')}</div>${v.en ? `<div class="v-en">${esc(v.en)}</div>` : ''}${v.ex ? `<div class="fc-ex">${esc(v.ex)}</div>` : ''}` : '<span class="meta-text">点击卡片或按空格查看释义</span>'}
          </div>
          <div class="srs-audio-row">
            <button type="button" class="btn btn-sm" id="srsPlay">${icon('volume', 14)} 发音</button>
            <button type="button" class="btn btn-sm" id="srsFlip">${icon('eye', 14)} ${flipped ? '隐藏释义' : '显示释义'}</button>
          </div>
          ${flipped ? `
            <div class="srs-grades">
              <button type="button" class="srs-grade g0" data-q="0"><strong>忘记</strong><span>10 分钟后再看</span></button>
              <button type="button" class="srs-grade g1" data-q="1"><strong>困难</strong><span>短间隔</span></button>
              <button type="button" class="srs-grade g2" data-q="2"><strong>认识</strong><span>正常间隔</span></button>
              <button type="button" class="srs-grade g3" data-q="3"><strong>简单</strong><span>长间隔</span></button>
            </div>` : `<div class="meta-text" style="text-align:center;margin-top:10px">翻面后选择记忆程度，进入下一张</div>`}
        </div>
      `;

      root.querySelector('#srsRefresh').addEventListener('click', () => { st.sessionDone = 0; buildQueue(); draw(); });
      root.querySelector('#srsCard').addEventListener('click', () => { st.flipped = !st.flipped; draw(); });
      root.querySelector('#srsFlip').addEventListener('click', () => { st.flipped = !st.flipped; draw(); });
      root.querySelector('#srsPlay').addEventListener('click', e => {
        const btn = e.currentTarget;
        const realMap = window.VOCAB_REAL_AUDIO || {};
        const realSrc = realMap[v.id] || realMap[(v.base || '').toLowerCase()];
        const localSrc = `assets/audio/vocab/${v.id}.mp3`;
        const tryLocal = () => window.AudioEngine.playLocal(localSrc, btn).then(ok => { if (!ok) window.AudioEngine.speakFallback(v.de, btn); });
        if (realSrc) window.AudioEngine.playLocal(realSrc, btn).then(ok => { if (!ok) tryLocal(); });
        else tryLocal();
      });
      root.querySelectorAll('.srs-grade').forEach(b => b.addEventListener('click', () => {
        window.SRS.grade(id, parseInt(b.dataset.q, 10));
        App.recordActivity('vocab', { id, title: 'SRS 复习' });
        st.sessionDone++;
        st.idx++;
        st.flipped = false;
        draw();
      }));
    }

    draw();
  };
})();
