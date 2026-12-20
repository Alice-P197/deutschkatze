"""
Fetch real native German pronunciation recordings from Wikimedia Commons
(File:De-<word>.ogg, CC BY-SA / public domain) for all vocabulary headwords.
Writes assets/data/commons_de_audio.json and metadata.
"""
import requests, json, re, time, os

ROOT = r'C:\Users\Fischer\Desktop\德语学习'
DATA = os.path.join(ROOT, 'assets', 'data')
HDR = {'User-Agent': 'SchwarzkatzeDeutschLearningApp/1.0 (offline educational tool; polite paced requests)'}

v = json.load(open(os.path.join(DATA, 'vocab_full.json'), encoding='utf-8'))
# Build unique base candidates (strip article, keep umlauts, skip multiword too long)
bases = []
seen = set()
for x in v:
    b = re.sub(r'^(der|die|das)\s+', '', (x.get('base') or x['de']).strip()).strip()
    if not b or len(b) < 2 or ' ' in b:
        # also try last word for separable/reflexive phrases
        if ' ' in b:
            parts = b.split()
            if parts:
                cand = parts[-1]
                if len(cand) >= 2 and cand.lower() not in seen:
                    seen.add(cand.lower()); bases.append(cand)
        continue
    if b.lower() in seen: continue
    seen.add(b.lower()); bases.append(b)

print('unique bases:', len(bases), flush=True)
out_path = os.path.join(DATA, 'commons_de_audio.json')
found = {}
if os.path.exists(out_path):
    try:
        found = json.load(open(out_path, encoding='utf-8'))
        print('loaded existing found:', len(found), flush=True)
    except Exception:
        found = {}

titles = ['File:De-' + b + '.ogg' for b in bases]
titles = [t for t in titles if t not in found]
print('titles to query:', len(titles), flush=True)

def query_batch(chunk):
    for attempt in range(6):
        try:
            r = requests.get('https://commons.wikimedia.org/w/api.php', params={
                'action': 'query', 'titles': '|'.join(chunk),
                'prop': 'imageinfo', 'iiprop': 'url|size', 'format': 'json'
            }, headers=HDR, timeout=25)
            if r.status_code == 200:
                data = r.json()
                pages = data.get('query', {}).get('pages', {})
                result = {}
                for p in pages.values():
                    if 'imageinfo' in p and p['imageinfo']:
                        result[p['title']] = p['imageinfo'][0]['url'].split('?')[0]
                return result
            elif r.status_code == 429:
                time.sleep(8 + attempt * 8)
            else:
                time.sleep(2)
        except Exception as e:
            time.sleep(2 + attempt * 2)
    return {}

done = 0
for i in range(0, len(titles), 40):
    chunk = titles[i:i+40]
    res = query_batch(chunk)
    found.update(res)
    done += len(chunk)
    if (i // 40) % 10 == 0 or i + 40 >= len(titles):
        print(f'queried {done}/{len(titles)} found_total={len(found)}', flush=True)
        json.dump(found, open(out_path, 'w', encoding='utf-8'), ensure_ascii=False)
    time.sleep(0.7)

json.dump(found, open(out_path, 'w', encoding='utf-8'), ensure_ascii=False)
print('DONE total found:', len(found), flush=True)
