/* ==========================================================================
   Views: Check-in (每日打卡) · Standards (CEFR / Goethe 等级标准)
   ========================================================================== */
(function () {
  const esc = (s) => window.Utils.escHtml(s);
  const icon = (n, s) => window.Utils.icon(n, s);

  function pad2(n) { return String(n).padStart(2, '0'); }
  function dstr(y, m, d) { return `${y}-${pad2(m + 1)}-${pad2(d)}`; }

  /* ======================================================================
     1. CHECK-IN · 每日打卡
     ====================================================================== */
  window.Views.checkin = function (root) {
    const App = window.App;
    const p = App.state.progress;
    const today = App.todayStr();
    const now = new Date();
    const st = window.Utils.viewState('checkin', { viewY: now.getFullYear(), viewM: now.getMonth() });

    function monthRecords(y, m) {
      const ck = p.checkins || {};
      let n = 0;
      Object.keys(ck).forEach(k => {
        const [yy, mm] = k.split('-').map(Number);
        if (yy === y && mm === m + 1) n++;
      });
      return n;
    }

    function renderCalendar(y, m) {
      const ck = p.checkins || {};
      const first = new Date(y, m, 1);
      const startOffset = (first.getDay() + 6) % 7; // Monday first
      const daysInMonth = new Date(y, m + 1, 0).getDate();
      const cells = [];
      for (let i = 0; i < startOffset; i++) cells.push('<span class="ck-cell is-empty"></span>');
      for (let d = 1; d <= daysInMonth; d++) {
        const ds = dstr(y, m, d);
        const checked = !!ck[ds];
        const isToday = ds === today;
        const isFuture = new Date(y, m, d) > new Date(now.getFullYear(), now.getMonth(), now.getDate());
        cells.push(`<span class="ck-cell ${checked ? 'is-checked' : ''} ${isToday ? 'is-today' : ''} ${isFuture ? 'is-future' : ''}" data-date="${ds}" data-done="${checked ? '1' : '0'}" title="${ds}${checked ? ' · 已打卡' : ''}">${checked ? icon('check', 12) : ''}<em>${d}</em></span>`);
      }
      return cells.join('');
    }

    function todayItems() {
      const items = (p.lastVisited || []).filter(x => (x.date === today) || (x.time && new Date(x.time).toDateString() === new Date().toDateString()));
      return items;
    }

    function draw() {
      const ck = p.checkins || {};
      const checkedToday = !!ck[today];
      const streak = Object.keys(ck).length ? App.computeStreak(ck) : (p.streak.count || 1);
      const longest = Math.max(App.longestStreak(ck), streak);
      const total = Object.keys(ck).length;
      const mCount = monthRecords(st.viewY, st.viewM);
      const items = todayItems();
      const isCurMonth = st.viewY === now.getFullYear() && st.viewM === now.getMonth();
      const y = now.getFullYear(), m = now.getMonth();
      const dObj = new Date(y, m, 1 + now.getDate() - 1);
      const wdNames = ['日', '一', '二', '三', '四', '五', '六'];
      const todayLabel = `${now.getFullYear()} 年 ${now.getMonth() + 1} 月 ${now.getDate()} 日 · 星期${wdNames[now.getDay()]}`;
      const recent = Object.keys(ck).sort().reverse().slice(0, 12);

      root.innerHTML = `
        <div class="page-bar">
          <h2 class="page-title">每日打卡<small>Tagescheck</small></h2>
          <div class="page-tools">
            <span class="meta-text">连续 <strong style="color:var(--accent);font-family:var(--font-mono)">${streak}</strong> 天</span>
          </div>
        </div>

        <div class="ck-layout">
          <section class="panel panel-pad ck-main">
            <div class="ck-head">
              <div>
                <div class="card-kicker">${icon('calendar', 12)} 今日</div>
                <div class="ck-today-title">${todayLabel}</div>
                <div class="meta-text" style="margin-top:4px">${checkedToday ? '今天已完成打卡，继续保持。' : '完成任意学习任务后，点击右侧按钮完成今日打卡。'}</div>
              </div>
              <div class="ck-head-actions">
                ${checkedToday
                  ? `<button type="button" class="btn ck-btn-done" id="ckDo" disabled>${icon('checkCircle', 16)} 今日已打卡</button>`
                  : `<button type="button" class="btn btn-primary ck-btn-do" id="ckDo">${icon('checkCircle', 16)} 今日打卡</button>`}
              </div>
            </div>

            <div class="ck-cal-top">
              <button type="button" class="ibtn bordered" id="ckPrev" aria-label="上个月">${icon('left', 15)}</button>
              <strong class="ck-month">${st.viewY} 年 ${st.viewM + 1} 月</strong>
              <button type="button" class="ibtn bordered" id="ckNext" aria-label="下个月" ${isCurMonth ? 'disabled' : ''}>${icon('right', 15)}</button>
              <span class="meta-text" style="margin-left:auto">${st.viewY === y && st.viewM === m ? '本月已打卡 ' + mCount + ' 天' : '该月已打卡 ' + mCount + ' 天'}</span>
            </div>
            <div class="ck-weekdays">
              ${['一', '二', '三', '四', '五', '六', '日'].map(x => `<span>${x}</span>`).join('')}
            </div>
            <div class="ck-grid" id="ckGrid">
              ${renderCalendar(st.viewY, st.viewM)}
            </div>

            <div class="ck-today-list">
              <div class="ck-sub-title">今日学习记录 <span class="meta-text">${items.length ? items.length + ' 项' : ''}</span></div>
              ${items.length
                ? `<div class="chips">${items.slice(0, 6).map(x => `<span class="chip">${icon('check', 12)} ${esc(x.title || x.kind)}</span>`).join('')}</div>`
                : `<div class="meta-text">今天还没有学习记录。去 ${`<button type="button" class="chip" data-go="vocab">词汇</button>`} 或 ${`<button type="button" class="chip" data-go="reading">阅读</button>`} 学一项，回来再打卡。</div>`}
            </div>
          </section>

          <aside class="ck-side">
            <div class="panel panel-pad">
              <h4 class="ck-side-h">打卡统计</h4>
              <div class="ck-stats">
                <div class="ck-stat"><span class="v">${streak}</span><span class="k">当前连续（天）</span></div>
                <div class="ck-stat"><span class="v">${longest}</span><span class="k">最长连续（天）</span></div>
                <div class="ck-stat"><span class="v">${mCount}</span><span class="k">本月打卡（天）</span></div>
                <div class="ck-stat"><span class="v">${total}</span><span class="k">累计打卡（天）</span></div>
              </div>
            </div>
            <div class="panel panel-pad">
              <h4 class="ck-side-h">最近打卡</h4>
              ${recent.length ? recent.map(d => {
                const info = ck[d] || {};
                return `<div class="stat-line"><span>${d}${d === today ? ' <span class="tier-tag t1" style="margin-left:4px">今天</span>' : ''}</span><strong>${info.count ? info.count + ' 项' : '已打卡'}</strong></div>`;
              }).join('') : '<div class="meta-text">还没有打卡记录。</div>'}
            </div>
            <div class="panel panel-pad">
              <h4 class="ck-side-h">规则说明</h4>
              <div class="meta-text" style="line-height:1.75">
                · 每天完成任意模块的学习后，点一次「今日打卡」即可记录当天。<br>
                · 连续打卡天数按自然日计算，中断一天后重新计数。<br>
                · 记录仅保存在本机浏览器（localStorage），可在「报告」中导出备份。
              </div>
            </div>
          </aside>
        </div>
      `;

      root.querySelector('#ckPrev')?.addEventListener('click', () => {
        st.viewM--; if (st.viewM < 0) { st.viewM = 11; st.viewY--; }
        draw();
      });
      root.querySelector('#ckNext')?.addEventListener('click', () => {
        if (st.viewY === now.getFullYear() && st.viewM === now.getMonth()) return;
        st.viewM++; if (st.viewM > 11) { st.viewM = 0; st.viewY++; }
        draw();
      });
      root.querySelector('#ckDo')?.addEventListener('click', () => {
        const res = App.doCheckin();
        window.toast(res.already ? '今天已经打过卡了' : `打卡成功 · 连续 ${res.streak} 天`);
        draw();
      });
      root.querySelectorAll('#ckGrid .ck-cell[data-done="1"]').forEach(c => c.addEventListener('click', () => {
        const ds = c.dataset.date;
        const info = ck[ds] || {};
        window.toast(`${ds} 已打卡${info.count ? ' · 当时完成 ' + info.count + ' 项练习' : ''}`);
      }));
      root.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => App.navigate(b.dataset.go)));
    }
    draw();
  };

  /* ======================================================================
     2. STANDARDS · CEFR / Goethe 等级标准与词汇量
     ====================================================================== */
  const LEVELS = [
    {
      code: 'A1', rank: 1, tier: 1, title: '入门 · Breakthrough', short: '零基础',
      target: 650, targetNote: '约 650 词（累计）',
      basis: 'Goethe-Zertifikat A1 Wortliste（官方词表）',
      hours: '约 80–100 学时',
      exam: 'Goethe-Zertifikat A1 · Start Deutsch 1',
      examParts: '听力 ≈15 分钟（15 题）· 阅读 ≈25 分钟（20 题）· 写作 ≈20 分钟 · 口语 ≈15 分钟（3 部分）',
      canDo: [
        '能理解并使用熟悉的日常用语与简单句子（自我介绍、购物、问路等）。',
        '能就自己、家人及具体物品进行简单问答。',
        '对方语速慢、清晰时，能完成简单日常交流。',
        '能读懂简短告示与表格，写出简短留言或明信片。'
      ],
      grammar: ['名词词性与定/不定冠词', '现在时规则与不规则变位', '主格 / 宾格 / 与格基础', 'W 问句、一般疑问句与基本语序', '可分动词、情态动词', 'nicht / kein 否定与物主冠词', '时间地点介词基础', 'und / aber / oder / denn 简单连接']
    },
    {
      code: 'A2', rank: 2, tier: 1, title: '初阶 · Waystage', short: '基本交流',
      target: 1300, targetNote: '约 1,300 词（累计）',
      basis: 'Goethe-Zertifikat A2 Wortliste（官方词表）',
      hours: '约 180–200 学时',
      exam: 'Goethe-Zertifikat A2',
      examParts: '阅读 ≈30 分钟 · 听力 ≈30 分钟 · 写作 ≈30 分钟 · 口语 ≈15 分钟（3 部分）',
      canDo: [
        '能理解与个人、家庭、购物、工作直接相关的句子。',
        '能处理日常生活中的简单任务与简短对话。',
        '能描述个人背景、直接环境及切身需求。',
        '能写简短的个人信件、邮件与说明。'
      ],
      grammar: ['现在完成时 Perfekt 与过去时 Präteritum', '四格完整变格与形容词变格基础', '反身动词与可分/不可分动词', '情态动词及过去形式', '比较级与最高级', 'dass / ob 宾语从句与 weil / wenn 状语从句', '方向与位置介词（in/an/auf + A/D）', '第二格基础与常见固定搭配']
    },
    {
      code: 'B1', rank: 3, tier: 2, title: '进阶 · Threshold', short: '独立表达',
      target: 2400, targetNote: '约 2,400 词（累计）',
      basis: 'Goethe-Zertifikat B1 Wortliste（官方词表）',
      hours: '约 350–650 学时',
      exam: 'Goethe-Zertifikat B1（另：telc B1 / ÖSD B1）',
      examParts: '阅读 ≈65 分钟（30 分）· 听力 ≈40 分钟（30 分）· 写作 ≈60 分钟（30 分）· 口语 ≈15 分钟（100 分）',
      canDo: [
        '能应对旅行、求职、租房等大多数日常场景。',
        '能连贯叙述经历、事件、梦想、希望与目标。',
        '能就熟悉话题简要说明理由和观点。',
        '能写出关于熟悉主题、结构清晰的连贯文本。'
      ],
      grammar: ['被动态 werden + Partizip II', '虚拟式 II（愿望、假设、礼貌请求）', '关系从句与关系代词', '各类从句：weil / dass / obwohl / damit / während / nachdem / bevor / sodass / indem', '不定式结构 zu + Infinitiv 与 um … zu', '形容词变格完整体系与 all- / welch- 词尾', '介词固定搭配与动词配价', '分词作定语基础与比较结构']
    },
    {
      code: 'B2', rank: 4, tier: 3, title: '高阶 · Vantage', short: '学术进阶',
      target: 4000, targetNote: '约 4,000 词（累计，大纲常用范围）',
      basis: 'Goethe-Zertifikat B2 不发布封闭词表；以主流教材与考试大纲 4,000–5,000 词为参照',
      hours: '约 600–800 学时',
      exam: 'Goethe-Zertifikat B2（另：telc B2 / TestDaF 预备）',
      examParts: '阅读 ≈65 分钟（30 分）· 听力 ≈40 分钟（30 分）· 写作 ≈75 分钟（30 分）· 口语 ≈15 分钟（100 分）',
      canDo: [
        '能理解复杂文章的主旨与具体论点，包括专业讨论。',
        '能就广泛话题进行较流畅、自然的交流。',
        '能针对当前议题阐述立场，列出利弊。',
        '能写出清晰详尽、观点明确的议论文与报告。'
      ],
      grammar: ['虚拟式 II 过去时与完成时', '被动态替代形式：sich lassen / sein + zu + Inf. / -bar -lich 形容词', '分词结构与从句压缩', '名词化 Nominalisierung 与动词化', '功能动词结构 Funktionsverbgefüge', '逻辑连接词：je … desto / zwar … aber / einerseits … andererseits / dennoch / folglich', '间接引语与 Konjunktiv I 基础', '关系从句进阶（was / wo(r)+介词）与复杂介词搭配']
    },
    {
      code: 'C1', rank: 5, tier: 4, title: '精通 · Effective Operational Proficiency', short: '高级学术',
      target: 6000, targetNote: '约 6,000 词（累计，C1/TestDaF 建议 5,000–8,000）',
      basis: 'Goethe-Zertifikat C1 / TestDaF：不发布封闭词表，按 5,000–8,000 词累计要求取 6,000 为达标线',
      hours: '约 800–1,000 学时',
      exam: 'Goethe-Zertifikat C1 · TestDaF（4×TDN）',
      examParts: '阅读 ≈65 分钟 · 听力 ≈40 分钟 · 写作 ≈80 分钟 · 口语 ≈15 分钟（TestDaF：阅读 60′ / 听力 40′ / 写作 60′ / 口语 35′）',
      canDo: [
        '能理解各类长而复杂的文本，能把握隐含意义与言外之意。',
        '能流畅自然地表达，无需明显搜索词汇。',
        '能在社交、学术与职业场景中灵活、有效地使用语言。',
        '能就复杂主题写出结构清晰、衔接紧密、详略得当的文章。'
      ],
      grammar: ['Konjunktiv I / II 全套（间接引语、非真实条件、让步、祝愿）', '分词定语与分词结构压缩（Partizipialattribute / Partizipialkonstruktionen）', '名词化—动词化转换（Verbalstil ↔ Nominalstil）与学术名词风格', '功能动词结构进阶与固定搭配', '被动态替代、情态与推测表达', '论证衔接与信息结构（主题—述题、前场/后场）', '同义替换、省略与替代、复杂定语从句', '学术写作高频句式（Aus der Grafik geht hervor, dass … / Es lässt sich ableiten, dass …）']
    }
  ];

  window.Views.standards = function (root) {
    const U = window.Utils;
    const App = window.App;
    const curTier = String(App.state.tier || 1);
    const initCur = (window.TIERS && window.TIERS[App.state.tier || 1]) ? (window.TIERS[App.state.tier || 1].cefr[0] || 'A1') : 'A1';
    const vstate = U.viewState('standards', { cur: initCur === 'A2' && (App.state.tier || 1) === 1 ? 'A1' : initCur, lastTier: curTier });
    if (vstate.lastTier !== curTier) {
      vstate.lastTier = curTier;
      const t = window.TIERS[App.state.tier || 1];
      vstate.cur = (t && t.cefr[0]) || 'A1';
      if (vstate.cur === 'A2' && (App.state.tier || 1) === 1) vstate.cur = 'A1';
    }
    let cur = vstate.cur;
    const rankOf = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5 };

    function statsFor(code) {
      const r = rankOf[code];
      const vocab = window.DATA_VOCAB || [];
      const exact = vocab.filter(v => v.level === code).length;
      const cum = vocab.filter(v => (rankOf[v.level] || 9) <= r).length;
      const grammar = (window.DATA_GRAMMAR || []).filter(g => g.level === code).length;
      const reading = (window.DATA_READING || []).filter(x => x.level === code).length;
      const listening = (window.DATA_LISTENING || []).filter(x => x.level === code).length;
      let exam = 0;
      try { if (window.ExamEngine) { const ps = window.ExamEngine.getPapers() || []; exam = ps.filter(p => String(p.level || '').includes(code) || String(p.title || '').includes(code)).length; } } catch (e) {}
      return { exact, cum, grammar, reading, listening, exam };
    }

    function draw() {
      const L = LEVELS.find(x => x.code === cur) || LEVELS[0];
      const st = statsFor(L.code);
      const pct = Math.min(100, Math.round(st.cum / L.target * 100));
      const met = st.cum >= L.target;

      root.innerHTML = `
        <div class="page-bar">
          <h2 class="page-title">等级标准<small>CEFR &amp; Goethe-Standards</small></h2>
          <div class="page-tools">
            <span class="meta-text">词汇量 · 能力要求 · 语法 · 考试</span>
          </div>
        </div>

        <div class="std-tabs">
          ${LEVELS.map(x => {
            const s = statsFor(x.code);
            const ok = s.cum >= x.target;
            return `<button type="button" class="std-tab ${x.code === L.code ? 'active' : ''}" data-code="${x.code}">
              <span class="std-tab-code">${x.code}</span>
              <span class="std-tab-body">
                <strong>${esc(x.title.split(' · ')[0])}</strong>
                <em>累计词 ${s.cum} / 目标 ${x.target.toLocaleString()} ${ok ? '✓' : ''}</em>
              </span>
            </button>`;
          }).join('')}
        </div>

        <div class="std-grid">
          <section class="panel panel-pad std-main">
            <div class="std-head">
              <div>
                <span class="tier-tag t${L.tier}">${L.code}</span>
                <span class="meta-text" style="margin-left:6px">${esc(L.title)}</span>
              </div>
              <span class="std-badge ${met ? 'ok' : 'warn'}">${met ? '词汇量达标 ✓' : '词汇量进行中'}</span>
            </div>

            <h3 class="std-title">${L.code} 词汇量要求</h3>
            <div class="std-word-row">
              <div class="std-word-box">
                <span class="k">标准要求（累计）</span>
                <span class="v">${L.target.toLocaleString()} <small>词</small></span>
                <span class="note">${esc(L.targetNote)}</span>
              </div>
              <div class="std-word-box accent">
                <span class="k">本站累计收录</span>
                <span class="v">${st.cum.toLocaleString()} <small>词</small></span>
                <span class="note">其中 ${L.code} 级新增 ${st.exact} 词 · 覆盖 ${pct}%</span>
              </div>
              <div class="std-word-box">
                <span class="k">参考依据</span>
                <span class="note" style="line-height:1.65">${esc(L.basis)}</span>
                <span class="note">建议学时：${esc(L.hours)}</span>
              </div>
            </div>
            <div class="std-bar"><i style="width:${pct}%"></i></div>
            <div class="meta-text" style="margin-top:6px">注：歌德 A1 / A2 / B1 为官方公开词表累计口径；B2 / C1 官方不发布封闭词表，采用主流教材与考试大纲常用范围。</div>

            <h3 class="std-title" style="margin-top:20px">能力要求（Can-do）</h3>
            <ul class="std-list">
              ${L.canDo.map(x => `<li>${icon('checkCircle', 14)}<span>${esc(x)}</span></li>`).join('')}
            </ul>

            <h3 class="std-title" style="margin-top:20px">语法与表达要求</h3>
            <div class="chips std-chips">
              ${L.grammar.map(x => `<span class="chip">${esc(x)}</span>`).join('')}
            </div>

            <h3 class="std-title" style="margin-top:20px">对应考试</h3>
            <div class="std-exam">
              <strong>${esc(L.exam)}</strong>
              <div class="meta-text" style="margin-top:4px;line-height:1.7">${esc(L.examParts)}</div>
            </div>
          </section>

          <aside class="std-side">
            <div class="panel panel-pad">
              <h4 class="ck-side-h">本站 ${L.code} 资源覆盖</h4>
              <div class="stat-line"><span>词汇（${L.code} 级）</span><strong>${st.exact} 词</strong></div>
              <div class="stat-line"><span>词汇（A1–${L.code} 累计）</span><strong>${st.cum} 词</strong></div>
              <div class="stat-line"><span>语法卡片</span><strong>${st.grammar} 张</strong></div>
              <div class="stat-line"><span>分级阅读</span><strong>${st.reading} 篇</strong></div>
              <div class="stat-line"><span>听力训练</span><strong>${st.listening} 篇</strong></div>
              <div class="stat-line"><span>模拟试卷</span><strong>${st.exam} 套</strong></div>
              <div class="chips" style="margin-top:10px">
                <button type="button" class="chip" data-go="vocab">${icon('vocab', 12)} 去背词</button>
                <button type="button" class="chip" data-go="grammar">${icon('grammar', 12)} 语法卡</button>
                <button type="button" class="chip" data-go="exam">${icon('exam', 12)} 模拟测评</button>
              </div>
            </div>
            <div class="panel panel-pad">
              <h4 class="ck-side-h">五级词汇量对照</h4>
              <table class="std-table">
                <thead><tr><th>级别</th><th>标准累计</th><th>本站累计</th><th>状态</th></tr></thead>
                <tbody>
                  ${LEVELS.map(x => {
                    const s = statsFor(x.code);
                    const ok = s.cum >= x.target;
                    return `<tr class="${x.code === L.code ? 'is-cur' : ''}" data-jump="${x.code}" style="cursor:pointer">
                      <td><strong>${x.code}</strong></td>
                      <td>${x.target.toLocaleString()}</td>
                      <td>${s.cum.toLocaleString()}</td>
                      <td style="color:${ok ? 'var(--ok)' : 'var(--warn)'};font-weight:600">${ok ? '达标 ✓' : '不足'}</td>
                    </tr>`;
                  }).join('')}
                </tbody>
              </table>
            </div>
            <div class="panel panel-pad">
              <h4 class="ck-side-h">说明</h4>
              <div class="meta-text" style="line-height:1.75">
                CEFR（欧洲语言共同参考框架）把语言能力分为 A1–C2 六级，本站覆盖 A1–C1 五个等级，对应 L1（A1–A2）/ L2（B1）/ L3（B2）/ L4（C1）四档学习路径。
              </div>
            </div>
          </aside>
        </div>
      `;

      root.querySelectorAll('.std-tab').forEach(b => b.addEventListener('click', () => { vstate.cur = b.dataset.code; cur = vstate.cur; draw(); }));
      root.querySelectorAll('[data-jump]').forEach(tr => tr.addEventListener('click', () => { vstate.cur = tr.dataset.jump; cur = vstate.cur; draw(); }));
      root.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => App.navigate(b.dataset.go)));
    }
    draw();
  };
})();
