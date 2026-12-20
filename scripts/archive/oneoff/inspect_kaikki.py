import json, re, os
SC = r'C:\Users\Fischer\.gemini\antigravity\brain\1da90a91-c6e7-4045-9e47-1cdef6456810\scratch'
cands = json.load(open(os.path.join(SC, 'vocab_candidates.json'), encoding='utf-8'))
k = json.load(open(os.path.join(SC, 'kaikki_selected.json'), encoding='utf-8'))
print('cands', len(cands), 'kaikki matched', len(k))
good = []
for w, e in k.items():
    g0 = (e.get('glosses') or [''])[0].lower()
    if re.search(r'\b(inflection|plural of|genitive of|dative of|accusative of|nominative of|comparative of|superlative of|gerund of|present participle of|past participle of|first-person|second-person|third-person)\b', g0):
        continue
    if e['pos'] in ('name', 'prefix', 'suffix', 'contraction'): continue
    good.append((w, e))
print('good (non-inflection)', len(good))
from collections import Counter
print(Counter(cands[w]['src'].split(' · ')[0].split(' ')[0] for w, e in good))
print(Counter(e['pos'] for w, e in good))
print('sample good:')
for w, e in good[:25]:
    print(' ', w, '|', e['pos'], '|', e['glosses'][:2], '|', e['expansion'][:60])
# check DW sample good
dw = [(w, e) for w, e in good if cands[w]['src'].startswith('Deutsche')]
print('DW good', len(dw), [w for w, e in dw[:40]])
tx = [(w, e) for w, e in good if not cands[w]['src'].startswith('Deutsche')]
print('text good', len(tx), [(w, e['pos'], e['glosses'][0][:40]) for w, e in tx[:30]])
