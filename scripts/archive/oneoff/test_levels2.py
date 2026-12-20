import json, os, re, random
from collections import Counter, defaultdict
SC = r'C:\Users\Fischer\.gemini\antigravity\brain\1da90a91-c6e7-4045-9e47-1cdef6456810\scratch'
ROOT = r'C:\Users\Fischer\Desktop\德语学习'
pool = json.load(open(os.path.join(SC, 'pool_cmn.json'), encoding='utf-8'))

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

def score2(de):
    words = re.findall(r"[A-Za-zÄÖÜäöüß]+(?:['’\-][A-Za-zÄÖÜäöüß]+)*", de)
    n = len(words)
    content = [w for w in words if w.lower() not in STOPW]
    lvls = []; unk = 0
    for w in content:
        r = lookup_level(w)
        if r: lvls.append(r)
        else: unk += 1; lvls.append(4)
    avg = sum(lvls) / len(lvls) if lvls else 1.5
    cx = len(COMPLEX.findall(de)) + (2 if PASSIVE.search(de) else 0)
    s = 0.95 * avg + 0.075 * n + 0.32 * cx + 0.4 * (unk / max(1, len(content)))
    return round(s, 3), round(avg, 2), n, cx, round(unk / max(1, len(content)), 2)

rows = []
for r in pool:
    s, avg, n, cx, unk = score2(r['de'])
    r['s2'], r['avg2'], r['cx'] = s, avg, cx
    rows.append(r)
rows.sort(key=lambda x: x['s2'])
N = len(rows)
# quantile cuts: A1 18%, A2 22%, B1 22%, B2 20%, C1 18%
cuts = [0, int(N*0.18), int(N*0.40), int(N*0.62), int(N*0.82), N]
labs = ['A1','A2','B1','B2','C1']
random.seed(3)
for i, lab in enumerate(labs):
    seg = rows[cuts[i]:cuts[i+1]]
    print('==', lab, len(seg), 'score range', seg[0]['s2'], '-', seg[-1]['s2'])
    for r in random.sample(seg, 5):
        print('   ', f"s={r['s2']} avg={r['avg2']} n={r['n']} cx={r['cx']} |", r['de'][:95], '=>', r['tr'][:25])
