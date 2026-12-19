/* ==========================================================================
   SRS Engine · 间隔重复记忆调度（SM-2 改进版）
   状态存于 App.state.progress.srs[id] = {due, interval, ease, reps, lapses, last}
   grade: 0 忘记 / 1 困难 / 2 认识 / 3 简单
   ========================================================================== */
(function () {
  const DAY = 86400000;

  function ensure() {
    const p = window.App.state.progress;
    if (!p.srs) p.srs = {};
    if (!p.reviewLog) p.reviewLog = [];
    return p.srs;
  }

  function get(id) {
    const srs = ensure();
    return srs[id] || null;
  }

  function add(id, opts) {
    const srs = ensure();
    if (srs[id]) return srs[id];
    const due = (opts && opts.due) || Date.now();
    srs[id] = {
      due,
      interval: 0,
      ease: 2.5,
      reps: 0,
      lapses: 0,
      last: 0,
      updated: Date.now(),
      isNew: true
    };
    window.App.saveState();
    return srs[id];
  }

  function grade(id, q) {
    const srs = ensure();
    const card = srs[id] || add(id);
    const prevInterval = card.interval || 0;
    const now = Date.now();
    card.isNew = false;
    card.last = now;
    card.updated = now;
    let nextInterval;

    if (q <= 0) { // 忘记
      card.lapses = (card.lapses || 0) + 1;
      card.reps = 0;
      card.ease = Math.max(1.3, (card.ease || 2.5) - 0.2);
      nextInterval = 0; // 10 分钟后重学
      card.due = now + 10 * 60000;
    } else if (q === 1) { // 困难
      card.ease = Math.max(1.3, (card.ease || 2.5) - 0.15);
      nextInterval = Math.max(1, Math.round(prevInterval * 1.2) || 1);
      card.reps = (card.reps || 0) + 1;
      card.due = now + nextInterval * DAY;
    } else if (q === 2) { // 认识
      card.reps = (card.reps || 0) + 1;
      if (prevInterval === 0) nextInterval = 1;
      else if (prevInterval === 1) nextInterval = 3;
      else nextInterval = Math.max(4, Math.round(prevInterval * (card.ease || 2.5)));
      card.due = now + nextInterval * DAY;
    } else { // 简单
      card.reps = (card.reps || 0) + 1;
      card.ease = Math.min(3.0, (card.ease || 2.5) + 0.15);
      if (prevInterval === 0) nextInterval = 2;
      else nextInterval = Math.max(4, Math.round(prevInterval * (card.ease || 2.5) * 1.35));
      card.due = now + nextInterval * DAY;
    }
    card.interval = Math.min(365, nextInterval);

    // 记录复习日志（用于学习报告）
    const p = window.App.state.progress;
    p.reviewLog = p.reviewLog || [];
    p.reviewLog.unshift({ t: now, id, q, prev: prevInterval, next: card.interval });
    if (p.reviewLog.length > 400) p.reviewLog.length = 400;

    window.App.saveState();
    return card;
  }

  function dueList(ids, limit) {
    const srs = ensure();
    const now = Date.now();
    const due = [];
    const newCards = [];
    (ids || Object.keys(srs)).forEach(id => {
      const c = srs[id];
      if (!c) return;
      if (c.isNew) newCards.push(id);
      else if (c.due <= now) due.push({ id, due: c.due });
    });
    due.sort((a, b) => a.due - b.due);
    const out = due.map(x => x.id);
    (limit ? out.slice(0, limit) : out);
    return limit ? out.slice(0, limit) : out;
  }

  function getDue(limit) {
    const srs = ensure();
    const now = Date.now();
    const all = Object.entries(srs)
      .filter(([, c]) => c && !c.isNew && c.due <= now)
      .sort((a, b) => a[1].due - b[1].due)
      .map(([id]) => id);
    return limit ? all.slice(0, limit) : all;
  }

  function getNew(limit) {
    const srs = ensure();
    const all = Object.entries(srs).filter(([, c]) => c && c.isNew).map(([id]) => id);
    return limit ? all.slice(0, limit) : all;
  }

  function getLearned() {
    const srs = ensure();
    return Object.entries(srs).filter(([, c]) => c && !c.isNew && c.reps > 0).map(([id]) => id);
  }

  function stats() {
    const srs = ensure();
    const now = Date.now();
    let total = 0, due = 0, isNew = 0, learned = 0, mature = 0;
    Object.values(srs).forEach(c => {
      if (!c) return;
      total++;
      if (c.isNew) isNew++;
      else {
        if (c.due <= now) due++;
        if (c.reps > 0) learned++;
        if ((c.interval || 0) >= 21) mature++;
      }
    });
    const todayStart = new Date(); todayStart.setHours(0, 0, 0, 0);
    const p = window.App.state.progress;
    const todayReviewed = (p.reviewLog || []).filter(x => x.t >= todayStart.getTime()).length;
    return { total, due, new: isNew, learned, mature, todayReviewed };
  }

  /** 把「复习本」勾选的词加入 SRS 队列 */
  function syncReviewToSrs() {
    const p = window.App.state.progress;
    (p.vocabReview || []).forEach(id => add(id));
    return stats();
  }

  /** 默认给当前等级补足未学新词，确保 SRS 随时有词可学 */
  function ensureNewCards(limit) {
    limit = limit || 10;
    const srs = ensure();
    const now = Date.now();
    let haveNew = 0, haveDue = 0;
    Object.values(srs).forEach(c => {
      if (!c) return;
      if (c.isNew) haveNew++;
      else if (c.due <= now) haveDue++;
    });
    if (haveNew + haveDue >= limit) return 0;
    const p = window.App.state.progress;
    const mastered = new Set(p.vocabMastered || []);
    const tier = window.App.state.tier || 1;
    const match = (lv) => window.Utils ? window.Utils.matchTier(lv, tier) : true;
    let need = limit - haveNew;
    if (need <= 0) return 0;
    const vocab = (window.DATA_VOCAB || []).filter(v => match(v.level) && !srs[v.id] && !mastered.has(v.id) && v.zh && v.zh !== '—');
    let added = 0;
    for (const v of vocab) {
      if (added >= need) break;
      add(v.id);
      added++;
    }
    return added;
  }

  window.SRS = {
    DAY,
    ensure, get, add, grade, getDue, getNew, getLearned, dueList,
    stats, syncReviewToSrs, ensureNewCards
  };
})();
