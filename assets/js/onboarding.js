/* ==========================================================================
   Entrance Animation · Level Onboarding · Recommendations
   ========================================================================== */
(function () {
  const GLYPHS = ['ä', 'ö', 'ü', 'ß', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'K', 'L', 'M', 'N', 'O', 'P', 'R', 'S', 'T', 'U', 'V', 'W', 'Z', 'Ä', 'Ö', 'Ü'];

  const RECS = {
    1: [
      { route: 'phonetics', icon: 'audio', name: '语音入门', meta: '字母表 · 长短元音与 ä ö ü' },
      { route: 'grammar', icon: 'grammar', name: '基础语法', meta: '四格、现在时、介词与冠词变格' },
      { route: 'reading', icon: 'reading', name: 'A1–A2 分级阅读', meta: '日常短文与德国文化长文' },
      { route: 'typing', icon: 'keyboard', name: '词汇打字', meta: 'ä ö ü ß 拼写与自动读音' }
    ],
    2: [
      { route: 'grammar', icon: 'grammar', name: 'B1 语法', meta: '关系从句、被动、虚拟式、状语从句' },
      { route: 'reading', icon: 'reading', name: 'B1 阅读', meta: '能源转型、居家办公、技术人才短缺' },
      { route: 'listening', icon: 'listening', name: 'B1 听力', meta: '面试、广播、讲座与访谈' },
      { route: 'typing', icon: 'keyboard', name: '句子打字', meta: 'B1 分级例句与 Tatoeba 语料' }
    ],
    3: [
      { route: 'grammar', icon: 'grammar', name: 'B2 语法', meta: '分词定语、名词化、虚拟式与间接引语' },
      { route: 'reading', icon: 'reading', name: 'B2 阅读', meta: 'AI 伦理、文学、城市气候与学习科学' },
      { route: 'listening', icon: 'listening', name: 'B2 听力', meta: '经济评论、文化与学术讲座' },
      { route: 'exam', icon: 'exam', name: 'B2 全真模拟', meta: '限时 60–80 题与写作范文' }
    ],
    4: [
      { route: 'grammar', icon: 'grammar', name: 'C1 学术语法', meta: '虚拟式、功能动词、分词结构与语篇' },
      { route: 'reading', icon: 'reading', name: 'C1 精读', meta: '学术长文、文学与记忆文化' },
      { route: 'listening', icon: 'listening', name: 'C1 学术精听', meta: 'AI 监管、人口、卡夫卡、语言学' },
      { route: 'corpus', icon: 'corpus', name: '真实语料', meta: '双语检索与句子打字' }
    ]
  };

  function buildGlyphs() {
    // Deterministic pseudo-random positions across the viewport
    const items = [];
    GLYPHS.forEach((g, i) => {
      const col = i % 7;
      const row = Math.floor(i / 7);
      const x = 6 + col * 14 + ((i * 37) % 9);
      const y = 8 + row * 21 + ((i * 53) % 13);
      const size = 20 + ((i * 17) % 48);
      const dur = 6 + ((i * 13) % 6);
      const delay = ((i * 29) % 25) / 10;
      const blur = i % 5 === 0 ? 1.5 : 0;
      const dx = (i % 2 === 0 ? 1 : -1) * (8 + (i * 7) % 18);
      const dy = (i % 3 === 0 ? -1 : 1) * (12 + (i * 11) % 22);
      const rot = (i % 2 === 0 ? 1 : -1) * (4 + (i * 5) % 12);
      items.push(`<span style="left:${x}%;top:${y}%;font-size:${size}px;--dur:${dur}s;--delay:${delay}s;--blur:${blur}px;--dx:${dx}px;--dy:${dy}px;--rot:${rot}deg">${g}</span>`);
    });
    return items.join('');
  }

  function buildParticles() {
    const items = [];
    for (let i = 0; i < 22; i++) {
      const left = 8 + (i * 41) % 84;
      const top = 30 + (i * 23) % 56;
      const dur = 2.4 + (i % 5) * 0.55;
      const delay = (i * 17 % 30) / 10;
      items.push(`<i style="left:${left}%;top:${top}%;--dur:${dur}s;--delay:${delay}s"></i>`);
    }
    return items.join('');
  }

  function open(opts) {
    const { firstRun, initialTier, onComplete } = opts;
    const Utils = window.Utils;
    const icon = Utils.icon;
    const TIERS = Utils.TIERS;

    let selectedTier = initialTier || 1;
    let stage = 'splash';
    let timer = null;

    const overlay = document.createElement('div');
    overlay.className = 'intro-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-label', '欢迎');
    document.body.appendChild(overlay);

    const finish = (route) => {
      if (timer) clearTimeout(timer);
      overlay.classList.add('leaving');
      setTimeout(() => {
        overlay.remove();
        onComplete({ tier: selectedTier, route });
      }, 540);
    };

    const renderSplash = () => {
      stage = 'splash';
      overlay.innerHTML = `
        <div class="intro-bg"></div>
        <div class="intro-grid"></div>
        <div class="intro-glyphs">${buildGlyphs()}</div>
        <div class="intro-particles">${buildParticles()}</div>
        <button class="intro-skip" type="button" id="introSkip">${icon('skip', 13)} 跳过</button>
        <div class="intro-splash">
          <div class="splash-ring-wrap">
            <div class="splash-ring-outer"></div>
            <div class="splash-ring"></div>
            <div class="splash-ring-pulse"></div>
            <div class="splash-logo">
              <img src="assets/img/logo-mark.png" alt="">
            </div>
          </div>
          <h1 class="splash-title">小黑喵德语学习室</h1>
          <div class="splash-sub">SCHWARZKATZE DEUTSCH</div>
          <div class="splash-line"><i></i></div>
        </div>
      `;
      overlay.querySelector('#introSkip').addEventListener('click', () => {
        if (firstRun) renderLevelPick(); else finish(null);
      });
      timer = setTimeout(() => {
        if (firstRun) renderLevelPick(); else finish(null);
      }, firstRun ? 2100 : 1150);
    };

    const renderLevelPick = () => {
      if (timer) clearTimeout(timer);
      stage = 'level';
      overlay.innerHTML = `
        <div class="intro-bg"></div>
        <div class="intro-grid"></div>
        <div class="intro-glyphs">${buildGlyphs()}</div>
        <div class="intro-guide">
          <div class="guide-head">
            <div class="guide-brand"><img src="assets/img/logo-mark.png" alt=""> 小黑喵德语学习室</div>
            <span class="guide-step">01 / 02</span>
          </div>
          <h2 class="guide-title">选择你的等级</h2>
          <p class="guide-sub">四大等级 · 对应欧标 A1–C1 与德语专业考级</p>
          <div class="tier-pick-grid">
            ${[1, 2, 3, 4].map(id => {
              const t = TIERS[id];
              return `
                <button type="button" class="tier-pick ${id === selectedTier ? 'active' : ''}" data-tier="${id}">
                  <span class="tp-code">${t.code} · ${t.label}</span>
                  <span class="tp-label">${t.label}</span>
                  <span class="tp-range">${t.range}</span>
                  <span class="tp-short">${t.short}</span>
                </button>
              `;
            }).join('')}
          </div>
          <div class="guide-actions">
            <button type="button" class="guide-btn" id="guideSkipAll">直接进入</button>
            <button type="button" class="guide-btn primary" id="guideNext">查看推荐 ${icon('arrowRight', 15)}</button>
          </div>
        </div>
      `;
      overlay.querySelectorAll('.tier-pick').forEach(btn => {
        btn.addEventListener('click', () => {
          selectedTier = parseInt(btn.dataset.tier, 10);
          overlay.querySelectorAll('.tier-pick').forEach(b => b.classList.toggle('active', b === btn));
        });
      });
      overlay.querySelector('#guideNext').addEventListener('click', renderRecommend);
      overlay.querySelector('#guideSkipAll').addEventListener('click', () => finish(null));
    };

    const renderRecommend = () => {
      stage = 'recs';
      const t = TIERS[selectedTier];
      const recs = RECS[selectedTier] || RECS[1];
      overlay.innerHTML = `
        <div class="intro-bg"></div>
        <div class="intro-grid"></div>
        <div class="intro-glyphs">${buildGlyphs()}</div>
        <div class="intro-guide">
          <div class="guide-head">
            <div class="guide-brand"><img src="assets/img/logo-mark.png" alt=""> 小黑喵德语学习室</div>
            <span class="guide-step">02 / 02</span>
          </div>
          <h2 class="guide-title">${t.code} ${t.label} · 推荐内容</h2>
          <p class="guide-sub">${t.range} 欧标 · ${t.short}</p>
          <div class="rec-grid">
            ${recs.map(r => `
              <button type="button" class="rec-card" data-route="${r.route}">
                <span class="rec-icon">${icon(r.icon, 18)}</span>
                <span class="rec-body">
                  <span class="rec-name" style="display:block">${r.name}</span>
                  <span class="rec-meta">${r.meta}</span>
                </span>
                <span class="rec-go">${icon('arrowRight', 15)}</span>
              </button>
            `).join('')}
          </div>
          <div class="guide-actions">
            <button type="button" class="guide-btn" id="guideBack">${icon('left', 15)} 换等级</button>
            <button type="button" class="guide-btn primary" id="guideEnter">进入学习 ${icon('arrowRight', 15)}</button>
          </div>
        </div>
      `;
      overlay.querySelectorAll('.rec-card').forEach(btn => {
        btn.addEventListener('click', () => finish(btn.dataset.route));
      });
      overlay.querySelector('#guideBack').addEventListener('click', renderLevelPick);
      overlay.querySelector('#guideEnter').addEventListener('click', () => finish(null));
    };

    renderSplash();
  }

  window.IntroFlow = { open };
})();
