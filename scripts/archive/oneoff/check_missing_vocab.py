import json, re, os, sys
ROOT = r'C:\Users\Fischer\Desktop\德语学习'
DATA = os.path.join(ROOT, 'assets', 'data')

def norm_key(de):
    s = (de or '').lower()
    s = re.sub(r'[（(][^）)]*[）)]', '', s)
    s = re.sub(r'^(der|die|das)\s+', '', s).strip()
    s = re.split(r'[,/]', s)[0].strip()
    return s

def parse_head(raw):
    raw = (raw or '').strip()
    raw = re.sub(r'\(Sg\.\)|\(Pl\.\)', '', raw).strip()
    article = ''; plural = ''; forms = ''
    m = re.match(r'^(der|die|das)\s+(.*)$', raw)
    if m:
        article = m.group(1); rest = m.group(2).strip()
        if ',' in rest:
            b, p = rest.split(',', 1); base, plural = b.strip(), p.strip()
        else:
            base = rest
    else:
        if ',' in raw and (raw[0].islower() or raw.startswith('sich ')):
            b, f = raw.split(',', 1); base, forms = b.strip(), f.strip()
        else:
            base = raw
            if ',' in raw:
                b, p = raw.split(',', 1); base, plural = b.strip(), p.strip()
    base = re.sub(r'\(sich\)', '', base).strip()
    if re.search(r'\(sich\)|^sich\b', raw) and not base.startswith('sich '):
        base = 'sich ' + base
    base = re.sub(r'\s+', ' ', base).strip(' -')
    de = (article + ' ' + base).strip() if article else base
    return {'article': article, 'base': base, 'plural': plural.strip(), 'forms': forms, 'de': de}

V = json.load(open(os.path.join(DATA, 'vocab_full.json'), encoding='utf-8'))
seen = set()
for v in V:
    seen.add(norm_key(v['de']))
    if v.get('base'): seen.add(norm_key(v['base']))
print('existing unique norm keys', len(seen), 'total', len(V))

def status(name, level, raws):
    uniq = {}
    for w in raws:
        w = re.sub(r'\(\d+\)$', '', str(w or '')).strip()
        if not w or w.endswith('-') or w.endswith('/') or w in ('all-', 'ander-') or 'Bsp.' in w: continue
        if '(' in w and ')' not in w: continue
        if len(w) > 48: continue
        if '/' in w and len(w) < 6: continue
        if w in uniq: continue
        uniq[w] = 1
    miss = []
    for w in uniq:
        info = parse_head(w)
        base = re.sub(r'\s*\+\s*(与格|宾格|属格|Dativ|Akkusativ|Genitiv)', '', info['base']).strip()
        base = re.sub(r'[（(](无复数|通常无复数|Sg\.|Pl\.)[）)]', '', base).strip()
        k = norm_key(base)
        if not k or len(k) < 2 or re.search(r'[\u4e00-\u9fff]', k): continue
        if k in seen: continue
        miss.append((w, info))
    print(f'{name} [{level}]: raw uniq {len(uniq)}, missing {len(miss)}')
    print('  sample:', [m[0] for m in miss[:20]])
    return miss

a1 = [x['word'] for x in json.load(open(os.path.join(DATA, 'a1_wortliste_raw.json'), encoding='utf-8'))]
a2 = [x['word'] for x in json.load(open(os.path.join(DATA, 'a2_wortliste_raw.json'), encoding='utf-8'))]
b1 = [x['word'] for x in json.load(open(os.path.join(DATA, 'b1_wortliste_raw.json'), encoding='utf-8'))]
c1raw = json.load(open(os.path.join(DATA, 'aspekt_neu_c1.json'), encoding='utf-8'))
c1 = [x.get('deutsch','') for x in c1raw]
# changkun markdown
for lv in ['A1','A2','B1','B2']:
    md = open(os.path.join(DATA, f'changkun_{lv}.md'), encoding='utf-8').read()
    rows = [l for l in md.split('\n') if l.strip().startswith('|')]
    ws = []
    for l in rows:
        cols = [c.strip() for c in l.strip('|').split('|')]
        if cols and '德语' not in cols[0] and '---' not in cols[0]:
            ws.append(cols[0])
    status('changkun '+lv, lv, ws)
m1 = status('A1 raw', 'A1', a1)
m2 = status('A2 raw', 'A2', a2)
m3 = status('B1 raw', 'B1', b1)
m4 = status('C1 aspekt', 'C1', c1)
