import os as _os
_ROOT = _os.path.dirname(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))))
_WORK = _os.path.join(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))), '_work')
_SCRATCH = _WORK
import requests, os
OUT = _os.path.join(_WORK, 'tatoeba')
dst = os.path.join(OUT, 'eng_sentences.tsv.bz2')
if not os.path.exists(dst) or os.path.getsize(dst) < 1000000:
    r = requests.get('https://downloads.tatoeba.org/exports/per_language/eng/eng_sentences.tsv.bz2', headers={'User-Agent': 'Mozilla/5.0'}, timeout=300, stream=True)
    with open(dst, 'wb') as f:
        for chunk in r.iter_content(1 << 20): f.write(chunk)
print('eng bytes', os.path.getsize(dst))
