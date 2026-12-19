/* ==========================================================================
   Core App · 路由、四等级状态、暗夜主题、侧栏折叠、引导入口
   ========================================================================== */
(function () {
  const STORAGE_KEY = 'schwarzkatze_deutsch_v2';

  const defaultState = {
    route: 'home',
    tier: 1,
    theme: 'light',
    sidebarCollapsed: false,
    onboardingDone: false,
    progress: {
      grammarMastered: [],
      vocabMastered: [],
      readingDone: [],
      listeningDone: [],
      typingBest: { wpm: 0, accuracy: 0, sessions: 0, umlautErrors: 0 },
      typingMistakes: [],
      vocabReview: [],
      srs: {},
      reviewLog: [],
      speakingDone: [],
      writingLog: [],
      examBest: {},
      activity: { date: '', count: 0 },
      streak: { count: 1, lastDate: '' },
      checkins: {},
      lastVisited: []
    }
  };

  function todayStr() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function addDaysStr(ds, delta) {
    const [y, m, d] = ds.split('-').map(Number);
    const t = new Date(y, m - 1, d + delta);
    return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
  }

  function computeStreak(checkins) {
    checkins = checkins || {};
    const today = todayStr();
    let cur = checkins[today] ? today : addDaysStr(today, -1);
    let n = 0;
    while (checkins[cur]) { n++; cur = addDaysStr(cur, -1); }
    return n;
  }

  function longestStreak(checkins) {
    const days = Object.keys(checkins || {}).sort();
    let best = 0, run = 0, prev = null;
    for (const d of days) {
      if (prev && addDaysStr(prev, 1) === d) run++; else run = 1;
      if (run > best) best = run;
      prev = d;
    }
    return best;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(defaultState));
      const p = JSON.parse(raw);
      const s = JSON.parse(JSON.stringify(defaultState));
      s.tier = p.tier || 1;
      s.theme = p.theme === 'dark' ? 'dark' : 'light';
      s.sidebarCollapsed = !!p.sidebarCollapsed;
      s.onboardingDone = !!p.onboardingDone;
      s.progress = Object.assign(s.progress, p.progress || {});
      s.progress.typingBest = Object.assign(defaultState.progress.typingBest, s.progress.typingBest || {});
      s.progress.examBest = s.progress.examBest || {};
      s.progress.srs = s.progress.srs || {};
      s.progress.reviewLog = s.progress.reviewLog || [];
      s.progress.speakingDone = s.progress.speakingDone || [];
      s.progress.writingLog = s.progress.writingLog || [];
      s.progress.activity = s.progress.activity || { date: '', count: 0 };
      s.progress.streak = s.progress.streak || { count: 1, lastDate: '' };
      s.progress.checkins = s.progress.checkins || {};
      const today = todayStr();
      if (s.progress.activity.date !== today) s.progress.activity = { date: today, count: 0 };
      if (Object.keys(s.progress.checkins).length) {
        s.progress.streak.count = computeStreak(s.progress.checkins) || 1;
      } else if (s.progress.streak.lastDate && s.progress.streak.lastDate !== today) {
        const diff = Math.round((new Date(today) - new Date(s.progress.streak.lastDate)) / 86400000);
        if (diff > 1) s.progress.streak.count = 1;
      }
      return s;
    } catch (e) {
      return JSON.parse(JSON.stringify(defaultState));
    }
  }

  const App = {
    state: loadState(),
    views: window.Views || {},
    routeParams: {}
  };

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        tier: App.state.tier,
        theme: App.state.theme,
        sidebarCollapsed: App.state.sidebarCollapsed,
        onboardingDone: App.state.onboardingDone,
        progress: App.state.progress
      }));
    } catch (e) {}
    updateSideStats();
  }

  const toast = (msg) => {
    const wrap = document.getElementById('toastWrap');
    if (!wrap) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity .2s';
      setTimeout(() => el.remove(), 220);
    }, 2000);
  };

  function recordActivity(kind, meta) {
    const p = App.state.progress;
    const today = todayStr();
    if (p.activity.date !== today) p.activity = { date: today, count: 0 };
    p.activity.count = (p.activity.count || 0) + 1;
    if (!p.checkins) p.checkins = {};
    if (!Object.keys(p.checkins).length && p.streak.lastDate !== today) {
      p.streak.count = (p.streak.count || 1) + (p.streak.lastDate ? 1 : 0);
      p.streak.lastDate = today;
    }
    if (kind && meta) {
      const ts = Date.now();
      p.lastVisited = (p.lastVisited || []).filter(x => !(x.kind === kind && x.id === meta.id));
      p.lastVisited.unshift({ kind, id: meta.id, title: meta.title || meta.id, time: ts, date: today });
      p.lastVisited = p.lastVisited.slice(0, 6);
    }
    saveState();
    maybeAutoCheckin();
  }

  /* ---------------- 今日 15 分钟任务流 (A) ---------------- */
  function ensureDailyPlan() {
    const p = App.state.progress;
    const today = todayStr();
    const tier = App.state.tier || 1;
    const match = (lv) => window.Utils ? window.Utils.matchTier(lv, tier) : true;
    const readings = window.DATA_READING || [];
    const listenings = window.DATA_LISTENING || [];
    const rDone = new Set(p.readingDone || []);
    const lDone = new Set(p.listeningDone || []);
    let plan = p.plan;
    if (!plan || plan.date !== today || plan.tier !== tier) {
      const rPool = readings.filter(x => match(x.level));
      const lPool = listenings.filter(x => match(x.level));
      const rPick = rPool.find(x => !rDone.has(x.id)) || rPool[0] || readings[0];
      const lPick = lPool.find(x => !lDone.has(x.id)) || lPool[0] || listenings[0];
      plan = {
        date: today, tier, vocabTarget: 10, autoChecked: false,
        readingId: rPick ? rPick.id : '',
        listeningId: lPick ? lPick.id : ''
      };
      p.plan = plan;
    }
    return plan;
  }

  function planStatus() {
    const p = App.state.progress;
    const plan = ensureDailyPlan();
    const dayStart = new Date(); dayStart.setHours(0, 0, 0, 0);
    const vocabCount = (p.reviewLog || []).filter(x => x.t >= dayStart.getTime()).length;
    const vocabTarget = plan.vocabTarget || 10;
    const vocabDone = vocabCount >= vocabTarget;
    const readingDone = !!plan.readingId && (p.readingDone || []).includes(plan.readingId);
    const listeningDone = !!plan.listeningId && (p.listeningDone || []).includes(plan.listeningId);
    return { plan, vocabCount, vocabTarget, vocabDone, readingDone, listeningDone, allDone: vocabDone && readingDone && listeningDone };
  }

  function maybeAutoCheckin() {
    const st = planStatus();
    if (st.allDone && !isCheckedIn()) {
      const res = doCheckin();
      if (App.state.progress.plan) App.state.progress.plan.autoChecked = true;
      saveState();
      toast(`今日任务完成 · 已自动打卡（连续 ${res.streak} 天）`);
    }
  }

  function isCheckedIn(ds) {
    const p = App.state.progress;
    return !!(p.checkins && p.checkins[ds || todayStr()]);
  }

  function doCheckin() {
    const p = App.state.progress;
    if (!p.checkins) p.checkins = {};
    const today = todayStr();
    const already = !!p.checkins[today];
    if (!already) {
      p.checkins[today] = { ts: Date.now(), count: p.activity.count || 0 };
    }
    p.streak.lastDate = today;
    p.streak.count = computeStreak(p.checkins);
    saveState();
    return { already, streak: p.streak.count };
  }

  function updateSideStats() {
    const p = App.state.progress;
    const count = p.activity.count || 0;
    const streakEl = document.getElementById('sideStreak');
    const goalEl = document.getElementById('sideGoal');
    const fillEl = document.getElementById('sideFill');
    const streak = Object.keys(p.checkins || {}).length ? computeStreak(p.checkins) : (p.streak.count || 1);
    if (streakEl) streakEl.textContent = `${streak} 天`;
    if (goalEl) goalEl.textContent = `${count}/30`;
    if (fillEl) fillEl.style.width = Math.min(100, Math.round(count / 30 * 100)) + '%';
    const cNav = document.getElementById('navCheckinCount');
    if (cNav) {
      cNav.textContent = isCheckedIn() ? '✓' : '';
      cNav.style.display = isCheckedIn() ? '' : 'none';
    }
    const srsNav = document.getElementById('navSrsCount');
    if (srsNav && window.SRS) {
      const st = window.SRS.stats();
      srsNav.textContent = st.due + st.new;
    }
  }

  const ROUTE_META = {
    home: { label: '总览', title: '学习总览' },
    courses: { label: '课程', title: '主题课程' },
    placement: { label: '诊断', title: '诊断分班' },
    checkin: { label: '打卡', title: '每日打卡' },
    srs: { label: '复习', title: '间隔复习' },
    phonetics: { label: '语音', title: '语音室' },
    grammar: { label: '语法', title: '语法百科' },
    vocab: { label: '词汇', title: '核心词汇' },
    reading: { label: '阅读', title: '分级阅读' },
    listening: { label: '听力', title: '听力训练' },
    typing: { label: '打字', title: '打字练习' },
    speaking: { label: '口语', title: '跟读与写作' },
    writing: { label: '写作', title: '写作诊断' },
    exam: { label: '测评', title: '等级测评' },
    report: { label: '报告', title: '学习报告' },
    materials: { label: '教材', title: '专业教材' },
    corpus: { label: '语料', title: '真实语料' },
    standards: { label: '标准', title: '等级标准' }
  };

  function applyTheme(theme) {
    App.state.theme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.dataset.theme = App.state.theme;
    const btn = document.getElementById('themeBtn');
    if (btn) {
      const Utils = window.Utils;
      btn.innerHTML = Utils.icon(App.state.theme === 'dark' ? 'sun' : 'moon', 16);
      const label = App.state.theme === 'dark' ? '白昼模式' : '暗夜模式';
      btn.dataset.tip = label;
      btn.title = label;
      btn.setAttribute('aria-label', label);
    }
  }

  function applySidebar() {
    const shell = document.getElementById('appShell');
    const btn = document.getElementById('collapseBtn');
    if (!shell) return;
    shell.classList.toggle('collapsed', !!App.state.sidebarCollapsed);
    if (btn && window.Utils) {
      const collapsed = !!App.state.sidebarCollapsed;
      btn.innerHTML = window.Utils.icon(collapsed ? 'panelOpen' : 'panelClose', 16);
      const label = collapsed ? '展开侧栏' : '收起侧栏';
      btn.dataset.tip = label;
      btn.title = label;
      btn.setAttribute('aria-label', label);
    }
  }

  function syncLevelSelect() {
    const sel = document.getElementById('tierSelect');
    if (sel) sel.value = String(App.state.tier || 1);
  }

  function navigate(route, params) {
    if (!ROUTE_META[route]) route = 'home';
    if (typeof App._cleanup === 'function') {
      try { App._cleanup(); } catch (e) {}
      App._cleanup = null;
    }
    App.state.route = route;
    App.routeParams = params || {};
    if (window.AudioEngine) window.AudioEngine.stopCurrent();
    document.getElementById('sidebar')?.classList.remove('open');

    document.querySelectorAll('.nav-item').forEach(btn => {
      const active = btn.dataset.route === route;
      btn.classList.toggle('active', active);
      if (active) btn.setAttribute('aria-current', 'page'); else btn.removeAttribute('aria-current');
    });

    const titleEl = document.getElementById('topbarTitle');
    if (titleEl) titleEl.textContent = ROUTE_META[route].title;

    const root = document.getElementById('viewRoot');
    if (!root) return;
    root.classList.remove('has-sticky-head');
    root.innerHTML = '';
    try {
      const fn = App.views[route];
      if (typeof fn === 'function') {
        const wrap = document.createElement('div');
        wrap.className = 'view-in';
        root.appendChild(wrap);
        fn(wrap, params || {});
        setupSticky(wrap);
      } else {
        root.innerHTML = '<div class="panel panel-pad">模块未就绪</div>';
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
    } catch (err) {
      console.error('Render error:', route, err);
      root.innerHTML = `<div class="panel panel-pad">页面异常：${String(err.message || err).slice(0, 80)}</div>`;
    }

    const hash = '#/' + route + (params && params.id ? '/' + params.id : '');
    if (location.hash !== hash) history.replaceState(null, '', hash);
    restoreSideNavScroll();
  }

  let sideNavScroll = 0;
  function restoreSideNavScroll() {
    const nav = document.querySelector('.side-nav');
    if (!nav) return;
    nav.scrollTop = sideNavScroll;
    requestAnimationFrame(() => { const n = document.querySelector('.side-nav'); if (n) n.scrollTop = sideNavScroll; });
  }

  /* ======================================================================
     Sticky page header stack: keep title bar + filter bars fixed under topbar
     ====================================================================== */
  const STICKY_SEL = '.page-bar, .g-detail-head, .filters, .letter-bar, .select-bar, .std-tabs';
  let stickyObs = null, stickyRO = null, stickyWrap = null, stickyRaf = 0;

  function measureStickyHead(head, wrap) {
    if (!head || !wrap) return;
    const h = Math.round(head.getBoundingClientRect().height);
    wrap.style.setProperty('--vhead-h', h + 'px');
  }

  function enhanceSticky(wrap) {
    if (!wrap || !wrap.isConnected) return;
    const host = wrap.parentElement;
    const first = wrap.firstElementChild;
    const markHost = (has) => { if (host) host.classList.toggle('has-sticky-head', !!has); };
    if (first && first.classList.contains('v-sticky-head')) {
      measureStickyHead(first, wrap);
      markHost(true);
      return;
    }
    if (!first || !(first.matches('.page-bar') || first.matches('.g-detail-head'))) {
      wrap.style.setProperty('--vhead-h', '0px');
      markHost(false);
      return;
    }
    const nodes = [];
    let n = first;
    while (n && n.nodeType === 1 && n.matches(STICKY_SEL)) {
      nodes.push(n);
      n = n.nextElementSibling;
    }
    const head = document.createElement('div');
    head.className = 'v-sticky-head';
    wrap.insertBefore(head, nodes[0]);
    nodes.forEach(x => head.appendChild(x));
    measureStickyHead(head, wrap);
    markHost(true);
    if (stickyRO) { try { stickyRO.disconnect(); } catch (e) {} }
    if (window.ResizeObserver) {
      stickyRO = new ResizeObserver(() => measureStickyHead(head, wrap));
      stickyRO.observe(head);
    }
  }

  function setupSticky(wrap) {
    if (stickyObs) { try { stickyObs.disconnect(); } catch (e) {} stickyObs = null; }
    if (stickyRO) { try { stickyRO.disconnect(); } catch (e) {} stickyRO = null; }
    stickyWrap = wrap;
    const run = () => {
      if (stickyRaf) cancelAnimationFrame(stickyRaf);
      stickyRaf = requestAnimationFrame(() => {
        stickyRaf = 0;
        if (stickyWrap && stickyWrap.isConnected) enhanceSticky(stickyWrap);
      });
    };
    run();
    if (window.MutationObserver) {
      stickyObs = new MutationObserver(() => run());
      stickyObs.observe(wrap, { childList: true });
    }
  }
  window.addEventListener('resize', () => {
    if (!stickyWrap) return;
    const head = stickyWrap.querySelector(':scope > .v-sticky-head');
    measureStickyHead(head, stickyWrap);
  });

  function parseHash() {
    const h = (location.hash || '').replace(/^#\/?/, '');
    if (!h) return { route: 'home', params: {} };
    const parts = h.split('/');
    const route = ROUTE_META[parts[0]] ? parts[0] : 'home';
    const params = {};
    if (parts[1]) params.id = decodeURIComponent(parts[1]);
    return { route, params };
  }

  function bindChrome() {
    // Hydrate static data-ico icons (nav, footer stats)
    if (window.Utils && window.Utils.icon) {
      document.querySelectorAll('[data-ico]').forEach(el => {
        el.innerHTML = window.Utils.icon(el.dataset.ico, 16);
      });
      const rb = document.getElementById('replayIntroBtn');
      if (rb) rb.innerHTML = window.Utils.icon('sparkles', 16);
      const gCount = document.getElementById('navGrammarCount');
      if (gCount) gCount.textContent = (window.DATA_GRAMMAR || []).length;
      const vCount = document.getElementById('navVocabCount');
      if (vCount) vCount.textContent = (window.DATA_VOCAB || []).length;
      const pHome = document.getElementById('navPhoneticsCount');
      if (pHome) pHome.textContent = (window.DATA_PHONETICS || []).length;
      const rHome = document.getElementById('navReadingCount');
      if (rHome) rHome.textContent = (window.DATA_READING || []).length;
      const lHome = document.getElementById('navListeningCount');
      if (lHome) lHome.textContent = (window.DATA_LISTENING || []).length;
      const eHome = document.getElementById('navExamCount');
      if (eHome) eHome.textContent = window.ExamEngine ? window.ExamEngine.getPapers().length : 20;
      const cHome = document.getElementById('navCoursesCount');
      if (cHome) cHome.textContent = (window.DATA_COURSES || []).length;
      const coCount = document.getElementById('navCorpusCount');
      if (coCount) {
        const totalCorpus = (window.TATOEBA_DE_CMN || []).length + (window.TATOEBA_DE_ENG || []).length;
        if (totalCorpus) coCount.textContent = totalCorpus >= 1000 ? (Math.floor(totalCorpus / 1000) + 'k') : String(totalCorpus);
      }
    }
    if (window.SRS) updateSideStats();
    const sideNav = document.querySelector('.side-nav');
    if (sideNav) sideNav.addEventListener('scroll', () => { sideNavScroll = sideNav.scrollTop; }, { passive: true });

    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.addEventListener('click', () => navigate(btn.dataset.route));
    });
    const brand = document.getElementById('sideBrand');
    if (brand) brand.addEventListener('click', () => navigate('home'));

    document.getElementById('menuBtn')?.addEventListener('click', () => {
      document.getElementById('sidebar')?.classList.toggle('open');
    });
    document.getElementById('collapseBtn')?.addEventListener('click', () => {
      App.state.sidebarCollapsed = !App.state.sidebarCollapsed;
      applySidebar();
      saveState();
    });
    document.getElementById('themeBtn')?.addEventListener('click', () => {
      applyTheme(App.state.theme === 'dark' ? 'light' : 'dark');
      saveState();
    });
    document.getElementById('replayIntroBtn')?.addEventListener('click', () => {
      launchIntro(true);
    });

    const sel = document.getElementById('tierSelect');
    if (sel) {
      sel.addEventListener('change', () => {
        App.state.tier = parseInt(sel.value, 10) || 1;
        saveState();
        navigate(App.state.route, App.routeParams.id ? { id: App.routeParams.id } : {});
      });
    }

    document.getElementById('backTopBtn')?.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  let introRunning = false;
  function launchIntro(firstRun) {
    if (introRunning || !window.IntroFlow) return;
    introRunning = true;
    window.IntroFlow.open({
      firstRun,
      initialTier: App.state.tier || 1,
      onComplete: ({ tier, route }) => {
        introRunning = false;
        if (tier) App.state.tier = tier;
        App.state.onboardingDone = true;
        saveState();
        syncLevelSelect();
        if (route) {
          navigate(route);
        } else if (App.state.route === 'home') {
          navigate('home');
        }
      }
    });
  }

  App.navigate = navigate;
  App.toast = toast;
  App.saveState = saveState;
  App.recordActivity = recordActivity;
  App.updateSideStats = updateSideStats;
  App.ensureDailyPlan = ensureDailyPlan;
  App.planStatus = planStatus;
  App.maybeAutoCheckin = maybeAutoCheckin;
  App.todayStr = todayStr;
  App.isCheckedIn = isCheckedIn;
  App.doCheckin = doCheckin;
  App.computeStreak = computeStreak;
  App.longestStreak = longestStreak;
  App.matchTier = (lv) => window.Utils.matchTier(lv, App.state.tier);
  App.tierTag = window.Utils.tierTag;
  window.App = App;
  window.toast = toast;

  window.Views = App.views;
  window.SubViews = window.SubViews || {};

  document.addEventListener('DOMContentLoaded', () => {
    applyTheme(App.state.theme);
    applySidebar();
    syncLevelSelect();
    bindChrome();

    const today = todayStr();
    if (!App.state.progress.streak.lastDate) {
      App.state.progress.streak.lastDate = today;
      App.state.progress.streak.count = 1;
    }
    saveState();

    const { route, params } = parseHash();
    navigate(route, params);

    // Entrance: fresh visitors get splash -> level guide -> recommendations; returning visitors get brief splash
    launchIntro(!App.state.onboardingDone);

    window.addEventListener('hashchange', () => {
      const parsed = parseHash();
      if (parsed.route !== App.state.route || JSON.stringify(parsed.params) !== JSON.stringify(App.routeParams)) {
        navigate(parsed.route, parsed.params);
      }
    });
  });
})();
