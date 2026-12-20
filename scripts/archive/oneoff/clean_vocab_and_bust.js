const fs = require('fs');
const path = require('path');
const ROOT = 'C:/Users/Fischer/Desktop/德语学习';

// 1) Clean vocab: remove English example sentences wrongly stored in `en`; keep them in exEn; fix a few obvious zh typos.
const vfPath = path.join(ROOT, 'assets/data/vocab_full.json');
const V = JSON.parse(fs.readFileSync(vfPath, 'utf8'));
const fixes = {
  'a10253': { zh: '熟人' },
  'a20036': { de: 'auf jeden/keinen Fall' },
  'a10064': { zh: '大约/约' },
  'a20711': { zh: '过来/到这里（her- 表示“过来”）' },
  'a20712': { zh: '出来/出去（heraus = 出来）' },
  'a20713': { zh: '进来/进去（herein = 进来）' },
  'a20719': { zh: '去/向那里（hin- 表示“去”）' },
  'b10209': { zh: '时髦的/雅致的' },
};
let cleared = 0, fixed = 0;
for (const v of V) {
  const en = (v.en || '').trim();
  const sentenceLike = /[.!?]$/.test(en) && en.split(/\s+/).length >= 5;
  if (sentenceLike) {
    v.exEn = en;
    v.en = '';
    cleared++;
  }
  if (fixes[v.id]) {
    Object.assign(v, fixes[v.id]);
    fixed++;
  }
}
fs.writeFileSync(vfPath, JSON.stringify(V), 'utf8');
const jsPath = path.join(ROOT, 'assets/js/data-vocab.js');
fs.writeFileSync(jsPath,
  '/* ==========================================================================\n   Vocabulary Data · 全量分级词库 (A1–C1)\n   ========================================================================== */\n' +
  'window.DATA_VOCAB = ' + JSON.stringify(V) + ';\n', 'utf8');
console.log('vocab cleaned: cleared en =', cleared, 'fixed =', fixed, 'total', V.length);

// 2) Cache-busting query on local css/js in index.html
const idxPath = path.join(ROOT, 'index.html');
let html = fs.readFileSync(idxPath, 'utf8');
const tag = '20261219c';
html = html.replace(/(href|src)="(assets\/(?:css|js)\/[^"?#]+)(\?[^"#]*)?"/g, (m, attr, p) => `${attr}="${p}?v=${tag}"`);
fs.writeFileSync(idxPath, html, 'utf8');
const n = (html.match(/\?v=20261219c/g) || []).length;
console.log('index.html cache-busted tags:', n);
