"""
Build full A1–C1 German vocabulary dataset (~6,000+ distinct headwords):
Sources:
- existing clean 2,633 entries (curated + A1 changkun + A2 Goethe + B1 changkun + B2 changkun + C1 Aspekte)
- Goethe A1 full TSV (677 unique)
- Goethe B1 full TSV (2,798 unique)
- Goethe B2 Companion CSV (1,911 unique)
- Aspekte Neu C1 (790 unique already)
"""
import csv
import json
import os
import re
import time
import concurrent.futures
import requests

ROOT = r'C:\Users\Fischer\Desktop\德语学习'
DATA = os.path.join(ROOT, 'assets', 'data')
JS_DIR = os.path.join(ROOT, 'assets', 'js')
CACHE_PATH = os.path.join(DATA, 'vocab_zh_cache_v2.json')
HDR = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124.0 Safari/537.36'}


def norm_key(de):
    s = (de or '').lower()
    s = re.sub(r'[（(][^）)]*[）)]', '', s)
    s = re.sub(r'^(der|die|das)\s+', '', s).strip()
    s = re.split(r'[,/]', s)[0].strip()
    return s


def parse_head(raw):
    raw = (raw or '').strip()
    raw = re.sub(r'\(Sg\.\)|\(Pl\.\)', '', raw).strip()
    article = ''
    plural = ''
    forms = ''
    m = re.match(r'^(der|die|das)\s+(.*)$', raw)
    if m:
        article = m.group(1)
        rest = m.group(2).strip()
        if ',' in rest:
            b, p = rest.split(',', 1)
            base, plural = b.strip(), p.strip()
        else:
            base = rest
    else:
        if ',' in raw and (raw[0].islower() or raw.startswith('sich ')):
            b, f = raw.split(',', 1)
            base, forms = b.strip(), f.strip()
        else:
            base = raw
            if ',' in raw:
                b, p = raw.split(',', 1)
                base, plural = b.strip(), p.strip()
    base = re.sub(r'\(sich\)', '', base).strip()
    if re.search(r'\(sich\)|^sich\b', raw) and not base.startswith('sich '):
        base = 'sich ' + base
    base = re.sub(r'\s+', ' ', base).strip(' -')
    de = (article + ' ' + base).strip() if article else base
    return {'article': article, 'base': base, 'plural': plural.strip(), 'forms': forms, 'de': de}


def load_cache():
    if os.path.exists(CACHE_PATH):
        try:
            return json.load(open(CACHE_PATH, encoding='utf-8'))
        except Exception:
            pass
    # seed from old cache
    old = os.path.join(DATA, 'vocab_zh_cache.json')
    if os.path.exists(old):
        try:
            return json.load(open(old, encoding='utf-8'))
        except Exception:
            pass
    return {}


def batch_translate(terms):
    """terms: list of strings to translate de->zh; returns dict term->zh (cached)."""
    cache = load_cache()
    todo = [t for t in dict.fromkeys(terms) if t and t not in cache]
    print(f'Need translation: {len(todo)} (cached {len(cache)})', flush=True)
    if not todo:
        return cache

    def translate_chunk(chunk):
        q = '\n'.join(chunk)
        for attempt in range(4):
            try:
                r = requests.get('https://translate.google.com/translate_a/single',
                                 params={'client': 'gtx', 'sl': 'de', 'tl': 'zh-CN', 'dt': 't', 'q': q},
                                 headers=HDR, timeout=18)
                if r.status_code == 200:
                    data = r.json()
                    seg = ''.join(s[0] for s in data[0] if s and s[0])
                    lines = seg.split('\n')
                    if len(lines) == len(chunk):
                        return list(zip(chunk, [x.strip() for x in lines]))
                    # fallback: single one by one
                    out = []
                    for term in chunk:
                        out.append((term, translate_single(term)))
                    return out
            except Exception:
                time.sleep(0.6 * (attempt + 1))
        return [(t, '') for t in chunk]

    def translate_single(term):
        for attempt in range(3):
            try:
                r = requests.get('https://translate.google.com/translate_a/single',
                                 params={'client': 'gtx', 'sl': 'de', 'tl': 'zh-CN', 'dt': 't', 'q': term},
                                 headers=HDR, timeout=12)
                if r.status_code == 200:
                    data = r.json()
                    s = ''.join(x[0] for x in data[0] if x and x[0]).strip()
                    if s:
                        return s
            except Exception:
                time.sleep(0.5)
        return ''

    chunks = [todo[i:i + 25] for i in range(0, len(todo), 25)]
    done = 0
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex:
        futs = [ex.submit(translate_chunk, ch) for ch in chunks]
        for f in concurrent.futures.as_completed(futs):
            for k, v in f.result():
                if v:
                    cache[k] = v
            done += 1
            if done % 20 == 0:
                print(f'  chunks {done}/{len(chunks)} cache={len(cache)}', flush=True)
                json.dump(cache, open(CACHE_PATH, 'w', encoding='utf-8'), ensure_ascii=False)
    json.dump(cache, open(CACHE_PATH, 'w', encoding='utf-8'), ensure_ascii=False)
    return cache


