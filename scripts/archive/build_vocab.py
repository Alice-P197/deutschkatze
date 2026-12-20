"""
Build unified German vocabulary dataset:
- Curated 255 words (existing, with local audio w001..w255)
- All Goethe A2 Wortliste headwords (~1,100+)
- All Aspekte Neu C1 headwords (879)
- Changkun A1-B2 thematic core wordlists (with Chinese)
Output: assets/data/vocab_full.json and assets/js/data-vocab.js
"""
import json
import os
import re
import time
import urllib.parse
import concurrent.futures
import requests

ROOT = r'C:\Users\Fischer\Desktop\德语学习'
DATA = os.path.join(ROOT, 'assets', 'data')
JS_DIR = os.path.join(ROOT, 'assets', 'js')
CACHE_PATH = os.path.join(DATA, 'vocab_zh_cache.json')

HDR = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124.0 Safari/537.36'}


def strip_notes(s):
    s = re.sub(r'（[^）]*）|\([^)]*\)', '', s).strip()
    return s


def norm_key(s):
    s = strip_notes(s).lower()
    s = re.sub(r'^(der|die|das)\s+', '', s)
    s = re.split(r'[,/]', s)[0].strip()
    return s


def parse_german_head(raw, default_note=''):
    """Return dict(article, base, plural, de, forms)."""
    raw = raw.strip()
    raw = re.sub(r'\(Sg\.\)|\(Pl\.\)', '', raw).strip()
    forms = ''
    article = ''
    plural = ''
    base = raw
    m = re.match(r'^(der|die|das)\s+(.*)$', raw)
    if m:
        article = m.group(1)
        rest = m.group(2).strip()
        if ',' in rest:
            b, p = rest.split(',', 1)
            base = b.strip()
            plural = p.strip()
        else:
            base = rest
    else:
        # verb with principal parts: "angeben, gibt an, gab an, hat angegeben"
        if ',' in raw and (raw[0].islower() or raw.startswith('sich ')):
            parts = raw.split(',', 1)
            base = parts[0].strip()
            forms = parts[1].strip()
        else:
            base = raw
            if ',' in raw:
                parts = raw.split(',', 1)
                base = parts[0].strip()
                plural = parts[1].strip()
    # clean suffixes
    base = re.sub(r'\s*\(sich\)', '', base).strip()
    if raw.startswith('sich ') or ' (sich)' in raw or '(sich)' in raw:
        if not base.startswith('sich '):
            base = 'sich ' + base
    de = f"{article} {base}".strip() if article else base
    return {'article': article, 'base': base, 'plural': plural.strip(' -') if plural else '', 'de': de, 'forms': forms}


def load_curated():
    p = os.path.join(DATA, 'vocab_curated.json')
    return json.load(open(p, encoding='utf-8'))


def parse_changkun(level):
    p = os.path.join(DATA, f'changkun_{level}.md')
    if not os.path.exists(p):
        return []
    txt = open(p, encoding='utf-8').read()
    out = []
    topic = level + ' 主题词汇'
    for line in txt.splitlines():
        s = line.strip()
        if s.startswith('## '):
            topic = s[3:].strip()
            continue
        if not s.startswith('|'):
            continue
        if re.match(r'^\|[\s\-:|]+\|$', s):
            continue
        cols = [c.strip() for c in s.strip('|').split('|')]
        if len(cols) < 3:
            continue
        if cols[0] in ('德语', 'German') or '英语' in cols[1]:
            continue
        raw_de = cols[0]
        en = cols[1]
        zh = cols[2]
        if not raw_de or not zh:
            continue
        info = parse_german_head(raw_de)
        # clean base further: remove forms inside parentheses
        out.append({
            'level': level,
            'topic': f"{level} · {topic}",
            'de': info['de'],
            'article': info['article'],
            'base': info['base'],
            'plural': info['plural'],
            'zh': zh,
            'en': en,
            'ex': '',
            'forms': info['forms'],
            'source': 'changkun/german-tutorial'
        })
    return out


