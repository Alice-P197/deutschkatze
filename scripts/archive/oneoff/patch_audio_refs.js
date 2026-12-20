const fs = require('fs');
const path = require('path');
const ROOT = 'C:/Users/Fischer/Desktop/德语学习';

function patch(rel, handler) {
  const file = path.join(ROOT, rel);
  const src = fs.readFileSync(file, 'utf8');
  const eol = src.includes('\r\n') ? '\r\n' : '\n';
  const lines = src.split(/\r?\n/);
  let changes = 0;
  const st = { card: null, idx: 0 };
  for (let i = 0; i < lines.length; i++) {
    const out = handler(lines[i], st);
    if (out !== lines[i]) changes++;
    lines[i] = out;
  }
  fs.writeFileSync(file, lines.join(eol));
  console.log(rel, 'changes', changes);
}

const phon = (line, st) => {
  const m = line.match(/^\s*id:\s*'(p\d+)'/);
  if (m) { st.card = m[1]; st.idx = 0; }
  const n = st.card ? +st.card.slice(1) : 0;
  if (n >= 24 && n <= 40 && /audio:\s*'assets\/audio\//.test(line)) {
    st.idx++;
    return line.replace(/audio:\s*'assets\/audio\/[^']*'/, "audio: 'assets/audio/phonetics/" + st.card + '_' + st.idx + ".mp3'");
  }
  return line;
};
patch('assets/js/data-phonetics-extra.js', phon);
patch('assets/js/data-phonetics-more.js', phon);

patch('assets/js/views-output.js', (line) => {
  const m = line.match(/id:\s*'(sp\d+)'/);
  if (m && /audio:\s*'assets\/audio\//.test(line)) {
    return line.replace(/audio:\s*'assets\/audio\/[^']*'/, "audio: 'assets/audio/speaking/" + m[1] + ".mp3'");
  }
  return line;
});
