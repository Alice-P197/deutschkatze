import os as _os
_ROOT = _os.path.dirname(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))))
_WORK = _os.path.join(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))), '_work')
_SCRATCH = _WORK
import requests, os, re, json
H = {'User-Agent': 'Mozilla/5.0'}
OUT = _os.path.join(_WORK, 'dw_words')
os.makedirs(OUT, exist_ok=True)
BASE = 'https://raw.githubusercontent.com/messerliang/DeutscheWoeter/HEAD/Woerter/'
files = ['B1E%d.js' % i for i in range(1, 11)] + ['B2E%d.js' % i for i in range(1, 11)] + ['B3E%d.js' % i for i in range(1, 6)] + ['goethe_A1.js']
total = 0
all_items = []
for f in files:
    dst = os.path.join(OUT, f)
    if not os.path.exists(dst):
        r = requests.get(BASE + f, headers=H, timeout=30)
        if r.status_code != 200:
            print('FAIL', f, r.status_code); continue
        open(dst, 'w', encoding='utf-8').write(r.text)
    txt = open(dst, encoding='utf-8').read()
    items = []
    for m in re.finditer(r'\{chinese:"((?:[^"\\]|\\.)*)",type:"([^"]*)",gender:"([^"]*)",word:"((?:[^"\\]|\\.)*)",plural:"([^"]*)",example:"((?:[^"\\]|\\.)*)"', txt):
        ch, typ, gen, word, pl, ex = m.groups()
        items.append({'chinese': ch, 'type': typ, 'gender': gen, 'word': word, 'plural': pl, 'example': ex, 'file': f})
    print(f, len(items))
    all_items += items
    total += len(items)
print('TOTAL items', total, 'unique words', len({x['word'].lower() for x in all_items}))
json.dump(all_items, open(os.path.join(OUT, 'all.json'), 'w', encoding='utf-8'), ensure_ascii=False)