def translate_batch(items):
    """Translate list of (key, text) via Google Translate with retry; cache to disk."""
    cache = {}
    if os.path.exists(CACHE_PATH):
        try:
            cache = json.load(open(CACHE_PATH, encoding='utf-8'))
        except Exception:
            cache = {}

    todo = [(k, t) for k, t in items if k not in cache or not cache[k]]

    def do_one(pair):
        key, text = pair
        url = 'https://translate.googleapis.com/translate_a/single'
        params = {'client': 'gtx', 'sl': 'de', 'tl': 'zh-CN', 'dt': 't', 'q': text}
        for attempt in range(4):
            try:
                r = requests.get(url, params=params, headers=HDR, timeout=12)
                if r.status_code == 200:
                    data = r.json()
                    out = ''.join(seg[0] for seg in data[0] if seg and seg[0])
                    out = out.strip()
                    if out:
                        return key, out
            except Exception:
                time.sleep(0.5 * (attempt + 1))
        return key, ''

    print(f'Translating {len(todo)} terms...', flush=True)
    done = 0
    with concurrent.futures.ThreadPoolExecutor(max_workers=5) as ex:
        futs = [ex.submit(do_one, it) for it in todo]
        for f in concurrent.futures.as_completed(futs):
            k, v = f.result()
            if v:
                cache[k] = v
            done += 1
            if done % 100 == 0:
                print(f'  translated {done}/{len(todo)}', flush=True)
                json.dump(cache, open(CACHE_PATH, 'w', encoding='utf-8'), ensure_ascii=False)
    json.dump(cache, open(CACHE_PATH, 'w', encoding='utf-8'), ensure_ascii=False)
    return cache


