const fs = require('fs');
const path = require('path');
const ROOT = 'C:/Users/Fischer/Desktop/德语学习';
const vfPath = path.join(ROOT, 'assets/data/vocab_full.json');
const V = JSON.parse(fs.readFileSync(vfPath, 'utf8'));

const rank = { A1: 1, A2: 2, B1: 3, B2: 4, C1: 5 };
const norm = s => String(s || '').toLowerCase().trim().replace(/\s+/g, ' ');
const zhFix = {
  'die ahnung': '预感；直觉（keine Ahnung 不知道）',
  'die messe': '博览会；展会；弥撒',
  'die lüge': '谎言',
  'die veranstaltung': '活动；集会',
  'ein paar': '几个；一些（ein paar = 一些）',
  'komisch': '奇怪的；滑稽的',
  'die bewerbung': '求职申请；申请',
  'das gericht': '菜肴；法庭',
  'halten': '拿；握住；保持',
  'verdienen': '挣得；赚（钱）',
  'die stelle': '位置；职位；地方',
  'der schluss': '结束；结尾',
  'die ahnung ': '预感；直觉',
};

// group by normalized display form (article included), sort by level then original order
const groups = new Map();
V.forEach((v, i) => {
  const k = norm(v.de);
  if (!groups.has(k)) groups.set(k, []);
  groups.get(k).push({ v, i });
});

const out = [];
let removed = 0, mergedZh = 0;
const pickBest = (arr, field) => {
  // prefer non-empty value with most content (for ex/en/forms prefer full sentence/forms)
  let best = '';
  for (const x of arr) {
    const val = String(x.v[field] || '').trim();
    if (!val) continue;
    if (!best) { best = val; continue; }
    if (field === 'forms' || field === 'plural') {
      // prefer explicit full forms like "die Augen" or "rief an, hat angerufen" over compact "-n"/"ruft an"
      const rich = s => (/[A-ZÄÖÜ]/.test(s) && /\s/.test(s) ? 2 : 0) + (s.includes(',') ? 2 : 0) + s.length / 100;
      if (rich(val) > rich(best)) best = val;
    } else if (val.length > best.length) {
      best = val;
    }
  }
  return best;
};

for (const [k, arr] of groups) {
  arr.sort((a, b) => (rank[a.v.level] || 9) - (rank[b.v.level] || 9) || a.i - b.i);
  const primary = { ...arr[0].v };
  const all = arr.map(x => x.v);
  for (const f of ['ex', 'exEn', 'en', 'forms', 'plural', 'article', 'base']) {
    if (!String(primary[f] || '').trim()) {
      const best = pickBest(arr, f);
      if (best) primary[f] = best;
    }
  }
  // use richer plural/forms when primary value is an abbreviated pattern and another entry has full form
  for (const f of ['plural', 'forms']) {
    const cur = String(primary[f] || '').trim();
    if (cur && cur.length <= 6 && /^[-¨]/.test(cur)) {
      const best = pickBest(arr, f);
      if (best && best.length > cur.length) primary[f] = best;
    }
  }
  const fix = zhFix[k];
  if (fix) {
    primary.zh = fix;
  } else {
    // if higher-level entry has a clearly richer zh with extra senses, keep primary's concise one
  }
  // keep mergedLevels hint only when word appears in multiple levels? Not needed for display; store level = lowest.
  out.push(primary);
  removed += arr.length - 1;
}

console.log('before', V.length, 'after', out.length, 'removed', removed);
const lv = {}; out.forEach(x => { lv[x.level] = (lv[x.level] || 0) + 1; }); console.log('by level', lv);

// final sanity: unique keys, audio exists
const ids = new Set(out.map(x => x.id));
console.log('unique ids', ids.size, 'unique de', new Set(out.map(x => norm(x.de))).size);
let noAudio = out.filter(x => !fs.existsSync(path.join(ROOT, 'assets/audio/vocab/' + x.id + '.mp3')));
console.log('missing audio', noAudio.length, noAudio.slice(0, 5).map(x => x.id + ':' + x.de));

// verify audio_real mapping
const real = { "a10002": "assets/audio/vocab_real/a10002.ogg" };
for (const id of Object.keys(real)) { const it = out.find(x => x.id === id); console.log('real audio', id, it ? it.de : 'ENTRY REMOVED'); }

fs.writeFileSync(vfPath, JSON.stringify(out), 'utf8');
fs.writeFileSync(path.join(ROOT, 'assets/js/data-vocab.js'),
  '/* ==========================================================================\n   Vocabulary Data · 全量分级词库 (A1–C1)\n   ========================================================================== */\n' +
  'window.DATA_VOCAB = ' + JSON.stringify(out) + ';\n', 'utf8');
console.log('written');

// dump stats to json for README update
fs.writeFileSync(path.join(ROOT, '..', '..', '.gemini', 'antigravity', 'brain', '1da90a91-c6e7-4045-9e47-1cdef6456810', 'scratch', 'vocab_stats.json'), JSON.stringify({ total: out.length, byLevel: lv }));
