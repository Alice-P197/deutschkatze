import os as _os
_ROOT = _os.path.dirname(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))))
_WORK = _os.path.join(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))), '_work')
_SCRATCH = _WORK
import bz2, json, re, os
from collections import defaultdict
import zhconv, warnings
warnings.filterwarnings('ignore')
SB = _os.path.join(_WORK, 'tatoeba')
SC = _WORK
ROOT = _ROOT

def load_tsv(name):
    d = {}
    with bz2.open(os.path.join(SB, name), 'rt', encoding='utf-8') as f:
        for line in f:
            p = line.rstrip('\n').split('\t')
            if len(p) >= 3: d[p[0]] = p[2]
    return d

deu = load_tsv('deu_sentences.tsv.bz2'); print('deu', len(deu), flush=True)
cmn = load_tsv('cmn_sentences.tsv.bz2'); print('cmn', len(cmn), flush=True)
eng = load_tsv('eng_sentences.tsv.bz2'); print('eng', len(eng), flush=True)

def load_links(name):
    d = defaultdict(list)
    with bz2.open(os.path.join(SB, name), 'rt', encoding='utf-8') as f:
        for line in f:
            a, b = line.rstrip('\n').split('\t')[:2]
            d[a].append(b)
    return d

links_cmn = load_links('deu-cmn_links.tsv.bz2')
links_eng = load_links('deu-eng_links.tsv.bz2')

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
    return round(score, 3), round(avg, 2), n, cx, round(unk / max(1, n), 2)

def build_pool(pairs, trdict, cleaner):
    pool = {}
    for de_id, tr_ids in pairs.items():
        de = deu.get(de_id)
        if not de: continue
        cde = clean_de(de)
        if not cde or cde in pool: continue
        best = None
        for tid in tr_ids[:12]:
            raw = trdict.get(tid)
            if not raw: continue
            c = cleaner(raw)
            if c and (best is None or len(c) < len(best)): best = c
        if best:
            s, avg, n, cx, unk = score_de(cde)
            pool[cde] = {'id': de_id, 'de': cde, 'tr': best, 's': s, 'avg': avg, 'n': n, 'cx': cx, 'unk': unk}
    return pool

pool_cmn = build_pool(links_cmn, cmn, clean_zh)
print('pool_cmn', len(pool_cmn), flush=True)
json.dump(list(pool_cmn.values()), open(os.path.join(SC, 'pool_cmn.json'), 'w', encoding='utf-8'), ensure_ascii=False)

eng_pairs = {k: v for k, v in links_eng.items() if k in deu and k not in links_cmn}
pool_eng = build_pool(eng_pairs, eng, clean_en)
print('pool_eng', len(pool_eng), flush=True)
rows = sorted(pool_eng.values(), key=lambda x: x['s'])
want = 80000
step = max(1, len(rows) // want)
slim = rows[::step][:want]
json.dump(slim, open(os.path.join(SC, 'pool_eng_slim.json'), 'w', encoding='utf-8'), ensure_ascii=False)
print('saved eng slim', len(slim), 'step', step, flush=True)
