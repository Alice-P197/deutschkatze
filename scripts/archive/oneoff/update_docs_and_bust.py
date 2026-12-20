import re, os, json
ROOT = r'C:\Users\Fischer\Desktop\德语学习'
idx = os.path.join(ROOT, 'index.html')
html = open(idx, encoding='utf-8').read()
html = re.sub(r'\?v=20261219d', '?v=20261220a', html)
# add version to data scripts lacking it
html = html.replace('<script src="assets/data/tatoeba_de_cmn.js"></script>', '<script src="assets/data/tatoeba_de_cmn.js?v=20261220a"></script>')
html = html.replace('<script src="assets/data/tatoeba_de_eng.js"></script>', '<script src="assets/data/tatoeba_de_eng.js?v=20261220a"></script>')
html = html.replace('<script src="assets/data/grimm_grammar.js"></script>', '<script src="assets/data/grimm_grammar.js?v=20261220a"></script>')
html = html.replace('<script src="assets/data/coerll_audio_list.js"></script>', '<script src="assets/data/coerll_audio_list.js?v=20261220a"></script>')
html = html.replace('<span class="nav-count" id="navCorpusCount">5.8k</span>', '<span class="nav-count" id="navCorpusCount">24k</span>')
open(idx, 'w', encoding='utf-8', newline='\n').write(html)
print('index versions:', len(re.findall(r'\?v=20261220a', html)))

V = json.load(open(os.path.join(ROOT, 'assets', 'data', 'vocab_full.json'), encoding='utf-8'))
lv = {}
for v in V: lv[v['level']] = lv.get(v['level'], 0) + 1
total = len(V)
rd_path = os.path.join(ROOT, 'README.md')
rd = open(rd_path, encoding='utf-8').read()
rd = re.sub(r'\*\*5,355 个词条\*\*（[^）]*）', f"**{total:,} 个词条**（A1 {lv.get('A1',0):,} / A2 {lv.get('A2',0):,} / B1 {lv.get('B1',0):,} / B2 {lv.get('B2',0):,} / C1 {lv.get('C1',0):,}，同词跨级别去重）", rd)
rd = rd.replace('**5,355 个词条全部配备本地德语 MP3 发音**', f'**{total:,} 个词条全部配备本地德语 MP3 发音**')
rd = rd.replace('5,355', f'{total:,}')
rd = rd.replace('5,837 组 Tatoeba 德中/德英真实双语句对检索、朗读并一键送入句子打字', '24,000 组 Tatoeba 德中/德英真实双语句对（各 12,000 句，覆盖 A1–C1 五级）检索、朗读并一键送入句子打字')
rd = rd.replace('5,837', '24,000')
open(rd_path, 'w', encoding='utf-8', newline='\n').write(rd)
print('README updated', f'{total:,}', lv)
