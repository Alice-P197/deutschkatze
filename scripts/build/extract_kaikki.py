import os as _os
_ROOT = _os.path.dirname(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))))
_WORK = _os.path.join(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))), '_work')
_SCRATCH = _WORK
import json, re, os, time
SC = _WORK
cands = json.load(open(os.path.join(SC, 'vocab_candidates.json'), encoding='utf-8'))
KAIKKI = os.path.join(SC, 'kaikki_de.jsonl')
BAD_GLOSS = re.compile(r'\b(obsolete|archaic|dated|dialectal|regional|rare|nonstandard|non-standard|alternative form|alternative spelling|misspelling|obsolete spelling|superseded|pre-1996|inflection|plural of|singular of|genitive of|dative of|accusative of|nominative of|comparative of|superlative of|gerund of|participle of|first-person|second-person|third-person|imperative of|past of|subjunctive of|all-case plural|vulgar|obscene|slang|derogatory|offensive|sexual|fellatio|penis|vagina|semen|prostitute|nipple|anus|buttock|testicle|masturbat|children.s game)\b', re.I)
FORM_RE = re.compile(r'^(strong|weak|mixed)?\s*(nominative|accusative|genitive|dative|plural|singular|inflection|imperative|past|present|comparative|superlative|first-person|second-person|third-person)', re.I)
POS_PRI = {'noun': 5, 'verb': 5, 'adj': 4, 'adv': 3, 'prep': 2, 'conj': 2, 'pron': 2, 'num': 2, 'particle': 2, 'phrase': 1}
out = {}
t0 = time.time(); n = 0
with open(KAIKKI, encoding='utf-8') as f:
    for line in f:
        n += 1
        try: j = json.loads(line)
        except Exception: continue
        if j.get('lang_code') != 'de': continue
        lw = (j.get('word') or '').lower()
        if lw not in cands: continue
        pos = j.get('pos', '')
        if pos not in POS_PRI: continue
        senses = j.get('senses', []) or []
        glosses = []; examples = []
        for s in senses:
            tags = s.get('tags') or []
            if any(t in tags for t in ('obsolete', 'archaic', 'dated', 'dialectal', 'regional', 'rare', 'slang', 'vulgar', 'derogatory', 'offensive', 'nonstandard', 'form-of')): continue
            for g in (s.get('glosses') or []):
                g = re.sub(r'\s+', ' ', str(g)).strip()
                if not g or BAD_GLOSS.search(g) or FORM_RE.match(g): continue
                if g not in glosses: glosses.append(g[:160])
            for ex in (s.get('examples') or [])[:1]:
                tx = (ex.get('text') or '').replace('\n', ' ')
                tr = (ex.get('english') or ex.get('translation') or '').replace('\n', ' ')
                if tx and len(tx) < 160 and not BAD_GLOSS.search(tx) and len(examples) < 2: examples.append([tx, tr])
        if not glosses: continue
        ht = j.get('head_templates') or []
        exp = ' '.join(str(h.get('expansion', '')) for h in ht[:1]) if ht else ''
        hint = (cands[lw].get('pos') or '')
        score = POS_PRI.get(pos, 1) * 100 + min(len(glosses), 6)
        if hint and hint in POS_PRI:
            score += 2000 if hint == pos else -1000
        elif hint and hint == pos:
            score += 60
        cur = out.get(lw)
        if cur and cur['_score'] >= score: continue
        out[lw] = {'word': j.get('word'), 'pos': pos, 'glosses': glosses[:5], 'examples': examples[:2],
                   'expansion': exp[:170], 'has_audio': bool(j.get('sounds')), '_score': score}
        if len(out) % 300 == 0: print('matched', len(out), 'line', n, round(time.time() - t0, 1), flush=True)
print('done lines', n, 'matched', len(out), 'time', round(time.time() - t0, 1), flush=True)
for k in out: out[k].pop('_score', None)
json.dump(out, open(os.path.join(SC, 'kaikki_selected.json'), 'w', encoding='utf-8'), ensure_ascii=False)
from collections import Counter
print(Counter(v['pos'] for v in out.values()))
