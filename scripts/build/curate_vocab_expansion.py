import os as _os
_ROOT = _os.path.dirname(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))))
_WORK = _os.path.join(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))), '_work')
_SCRATCH = _WORK
import json, os, re
from collections import Counter
SC = _WORK
ROOT = _ROOT
cands = json.load(open(os.path.join(SC, 'vocab_candidates.json'), encoding='utf-8'))
k = json.load(open(os.path.join(SC, 'kaikki_selected.json'), encoding='utf-8'))
kelly = {x['word'].lower(): x['rank'] for x in json.load(open(os.path.join(SC, 'kelly_de.json'), encoding='utf-8'))['full_list']}

STOP = set('''der die das den dem des ein eine einen einem einer eines und oder aber denn sondern doch ich du er sie es wir ihr man sich mir mich dir dich ihn ihnen uns euch ihm mein dein sein unser euer dieser diese dieses diesen diesem jede jeder jedes alle allen welcher welche welches welchen welchem hier dort da dann darum dafür dagegen dabei dazu davon damit daran darauf darin daraus wann wo warum weshalb wozu wer was wem wen wessen bin bist sind ist seid war waren wird werden wurde wurden worden hat haben hatte hatten habe hast kann können konnte konnten muss müssen musste mussten soll sollen sollte sollten will wollen wollte wollten darf dürfen mochte möchte möchten nicht kein keine keinen keinem keiner nichts etwas jemand niemand am im um zu zur zum mit von vom bei beim nach aus vor für über unter auf an in neben zwischen hinter durch gegen ohne bis seit während trotz wegen als wie so wenn dass ob weil damit obwohl während nachdem bevor seitdem falls indem sodass'''.split())
EXCLUDE = set('''englisch deutsch spanisch russisch französisch japanisch portugiesisch chinesisch italienisch türkisch polnisch top das du ihr einen am na hi cool fit live okay kaputt'''.split())
POS_OK = {'noun', 'verb', 'adj', 'adv', 'num'}
NUMBERS = {'eins', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig', 'hundert', 'tausend'}

def gender_plural(exp, word):
    g = ''
    m = re.search(r'\b' + re.escape(word) + r'\s+([fmn])\b', exp)
    if m:
        g = {'f': 'fem', 'm': 'masc', 'n': 'neut'}[m.group(1)]
    if not g:
        low = exp.lower()
        if 'feminine' in low: g = 'fem'
        elif 'masculine' in low: g = 'masc'
        elif 'neuter' in low: g = 'neut'
    pl = ''
    mp = re.search(r'plural\s+([^,;)]+)', exp)
    if mp:
        s = mp.group(1).strip()
        if 'no plural' in exp.lower(): pl = '—'
        else: pl = s
    return g, pl

def lvl_of(w, cand):
    if w in NUMBERS: return 'A1'
    if cand.get('level_hint') == 'A1' and cand['src'].startswith('基础'): return 'A1'
    r = kelly.get(w)
    if r is None: return 'C1'
    if r <= 2200: return 'A1'
    if r <= 4200: return 'A2'
    if r <= 9000: return 'B1'
    if r <= 20000: return 'B2'
    return 'C1'

sel = {}
for w, e in k.items():
    cand = cands[w]
    pos = e['pos']
    if w in STOP or w in EXCLUDE: continue
    if pos not in POS_OK: continue
    if w in NUMBERS:
        sel[w] = {'cand': cand, 'kaikki': e, 'level': 'A1', 'pos': 'num', 'gender': '', 'plural': ''}
        continue
    if cand['src'].startswith('Deutsche') or cand['src'].startswith('基础'):
        if pos in ('noun', 'verb', 'adj', 'adv'):
            g, pl = gender_plural(e.get('expansion', ''), e.get('word') or w)
            if cand.get('gender') in ('der', 'die', 'das'):
                g = {'der': 'masc', 'die': 'fem', 'das': 'neut'}[cand['gender']]
            if cand.get('plural') and cand['plural'] not in ('nan', 'o.Pl'):
                pl = cand['plural']
            sel[w] = {'cand': cand, 'kaikki': e, 'level': lvl_of(w, cand), 'pos': pos, 'gender': g, 'plural': pl}
    else:
        # text-derived
        if len(w) < 4: continue
        cp = cand.get('pos', '')
        if pos == 'noun' and cp != 'noun': continue
        if pos == 'verb' and (cp == 'noun' or not re.search(r'(en|ern|eln)$', w)): continue
        if pos == 'adj' and cp == 'noun': continue
        if pos not in ('noun', 'verb', 'adj', 'adv'): continue
        g, pl = gender_plural(e.get('expansion', ''), e.get('word') or w)
        sel[w] = {'cand': cand, 'kaikki': e, 'level': lvl_of(w, cand), 'pos': pos, 'gender': g, 'plural': pl}

print('selected', len(sel))
print('by source', Counter(('DW' if v['cand']['src'].startswith('Deutsche') else ('CORE' if v['cand']['src'].startswith('基础') else 'TXT')) for v in sel.values()))
print('by level', Counter(v['level'] for v in sel.values()))
print('by pos', Counter(v['pos'] for v in sel.values()))
for src in ['Deutsche', '基础', 'TXT']:
    arr = [w for w, v in sel.items() if v['cand']['src'].startswith(src)]
    print('==', src, len(arr), arr[:60])
print('problem sample check:', [(w, sel[w]['cand']['zh_hint'], sel[w]['kaikki']['glosses'][:2]) for w in ['september','samstag','herbst','frühling','planat','planet','waffe','heilig','wahr','parlament','asche','eisen','fuchs','löwe','roem','zwei','drei','hundert','januar','montag','vogel','kuh','minute','onkel'] if w in sel])
json.dump(sel, open(os.path.join(SC, 'vocab_sel.json'), 'w', encoding='utf-8'), ensure_ascii=False)
