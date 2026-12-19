/* ==========================================================================
   Views: Courses (主题课程单元) & Placement Test (诊断分班测试)
   ========================================================================== */
(function () {
  const U = window.Utils;
  const App = new Proxy({}, { get(_, p) { return window.App[p]; } });
  const icon = U.icon;
  const esc = U.escapeHtml;

  function pageBar(title, italic, toolsHtml) {
    return `
      <div class="page-bar">
        <h2 class="page-title">${esc(title)}${italic ? `<small>${esc(italic)}</small>` : ''}</h2>
        <div class="page-tools">${toolsHtml || ''}</div>
      </div>`;
  }

  /* ======================================================================
     1. COURSES · 分区主题课程主线
     ====================================================================== */
  window.Views.courses = function (root) {
    const units = window.DATA_COURSES || [];
    const curTier = String(App.state.tier || 1);
    const st = U.viewState('courses', { filterTier: curTier, activeUnitId: null, lastTier: curTier, sideScroll: 0 });
    if (st.lastTier !== curTier) { st.lastTier = curTier; st.filterTier = curTier; st.activeUnitId = null; }

    function unitProgress(u) {
      const p = App.state.progress;
      const g = new Set(p.grammarMastered || []);
      const r = new Set(p.readingDone || []);
      const l = new Set(p.listeningDone || []);
      const steps = [];
      (u.grammarIds || []).forEach(id => steps.push({ key: 'g:' + id, done: g.has(id) }));
      if (u.readingId) steps.push({ key: 'r', done: r.has(u.readingId) });
      if (u.listeningId) steps.push({ key: 'l', done: l.has(u.listeningId) });
      steps.push({ key: 't', done: !!(p.typingBest && p.typingBest.sessions > 0) });
      const done = steps.filter(s => s.done).length;
      return { done, total: steps.length, pct: Math.round(done / steps.length * 100) };
    }

    function draw() {
      const filterTier = st.filterTier;
      const list = units.filter(u => String(u.tier) === filterTier);
      if (!list.find(u => u.id === st.activeUnitId)) st.activeUnitId = list[0]?.id;
      const activeUnitId = st.activeUnitId;
      const u = units.find(x => x.id === activeUnitId) || list[0];
      const grammarAll = window.DATA_GRAMMAR || [];
      const readingAll = window.DATA_READING || [];
      const listeningAll = window.DATA_LISTENING || [];
      const p = App.state.progress;
      const gSet = new Set(p.grammarMastered || []);
      const rSet = new Set(p.readingDone || []);
      const lSet = new Set(p.listeningDone || []);

      const gItems = (u.grammarIds || []).map(id => grammarAll.find(x => x.id === id)).filter(Boolean);
      const readItem = readingAll.find(x => x.id === u.readingId);
      const listenItem = listeningAll.find(x => x.id === u.listeningId);

      root.innerHTML = `
        ${pageBar('主题课程', 'Kursplan', `
          <button type="button" class="btn btn-sm" id="goPlacement">${icon('target', 14)} 诊断分班</button>
        `)}
        <div class="filters">
          <div class="seg" role="group">
            ${[['1', 'L1 入门'], ['2', 'L2 进阶'], ['3', 'L3 高阶'], ['4', 'L4 精通']].map(([v, l]) => `<button type="button" class="seg-btn ${filterTier === v ? 'active' : ''}" data-ct="${v}">${l}</button>`).join('')}
          </div>
          <span class="meta-text" style="margin-left:auto">按单元串联 语法 · 词汇 · 阅读 · 听力 · 打字 · 小测</span>
        </div>

        <div class="course-layout">
          <aside class="course-side">
            ${list.map(x => {
              const pr = unitProgress(x);
              return `
                <button type="button" class="course-item ${x.id === u.id ? 'active' : ''}" data-uid="${x.id}">
                  <div class="course-item-top"><span class="tier-tag t${x.tier}">${esc(x.code)}</span><span class="meta-text">${pr.pct}%</span></div>
                  <h4>${esc(x.title)}</h4>
                  <p>${esc(x.titleZh)}</p>
                  <div class="tc-bar" style="margin-top:5px"><i style="width:${pr.pct}%"></i></div>
                </button>`;
            }).join('')}
          </aside>

          <section class="panel course-main">
            <div class="course-head">
              <div>
                <div style="display:flex;gap:6px;align-items:center;margin-bottom:4px">
                  <span class="tier-tag t${u.tier}">${esc(u.code)}</span>
                  <span class="meta-text">${esc(u.titleZh)}</span>
                </div>
                <h2>${esc(u.title)}</h2>
                <p class="course-goal">${esc(u.goal)}</p>
              </div>
            </div>

            <div class="course-steps">
              <div class="course-step">
                <div class="cs-head"><span class="cs-num">1</span><strong>语法卡</strong></div>
                <div class="course-chips">
                  ${gItems.map(g => `<button type="button" class="chip ${gSet.has(g.id) ? 'chip-done' : ''}" data-open-grammar="${g.id}">${gSet.has(g.id) ? '✓ ' : ''}${esc(g.title)}</button>`).join('')}
                </div>
              </div>

              <div class="course-step">
                <div class="cs-head"><span class="cs-num">2</span><strong>词汇与打字</strong></div>
                <div class="course-chips">
                  <button type="button" class="chip" data-go-tier-vocab="${u.tier}">${icon('vocab', 12)} 本等级词汇</button>
                  <button type="button" class="chip" data-unit-typing="${esc(u.id)}">${icon('keyboard', 12)} 单元打字（${u.typingMode === 'cloze' ? '语境填空' : u.typingMode === 'sentence' ? '句子跟打' : '词义回想'}）</button>
                </div>
              </div>

              <div class="course-step">
                <div class="cs-head"><span class="cs-num">3</span><strong>阅读与听力</strong></div>
                <div class="course-chips">
                  ${readItem ? `<button type="button" class="chip ${rSet.has(readItem.id) ? 'chip-done' : ''}" data-open-reading="${readItem.id}">${icon('reading', 12)} ${rSet.has(readItem.id) ? '✓ ' : ''}阅读：${esc(readItem.titleZh)}</button>` : ''}
                  ${listenItem ? `<button type="button" class="chip ${lSet.has(listenItem.id) ? 'chip-done' : ''}" data-open-listening="${listenItem.id}">${icon('listening', 12)} ${lSet.has(listenItem.id) ? '✓ ' : ''}听力：${esc(listenItem.titleZh)}</button>` : ''}
                </div>
              </div>

              <div class="course-step">
                <div class="cs-head"><span class="cs-num">4</span><strong>单元小测</strong></div>
                <div id="unitQuiz">
                  ${(u.quiz || []).map((q, qi) => `
                    <div class="quiz-card cq" data-qi="${qi}">
                      <div class="quiz-q">${qi + 1}. ${esc(q.q)}</div>
                      <div class="quiz-opts">${q.options.map((o, oi) => `<button type="button" class="quiz-opt" data-opt="${oi}">${String.fromCharCode(65 + oi)}. ${esc(o)}</button>`).join('')}</div>
                      <div class="quiz-fb"></div>
                    </div>`).join('')}
                </div>
              </div>
            </div>
          </section>
        </div>
      `;

      root.querySelector('#goPlacement')?.addEventListener('click', () => App.navigate('placement'));
      root.querySelectorAll('[data-ct]').forEach(b => b.addEventListener('click', () => {
        st.filterTier = b.dataset.ct;
        st.activeUnitId = units.find(x => String(x.tier) === st.filterTier)?.id;
        st.sideScroll = 0;
        draw();
      }));
      root.querySelectorAll('[data-uid]').forEach(b => b.addEventListener('click', () => { st.activeUnitId = b.dataset.uid; draw(); }));
      const sideEl = root.querySelector('.course-side');
      if (sideEl) {
        sideEl.scrollTop = st.sideScroll || 0;
        sideEl.addEventListener('scroll', () => { st.sideScroll = sideEl.scrollTop; }, { passive: true });
      }
      root.querySelectorAll('[data-open-grammar]').forEach(b => b.addEventListener('click', () => App.navigate('grammar', { id: b.dataset.openGrammar })));
      root.querySelectorAll('[data-go-tier-vocab]').forEach(b => b.addEventListener('click', () => App.navigate('vocab')));
      root.querySelectorAll('[data-unit-typing]').forEach(b => b.addEventListener('click', () => {
        const unit = units.find(x => x.id === b.dataset.unitTyping);
        App.navigate('typing', { mode: unit.typingMode || 'meaning', level: String(unit.tier) });
      }));
      root.querySelectorAll('[data-open-reading]').forEach(b => b.addEventListener('click', () => App.navigate('reading', { id: b.dataset.openReading })));
      root.querySelectorAll('[data-open-listening]').forEach(b => b.addEventListener('click', () => App.navigate('listening', { id: b.dataset.openListening })));

      root.querySelectorAll('.cq').forEach(card => {
        const q = u.quiz[parseInt(card.dataset.qi, 10)];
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
     2. PLACEMENT · 诊断分班测试（20 题渐进：A1→C1）
     ====================================================================== */
  const PLACEMENT = [
    { lv: 'A1', q: 'Ich ___ Student und lerne Deutsch.', options: ['bin', 'bist', 'ist', 'sind'], answer: 0, explain: 'ich → bin' },
    { lv: 'A1', q: 'Wie geht es ___?', options: ['du', 'dich', 'dir', 'dein'], answer: 2, explain: '第三格 dir' },
    { lv: 'A1', q: '请选出正确冠词：___ Zeitung', options: ['der', 'die', 'das', 'den'], answer: 1, explain: '-ung 阴性 die' },
    { lv: 'A1', q: 'Das Buch liegt ___ Tisch.', options: ['auf den', 'auf dem', 'in den', 'über die'], answer: 1, explain: '静止用第三格 auf dem' },
    { lv: 'A2', q: 'Wir ___ letzten Sommer nach Berlin gefahren.', options: ['haben', 'sind', 'waren', 'werden'], answer: 1, explain: '位移用 sein' },
    { lv: 'A2', q: 'Kannst du ___ Freund bitte helfen?', options: ['der', 'den', 'dem', 'des'], answer: 2, explain: 'helfen + Dativ' },
    { lv: 'A2', q: '___ drei Jahren lerne ich Deutsch.', options: ['Vor', 'Seit', 'Für', 'In'], answer: 1, explain: 'seit + Dativ' },
    { lv: 'A2', q: 'Ich bleibe zu Hause, ___ ich krank bin.', options: ['denn', 'weil', 'deshalb', 'aber'], answer: 1, explain: 'weil 尾位动词' },
    { lv: 'B1', q: 'Mit ___ Wasser wäscht er sich das Gesicht.', options: ['kalten', 'kalter', 'kaltem', 'kaltes'], answer: 2, explain: '零冠词阳性第三格 -em' },
    { lv: 'B1', q: 'Das Museum ___ 1830 eröffnet.', options: ['wird', 'wurde', 'hat', 'ist'], answer: 1, explain: '过去时被动 wurde' },
    { lv: 'B1', q: '___ Sie mir bitte helfen?（礼貌）', options: ['Können', 'Könnten', 'Konnten', 'Könne'], answer: 1, explain: '第二虚拟式礼貌' },
    { lv: 'B1', q: 'Ich lerne Deutsch, ___ in Deutschland zu studieren.', options: ['um', 'damit', 'dass', 'weil'], answer: 0, explain: 'um...zu 同主语目的' },
    { lv: 'B2', q: '„die ständig steigenden Preise“ 指：', options: ['持续上涨的价格', '已下降的价格', '被固定的价格', '将下跌的价格'], answer: 0, explain: '第一分词主动持续' },
    { lv: 'B2', q: '等价于 „Man kann das leicht lösen.“ 的是：', options: ['Das ist leicht zu lösen.', 'Das wird leicht löst.', 'Das hat leicht gelöst.', 'Das lässt leicht lösen.'], answer: 0, explain: 'sein + zu + Inf 被动替代' },
    { lv: 'B2', q: '间接引语：Er betont, die Reform ___ notwendig.', options: ['ist', 'sei', 'wäre gewesen', 'wird'], answer: 1, explain: 'Konjunktiv I: sei' },
    { lv: 'B2', q: 'Wenn ich das früher gewusst ___, wäre ich gekommen.', options: ['habe', 'hätte', 'hatte', 'würde'], answer: 1, explain: '过去虚拟式 hätte' },
    { lv: 'C1', q: 'Streng ___, erfüllt der Entwurf nicht alle Kriterien.', options: ['genommen', 'nehmen', 'nehmend', 'genommene'], answer: 0, explain: 'streng genommen' },
    { lv: 'C1', q: 'Ohne deine Hilfe ___ ich das nicht geschafft.', options: ['hätte', 'habe', 'würde', 'wäre'], answer: 0, explain: '反事实过去 hätte' },
    { lv: 'C1', q: 'Wir müssen alle Faktoren in ___ ziehen.', options: ['Betracht', 'Frage', 'Kraft', 'Anspruch'], answer: 0, explain: 'in Betracht ziehen' },
    { lv: 'C1', q: 'Der Autor setzt sich kritisch ___ dem Fortschrittsbegriff auseinander.', options: ['mit', 'an', 'auf', 'über'], answer: 0, explain: 'sich auseinandersetzen mit + D' }
  ];

  window.Views.placement = function (root) {
    const st = U.viewState('placement', { answers: new Array(PLACEMENT.length).fill(null), submitted: false, recTier: null, byLv: null });

    function computeResult(answers) {
      const byLv = { A1: [0, 0], A2: [0, 0], B1: [0, 0], B2: [0, 0], C1: [0, 0] };
      PLACEMENT.forEach((q, i) => {
        byLv[q.lv][1]++;
        if (answers[i] === q.answer) byLv[q.lv][0]++;
      });
      const rate = lv => byLv[lv][0] / byLv[lv][1];
      let recTier = 1;
      if (rate('C1') >= 0.75) recTier = 4;
      else if (rate('B2') >= 0.75) recTier = 3;
      else if (rate('B1') >= 0.75) recTier = 2;
      return { byLv, recTier };
    }

    function draw() {
      const answers = st.answers, submitted = st.submitted;
      const answered = answers.filter(a => a !== null).length;
      const result = submitted && st.byLv && st.recTier ? { byLv: st.byLv, recTier: st.recTier } : null;
      root.innerHTML = `
        ${pageBar('诊断分班', 'Einstufungstest', `
          <button type="button" class="btn btn-sm" id="plBack">${icon('left', 14)} 返回课程</button>
        `)}
        <div class="panel panel-pad" style="margin-bottom:14px">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
            <div>
              <strong style="font-size:0.95rem">等级诊断 · 20 题</strong>
              <span class="meta-text" style="margin-left:8px">已答 ${answered} / ${PLACEMENT.length}</span>
            </div>
            ${!submitted ? `<button type="button" class="btn btn-primary btn-sm" id="plSubmit">提交诊断</button>` : `<button type="button" class="btn btn-sm" id="plRetry">${icon('rotate', 14)} 重新测试</button>`}
          </div>
        </div>

        ${result ? (() => {
          const t = window.TIERS[result.recTier];
          return `<div class="type-result" style="margin-bottom:14px">
            <h4>诊断结果：推荐从 ${t.code} ${t.label}（${t.range}）开始</h4>
            <div class="res-grid">
              ${Object.keys(result.byLv).map(lv => `<div class="res-cell"><div class="res-v">${result.byLv[lv][0]}/${result.byLv[lv][1]}</div><div class="res-k">${lv}</div></div>`).join('')}
            </div>
            <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap">
              <button type="button" class="btn btn-primary btn-sm" id="plGoCourses">进入 ${esc(t.label)} 课程</button>
              <button type="button" class="btn btn-sm" id="plGoHome">查看今日任务</button>
            </div>
          </div>`;
        })() : ''}

        <div style="display:flex;flex-direction:column;gap:10px">
          ${PLACEMENT.map((q, qi) => {
            const ua = answers[qi];
            return `
              <div class="quiz-card" style="margin-bottom:0" data-qi="${qi}">
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
                  <span class="tier-tag t${U.tierOf(q.lv)}">${esc(q.lv)}</span>
                  <span class="meta-text">第 ${qi + 1} 题</span>
                </div>
                <div class="quiz-q">${esc(q.q)}</div>
                <div class="quiz-opts">
                  ${q.options.map((o, oi) => {
                    let cls = 'quiz-opt pl-opt';
                    if (submitted) {
                      if (oi === q.answer) cls += ' correct';
                      else if (oi === ua) cls += ' wrong';
                    } else if (ua === oi) cls += ' correct';
                    return `<button type="button" class="${cls}" data-qi="${qi}" data-opt="${oi}" ${submitted ? 'disabled' : ''}>${String.fromCharCode(65 + oi)}. ${esc(o)}</button>`;
                  }).join('')}
                </div>
                ${submitted ? `<div class="quiz-fb show" style="color:${ua === q.answer ? 'var(--ok)' : 'var(--err)'}">${ua === q.answer ? '✓ 正确 · ' : '✗ 解析 · '}${esc(q.explain)}</div>` : ''}
              </div>`;
          }).join('')}
        </div>
      `;

      root.querySelector('#plBack')?.addEventListener('click', () => App.navigate('courses'));
      root.querySelector('#plRetry')?.addEventListener('click', () => {
        st.answers = new Array(PLACEMENT.length).fill(null); st.submitted = false; st.recTier = null; st.byLv = null;
        draw(); window.scrollTo({ top: 0, behavior: 'instant' });
      });
      root.querySelectorAll('.pl-opt').forEach(b => b.addEventListener('click', () => {
        if (st.submitted) return;
        st.answers[parseInt(b.dataset.qi, 10)] = parseInt(b.dataset.opt, 10);
        draw();
      }));
      root.querySelector('#plSubmit')?.addEventListener('click', () => {
        const { byLv, recTier } = computeResult(st.answers);
        st.submitted = true; st.byLv = byLv; st.recTier = recTier;
        App.state.tier = recTier;
        App.saveState();
        const sel = document.getElementById('tierSelect');
        if (sel) sel.value = String(recTier);
        App.recordActivity('exam', { id: 'placement', title: '诊断分班' });
        draw();
      });
      root.querySelector('#plGoCourses')?.addEventListener('click', () => App.navigate('courses'));
      root.querySelector('#plGoHome')?.addEventListener('click', () => App.navigate('home'));
    }
    draw();
  };

})();
