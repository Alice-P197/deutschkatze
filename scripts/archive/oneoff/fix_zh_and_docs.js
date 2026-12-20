const fs = require('fs');
const path = require('path');
const ROOT = 'C:/Users/Fischer/Desktop/德语学习';
const vfPath = path.join(ROOT, 'assets/data/vocab_full.json');
const V = JSON.parse(fs.readFileSync(vfPath, 'utf8'));
const fix = {
  'fehlen': '缺少；缺席；不在（es fehlt an ... 缺乏）',
  'an sein': '开着；亮着（灯/设备处于开启状态）',
  'aus sein': '关着；熄灭（灯/设备处于关闭状态）',
  'auf sein': '开着（门、窗、店等）',
  'ausfallen': '取消；未能举行；脱落',
  'stimmen': '正确；属实；投票',
  'schaffen': '做到；完成；创造',
  'die Ahnung': '预感；直觉（keine Ahnung 不知道）',
  'ein paar': '几个；一些',
  'die Messe': '博览会；展会；弥撒',
  'die Lüge': '谎言',
  'die Veranstaltung': '活动；集会',
  'komisch': '奇怪的；滑稽的',
};
let n = 0;
for (const v of V) {
  if (fix[v.de]) { v.zh = fix[v.de]; n++; }
}
fs.writeFileSync(vfPath, JSON.stringify(V), 'utf8');
fs.writeFileSync(path.join(ROOT, 'assets/js/data-vocab.js'),
  '/* ==========================================================================\n   Vocabulary Data · 全量分级词库 (A1–C1)\n   ========================================================================== */\n' +
  'window.DATA_VOCAB = ' + JSON.stringify(V) + ';\n', 'utf8');
console.log('zh fixed', n, 'total', V.length);

// README update
const rdPath = path.join(ROOT, 'README.md');
let rd = fs.readFileSync(rdPath, 'utf8');
const lv = {}; V.forEach(x => lv[x.level] = (lv[x.level] || 0) + 1);
const total = V.length;
rd = rd.replace(/\*\*7,234 个词条\*\*（A1 732 \/ A2 1,153 \/ B1 2,538 \/ B2 2,024 \/ C1 787）/g, `**${total.toLocaleString('en-US')} 个词条**（A1 ${lv.A1} / A2 ${lv.A2} / B1 ${lv.B1} / B2 ${lv.B2} / C1 ${lv.C1}，同词跨级别去重）`);
rd = rd.replace(/\*\*7,234 个词条全部配备本地德语 MP3 发音\*\*/g, `**${total.toLocaleString('en-US')} 个词条全部配备本地德语 MP3 发音**`);
rd = rd.replace(/7,234/g, total.toLocaleString('en-US'));
fs.writeFileSync(rdPath, rd, 'utf8');
console.log('README updated, still mentions 7234/7,234:', /7,?234/.test(rd));

// cache-bust tag bump
const idxPath = path.join(ROOT, 'index.html');
let html = fs.readFileSync(idxPath, 'utf8');
html = html.replace(/\?v=20261219c/g, '?v=20261219d');
fs.writeFileSync(idxPath, html, 'utf8');
console.log('cache-bust tags:', (html.match(/\?v=20261219d/g) || []).length);

// promo md update
const promoPath = 'C:/Users/Fischer/.gemini/antigravity/brain/1da90a91-c6e7-4045-9e47-1cdef6456810/scratch/promo_deutschkatze.md';
try {
  let pm = fs.readFileSync(promoPath, 'utf8');
  pm = pm.replace(/7,234 个 A1–C1 核心词/g, `${total.toLocaleString('en-US')} 个 A1–C1 核心词`)
         .replace(/7,200\+/g, '5,300+');
  fs.writeFileSync(promoPath, pm, 'utf8');
  console.log('promo updated');
} catch (e) { console.log('promo skip', e.message); }