def build():
    curated = load_curated()
    all_items = []
    seen = set()

    def add(item):
        lv = item.get('level', 'A2')
        k = (lv[:2], norm_key(item.get('de', '')))
        if not k[1] or k in seen:
            return False
        seen.add(k)
        all_items.append(item)
        return True

    # 1) Curated 255 preserved first (keep their ids for audio)
    for it in curated:
        all_items.append(it)
        seen.add((it['level'], norm_key(it['de'])))

    # Maps for zh reuse
    zh_map = {}
    en_map = {}
    for lv in ['A1', 'A2', 'B1', 'B2']:
        for it in parse_changkun(lv):
            k = norm_key(it['de'])
            if k not in zh_map and it.get('zh'):
                zh_map[k] = it['zh']
            if k not in en_map and it.get('en'):
                en_map[k] = it['en']

    # 2) Chaukun A1, B1, B2 additions
    for lv in ['A1', 'B1', 'B2']:
        cnt = 0
        for it in parse_changkun(lv):
            if add(it):
                cnt += 1
        print(f'Added changkun {lv}: {cnt}', flush=True)

    # 3) A2 complete: changkun A2 + Goethe A2 TSV
    for it in parse_changkun('A2'):
        add(it)

    a2_path = os.path.join(DATA, 'a2_wortliste_unique.json')
    a2_raw = json.load(open(a2_path, encoding='utf-8'))

    # Collect candidate A2 headwords first
    a2_cands = {}
    a2_sent_map = {}
    for raw_key, rec in a2_raw.items():
        raw_key = raw_key.strip()
        if not raw_key:
            continue
        # skip obvious pure conjugated forms (e.g. 'steigt ein', 'ist gefallen') — keep under base if needed
        low = raw_key.lower()
        if re.match(r'^(ist |hat |wird |steigt |kommt |macht |ruft |gibt |sieht |fährt |geht |nimmt |fängt |schließt |bringt |tut |findet |zeigt |läuft |trifft |hält |spricht |schläft |isst |trinkt |wäscht |zieht |hebt |lässt )', low):
            continue
        # skip alphabet-breaking fragments like "Geburts-(jahr, ort, tag)"? keep simple headwords
        if 'Bsp.' in raw_key or raw_key.endswith('-'):
            continue
        info = parse_german_head(raw_key)
        base = info['base'].strip()
        if not base:
            continue
        key = norm_key(info['de'])
        if not key:
            continue
        if key not in a2_cands:
            a2_cands[key] = info
        # store best example
        de_s = rec.get('de_sent', '').strip()
        en_s = rec.get('en_sent', '').strip()
        if de_s and len(de_s) > 8 and (key not in a2_sent_map or len(de_s) > len(a2_sent_map[key][0])):
            if not re.search(r'^(hat |ist |wird |gibt |holt |ruft |macht |kommt )', de_s.lower()):
                a2_sent_map[key] = (de_s, en_s)

    print('A2 candidate unique headwords:', len(a2_cands), flush=True)

    # Determine which need zh translation
    trans_req = []
    for key, info in a2_cands.items():
        if key in zh_map:
            continue
        if key in seen or ('A2', key) in seen:
            continue
        trans_req.append((key, info['base']))
    cache = translate_batch(trans_req)

    a2_added = 0
    for key, info in a2_cands.items():
        de = info['de']
        article = info['article']
        base = info['base']
        # classify topic
        tol = key.lower()
        if article:
            topic = 'A2 · 名词'
        elif tol.startswith('sich '):
            topic = 'A2 · 反身动词'
        elif re.search(r'(en|ern|eln)$', base) and ' ' not in base and not base.startswith('der'):
            topic = 'A2 · 动词'
        else:
            topic = 'A2 · 形容词与功能词'
        sent, en_s = a2_sent_map.get(key, ('', ''))
        zh = zh_map.get(key) or cache.get(key) or ''
        en = en_map.get(key) or en_s
        item = {
            'level': 'A2',
            'topic': topic,
            'de': de,
            'article': article,
            'base': base,
            'plural': info['plural'],
            'zh': zh,
            'en': en,
            'ex': sent,
            'forms': info['forms'],
            'source': 'Goethe-Zertifikat A2 Wortliste'
        }
        if add(item):
            a2_added += 1
    print('Total A2 added from Goethe list:', a2_added, flush=True)

    # 4) C1 complete: Aspekte Neu C1 JSON (879 entries with Chinese)
    c1_path = os.path.join(DATA, 'aspekt_neu_c1.json')
    if not os.path.exists(c1_path):
        r = requests.get('https://raw.githubusercontent.com/Kutlu24/Aspekte-Neu-C1-Wortschatz/main/aspekt_neu_c1.json', headers=HDR, timeout=25)
        open(c1_path, 'w', encoding='utf-8').write(r.text)
    c1_raw = json.load(open(c1_path, encoding='utf-8'))
    c1_added = 0
    for rec in c1_raw:
        raw_de = (rec.get('deutsch') or '').strip()
        if not raw_de:
            continue
        info = parse_german_head(raw_de)
        zh = (rec.get('chinesisch') or '').strip()
        ex = (rec.get('beispiel') or '').strip()
        kap = rec.get('kapitel') or 1
        if info['article']:
            topic = f'C1 · 第{kap}单元'
        elif raw_de[0].islower() or raw_de.startswith('sich '):
            topic = f'C1 · 第{kap}单元'
        else:
            topic = f'C1 · 第{kap}单元'
        item = {
            'level': 'C1',
            'topic': topic,
            'de': info['de'],
            'article': info['article'],
            'base': info['base'],
            'plural': info['plural'],
            'zh': zh,
            'en': '',
            'ex': ex,
            'forms': info['forms'],
            'source': 'Aspekte Neu C1'
        }
        if add(item):
            c1_added += 1
    print('Total C1 added:', c1_added, flush=True)

    # Assign stable IDs: curated keep their id; others get new ids
    out = []
    counters = {'A1': 0, 'A2': 0, 'B1': 0, 'B2': 0, 'C1': 0}
    for it in all_items:
        if it.get('id'):
            nid = it['id']
        else:
            lv = it['level']
            counters[lv] = counters.get(lv, 0) + 1
            prefix = lv.lower()
            nid = f'{prefix}_{counters[lv]:04d}'
        out.append({
            'id': nid,
            'level': it['level'],
            'topic': it.get('topic') or (it['level'] + ' 核心词汇'),
            'de': it['de'],
            'article': it.get('article', ''),
            'base': it.get('base', it['de']),
            'plural': it.get('plural', ''),
            'zh': it.get('zh', ''),
            'en': it.get('en', ''),
            'ex': it.get('ex', ''),
            'forms': it.get('forms', ''),
            'source': it.get('source', '')
        })

    # Sort: A1 -> A2 -> B1 -> B2 -> C1, alphabetical within level
    lv_order = {'A1': 1, 'A2': 2, 'B1': 3, 'B2': 4, 'C1': 5}
    out.sort(key=lambda x: (lv_order.get(x['level'], 9), x['de'].lower()))

    json.dump(out, open(os.path.join(DATA, 'vocab_full.json'), 'w', encoding='utf-8'), ensure_ascii=False)
    with open(os.path.join(JS_DIR, 'data-vocab.js'), 'w', encoding='utf-8') as f:
        f.write('/* ==========================================================================\n')
        f.write('   Vocabulary Data · 完整分级词库 (A1–C1, 含歌德 A2 全表 + Aspekte C1)\n')
        f.write('   ========================================================================== */\n')
        f.write('window.DATA_VOCAB = ')
        json.dump(out, f, ensure_ascii=False, separators=(',', ':'))
        f.write(';\n')

    from collections import Counter
    cnt = Counter(x['level'] for x in out)
    print('FINAL TOTAL:', len(out), dict(cnt), flush=True)
    print('Without zh:', sum(1 for x in out if not x['zh']), flush=True)


if __name__ == '__main__':
    build()
