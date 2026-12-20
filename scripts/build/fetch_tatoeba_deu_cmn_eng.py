import os as _os
_ROOT = _os.path.dirname(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))))
_WORK = _os.path.join(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))), '_work')
_SCRATCH = _WORK
import requests, os, bz2, io
OUT = _os.path.join(_WORK, 'tatoeba')
os.makedirs(OUT, exist_ok=True)
H = {'User-Agent': 'Mozilla/5.0'}
files = {
    'deu_sentences.tsv.bz2': 'https://downloads.tatoeba.org/exports/per_language/deu/deu_sentences.tsv.bz2',
    'cmn_sentences.tsv.bz2': 'https://downloads.tatoeba.org/exports/per_language/cmn/cmn_sentences.tsv.bz2',
    'deu-eng_links.tsv.bz2': 'https://downloads.tatoeba.org/exports/per_language/deu/deu-eng_links.tsv.bz2',
    'deu-cmn_links.tsv.bz2': 'https://downloads.tatoeba.org/exports/per_language/deu/deu-cmn_links.tsv.bz2',
}
for name, url in files.items():
    dst = os.path.join(OUT, name)
    if os.path.exists(dst) and os.path.getsize(dst) > 1000:
        print('skip', name, os.path.getsize(dst)); continue
    for attempt in range(3):
        try:
            r = requests.get(url, headers=H, timeout=120)
            print(name, r.status_code, len(r.content))
            if r.status_code == 200 and len(r.content) > 1000:
                open(dst, 'wb').write(r.content); break
        except Exception as e:
            print('retry', name, repr(e)[:100])

def count_lines(path):
    with bz2.open(path, 'rt', encoding='utf-8') as f:
        n = 0
        for _ in f: n += 1
    return n
for name in files:
    p = os.path.join(OUT, name)
    if os.path.exists(p):
        print(name, os.path.getsize(p), 'lines:', count_lines(p))
