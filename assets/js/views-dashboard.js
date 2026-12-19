/* ==========================================================================
   View: Dashboard · Minimalist Studio Home
   ========================================================================== */
(function () {
  const DAILY = [
    {
      de: 'Sprachen sind Brücken zwischen Kulturen und Denkweisen.',
      zh: '语言是文化与思维方式之间的桥梁。',
      audio: 'assets/audio/daily/d1.mp3'
    },
    {
      de: 'Übung macht den Meister – auch bei den vier Fällen.',
      zh: '熟能生巧——德语四格也是如此。',
      audio: 'assets/audio/daily/d2.mp3'
    },
    {
      de: 'Wer eine Sprache lernt, gewinnt eine neue Perspektive auf die Welt.',
      zh: '学习一门语言，就获得了一种看世界的新视角。',
      audio: 'assets/audio/daily/d3.mp3'
    },
    {
      de: 'Heute ist der beste Tag, um mit dem ersten Kapitel zu beginnen.',
      zh: '今天就是翻开第一章的最佳日子。',
      audio: 'assets/audio/daily/d4.mp3'
    },
    {
      de: 'Kleine tägliche Schritte führen sicher zum großen Ziel.',
      zh: '每天迈出一小步，必将稳健抵达大目标。',
      audio: 'assets/audio/daily/d5.mp3'
    }
  ];

  const TIER_RECS = {
    1: ['phonetics', 'grammar', 'vocab', 'typing'],
    2: ['grammar', 'reading', 'listening', 'typing'],
    3: ['grammar', 'reading', 'listening', 'exam'],
    4: ['grammar', 'reading', 'listening', 'corpus']
  };

  const MODULES = [
    { route: 'checkin', icon: 'calendar', name: '每日打卡', meta: '打卡日历 · 连续天数 · 周记录' },
    { route: 'courses', icon: 'bookOpen', name: '主题课程', meta: '四等级主线单元 · 诊断分班' },
    { route: 'srs', icon: 'target', name: '间隔复习', meta: 'SRS 记忆调度 · 到期复习' },
    { route: 'phonetics', icon: 'audio', name: '语音室', meta: '音素卡片 · 字母表 · 听辨自测' },
    { route: 'grammar', icon: 'grammar', name: '语法百科', meta: '卡片式 · 性数格到 C1 学术语法' },
    { route: 'vocab', icon: 'vocab', name: '核心词汇', meta: '词典式详情 · 首字母/主题 · 复习本' },
    { route: 'reading', icon: 'reading', name: '分级阅读', meta: 'A1–C1 分级长文 · 译文 · 朗读' },
    { route: 'listening', icon: 'listening', name: '听力训练', meta: '对话 · 广播 · 讲座 · 双语字幕' },
    { route: 'typing', icon: 'keyboard', name: '打字练习', meta: '词义 · 听音 · 语境 · 句子 · 听写 · 复习' },
    { route: 'writing', icon: 'fileText', name: '写作与跟读', meta: '写作诊断 · 录音跟读' },
    { route: 'exam', icon: 'exam', name: '等级测评', meta: '全真模拟卷 · 随机组卷' },
    { route: 'standards', icon: 'award', name: '等级标准', meta: 'CEFR / Goethe 各级要求与词汇量' },
    { route: 'report', icon: 'sparkles', name: '学习报告', meta: '数据图表 · 导入导出' },
    { route: 'materials', icon: 'library', name: '专业教材', meta: '开放授权教材与讲义' },
    { route: 'corpus', icon: 'corpus', name: '真实语料', meta: 'Tatoeba 德中 / 德英双语' }
  ];

  window.Views = window.Views || {};
  window.Views.home = function (root) {
    const { icon, escHtml, TIERS, tierOf, matchTier } = window.Utils;
    const App = window.App;
    const p = App.state.progress;
    const tier = App.state.tier || 1;
    const daily = DAILY[new Date().getDate() % DAILY.length];

    const gAll = window.DATA_GRAMMAR, vAll = window.DATA_VOCAB, rAll = window.DATA_READING, lAll = window.DATA_LISTENING;
    const gSet = new Set(p.grammarMastered || []);
    const vSet = new Set(p.vocabMastered || []);
    const rSet = new Set(p.readingDone || []);
    const lSet = new Set(p.listeningDone || []);

    const tierStats = (t) => {
      const tg = gAll.filter(x => matchTier(x.level, t)).length;
      const td = gAll.filter(x => matchTier(x.level, t) && gSet.has(x.id)).length;
      const tv = vAll.filter(x => matchTier(x.level, t)).length;
      const tvd = vAll.filter(x => matchTier(x.level, t) && vSet.has(x.id)).length;
      const tr = rAll.filter(x => matchTier(x.level, t)).length;
      const trd = rAll.filter(x => matchTier(x.level, t) && rSet.has(x.id)).length;
      const tl = lAll.filter(x => matchTier(x.level, t)).length;
      const tld = lAll.filter(x => matchTier(x.level, t) && lSet.has(x.id)).length;
      const total = tg + tv + tr + tl;
      const done = td + tvd + trd + tld;
      return { tg, td, tv, tvd, tr, trd, tl, tld, total, done, pct: total ? Math.round(done / total * 100) : 0 };
    };

    const recs = TIER_RECS[tier] || TIER_RECS[1];
    const focusRoute = recs.find(r => r !== 'typing' && r !== 'exam' && r !== 'corpus') || recs[0];
    const focusMod = MODULES.find(m => m.route === focusRoute) || MODULES[0];
    const focusMeta = {
      phonetics: '22 音素 · 长短元音与 ä ö ü',
      grammar: `${TIERS[tier].range} 语法精讲与测验`,
      vocab: `${TIERS[tier].range} 核心词汇 · 带发音`,
      reading: `${TIERS[tier].range} 分级阅读与译文`,
      listening: `${TIERS[tier].range} 听力精练与字幕`,
      typing: '词汇、句子与听写训练',
      exam: '限时模拟与逐题解析',
      corpus: `${((window.TATOEBA_DE_CMN || []).length + (window.TATOEBA_DE_ENG || []).length).toLocaleString()} 句对检索与打字`
    }[focusRoute] || '';

    const visitedRoutes = { phonics: 'phonetics', grammar: 'grammar', vocab: 'vocab', reading: 'reading', listening: 'listening', typing: 'typing', exam: 'exam' };

    // Check-in module state
    const today = App.todayStr();
    const checkins = p.checkins || {};
    const streak = Object.keys(checkins).length ? App.computeStreak(checkins) : (p.streak.count || 1);
    const totalDays = Object.keys(checkins).length;
    const checkedToday = !!checkins[today];
    const weekDots = (() => {
      const wd = ['日', '一', '二', '三', '四', '五', '六'];
      const arr = [];
      for (let i = 6; i >= 0; i--) {
        const d = new Date(); d.setDate(d.getDate() - i);
        const ds = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        arr.push(`<span class="dc-dot ${checkins[ds] ? 'on' : ''} ${i === 0 ? 'today' : ''}" title="${ds}${checkins[ds] ? ' 已打卡' : ' 未打卡'}">${wd[d.getDay()]}</span>`);
      }
      return arr.join('');
    })();

    root.innerHTML = `
      ${(() => {
        let planSt = null;
        try {
          if (window.SRS && window.SRS.ensureNewCards) window.SRS.ensureNewCards(10);
          planSt = App.planStatus ? App.planStatus() : null;
        } catch (e) {}
        if (!planSt) return '';
        const pr = (window.DATA_READING || []).find(r => r.id === planSt.plan.readingId) || {};
        const pl = (window.DATA_LISTENING || []).find(l => l.id === planSt.plan.listeningId) || {};
        const doneN = (planSt.vocabDone ? 1 : 0) + (planSt.readingDone ? 1 : 0) + (planSt.listeningDone ? 1 : 0);
        const pct = Math.round(doneN / 3 * 100);
        return `
        <section class="plan-card panel">
          <div class="plan-head">
            <div>
              <div class="card-kicker">${icon('target', 12)} 今日任务 · 约 15 分钟 · ${TIERS[tier].code} ${TIERS[tier].range}</div>
              <div class="plan-title">今日 15 分钟学习流</div>
            </div>
            <div class="plan-progress-wrap">
              <div class="plan-progress"><i style="width:${pct}%"></i></div>
              <span class="meta-text">${doneN}/3 ${planSt.allDone ? '· 已完成 ✓' : ''}${checkedToday ? ' · 今日已打卡' : ' · 做完自动打卡'}</span>
            </div>
          </div>
          <div class="plan-steps">
            <button type="button" class="plan-step ${planSt.vocabDone ? 'done' : ''}" data-plan="vocab">
              <span class="plan-step-ico">${planSt.vocabDone ? icon('check', 15) : icon('vocab', 15)}</span>
              <span class="plan-step-body">
                <strong>1 · 复习 / 新词 ${planSt.vocabCount}/${planSt.vocabTarget}</strong>
                <em>间隔复习队列 · ${window.SRS ? window.SRS.stats().due : 0} 到期 · ${window.SRS ? window.SRS.stats().new : 0} 待学</em>
              </span>
            </button>
            <button type="button" class="plan-step ${planSt.readingDone ? 'done' : ''}" data-plan="reading">
              <span class="plan-step-ico">${planSt.readingDone ? icon('check', 15) : icon('reading', 15)}</span>
              <span class="plan-step-body">
                <strong>2 · 阅读 1 篇 ${pr.level ? '· ' + escHtml(pr.level) : ''}</strong>
                <em>${escHtml(pr.title || pr.titleZh || '分级阅读')}</em>
              </span>
            </button>
            <button type="button" class="plan-step ${planSt.listeningDone ? 'done' : ''}" data-plan="listening">
              <span class="plan-step-ico">${planSt.listeningDone ? icon('check', 15) : icon('listening', 15)}</span>
              <span class="plan-step-body">
                <strong>3 · 听力 1 段 ${pl.level ? '· ' + escHtml(pl.level) : ''}</strong>
                <em>${escHtml(pl.title || pl.titleZh || '听力训练')}</em>
              </span>
            </button>
          </div>
          <div class="plan-foot">
            <button type="button" class="btn btn-primary" id="planStart">${icon('play', 14)} ${planSt.allDone ? (checkedToday ? '今日已完成 · 再练一组' : '今日已完成 · 去打卡') : '一键开始'}</button>
            <span class="meta-text">三项全部完成后自动为你打卡；每次进入都会从这里接着做。</span>
          </div>
        </section>`;
      })()}

      <div class="dash-top">
        <section class="today-card">
          <div class="today-head">
            <span class="card-kicker">${icon('sparkles', 13)} 每日一句</span>
            <button class="ibtn bordered" id="dPlay" data-tip="朗读" aria-label="朗读">${icon('volume', 15)}</button>
          </div>
          <div class="today-de">${escHtml(daily.de)}</div>
          <div class="today-zh">${escHtml(daily.zh)}</div>
          <div class="today-row">
            <button class="btn btn-sm btn-primary" id="dType">${icon('keyboard', 14)} 打字</button>
            <button class="btn btn-sm" data-go="corpus">${icon('corpus', 14)} 语料库</button>
            <button class="btn btn-sm" data-go="listening">${icon('listening', 14)} 听力</button>
          </div>
        </section>

        <section class="focus-card">
          <div class="focus-main">
            <div class="focus-ico">${icon(focusMod.icon, 20)}</div>
            <div style="min-width:0;flex:1">
              <div class="card-kicker">${icon('target', 12)} 当前推荐 · ${TIERS[tier].code} ${TIERS[tier].label}</div>
              <div class="focus-title">${focusMod.name}</div>
              <div class="focus-meta">${escHtml(focusMeta)}</div>
            </div>
          </div>
          <div class="today-row">
            <button class="btn btn-primary btn-sm" id="focusGo">${icon('play', 13)} 开始</button>
            <button class="btn btn-sm" id="focusChange">${icon('shuffle', 13)} 推荐内容</button>
          </div>
        </section>
      </div>

      <div class="stat-row">
        <div class="stat-box"><span class="v">${gSet.size}<small style="font-weight:400;color:var(--text-3)">/${gAll.length}</small></span><span class="k">语法</span></div>
        <div class="stat-box"><span class="v">${vSet.size}<small style="font-weight:400;color:var(--text-3)">/${vAll.length}</small></span><span class="k">词汇</span></div>
        <div class="stat-box"><span class="v">${rSet.size + lSet.size}<small style="font-weight:400;color:var(--text-3)">/${rAll.length + lAll.length}</small></span><span class="k">读写听</span></div>
        <div class="stat-box"><span class="v">${p.typingBest.wpm || 0}<small style="font-weight:400;color:var(--text-3)"> WPM</small></span><span class="k">打字最佳</span></div>
      </div>

      <div class="dash-checkin panel">
        <div class="dc-left">
          <span class="dc-ico">${icon('flame', 18)}</span>
          <div>
            <div class="dc-title">连续打卡 <strong>${streak}</strong> 天 <span class="meta-text">· 累计 ${totalDays} 天 · 今日${checkedToday ? '已打卡' : '未打卡'}</span></div>
            <div class="dc-week">${weekDots}<span class="meta-text" style="margin-left:6px">近 7 天</span></div>
          </div>
        </div>
        <div class="dc-right">
          ${checkedToday
            ? `<button type="button" class="btn btn-sm" id="dashCheckin" disabled>${icon('checkCircle', 14)} 今日已打卡</button>`
            : `<button type="button" class="btn btn-sm btn-primary" id="dashCheckin">${icon('checkCircle', 14)} 今日打卡</button>`}
          <button type="button" class="btn btn-sm" data-go="checkin">${icon('calendar', 14)} 打卡日历</button>
          <button type="button" class="btn btn-sm" data-go="standards">${icon('award', 14)} 等级标准</button>
        </div>
      </div>

      <div class="today-loop panel panel-pad" style="margin-bottom:16px">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap">
          <div><strong style="font-family:var(--font-display);font-size:1.05rem">今日学习闭环</strong> <span class="meta-text" style="margin-left:8px">到期复习 ${window.SRS ? window.SRS.stats().due : 0} · 待学 ${window.SRS ? window.SRS.stats().new : 0}</span></div>
          <div class="chips">
            <button type="button" class="chip" data-go="srs">${icon('target', 12)} 间隔复习</button>
            <button type="button" class="chip" data-go="courses">${icon('bookOpen', 12)} 主题课程</button>
            <button type="button" class="chip" data-go="writing">${icon('fileText', 12)} 写作 / 跟读</button>
            <button type="button" class="chip" data-go="placement">${icon('sparkles', 12)} 等级诊断</button>
            <button type="button" class="chip" data-go="report">${icon('target', 12)} 学习报告</button>
          </div>
        </div>
      </div>

      <div class="sec-head"><h3>四等级路径</h3><span class="meta-text">点击切换当前等级</span></div>
      <div class="tiers-grid">
        ${[1, 2, 3, 4].map(id => {
          const t = TIERS[id];
          const st = tierStats(id);
          return `
            <button class="tier-card ${id === tier ? 'active' : ''}" data-tier="${id}">
              <div class="tier-card-top">
                <span class="tier-tag t${id}">${t.code} · ${t.range}</span>
                <span class="tc-range">${st.pct}%</span>
              </div>
              <h4>${t.label}</h4>
              <div class="tc-bar"><i style="width:${st.pct}%"></i></div>
              <div class="tc-sub">${st.done}/${st.total} · ${t.short}</div>
            </button>
          `;
        }).join('')}
      </div>

      <div class="sec-head"><h3>学习模块</h3></div>
      <div class="mod-grid">
        ${MODULES.map(m => `
          <button class="mod-tile" data-go="${m.route}">
            <span class="mod-tile-ico">${icon(m.icon, 17)}</span>
            <span class="mod-tile-body">
              <span class="mod-tile-name" style="display:block">${m.name}</span>
              <span class="mod-tile-meta">${m.meta}</span>
            </span>
            ${icon('arrowRight', 14)}
          </button>
        `).join('')}
      </div>

      ${(p.lastVisited || []).length ? `
        <div class="sec-head"><h3>最近</h3></div>
        <div class="chips">
          ${p.lastVisited.slice(0, 6).map(x => `<button class="chip" data-go="${visitedRoutes[x.kind] || 'home'}">${icon('clock', 12)} ${escHtml(x.title || x.kind)}</button>`).join('')}
        </div>
      ` : ''}
    `;

    root.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => App.navigate(b.dataset.go)));
    root.querySelectorAll('[data-plan]').forEach(b => b.addEventListener('click', () => {
      const st = App.planStatus();
      const kind = b.dataset.plan;
      if (kind === 'vocab') App.navigate('srs');
      else if (kind === 'reading') App.navigate('reading', st.plan.readingId ? { id: st.plan.readingId } : {});
      else if (kind === 'listening') App.navigate('listening', st.plan.listeningId ? { id: st.plan.listeningId } : {});
    }));
    root.querySelector('#planStart')?.addEventListener('click', () => {
      const st = App.planStatus();
      if (!st.vocabDone) return App.navigate('srs');
      if (!st.readingDone) return App.navigate('reading', st.plan.readingId ? { id: st.plan.readingId } : {});
      if (!st.listeningDone) return App.navigate('listening', st.plan.listeningId ? { id: st.plan.listeningId } : {});
      if (!App.isCheckedIn()) { const res = App.doCheckin(); App.navigate('home'); window.toast(`打卡成功 · 连续 ${res.streak} 天`); return; }
      App.navigate('srs');
    });
    root.querySelectorAll('[data-tier]').forEach(b => b.addEventListener('click', () => {
      App.state.tier = parseInt(b.dataset.tier, 10);
      const sel = document.getElementById('tierSelect');
      if (sel) sel.value = String(App.state.tier);
      App.saveState();
      App.navigate('home');
    }));

    root.querySelector('#focusGo')?.addEventListener('click', () => App.navigate(focusRoute));
    root.querySelector('#dashCheckin')?.addEventListener('click', () => {
      const res = App.doCheckin();
      window.toast(res.already ? '今天已经打过卡了' : `打卡成功 · 连续 ${res.streak} 天`);
      App.navigate('home');
    });
    root.querySelector('#focusChange')?.addEventListener('click', () => {
      const idx = recs.indexOf(focusRoute);
      const nextRoute = recs[(idx + 1) % recs.length];
      App.navigate(nextRoute);
    });

    root.querySelector('#dPlay')?.addEventListener('click', (e) => {
      const btn = e.currentTarget;
      window.AudioEngine.playLocal(daily.audio, btn).then(ok => {
        if (!ok && !btn.classList.contains('is-playing')) window.AudioEngine.speakFallback(daily.de, btn);
      });
    });
    root.querySelector('#dType')?.addEventListener('click', () => {
      App.navigate('typing', { mode: 'sentence', customSentence: daily.de, customZh: daily.zh });
    });
  };
})();
