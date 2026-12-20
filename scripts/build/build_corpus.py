import os as _os
_ROOT = _os.path.dirname(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))))
_WORK = _os.path.join(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))), '_work')
_SCRATCH = _WORK
import json, os, re, random
from collections import defaultdict, Counter
SC = _WORK
ROOT = _ROOT
DATA = os.path.join(ROOT, 'assets', 'data')
V = json.load(open(os.path.join(ROOT, 'assets', 'data', 'vocab_full.json'), encoding='utf-8'))
rank = {'A1': 1, 'A2': 2, 'B1': 3, 'B2': 4, 'C1': 5}
lemma = {}
def add(k, r):
    k = (k or '').lower().strip()
    if k and len(k) >= 2 and (k not in lemma or r < lemma[k]): lemma[k] = r
for v in V:
    r = rank[v['level']]
    for k in [v['de'], v.get('base', ''), re.sub(r'^(der|die|das)\s+', '', v['de'])]:
        add(k, r)
SUFS = ('en', 'ern', 'eln', 'n', 'e', 's', 'es', 'er', 'em', 'st', 'te', 'ten', 'tet', 'ste', 'sten', 'test', 'et', 'est')
def lookup_level(tok):
    t = tok.lower()
    if t in lemma: return lemma[t]
    best = None
    for suf in SUFS:
        if t.endswith(suf) and len(t) - len(suf) >= 3:
            stem = t[:-len(suf)]
            for c in (stem, stem + 'en', stem + 'e', stem.replace('ä', 'a').replace('ö', 'o').replace('ü', 'u')):
                if c in lemma and (best is None or lemma[c] < best): best = lemma[c]
    return best
STOPW = set('''der die das den dem des ein eine einen einem einer eines und oder aber denn sondern doch auch noch nur schon sehr mehr wie als wenn dass ob weil damit obwohl während nachdem bevor seitdem falls indem sodass so um zu zur zum im in am an auf aus bei mit von vom vor nach über unter durch für gegen ohne bis seit zwischen hinter neben sich ich du er sie es wir ihr man mein dein sein ihr unser euer dieser diese dieses diesen diesem jede jeder jedes alle allen welcher welche welches welchen welchem ist sind war waren wird werden wurde wurden worden hat haben hatte hatten habe hast kann können konnte konnten muss müssen musste mussten soll sollen sollte sollten will wollen wollte wollten darf dürfen mochte möchte möchten bin bist seid nicht kein keine keinen keinem keiner nichts etwas jemand niemand hier dort da dann darum dafür dagegen dabei dazu davon damit daran darauf darin daraus hierbei hierzu hierfür wann wo warum weshalb wozu wer was wem wen wessen'''.split())
COMPLEX = re.compile(r'\b(weil|obwohl|während|nachdem|bevor|seitdem|falls|damit|sodass|indem|sofern|allerdings|jedoch|dennoch|trotzdem|außerdem|hingegen|einerseits|andererseits|denn|daher|deshalb|folglich|zumal|insofern|vorausgesetzt|würde|würden|wären|hätte|hätten|könnte|könnten|müsste|sollte|dürfte|ließe|stünde|fände|bräuchte|dessen|deren|welche|welcher|welches|welchen|welchem|worden)\b', re.I)
PASSIVE = re.compile(r'\b(wird|werden|wurde|wurden|worden)\b[^.]*\b\w+(?:ge\w+t|ge\w+en)\b', re.I)

def score_de(de):
    words = re.findall(r"[A-Za-zÄÖÜäöüß]+(?:['’\-][A-Za-zÄÖÜäöüß]+)*", de)
    n = len(words)
    content = [w for w in words if w.lower() not in STOPW]
    lvls = []; unk = 0
    for w in content:
        r = lookup_level(w)
        if r: lvls.append(r)
        else: unk += 1; lvls.append(3.0)
    avg = sum(lvls) / len(lvls) if lvls else 1.5
    cx = len(COMPLEX.findall(de)) + (2 if PASSIVE.search(de) else 0)
    return round(avg, 2), n, cx

def level_of(de):
    avg, n, cx = score_de(de)
    if n >= 13 or (n >= 11 and (cx >= 1 or avg >= 2.8)) or (n >= 9 and cx >= 2): return 'C1'
    if n >= 10 or (n >= 8 and (cx >= 1 or avg >= 2.7)): return 'B2'
    if n >= 7 or (n >= 5 and avg >= 2.4) or cx >= 1: return 'B1'
    if n >= 4 and avg >= 1.8: return 'A2'
    return 'A1'

def select(pool, quotas, seed, seen_norm, target=None):
    random.seed(seed)
    by = defaultdict(list)
    for r in pool:
        nk = re.sub(r'\s+', ' ', r['de'].lower()).strip()
        if nk in seen_norm: continue
        lv = level_of(r['de'])
        by[lv].append(r)
    chosen = []
    chosen_ids = set()
    for lv in ['A1','A2','B1','B2','C1']:
        arr = by[lv]
        random.shuffle(arr)
        q = quotas.get(lv, 0)
        take = arr[:q] if q > 0 else arr
        chosen += [(lv, r) for r in take]
        for r in take: chosen_ids.add(id(r))
        print('  ', lv, 'available', len(arr), 'taken', len(take), flush=True)
    if target and len(chosen) < target:
        rest = []
        for lv in ['B1', 'B2', 'C1']:
            rest += [(lv, r) for r in by[lv] if id(r) not in chosen_ids]
        random.shuffle(rest)
        need = target - len(chosen)
        chosen += rest[:need]
        print('   filled remaining', min(need, len(rest)), flush=True)
    return chosen

pool_cmn = json.load(open(os.path.join(SC, 'pool_cmn.json'), encoding='utf-8'))
pool_eng = json.load(open(os.path.join(SC, 'pool_eng_slim.json'), encoding='utf-8'))
print('loaded', len(pool_cmn), len(pool_eng), flush=True)

seen_norm = set()
cmn_sel = select(pool_cmn, {'A1': 2000, 'A2': 2300, 'B1': 2900, 'B2': 3000, 'C1': 99999}, 101, seen_norm, target=12000)
print('cmn selected', len(cmn_sel))
# mark seen
for lv, r in cmn_sel: seen_norm.add(re.sub(r'\s+', ' ', r['de'].lower()).strip())
eng_sel = select(pool_eng, {'A1': 1500, 'A2': 2000, 'B1': 2400, 'B2': 2400, 'C1': 3500}, 201, seen_norm, target=12000)
print('eng selected', len(eng_sel))

def emit(sel, trkey, jsvar, fname):
    random.seed(777)
    items = []
    for lv, r in sel:
        items.append({'id': str(r['id']), 'de': r['de'], trkey: r['tr'], 'level': lv})
    random.shuffle(items)
    json.dump(items, open(os.path.join(DATA, fname + '.json'), 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    with open(os.path.join(DATA, fname + '.js'), 'w', encoding='utf-8') as f:
        f.write('window.' + jsvar + ' = ' + json.dumps(items, ensure_ascii=False, separators=(',', ':')) + ';\n')
    c = Counter(x['level'] for x in items)
    print(fname, len(items), dict(c), 'size MB', round(os.path.getsize(os.path.join(DATA, fname + '.js')) / 1e6, 2))

emit(cmn_sel, 'zh', 'TATOEBA_DE_CMN', 'tatoeba_de_cmn')
emit(eng_sel, 'en', 'TATOEBA_DE_ENG', 'tatoeba_de_eng')
