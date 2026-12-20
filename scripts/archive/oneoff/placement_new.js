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

