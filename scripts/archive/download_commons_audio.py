"""
Download real native German word recordings from Wikimedia Commons (De-*.ogg)
matched to our vocabulary; write assets/data/vocab_real_audio.js.
"""
import requests, json, os, re, time, concurrent.futures

ROOT = r'C:\Users\Fischer\Desktop\德语学习'
DATA = os.path.join(ROOT, 'assets', 'data')
OUTDIR = os.path.join(ROOT, 'assets', 'audio', 'vocab_real')
os.makedirs(OUTDIR, exist_ok=True)
HDR = {'User-Agent': 'SchwarzkatzeDeutschLearningApp/1.0 (offline educational project)'}

v = json.load(open(os.path.join(DATA, 'vocab_full.json'), encoding='utf-8'))

# Load available file index
images = {}
p1 = os.path.join(DATA, 'commons_de_allimages.json')
if os.path.exists(p1):
    images.update(json.load(open(p1, encoding='utf-8')).get('images', {}))
p2 = os.path.join(DATA, 'commons_de_audio.json')
if os.path.exists(p2):
    for title, url in json.load(open(p2, encoding='utf-8')).items():
        name = title.replace('File:', '')
        images[name] = url.split('?')[0]

# Build lookup: lowercase filename -> url
by_lower = {}
for name, url in images.items():
    by_lower[name.lower()] = url
print('indexed commons files:', len(by_lower), flush=True)

def candidates(x):
    b = (x.get('base') or x['de']).strip()
    noart = re.sub(r'^(der|die|das)\s+', '', x['de'].strip())
    bases = [b, noart]
    for s in list(bases):
        if ' ' in s:
            parts = s.split()
            bases.append(parts[-1])
            bases.append(' '.join(parts[:2]))
    # also strip reflexive 'sich '
    for s in list(bases):
        if s.lower().startswith('sich '):
            bases.append(s[5:].strip())
    return [s for s in dict.fromkeys(bases) if s]

matched = {}  # id -> (local_path, url)
for x in v:
    found_url = None
    for base in candidates(x):
        bl = base.lower()
        for fn in (f'de-{bl}.ogg', f'de-{bl}2.ogg', f'de-{bl} 2.ogg', f'de-{bl} (deutschland).ogg'):
            if fn in by_lower:
                found_url = by_lower[fn]
                break
        if found_url: break
    if found_url:
        rel = f'assets/audio/vocab_real/{x["id"]}.ogg'
        matched[x['id']] = (rel, found_url)

print('matched vocab ids:', len(matched), '/', len(v), flush=True)

# Download missing files
def download(item_id, rel, url):
    path = os.path.join(ROOT, rel.replace('/', os.sep))
    if os.path.exists(path) and os.path.getsize(path) > 500:
        return 'skip'
    for attempt in range(5):
        try:
            r = requests.get(url, headers=HDR, timeout=25)
            if r.status_code == 200 and len(r.content) > 500:
                with open(path, 'wb') as f: f.write(r.content)
                return 'ok'
            elif r.status_code == 429:
                time.sleep(5 + attempt * 5)
            else:
                time.sleep(1)
        except Exception:
            time.sleep(1.5 * (attempt + 1))
    return 'fail'

jobs = [(i, rel, url) for i, (rel, url) in matched.items() if not (os.path.exists(os.path.join(ROOT, rel.replace('/', os.sep))) and os.path.getsize(os.path.join(ROOT, rel.replace('/', os.sep))) > 500)]
print('to download:', len(jobs), flush=True)

ok = skip = fail = 0
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex:
    futs = {ex.submit(download, i, rel, url): i for i, rel, url in jobs}
    done = 0
    for fut in concurrent.futures.as_completed(futs):
        res = fut.result()
        done += 1
        if res == 'ok': ok += 1
        elif res == 'skip': skip += 1
        else: fail += 1
        if done % 100 == 0:
            print(f'download {done}/{len(jobs)} ok={ok} skip={skip} fail={fail}', flush=True)
            time.sleep(0.2)

# Write JS map (only downloaded existing files)
final_map = {}
for i, (rel, url) in matched.items():
    path = os.path.join(ROOT, rel.replace('/', os.sep))
    if os.path.exists(path) and os.path.getsize(path) > 500:
        final_map[i] = rel
with open(os.path.join(ROOT, 'assets', 'js', 'data-vocab-audio-real.js'), 'w', encoding='utf-8') as f:
    f.write('/* Real native German word recordings from Wikimedia Commons (CC BY-SA / Public Domain) */\n')
    f.write('window.VOCAB_REAL_AUDIO = ' + json.dumps(final_map, ensure_ascii=False, separators=(',', ':')) + ';\n')
print('DONE ok=', ok, 'skip=', skip, 'fail=', fail, 'final_map=', len(final_map), flush=True)
