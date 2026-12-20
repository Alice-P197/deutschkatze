"""
List all De-*.ogg files on Wikimedia Commons via list=allimages and match to our vocabulary.
This avoids rate-limited per-word title queries.
"""
import requests, json, re, time, os

ROOT = r'C:\Users\Fischer\Desktop\德语学习'
DATA = os.path.join(ROOT, 'assets', 'data')
HDR = {'User-Agent': 'SchwarzkatzeDeutschLearningApp/1.0 (offline educational project; polite scan)'}

out_path = os.path.join(DATA, 'commons_de_allimages.json')
if os.path.exists(out_path):
    try:
        saved = json.load(open(out_path, encoding='utf-8'))
        images = saved.get('images', {})
        cont = saved.get('continue', None)
        print('resume:', len(images), 'cont:', bool(cont), flush=True)
    except Exception:
        images, cont = {}, None
else:
    images, cont = {}, None

pages = 0
while True:
    params = {'action': 'query', 'list': 'allimages', 'aiprefix': 'De-', 'ailimit': '500', 'format': 'json'}
    if cont: params['aicontinue'] = cont
    ok = False
    for attempt in range(6):
        try:
            r = requests.get('https://commons.wikimedia.org/w/api.php', params=params, headers=HDR, timeout=25)
            if r.status_code == 200:
                d = r.json(); ok = True; break
            elif r.status_code == 429:
                print('429, sleeping', attempt, flush=True)
                time.sleep(10 + attempt * 10)
            else:
                time.sleep(3)
        except Exception as e:
            time.sleep(3 + attempt * 2)
    if not ok:
        print('FAILED page', pages, flush=True); break
    arr = d.get('query', {}).get('allimages', [])
    for item in arr:
        name = item.get('name') or ''
        url = (item.get('url') or '').split('?')[0]
        if name.lower().endswith('.ogg') and url:
            images[name] = url
    cont = d.get('continue', {}).get('aicontinue')
    pages += 1
    if pages % 5 == 0 or not cont:
        print(f'page {pages} total_files={len(images)} cont={bool(cont)}', flush=True)
        json.dump({'images': images, 'continue': cont}, open(out_path, 'w', encoding='utf-8'), ensure_ascii=False)
    time.sleep(1.5)
    if not cont: break

json.dump({'images': images, 'continue': cont}, open(out_path, 'w', encoding='utf-8'), ensure_ascii=False)
print('DONE total De-*.ogg files:', len(images), flush=True)