def guess_topic(info, level):
    a = info['article']
    base = info['base'].lower()
    if a:
        return f'{level} · 名词'
    if base.startswith('sich '):
        return f'{level} · 反身动词'
    if re.search(r'(en|ern|eln)$', base) and ' ' not in base:
        return f'{level} · 动词'
    if re.search(r'(lich|isch|ig|bar|los|voll|sam|reich|ant|ent|iv|al)$', base) and ' ' not in base:
        return f'{level} · 形容词'
    return f'{level} · 其他词类'


def main():
    existing = json.load(open(os.path.join(DATA, 'vocab_full.json'), encoding='utf-8'))
    print('Existing vocab:', len(existing), flush=True)

    # Global seen by normalized key (so no duplicate headwords across levels; keep lower-level entry)
    seen_global = set()
    by_level = {'A1': [], 'A2': [], 'B1': [], 'B2': [], 'C1': []}
    for x in existing:
        k = norm_key(x['de'])
        if k and k not in seen_global:
            seen_global.add(k)
            by_level.setdefault(x['level'], []).append(x)

    # Load en + zh maps from changkun & existing
    zh_map = {}
    en_map = {}
    for lv in ['A1', 'A2', 'B1', 'B2']:
        p = os.path.join(DATA, f'changkun_{lv}.md')
        if not os.path.exists(p):
            continue
        for line in open(p, encoding='utf-8'):
            s = line.strip()
            if not s.startswith('|') or re.match(r'^\|[\s\-:|]+\|$', s):
                continue
            cols = [c.strip() for c in s.strip('|').split('|')]
            if len(cols) < 3 or '德语' in cols[0]:
                continue
            info = parse_head(cols[0])
            k = norm_key(info['de'])
            if k and k not in zh_map:
                zh_map[k] = cols[2]
            if k and cols[1] and k not in en_map:
                en_map[k] = cols[1]
    for x in existing:
        k = norm_key(x['de'])
        if k and x.get('zh') and k not in zh_map:
            zh_map[k] = x['zh']
        if k and x.get('en') and k not in en_map:
            en_map[k] = x['en']

    # Gather candidates from sources
    candidates = []  # (level, raw_word, de_sent, en_sent, source, topic)

    # A1 TSV
    rows_a1 = json.load(open(os.path.join(DATA, 'a1_wortliste_raw.json'), encoding='utf-8'))
    uniq = {}
    for r in rows_a1:
        w = re.sub(r'\(\d+\)$', '', r['word']).strip()
        if w and w not in uniq:
            uniq[w] = r
    for w, r in uniq.items():
        if w.endswith('-') or 'Bsp.' in w or w in ('all-', 'ander-'):
            continue
        candidates.append(('A1', w, r.get('de_sent', ''), r.get('en_sent', ''), 'Goethe-Zertifikat A1 Wortliste', 'A1 · 歌德核心词汇'))

    # B1 TSV
    rows_b1 = json.load(open(os.path.join(DATA, 'b1_wortliste_raw.json'), encoding='utf-8'))
    uniq_b1 = {}
    for r in rows_b1:
        w = re.sub(r'\(\d+\)$', '', r['word']).strip()
        if w and w not in uniq_b1:
            uniq_b1[w] = r
    for w, r in uniq_b1.items():
        if w.endswith('-') or w.endswith('/') or len(w) > 48 or '(' in w and ')' not in w:
            continue
        if '/' in w and len(w) < 6:
            continue
        candidates.append(('B1', w, r.get('de_sent', ''), r.get('en_sent', ''), 'Goethe-Zertifikat B1 Wortliste', 'B1 · 歌德核心词汇'))

    # B2 CSV
    b2_csv = os.path.join(ROOT, 'scripts', 'b2_repo', 'B2_Vocabs_All.csv')
    if os.path.exists(b2_csv):
        rdr = csv.reader(open(b2_csv, encoding='utf-8'))
        next(rdr, None)
        for row in rdr:
            if len(row) >= 2 and row[0].strip():
                w = row[0].strip()
                if len(w) > 42:
                    continue
                candidates.append(('B2', w, '', row[1].strip(), 'Goethe B2 Vocabulary Companion', 'B2 · 歌德进阶词汇'))

    print('Raw candidates:', len(candidates), flush=True)

    parsed = []
    need_trans_terms = []
    for lv, raw_w, de_s, en_s, src, topic in candidates:
        info = parse_head(raw_w)
        base = re.sub(r'\s*\+\s*(与格|宾格|属格|Dativ|Akkusativ|Genitiv)', '', info['base']).strip()
        base = re.sub(r'[（(](无复数|通常无复数|Sg\.|Pl\.)[）)]', '', base).strip()
        info['base'] = base
        info['de'] = (info['article'] + ' ' + base).strip() if info['article'] else base
        k = norm_key(info['de'])
        if not k or len(k) < 2 or re.search(r'[\u4e00-\u9fff]', k) or k in seen_global:
            continue
        seen_global.add(k)  # avoid processing duplicate candidates
        zh = zh_map.get(k, '')
        en = en_map.get(k) or en_s
        if not zh:
            need_trans_terms.append(info['de'])
        parsed.append({
            'level': lv, 'info': info, 'key': k, 'zh': zh, 'en': en,
            'ex': de_s if de_s and len(de_s) > 5 else '', 'source': src, 'raw': raw_w
        })

    # Batch translate missing
    cache = batch_translate(need_trans_terms)

    added = {'A1': 0, 'B1': 0, 'B2': 0}
    for p in parsed:
        zh = p['zh'] or cache.get(p['info']['de'], '')
        if not zh:
            zh = ''
        info = p['info']
        item = {
            'level': p['level'],
            'topic': guess_topic(info, p['level']),
            'de': info['de'],
            'article': info['article'],
            'base': info['base'],
            'plural': info['plural'],
            'zh': zh,
            'en': p['en'],
            'ex': p['ex'],
            'forms': info['forms'],
            'hasAudio': False,
            'source': p['source']
        }
        by_level[p['level']].append(item)
        added[p['level']] += 1
    print('Added:', added, flush=True)

    # Assign IDs & sort
    out = []
    for lv in ['A1', 'A2', 'B1', 'B2', 'C1']:
        arr = by_level.get(lv, [])
        used_ids = set()
        counter = 0
        for x in arr:
            if not x.get('id'):
                counter += 1
                x['id'] = f'{lv.lower()}_v2_{counter:04d}'
            if 'hasAudio' not in x:
                x['hasAudio'] = bool(re.match(r'^w\d{3}$', x['id']))
            used_ids.add(x['id'])
            out.append(x)
        arr.sort(key=lambda z: z['de'].lower())

    lv_order = {'A1': 1, 'A2': 2, 'B1': 3, 'B2': 4, 'C1': 5}
    out.sort(key=lambda x: (lv_order.get(x['level'], 9), x['de'].lower()))

    json.dump(out, open(os.path.join(DATA, 'vocab_full.json'), 'w', encoding='utf-8'), ensure_ascii=False)
    with open(os.path.join(JS_DIR, 'data-vocab.js'), 'w', encoding='utf-8') as f:
        f.write('/* ==========================================================================\n')
        f.write('   Vocabulary Data · 全量分级词库 (A1–C1, 歌德官方 A1/A2/B1 + B2 Companion + Aspekte C1)\n')
        f.write('   ========================================================================== */\n')
        f.write('window.DATA_VOCAB = ')
        json.dump(out, f, ensure_ascii=False, separators=(',', ':'))
        f.write(';\n')

    from collections import Counter
    cnt = Counter(x['level'] for x in out)
    no_zh = sum(1 for x in out if not x['zh'])
    print('FINAL TOTAL:', len(out), dict(cnt), 'no_zh:', no_zh, flush=True)
    json.dump(out, open(os.path.join(DATA, 'vocab_full.json'), 'w', encoding='utf-8'), ensure_ascii=False)


if __name__ == '__main__':
    main()
