import os as _os
_ROOT = _os.path.dirname(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))))
_WORK = _os.path.join(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))), '_work')
_SCRATCH = _WORK
import os, re, json
OUT = _os.path.join(_WORK, 'dw_words')
all_items = []
for fn in sorted(os.listdir(OUT)):
    if not fn.endswith('.js'): continue
    txt = open(os.path.join(OUT, fn), encoding='utf-8').read()
    n = 0
    for line in txt.splitlines():
        if '{chinese' not in line: continue
        def get(field):
            m = re.search(field + r':"((?:[^"\\]|\\.)*)"', line)
            return m.group(1).replace('\\"', '"') if m else ''
        item = {'chinese': get('chinese'), 'type': get('type'), 'gender': get('gender'), 'word': get('word'), 'plural': get('plural'), 'example': get('example'), 'file': fn}
        if item['word']:
            all_items.append(item); n += 1
    print(fn, n)
print('TOTAL', len(all_items), 'unique', len({x['word'].lower() for x in all_items}))
json.dump(all_items, open(os.path.join(OUT, 'all.json'), 'w', encoding='utf-8'), ensure_ascii=False)

# compare with existing vocab
ROOT = _ROOT
V = json.load(open(os.path.join(ROOT, 'assets', 'data', 'vocab_full.json'), encoding='utf-8'))
def norm(s):
    s = (s or '').lower().strip()
    s = re.sub(r'^(der|die|das)\s+', '', s)
    return s
have = set()
for v in V:
    have.add(norm(v['de'])); have.add(norm(v.get('base', '')))
new = {}
for it in all_items:
    w = it['word']
    ww = w.replace('/', '')
    if norm(ww) in have or norm(w) in have: continue
    if '/' in w and norm(w.replace('/', '')) in have: continue
    key = norm(ww)
    if not key or len(key) < 2: continue
    if key not in new:
        new[key] = it
print('new candidates', len(new))
from collections import Counter
print(Counter(x['file'][:2] for x in new.values()))
print(list(new.values())[:15])
json.dump(list(new.values()), open(os.path.join(OUT, 'new_candidates.json'), 'w', encoding='utf-8'), ensure_ascii=False)
