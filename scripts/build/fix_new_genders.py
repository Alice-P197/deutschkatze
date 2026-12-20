import os as _os
_ROOT = _os.path.dirname(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))))
_WORK = _os.path.join(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))), '_work')
_SCRATCH = _WORK
import json, os, re
ROOT = _ROOT
DATA = os.path.join(ROOT, 'assets', 'data')
JS = os.path.join(ROOT, 'assets', 'js')
FIX = {
    'Apfelkuchen': 'der', 'Geburtstagskuchen': 'der', 'Käsekuchen': 'der', 'Portemonnaie': 'das', 'Programmiererin': 'die',
    'Spiegel': 'der', 'Hauptsache': 'die', 'Knie': 'das', 'Schwung': 'der', 'Pfannkuchen': 'der', 'Frühlingsfest': 'das',
    'Quadratkilometer': 'der', 'Schweinebraten': 'der',
}
V = json.load(open(os.path.join(DATA, 'vocab_full.json'), encoding='utf-8'))
n = 0
for v in V:
    if v.get('id', '').endswith('n' + v['id'][-3:]) and re.search(r'n\d{3}$', v['id']) and v.get('base') in FIX:
        new_art = FIX[v['base']]
        if v.get('article') != new_art:
            v['article'] = new_art
            v['de'] = new_art + ' ' + v['base']
            n += 1
print('fixed article', n)
V.sort(key=lambda z: ({'A1': 1, 'A2': 2, 'B1': 3, 'B2': 4, 'C1': 5}.get(z['level'], 9), z['de'].lower()))
json.dump(V, open(os.path.join(DATA, 'vocab_full.json'), 'w', encoding='utf-8'), ensure_ascii=False)
with open(os.path.join(JS, 'data-vocab.js'), 'w', encoding='utf-8') as f:
    f.write('/* ==========================================================================\n   Vocabulary Data · 全量分级词库 (A1–C1)\n   ========================================================================== */\n')
    f.write('window.DATA_VOCAB = ' + json.dumps(V, ensure_ascii=False, separators=(',', ':')) + ';\n')

D = json.load(open(os.path.join(DATA, 'dict_full.json'), encoding='utf-8'))
G = {'der': 'masc', 'die': 'fem', 'das': 'neut'}
for base, art in FIX.items():
    for key in (base.lower(), (art + ' ' + base).lower()):
        if key in D:
            D[key]['gen'] = G[art]
json.dump(D, open(os.path.join(DATA, 'dict_full.json'), 'w', encoding='utf-8'), ensure_ascii=False)
with open(os.path.join(JS, 'data-dict-full.js'), 'w', encoding='utf-8') as f:
    f.write('/* Professional Dictionary Data: Ding/FreeDict (GPLv3/AGPLv3) · HanDeDict (CC BY-SA) · Wiktionary zh (CC BY-SA) · Wiktionary kaikki (CC BY-SA) */\n')
    f.write('window.DICT_FULL = ' + json.dumps(D, ensure_ascii=False, separators=(',', ':')) + ';\n')
print('done', len(V), len(D))
