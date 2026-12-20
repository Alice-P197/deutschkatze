import bz2, json, re, os, random
from collections import defaultdict, Counter
import zhconv, warnings
warnings.filterwarnings('ignore')
SB = r'C:\Users\Fischer\.gemini\antigravity\brain\1da90a91-c6e7-4335-9e47-1cdef6456810\scratch\tatoeba'
SB = r'C:\Users\Fischer\.gemini\antigravity\brain\1da90a91-c6e7-4045-9e47-1cdef6456810\scratch\tatoeba'
ROOT = r'C:\Users\Fischer\Desktop\德语学习'

def load_tsv(name, key_col=0, text_col=2):
    d = {}
    with bz2.open(os.path.join(SB, name), 'rt', encoding='utf-8') as f:
        for line in f:
            parts = line.rstrip('\n').split('\t')
            if len(parts) >= text_col + 1:
                d[parts[key_col]] = parts[text_col]
    return d

print('loading deu...', flush=True)
deu = load_tsv('deu_sentences.tsv.bz2')
print('deu', len(deu), flush=True)
cmn = load_tsv('cmn_sentences.tsv.bz2')
print('cmn', len(cmn), flush=True)
eng = load_tsv('eng_sentences.tsv.bz2')
print('eng', len(eng), flush=True)

def load_links(name):
    d = defaultdict(list)
    with bz2.open(os.path.join(SB, name), 'rt', encoding='utf-8') as f:
        for line in f:
            a, b = line.rstrip('\n').split('\t')[:2]
            d[a].append(b)
    return d

links_cmn = load_links('deu-cmn_links.tsv.bz2')
links_eng = load_links('deu-eng_links.tsv.bz2')
print('deu with cmn links', len(links_cmn), 'with eng links', len(links_eng), flush=True)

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
print('lemma keys', len(lemma))

SUFS = ('en', 'ern', 'eln', 'n', 'e', 's', 'es', 'er', 'em', 'st', 'te', 'ten', 'tet', 'ste', 'sten', 'test', 'et', 'est')
UML = str.maketrans('äöü', 'aou')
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

BAD = set('<>{}[]|\\@#~*=+_^`')
def clean_de(t):
    t = re.sub(r'\s+', ' ', t.replace('\u00a0', ' ')).strip()
    if not (3 <= len(t) <= 170): return None
    if any(c in BAD for c in t): return None
    if 'http' in t.lower() or 'www.' in t.lower(): return None
    words = re.findall(r"[A-Za-zÄÖÜäöüß]+(?:['’\-][A-Za-zÄÖÜäöüß]+)*", t)
    if not (3 <= len(words) <= 22): return None
    if not re.search(r'[.!?…»“”"\)]$', t): return None
    if not (t[0].isupper() or t[0] in '„"»-–'): return None
    letters = [c for c in t if c.isalpha()]
    if not letters: return None
    if sum(c.isupper() for c in letters) / len(letters) > 0.33: return None
    if sum(c.isdigit() for c in t) > 5: return None
    return t

def clean_zh(t):
    t = zhconv.convert(t.strip(), 'zh-cn')
    t = re.sub(r'\s+', '', t)
    if not (3 <= len(t) <= 60): return None
    cjk = sum('\u4e00' <= c <= '\u9fff' for c in t)
    if cjk < 3 or cjk / len(t) < 0.55: return None
    if any(c in BAD for c in t): return None
    return t

def clean_en(t):
    t = re.sub(r'\s+', ' ', t.strip())
    if not (3 <= len(t) <= 170): return None
    if any(c in BAD for c in t): return None
    if not re.search(r'[.!?…"\')]$', t): return None
    if not (t[0].isupper() or t[0] in '"\'(-'): return None
    words = re.findall(r"[A-Za-z]+(?:['’\-][A-Za-z]+)*", t)
    if not (3 <= len(words) <= 24): return None
    return t

COMPLEX = re.compile(r'\b(weil|obwohl|während|nachdem|bevor|seitdem|falls|damit|sodass|indem|sofern|allerdings|jedoch|dennoch|trotzdem|außerdem|hingegen|einerseits|andererseits|denn|daher|deshalb|folglich|zumal|insofern|vorausgesetzt|würde|würden|wären|hätte|hätten|könnte|könnten|müsste|sollte|dürfte|ließe|stünde|fände|bräuchte|dessen|deren|welche|welcher|welches|welchen|welchem|worden)\b', re.I)
PASSIVE = re.compile(r'\b(wird|werden|wurde|wurden|worden)\b[^.]*\b\w+(?:ge\w+t|ge\w+en)\b', re.I)

def score_de(de):
    words = re.findall(r"[A-Za-zÄÖÜäöüß]+(?:['’\-][A-Za-zÄÖÜäöüß]+)*", de)
    n = len(words)
    lvls = []; unk = 0
    for w in words:
        r = lookup_level(w)
        if r: lvls.append(r)
        else: unk += 1
    avg = sum(lvls) / len(lvls) if lvls else 3.0
    cx = len(COMPLEX.findall(de)) + (2 if PASSIVE.search(de) else 0)
    score = 0.55 * avg + 0.085 * n + 0.35 * cx + 0.9 * (unk / max(1, n))
    return score, avg, n, cx, unk / max(1, n)

def build_pool(pairs, clean_tr):
    pool = {}
    for de_id, tr_ids in pairs.items():
        de = deu.get(de_id)
        if not de: continue
        cde = clean_de(de)
        if not cde: continue
        best = None
        for tid in tr_ids[:12]:
            raw = (cmn if clean_tr is None else eng).get(tid)
            if not raw: continue
            c = clean_zh(raw) if clean_tr is None else clean_en(raw)
            if c and (best is None or len(c) < len(best)):
                best = c
        if best and cde not in pool:
            pool[cde] = {'id': de_id, 'de': cde, 'tr': best}
    return pool

pool_cmn = build_pool(links_cmn, None)
print('pool_cmn', len(pool_cmn), flush=True)
# eng: exclude de already in cmn to make pools distinct
eng_pairs = {k: v for k, v in links_eng.items() if k in deu}
pool_eng = build_pool(eng_pairs, 'en')
pool_eng = {k: v for k, v in pool_eng.items() if k not in pool_cmn}
print('pool_eng (excl cmn)', len(pool_eng), flush=True)

for name, pool in [('cmn', pool_cmn), ('eng', pool_eng)]:
    rows = []
    for de, obj in pool.items():
        s, avg, n, cx, unk = score_de(de)
        rows.append((s, avg, n, cx, unk, obj))
    rows.sort(key=lambda x: x[0])
    # quantile distribution
    N = len(rows)
    cuts = [int(N * q) for q in (0.14, 0.34, 0.56, 0.78, N)]
    labels = ['A1', 'A2', 'B1', 'B2', 'C1']
    print('===', name, N, 'cuts', cuts)
    for i, lab in enumerate(labels):
        seg = rows[(cuts[i - 1] if i else 0):cuts[i]]
        avg_s = sum(x[0] for x in seg) / max(1, len(seg))
        print(lab, len(seg), 'avgscore', round(avg_s, 2), 'sample:', [x[5]['de'][:70] for x in seg[-2:]])
    # check C1 content sample
    print('C1 samples:')
    for x in rows[cuts[3]:cuts[3] + 6]:
        print('  ', x[5]['de'], '=>', x[5]['tr'][:50])
