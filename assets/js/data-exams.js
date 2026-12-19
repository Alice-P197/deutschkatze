/* ==========================================================================
   Full Mock Exam System · 全真模拟试卷生成器（多套完整试卷 + 随机组卷）
   Sections: Leseverstehen 阅读 · Hörverstehen 听力 · Sprachbausteine 语法词汇 · Schreiben 写作
   ========================================================================== */
(function () {
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffleSeeded(arr, rng) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const LEVEL_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1'];
  function levelIdx(lv) { return Math.max(0, LEVEL_ORDER.indexOf(lv)); }
  function levelsFor(lv) {
    const i = levelIdx(lv);
    if (i === 0) return ['A1'];
    if (i === 1) return ['A1', 'A2'];
    if (i === 2) return ['A2', 'B1'];
    if (i === 3) return ['B1', 'B2'];
    return ['B2', 'C1'];
  }

  /* Build vocab questions: article choice / zh->de / de->zh */
  function buildVocabQuestions(level, count, rng, usedStems) {
    const pool = (window.DATA_VOCAB || []).filter(v => levelsFor(level).includes(v.level) && v.zh);
    const nouns = pool.filter(v => v.article === 'der' || v.article === 'die' || v.article === 'das');
    const others = pool.filter(v => v.zh && v.base && v.base.length >= 2);
    const out = [];

    const pickDistractors = (arr, exclude, n, keyFn) => {
      const res = [];
      const seen = new Set([keyFn(exclude)]);
      const shuffled = shuffleSeeded(arr, rng);
      for (const x of shuffled) {
        const k = keyFn(x);
        if (!seen.has(k)) { seen.add(k); res.push(x); if (res.length >= n) break; }
      }
      return res;
    };

    const types = ['article', 'zh2de', 'de2zh', 'de2zh', 'zh2de'];
    let guard = 0;
    while (out.length < count && guard < count * 40) {
      guard++;
      const type = types[out.length % types.length];
      if (type === 'article') {
        if (!nouns.length) continue;
        const v = nouns[Math.floor(rng() * nouns.length)];
        const qText = `请选出正确冠词：___ ${v.base}（${v.zh}）`;
        if (usedStems.has(qText)) continue;
        usedStems.add(qText);
        const opts = ['der', 'die', 'das', 'kein'].slice();
        const correctIdx = opts.indexOf(v.article);
        // shuffle options deterministically
        const order = shuffleSeeded([0, 1, 2, 3], rng);
        const finalOpts = order.map(i => opts[i]);
        out.push({
          section: '词汇 · 冠词', q: qText, options: finalOpts,
          answer: order.indexOf(correctIdx), vid: v.id,
          explain: `${v.de}（${v.zh}）是${v.article === 'der' ? '阳性' : v.article === 'die' ? '阴性' : '中性'}名词，单数第一格冠词为 ${v.article}。`
        });
      } else if (type === 'zh2de') {
        if (others.length < 5) continue;
        const v = others[Math.floor(rng() * others.length)];
        const qText = `“${v.zh}” 对应的德语是：`;
        if (usedStems.has(qText)) continue;
        usedStems.add(qText);
        const wrong = pickDistractors(others, v, 3, x => x.de);
        const entries = shuffleSeeded([v, ...wrong], rng);
        out.push({
          section: '词汇 · 中译德', q: qText, options: entries.map(x => x.de),
          answer: entries.findIndex(x => x.de === v.de), vid: v.id,
          explain: `${v.de} = ${v.zh}${v.en ? '（' + v.en + '）' : ''}${v.ex ? '；例：' + v.ex : ''}`
        });
      } else {
        if (others.length < 5) continue;
        const v = others[Math.floor(rng() * others.length)];
        const qText = `“${v.de}” 的中文含义是：`;
        if (usedStems.has(qText)) continue;
        usedStems.add(qText);
        const wrong = pickDistractors(others, v, 3, x => x.zh);
        const entries = shuffleSeeded([v, ...wrong], rng);
        out.push({
          section: '词汇 · 德译中', q: qText, options: entries.map(x => x.zh),
          answer: entries.findIndex(x => x.zh === v.zh), vid: v.id,
          explain: `${v.de} 意为“${v.zh}”${v.ex ? '。例句：' + v.ex : ''}`
        });
      }
    }
    return out;
  }

  /* Build cloze questions from grammar example sentences */
  const STOP_OK = /\b(der|die|das|den|dem|des|ein|eine|einen|einem|einer|eines|mit|auf|in|im|am|an|zu|zum|zur|von|vom|bei|beim|für|über|unter|vor|nach|aus|seit|hat|habe|hast|ist|sind|bin|wird|werden|wurde|kann|können|muss|müssen|will|wollen|soll|sollte|wäre|hätte|nicht|kein|keine|keinen|weil|dass|wenn|obwohl|damit|um)\b/i;

  function buildClozeQuestions(level, count, rng, usedStems) {
    const allowed = levelsFor(level);
    const examples = [];
    (window.DATA_GRAMMAR || []).forEach(g => {
      if (!allowed.includes(g.level)) return;
      (g.examples || []).forEach(ex => {
        examples.push({ de: ex.de, zh: ex.zh, en: ex.en, topic: g.title, level: g.level });
      });
    });
    // Also pull from listening transcripts? keep to grammar examples + reading excerpts
    const out = [];
    let guard = 0;
    while (out.length < count && guard < count * 30) {
      guard++;
      const ex = examples[Math.floor(rng() * examples.length)];
      const tokens = ex.de.match(/[A-Za-zÄÖÜäöüß]+|[.,!?;:„“"]/g) || [];
      const candidates = [];
      tokens.forEach((tk, i) => {
        if (/^[A-Za-zÄÖÜäöüß]+$/.test(tk) && tk.length >= 3 && STOP_OK.test(tk)) candidates.push(i);
      });
      if (!candidates.length) continue;
      const idx = candidates[Math.floor(rng() * candidates.length)];
      const correct = tokens[idx];
      const blanked = tokens.map((t, i) => i === idx ? '___' : t).join(' ').replace(/\s+([.,!?;:])/g, '$1');
      // build distractors from same POS-ish pool
      let distPool = Object.values({
        'der': ['der', 'die', 'das', 'dem'], 'die': ['die', 'der', 'das', 'den'], 'das': ['das', 'der', 'die', 'dem'],
        'den': ['den', 'der', 'das', 'dem'], 'dem': ['dem', 'den', 'der', 'des'], 'des': ['des', 'dem', 'der', 'den'],
        'ein': ['ein', 'eine', 'einen', 'einem'], 'eine': ['eine', 'ein', 'einen', 'einer'], 'einen': ['einen', 'ein', 'eine', 'einem'],
        'einem': ['einem', 'einen', 'einer', 'ein'], 'einer': ['einer', 'eine', 'einem', 'einen'],
        'mit': ['mit', 'für', 'ohne', 'bei'], 'auf': ['auf', 'in', 'an', 'über'], 'in': ['in', 'auf', 'an', 'zu'],
        'im': ['im', 'am', 'in', 'beim'], 'am': ['am', 'im', 'an', 'zum'], 'an': ['an', 'in', 'auf', 'zu'],
        'zu': ['zu', 'nach', 'in', 'bei'], 'zum': ['zum', 'zur', 'beim', 'am'], 'zur': ['zur', 'zum', 'bei', 'an'],
        'von': ['von', 'aus', 'mit', 'zu'], 'vom': ['vom', 'von', 'aus', 'zum'], 'bei': ['bei', 'mit', 'zu', 'in'],
        'beim': ['beim', 'am', 'im', 'zum'], 'für': ['für', 'auf', 'über', 'an'], 'über': ['über', 'auf', 'an', 'unter'],
        'unter': ['unter', 'über', 'auf', 'in'], 'vor': ['vor', 'nach', 'seit', 'bei'], 'nach': ['nach', 'vor', 'seit', 'zu'],
        'aus': ['aus', 'von', 'in', 'nach'], 'seit': ['seit', 'vor', 'nach', 'für'],
        'hat': ['hat', 'ist', 'wird', 'haben'], 'habe': ['habe', 'hat', 'bin', 'ist'], 'hast': ['hast', 'habt', 'hat', 'bist'],
        'ist': ['ist', 'hat', 'wird', 'sind'], 'sind': ['sind', 'haben', 'werden', 'ist'], 'bin': ['bin', 'ist', 'habe', 'bist'],
        'wird': ['wird', 'ist', 'hat', 'werden'], 'werden': ['werden', 'sind', 'haben', 'wird'], 'wurde': ['wurde', 'wird', 'war', 'hat'],
        'kann': ['kann', 'muss', 'will', 'soll'], 'können': ['können', 'müssen', 'wollen', 'sollen'],
        'muss': ['muss', 'kann', 'soll', 'darf'], 'müssen': ['müssen', 'können', 'sollen', 'wollen'],
        'will': ['will', 'kann', 'muss', 'soll'], 'wäre': ['wäre', 'ist', 'war', 'wird'], 'hätte': ['hätte', 'hat', 'habe', 'hatte'],
        'nicht': ['nicht', 'kein', 'nie', 'nichts'], 'kein': ['kein', 'nicht', 'keine', 'keinen'],
        'keine': ['keine', 'nicht', 'kein', 'keinen'], 'weil': ['weil', 'denn', 'deshalb', 'obwohl'],
        'dass': ['dass', 'weil', 'ob', 'wenn'], 'wenn': ['wenn', 'weil', 'obwohl', 'damit'],
        'obwohl': ['obwohl', 'weil', 'trotzdem', 'wenn'], 'damit': ['damit', 'um', 'dass', 'weil']
      }[correct.toLowerCase()] || []);
      if (distPool.length < 4) {
        // find other tokens of similar length from examples
        const others = new Set();
        for (const e of examples) {
          const ws = e.de.match(/[A-Za-zÄÖÜäöüß]+/g) || [];
          for (const w of ws) {
            if (w !== correct && Math.abs(w.length - correct.length) <= 2) others.add(w);
            if (others.size >= 8) break;
          }
          if (others.size >= 8) break;
        }
        distPool = [correct, ...Array.from(others).slice(0, 5)];
      }
      const wrongs = [];
      const seenW = new Set([correct.toLowerCase()]);
      const shufW = shuffleSeeded(distPool, rng);
      for (const w of shufW) {
        if (!seenW.has(w.toLowerCase())) { seenW.add(w.toLowerCase()); wrongs.push(w); if (wrongs.length >= 3) break; }
      }
      if (wrongs.length < 3) continue;
      const qText = `完形填空（${ex.topic}）：${blanked}`;
      if (usedStems.has(qText)) continue;
      usedStems.add(qText);
      const entries = shuffleSeeded([correct, ...wrongs], rng);
      out.push({
        section: '语法屋 · 完形',
        q: qText,
        options: entries,
        answer: entries.indexOf(correct),
        explain: `原句：${ex.de}（${ex.zh}）`
      });
    }
    return out;
  }

  /* Build reading section from DATA_READING + EXAM_BANK.extraReading */
  function buildReadingQuestions(level, targetCount, rng, usedStems) {
    const allowed = levelsFor(level);
    const passages = [];
    (window.DATA_READING || []).forEach(r => {
      if (!allowed.includes(r.level)) return;
      passages.push({
        id: r.id, level: r.level, title: r.title, titleZh: r.titleZh,
        text: r.paragraphs.join('\n\n'), questions: r.questions || []
      });
    });
    const extra = (window.EXAM_BANK && window.EXAM_BANK.extraReading) || [];
    extra.forEach(r => {
      if (!allowed.includes(r.level)) return;
      passages.push({
        id: r.id, level: r.level, title: r.title, titleZh: r.titleZh || '',
        text: r.text, questions: r.questions || []
      });
    });
    const out = [];
    const ordered = shuffleSeeded(passages, rng);
    for (const p of ordered) {
      if (out.length >= targetCount) break;
      for (const q of p.questions) {
        if (out.length >= targetCount) break;
        const stem = `阅读「${p.title}」：${q.q}`;
        if (usedStems.has(stem)) continue;
        usedStems.add(stem);
        out.push({
          section: '阅读 · ' + p.level,
          passageTitle: p.title, passage: p.text,
          q: q.q, options: q.options, answer: q.answer,
          explain: q.explain
        });
      }
    }
    return out;
  }

  /* Build listening section from DATA_LISTENING */
  function buildListeningQuestions(level, targetCount, rng, usedStems) {
    const allowed = levelsFor(level);
    const items = (window.DATA_LISTENING || []).filter(l => allowed.includes(l.level));
    const ordered = shuffleSeeded(items, rng);
    const out = [];
    for (const l of ordered) {
      if (out.length >= targetCount) break;
      for (const q of (l.questions || [])) {
        if (out.length >= targetCount) break;
        const stem = `听力「${l.title}」：${q.q}`;
        if (usedStems.has(stem)) continue;
        usedStems.add(stem);
        out.push({
          section: '听力 · ' + l.level,
          audio: l.audio, audioTitle: l.titleZh || l.title,
          q: q.q, options: q.options, answer: q.answer,
          explain: q.explain
        });
      }
    }
    // If still short, allow B1/B2 adjacent listening items with audio
    if (out.length < targetCount) {
      const fallback = shuffleSeeded(window.DATA_LISTENING || [], rng);
      for (const l of fallback) {
        if (out.length >= targetCount) break;
        for (const q of (l.questions || [])) {
          if (out.length >= targetCount) break;
          const stem = `听力「${l.title}」：${q.q}`;
          if (usedStems.has(stem)) continue;
          usedStems.add(stem);
          out.push({
            section: '听力 · ' + l.level, audio: l.audio, audioTitle: l.titleZh || l.title,
            q: q.q, options: q.options, answer: q.answer, explain: q.explain
          });
        }
      }
    }
    return out;
  }

  /* Build a complete mock exam paper */
  function buildExamPaper(cfg) {
    const rng = mulberry32(cfg.seed || 2026);
    const used = new Set();
    const level = cfg.level;

    const reading = buildReadingQuestions(level, cfg.readingCount || 10, rng, used);
    const listening = buildListeningQuestions(level, cfg.listeningCount || 6, rng, used);

    // Grammar bank
    const bank = ((window.EXAM_BANK && window.EXAM_BANK.grammar[level]) || []).slice();
    const grammarShuffled = shuffleSeeded(bank, rng).map(item => ({
      section: '语法 · 辨析', q: item.q, options: item.options, answer: item.answer, explain: item.explain
    })).filter(it => { if (used.has(it.q)) return false; used.add(it.q); return true; });

    const remaining = Math.max(0, (cfg.grammarCount || 25) - grammarShuffled.length);
    const cloze = buildClozeQuestions(level, Math.ceil(remaining * 0.55), rng, used);
    const vocab = buildVocabQuestions(level, Math.max(0, remaining - cloze.length), rng, used);

    // Interleave language section: grammar + cloze + vocab
    const langSection = [...grammarShuffled, ...cloze, ...vocab];

    // Writing prompt
    const wPool = ((window.EXAM_BANK && window.EXAM_BANK.writing[level]) || []);
    const writing = wPool.length ? wPool[cfg.seed % wPool.length] : null;

    const sections = [
      { id: 'lesen', name: 'Leseverstehen · 阅读理解', questions: reading },
      { id: 'hoeren', name: 'Hörverstehen · 听力理解', questions: listening },
      { id: 'sprach', name: 'Sprachbausteine · 语法与词汇', questions: langSection }
    ];

    const totalQ = sections.reduce((s, sec) => s + sec.questions.length, 0);
    return {
      id: cfg.id,
      level,
      tier: level === 'A1' || level === 'A2' ? 1 : level === 'B1' ? 2 : level === 'B2' ? 3 : 4,
      title: cfg.title,
      subtitle: cfg.subtitle || `全真模拟 · ${totalQ} 题 + 1 篇写作 · 建议 ${Math.round(cfg.timeLimit / 60)} 分钟`,
      timeLimit: cfg.timeLimit || 2700,
      sections,
      writing,
      totalQuestions: totalQ
    };
  }

  const PAPERS = [
    { id: 'a1-m1', level: 'A1', title: 'A1 全真模拟卷 01', seed: 101, variant: 0, readingCount: 12, listeningCount: 8, grammarCount: 40, timeLimit: 2700 },
    { id: 'a1-m2', level: 'A1', title: 'A1 全真模拟卷 02', seed: 102, variant: 1, readingCount: 12, listeningCount: 8, grammarCount: 40, timeLimit: 2700 },
    { id: 'a1-m3', level: 'A1', title: 'A1 全真模拟卷 03', seed: 103, variant: 0, readingCount: 12, listeningCount: 8, grammarCount: 40, timeLimit: 2700 },
    { id: 'a1-m4', level: 'A1', title: 'A1 全真模拟卷 04', seed: 104, variant: 1, readingCount: 12, listeningCount: 8, grammarCount: 40, timeLimit: 2700 },
    { id: 'a2-m1', level: 'A2', title: 'A2 全真模拟卷 01', seed: 201, variant: 0, readingCount: 15, listeningCount: 8, grammarCount: 42, timeLimit: 3300 },
    { id: 'a2-m2', level: 'A2', title: 'A2 全真模拟卷 02', seed: 202, variant: 1, readingCount: 15, listeningCount: 8, grammarCount: 42, timeLimit: 3300 },
    { id: 'a2-m3', level: 'A2', title: 'A2 全真模拟卷 03', seed: 203, variant: 0, readingCount: 15, listeningCount: 8, grammarCount: 42, timeLimit: 3300 },
    { id: 'a2-m4', level: 'A2', title: 'A2 全真模拟卷 04', seed: 204, variant: 1, readingCount: 15, listeningCount: 8, grammarCount: 42, timeLimit: 3300 },
    { id: 'b1-m1', level: 'B1', title: 'B1 全真模拟卷 01', seed: 301, variant: 0, readingCount: 18, listeningCount: 10, grammarCount: 45, timeLimit: 4200 },
    { id: 'b1-m2', level: 'B1', title: 'B1 全真模拟卷 02', seed: 302, variant: 1, readingCount: 18, listeningCount: 10, grammarCount: 45, timeLimit: 4200 },
    { id: 'b1-m3', level: 'B1', title: 'B1 全真模拟卷 03', seed: 303, variant: 0, readingCount: 18, listeningCount: 10, grammarCount: 45, timeLimit: 4200 },
    { id: 'b1-m4', level: 'B1', title: 'B1 全真模拟卷 04', seed: 304, variant: 1, readingCount: 18, listeningCount: 10, grammarCount: 45, timeLimit: 4200 },
    { id: 'b2-m1', level: 'B2', title: 'B2 全真模拟卷 01', seed: 401, variant: 0, readingCount: 20, listeningCount: 10, grammarCount: 50, timeLimit: 4800 },
    { id: 'b2-m2', level: 'B2', title: 'B2 全真模拟卷 02', seed: 402, variant: 1, readingCount: 20, listeningCount: 10, grammarCount: 50, timeLimit: 4800 },
    { id: 'b2-m3', level: 'B2', title: 'B2 全真模拟卷 03', seed: 403, variant: 0, readingCount: 20, listeningCount: 10, grammarCount: 50, timeLimit: 4800 },
    { id: 'b2-m4', level: 'B2', title: 'B2 全真模拟卷 04', seed: 404, variant: 1, readingCount: 20, listeningCount: 10, grammarCount: 50, timeLimit: 4800 },
    { id: 'c1-m1', level: 'C1', title: 'C1 全真模拟卷 01', seed: 501, variant: 0, readingCount: 18, listeningCount: 10, grammarCount: 52, timeLimit: 5400 },
    { id: 'c1-m2', level: 'C1', title: 'C1 全真模拟卷 02', seed: 502, variant: 1, readingCount: 18, listeningCount: 10, grammarCount: 52, timeLimit: 5400 },
    { id: 'c1-m3', level: 'C1', title: 'C1 全真模拟卷 03', seed: 503, variant: 0, readingCount: 18, listeningCount: 10, grammarCount: 52, timeLimit: 5400 },
    { id: 'c1-m4', level: 'C1', title: 'C1 全真模拟卷 04', seed: 504, variant: 1, readingCount: 18, listeningCount: 10, grammarCount: 52, timeLimit: 5400 }
  ];

  let built = null;
  function ensureBuilt() {
    if (!built) {
      built = PAPERS.map(cfg => buildExamPaper(cfg));
      window.DATA_EXAMS = built;
    }
    return built;
  }

  window.ExamEngine = {
    getPapers() { return ensureBuilt(); },
    buildRandomPaper(level) {
      ensureBuilt();
      const isA = level === 'A1' || level === 'A2';
      const seed = Math.floor(Math.random() * 1e9);
      const t = window.TIERS[window.Utils.tierOf(level)];
      return buildExamPaper({
        id: 'rand-' + level + '-' + seed,
        level,
        title: `${t.code} ${t.label} · 随机全真卷`,
        seed,
        variant: Math.floor(Math.random() * 4),
        readingCount: isA ? 9 : level === 'B1' ? 9 : 6,
        listeningCount: 6,
        grammarCount: isA ? 30 : 40,
        timeLimit: level === 'A1' ? 2400 : level === 'A2' ? 3000 : level === 'B1' ? 3900 : 4500
      });
    }
  };
})();
