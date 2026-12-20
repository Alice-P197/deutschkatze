  window.Views.exam = function (root) {
    const curTier = String(App.state.tier || 1);
    const ST = U.viewState('exam', { tierFilter: curTier, view: 'papers', lastTier: curTier, session: null });
    if (ST.lastTier !== curTier) { ST.lastTier = curTier; ST.tierFilter = curTier; }

    function stopSessionTimer(session) {
      if (session && session.timer) { clearInterval(session.timer); session.timer = null; }
    }
    App._cleanup = () => { stopSessionTimer(ST.session); };

    function drawHome() {
      window.AudioEngine && window.AudioEngine.stopCurrent && window.AudioEngine.stopCurrent();
      const tierFilter = ST.tierFilter, view = ST.view;
      const papers = (window.ExamEngine ? window.ExamEngine.getPapers() : (window.DATA_EXAMS || []));
      const best = App.state.progress.examBest || {};
      const guides = window.DATA_EXAM_GUIDES || [];
      const shown = papers.filter(p => U.tierOf(p.level) === parseInt(tierFilter, 10));

      root.innerHTML = `
        <div class="page-bar">
          <h2 class="page-title">等级测评<small>Prüfung</small></h2>
          <div class="page-tools">
            <div class="seg" role="group">
              <button type="button" class="seg-btn ${view === 'papers' ? 'active' : ''}" data-view="papers">模拟卷</button>
              <button type="button" class="seg-btn ${view === 'guides' ? 'active' : ''}" data-view="guides">考试指南</button>
            </div>
            ${view === 'papers' ? `<button type="button" class="btn btn-primary btn-sm" id="exRandom" title="按当前等级随机生成一套全真卷">${icon('shuffle', 14)} 随机组卷</button>` : ''}
          </div>
        </div>

        ${view === 'papers' ? `
          <div class="filters">
            <div class="seg" role="group">
              ${[['1', 'L1 入门 A1–A2'], ['2', 'L2 进阶 B1'], ['3', 'L3 高阶 B2'], ['4', 'L4 精通 C1']].map(([v, l]) => `<button type="button" class="seg-btn ${tierFilter === v ? 'active' : ''}" data-tf="${v}">${l}</button>`).join('')}
            </div>
            <span class="spacer"></span>
            <span class="meta-text">${papers.length} 套全真卷 · 共 ${papers.reduce((s, p) => s + p.totalQuestions, 0)} 题</span>
          </div>

          <div class="exam-grid">
            ${shown.map(p => {
              const b = best[p.id];
              return `
                <article class="panel exam-card">
                  <div class="ec-top">
                    <span class="tier-tag t${U.tierOf(p.level)}">${esc(p.level)}</span>
                    <span class="exam-meta">${p.totalQuestions} 题 · ${Math.round(p.timeLimit / 60)} 分</span>
                  </div>
                  <h4>${esc(p.title)}</h4>
                  <p>阅读 ${p.sections[0].questions.length} · 听力 ${p.sections[1].questions.length} · 语法词汇 ${p.sections[2].questions.length} · 写作 1</p>
                  <div class="ec-foot">
                    ${b ? `<span class="exam-best">最佳 ${b.score}/${b.total}（${b.pct}%）</span>` : `<span class="meta-text">未作答</span>`}
                    <button type="button" class="btn btn-primary btn-sm ex-start" data-pid="${esc(p.id)}">${icon('play', 12)} 开考</button>
                  </div>
                </article>
              `;
            }).join('')}
          </div>
        ` : `
          <div class="exam-grid">
            ${guides.map(g => `
              <article class="panel guide-card">
                <span class="gc-tag">${esc(g.levels)}</span>
                <h4>${esc(g.name)}</h4>
                <div class="meta-text">${esc(g.zh)}</div>
                <p>${esc(g.target)}</p>
                <p class="meta-text">${esc(g.sections)}</p>
                <div class="gc-tip"><strong>建议</strong> ${esc(g.tips)}</div>
                ${g.link ? `<div class="mat-actions"><a class="btn btn-sm" href="${esc(g.link)}" target="_blank" rel="noopener">${icon('external', 13)} 官网</a></div>` : ''}
              </article>
            `).join('')}
          </div>
        `}
      `;

      root.querySelectorAll('[data-view]').forEach(b => b.addEventListener('click', () => { ST.view = b.dataset.view; drawHome(); }));
      root.querySelectorAll('[data-tf]').forEach(b => b.addEventListener('click', () => { ST.tierFilter = b.dataset.tf; drawHome(); }));
      root.querySelectorAll('.ex-start').forEach(b => b.addEventListener('click', () => {
        const p = papers.find(x => x.id === b.dataset.pid);
        if (p) startExam(p);
      }));
      root.querySelector('#exRandom')?.addEventListener('click', () => {
        const lvMap = { '1': 'A2', '2': 'B1', '3': 'B2', '4': 'C1' };
        const lv = lvMap[ST.tierFilter] || 'A2';
        const paper = window.ExamEngine.buildRandomPaper(lv);
        startExam(paper);
      });
    }

    function startExam(paper) {
      stopSessionTimer(ST.session);
      // Flatten sections into a single ordered question list, each with section meta
      const flat = [];
      (paper.sections || []).forEach(sec => {
        (sec.questions || []).forEach(q => flat.push(Object.assign({}, q, { sectionName: sec.name, sectionId: sec.id })));
      });
      const session = {
        paper, flat,
        answers: new Array(flat.length).fill(null),
        submitted: false,
        remaining: paper.timeLimit || 2700,
        curIdx: 0,
        writingText: '',
        showModel: false,
        filterSection: 'ALL',
        timer: null
      };
      ST.session = session;
      runSession(session);
    }

    function runSession(session) {
      const { paper, flat } = session;
      const stopTimer = () => stopSessionTimer(session);
      if (session.timer) { clearInterval(session.timer); session.timer = null; }

      function drawRunner() {
        stopTimer();
        const answers = session.answers, submitted = session.submitted, curIdx = session.curIdx;
        const filterSection = session.filterSection, remaining = session.remaining;
        const mm = String(Math.floor(remaining / 60)).padStart(2, '0');
        const ss = String(remaining % 60).padStart(2, '0');
        const answered = answers.filter(a => a !== null).length;
        const q = flat[curIdx];
        const secIds = [...new Set(flat.map(x => x.sectionId))];

        // Section counts
        const counts = {};
        flat.forEach((x, i) => {
          counts[x.sectionId] = counts[x.sectionId] || { total: 0, done: 0 };
          counts[x.sectionId].total++;
          if (answers[i] !== null) counts[x.sectionId].done++;
        });

        root.innerHTML = `
          <div class="g-detail-head">
            <button type="button" class="ibtn bordered" id="exBack" data-tip="返回" aria-label="返回">${icon('left', 16)}</button>
            <div class="g-detail-title">
              <div style="display:flex;gap:6px;align-items:center;margin-bottom:2px">
                <span class="tier-tag t${U.tierOf(paper.level)}">${esc(paper.level)}</span>
                <span class="meta-text">${flat.length} 题 · 已答 ${answered}</span>
              </div>
              <h2 style="font-size:1.25rem">${esc(paper.title)}</h2>
            </div>
            <div class="timer ${remaining < 180 ? 'low' : ''}">${icon('clock', 15)} ${mm}:${ss}</div>
            ${!submitted ? `<button type="button" class="btn btn-primary btn-sm" id="exSubmit">${icon('check', 14)} 交卷</button>` : `<button type="button" class="btn btn-sm" id="exRetry">${icon('rotate', 14)} 重考</button>`}
          </div>

          <div class="filters" style="margin-bottom:10px">
            <div class="seg" role="group">
              <button type="button" class="seg-btn ${filterSection === 'ALL' ? 'active' : ''}" data-sec="ALL">全部 ${flat.length}</button>
              ${secIds.map(sid => `<button type="button" class="seg-btn ${filterSection === sid ? 'active' : ''}" data-sec="${sid}">${sid === 'lesen' ? '阅读' : sid === 'hoeren' ? '听力' : '语法词汇'} ${counts[sid]?.done || 0}/${counts[sid]?.total || 0}</button>`).join('')}
            </div>
            <span class="spacer"></span>
            <div class="chips" style="gap:3px;flex-wrap:nowrap;overflow-x:auto;max-width:100%">
              ${flat.map((_, i) => `<button type="button" class="qnav-btn ${i === curIdx ? 'active' : ''} ${answers[i] !== null ? 'done' : ''}" data-qnav="${i}" style="width:26px;height:24px;border-radius:4px;border:1px solid var(--border);background:${i === curIdx ? 'var(--accent)' : answers[i] !== null ? 'var(--ok-soft)' : 'var(--surface)'};color:${i === curIdx ? '#fff' : 'var(--text-2)'};font-size:.7rem;font-family:var(--font-mono)">${i + 1}</button>`).join('')}
            </div>
          </div>

          <div class="panel panel-pad" style="min-height:380px">
            ${renderQuestionCard(q, curIdx, flat, answers, submitted)}
            ${!submitted ? `
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:16px;padding-top:12px;border-top:1px solid var(--border)">
                <button type="button" class="btn btn-sm" id="exPrev" ${curIdx === 0 ? 'disabled' : ''}>${icon('left', 14)} 上一题</button>
                <span class="meta-text">${curIdx + 1} / ${flat.length}</span>
                <button type="button" class="btn btn-primary btn-sm" id="exNextQ" ${curIdx === flat.length - 1 ? 'disabled' : ''}>下一题 ${icon('right', 14)}</button>
              </div>
            ` : ''}
          </div>

          ${paper.writing ? renderWriting(paper.writing, submitted, session.showModel, session.writingText) : ''}

          ${submitted ? renderSummary(flat, answers, paper) : ''}
        `;

        root.querySelector('#exBack').addEventListener('click', () => {
          stopTimer(); window.AudioEngine.stopCurrent();
          ST.session = null;
          drawHome();
        });
        root.querySelector('#exRetry')?.addEventListener('click', () => startExam(paper));
        root.querySelectorAll('[data-sec]').forEach(b => b.addEventListener('click', () => {
          session.filterSection = b.dataset.sec;
          if (session.filterSection !== 'ALL') {
            const first = flat.findIndex(x => x.sectionId === session.filterSection);
            if (first >= 0) session.curIdx = first;
          }
          drawRunner();
        }));
        root.querySelectorAll('[data-qnav]').forEach(b => b.addEventListener('click', () => { session.curIdx = parseInt(b.dataset.qnav, 10); drawRunner(); }));
        root.querySelector('#exPrev')?.addEventListener('click', () => { if (session.curIdx > 0) { session.curIdx--; drawRunner(); } });
        root.querySelector('#exNextQ')?.addEventListener('click', () => { if (session.curIdx < flat.length - 1) { session.curIdx++; drawRunner(); } });

        // Option buttons
        root.querySelectorAll('.ex-opt').forEach(btn => btn.addEventListener('click', () => {
          if (session.submitted) return;
          const qi = parseInt(btn.dataset.qi, 10);
          const oi = parseInt(btn.dataset.opt, 10);
          session.answers[qi] = oi;
          drawRunner();
        }));
        root.querySelectorAll('.ex-audio').forEach(btn => btn.addEventListener('click', () => {
          window.AudioEngine.playLocal(btn.dataset.audio, btn);
        }));

        // Submit
        root.querySelector('#exSubmit')?.addEventListener('click', () => {
          session.submitted = true;
          stopTimer();
          grade(flat, session.answers, paper);
          drawRunner();
        });

        // Writing controls
        const ta = root.querySelector('#exWriting');
        if (ta) {
          ta.addEventListener('input', () => {
            session.writingText = ta.value;
            const wc = root.querySelector('#exWordCount');
            if (wc) {
              const words = session.writingText.trim() ? session.writingText.trim().split(/\s+/).length : 0;
              wc.textContent = words + ' 词';
              wc.style.color = words >= (paper.writing.minWords || 30) ? 'var(--ok)' : 'var(--text-3)';
            }
          });
        }
        root.querySelector('#exModelBtn')?.addEventListener('click', () => { session.showModel = !session.showModel; drawRunner(); });

        // Timer (only while the exam is still in progress)
        if (!session.submitted) {
          session.timer = setInterval(() => {
            if (session.submitted) { stopTimer(); return; }
            session.remaining--;
            if (session.remaining <= 0) {
              session.remaining = 0;
              session.submitted = true;
              stopTimer();
              grade(flat, session.answers, paper);
              drawRunner();
              return;
            }
            const tEl = root.querySelector('.timer');
            if (tEl) {
              const m2 = String(Math.floor(session.remaining / 60)).padStart(2, '0');
              const s2 = String(session.remaining % 60).padStart(2, '0');
              tEl.innerHTML = `${icon('clock', 15)} ${m2}:${s2}`;
              tEl.classList.toggle('low', session.remaining < 180);
            }
          }, 1000);
        }
      }

      drawRunner();
    }

    function renderQuestionCard(q, qi, flat, answers, submitted) {
      if (!q) return '';
      const userAns = answers[qi];
      const passageHtml = q.passage ? `<div class="de-text" style="font-size:0.96rem;margin:0 0 12px;max-height:190px;overflow-y:auto"><div style="font-size:0.76rem;color:var(--text-3);margin-bottom:4px">${esc(q.passageTitle || '')}</div>${esc(q.passage).replace(/\n\n/g, '</p><p>')}</div>` : '';
      const audioHtml = q.audio ? `<div style="margin-bottom:8px"><button type="button" class="btn btn-sm ex-audio" data-audio="${esc(q.audio)}">${icon('volume', 14)} 播放音频 · ${esc(q.audioTitle || '')}</button></div>` : '';
      const fbHtml = submitted ? `<div class="quiz-fb show" style="color:${userAns === q.answer ? 'var(--ok)' : 'var(--err)'}">${userAns === q.answer ? '✓ 正确 · ' : `✗ ${userAns === null ? '未答' : '错误'}，正确答案 ${String.fromCharCode(65 + q.answer)} · `}${esc(q.explain || '')}</div>` : '';

      return `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
          <span class="sec-pill">${esc(q.section || q.sectionName || '题目')}</span>
          <span class="meta-text">第 ${qi + 1} 题 / ${flat.length}</span>
        </div>
        ${passageHtml}
        ${audioHtml}
        <div class="quiz-q" style="font-size:1.02rem;margin-bottom:10px">${esc(q.q)}</div>
        <div class="quiz-opts">
          ${q.options.map((opt, oi) => {
            let cls = 'quiz-opt ex-opt';
            if (submitted) {
              if (oi === q.answer) cls += ' correct';
              else if (oi === userAns) cls += ' wrong';
            } else if (userAns === oi) {
              cls += ' correct';
            }
            return `<button type="button" class="${cls}" data-qi="${qi}" data-opt="${oi}" ${submitted ? 'disabled' : ''}>${String.fromCharCode(65 + oi)}. ${esc(opt)}</button>`;
          }).join('')}
        </div>
        ${fbHtml}
      `;
    }

    function renderWriting(w, submitted, showModel, writingText) {
      const words = writingText.trim() ? writingText.trim().split(/\s+/).length : 0;
      return `
        <div class="panel panel-pad" style="margin-top:14px">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px">
            <div><span class="sec-pill">写作 · Schreiben</span> <strong style="margin-left:6px">${esc(w.title)}</strong></div>
            <span id="exWordCount" class="meta-text" style="color:${words >= (w.minWords || 30) ? 'var(--ok)' : 'var(--text-3)'}">${words} 词</span>
          </div>
          <p style="margin:0 0 10px;font-size:0.88rem;color:var(--text-2);line-height:1.6">${esc(w.prompt)}</p>
          <textarea id="exWriting" class="input" style="width:100%;height:140px;padding:10px;font-family:var(--font-body);font-size:0.98rem;line-height:1.7;resize:vertical" placeholder="Bitte schreiben Sie hier auf Deutsch...">${esc(writingText)}</textarea>
          <div style="display:flex;gap:8px;align-items:center;margin-top:8px;flex-wrap:wrap">
            <button type="button" class="btn btn-sm" id="exModelBtn">${icon('eye', 14)} ${showModel ? '隐藏范文' : '范文与评分'}</button>
            <span class="meta-text">要求 ≥ ${w.minWords || 30} 词</span>
          </div>
          ${showModel ? `
            <div style="margin-top:10px">
              <div class="zh-block" style="white-space:pre-wrap">${esc(w.model)}</div>
              <div class="chips">${(w.criteria || []).map(c => `<span class="note-chip">${esc(c)}</span>`).join('')}</div>
            </div>
          ` : ''}
        </div>
      `;
    }

    function grade(flat, answers, paper) {
      let score = 0;
      flat.forEach((q, i) => { if (answers[i] === q.answer) score++; });
      const total = flat.length || 1;
      const pct = Math.round(score / total * 100);
      const best = App.state.progress.examBest || (App.state.progress.examBest = {});
      const prev = best[paper.id];
      if (!prev || score > prev.score) best[paper.id] = { score, total, pct, date: U.todayStr() };
      App.recordActivity('exam', { id: paper.id, title: `${paper.title} ${score}/${total}` });
      App.saveState();
    }

    function renderSummary(flat, answers, paper) {
      let score = 0;
      const bySec = {};
      flat.forEach((q, i) => {
        const ok = answers[i] === q.answer;
        if (ok) score++;
        const sid = q.sectionId || 'other';
        bySec[sid] = bySec[sid] || { ok: 0, total: 0 };
        bySec[sid].total++;
        if (ok) bySec[sid].ok++;
      });
      const total = flat.length || 1;
      const pct = Math.round(score / total * 100);
      const passed = pct >= 60;
      const secNames = { lesen: '阅读', hoeren: '听力', sprach: '语法词汇' };
      const wrong = flat.map((q, i) => ({ q, me: answers[i], i })).filter(x => x.me !== x.q.answer);

      return `
        <div class="type-result" style="margin-top:14px;background:${passed ? 'var(--ok-soft)' : 'var(--warn-soft)'};border-color:${passed ? 'color-mix(in srgb,var(--ok) 40%,transparent)' : 'color-mix(in srgb,var(--warn) 40%,transparent)'}">
          <h4 style="color:${passed ? 'var(--ok)' : 'var(--warn)'}">${passed ? '✓ 合格' : '未达 60% 合格线'} · ${score} / ${total}（${pct}%）</h4>
          <div class="res-grid">
            ${Object.keys(bySec).map(sid => `<div class="res-cell"><div class="res-v">${bySec[sid].ok}/${bySec[sid].total}</div><div class="res-k">${secNames[sid] || sid}</div></div>`).join('')}
          </div>
          ${wrong.length ? `<div class="meta-text" style="margin-top:8px">错题 ${wrong.length} 道，点击题号回看解析</div>` : `<div style="color:var(--ok);font-size:0.84rem;margin-top:6px">全部答对</div>`}
        </div>
      `;
    }

    if (ST.session) runSession(ST.session); else drawHome();
  };

