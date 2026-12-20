import os as _os
_ROOT = _os.path.dirname(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))))
_WORK = _os.path.join(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))), '_work')
_SCRATCH = _WORK
import json, os
SC = _WORK
ROOT = _ROOT
DATA = os.path.join(ROOT, 'assets', 'data')
JS = os.path.join(ROOT, 'assets', 'js')

new_items = json.load(open(os.path.join(SC, 'vocab_new_items.json'), encoding='utf-8'))
V = json.load(open(os.path.join(DATA, 'vocab_full.json'), encoding='utf-8'))
print('existing', len(V), 'new', len(new_items))
existing_keys = set()
for v in V:
    existing_keys.add(v['de'].lower().strip())
    if v.get('base'): existing_keys.add(v['base'].lower().strip())

clean_new = []
skipped = 0
for x in new_items:
    k1 = x['de'].lower().strip(); k2 = (x.get('base') or '').lower().strip()
    if k1 in existing_keys or (k2 and k2 in existing_keys):
        skipped += 1
        continue
    existing_keys.add(k1)
    if k2: existing_keys.add(k2)
    x['hasAudio'] = True
    clean_new.append(x)
print('clean new', len(clean_new), 'skipped dup', skipped)

lv_order = {'A1': 1, 'A2': 2, 'B1': 3, 'B2': 4, 'C1': 5}
DICT = json.load(open(os.path.join(DATA, 'dict_full.json'), encoding='utf-8'))
print('dict entries before', len(DICT))
POS_MAP = {'noun': 'noun', 'verb': 'verb', 'adj': 'adj', 'adv': 'adv', 'num': 'num'}
GEN_MAP = {'masc': 'masc', 'fem': 'fem', 'neut': 'neut'}

out_vocab = []
for v in V:
    vv = {k: v[k] for k in ['id', 'level', 'topic', 'de', 'article', 'base', 'plural', 'zh', 'en', 'ex', 'forms', 'source', 'hasAudio'] if k in v}
    if v.get('exEn'): vv['exEn'] = v['exEn']
    out_vocab.append(vv)

for x in clean_new:
    entry = {
        'id': x['id'], 'level': x['level'], 'topic': x['topic'], 'de': x['de'], 'article': x['article'],
        'base': x['base'], 'plural': x['plural'], 'zh': x['zh'], 'en': x['en'], 'ex': x['ex'], 'forms': x['forms'],
        'source': x['source'], 'hasAudio': True
    }
    out_vocab.append(entry)
    # dictionary enrichment from Wiktionary kaikki
    d = {
        'pos': x.get('_pos', ''), 'gen': GEN_MAP.get({'der': 'masc', 'die': 'fem', 'das': 'neut'}.get(x.get('article', ''), ''), ''),
        'en': (x.get('_glosses') or [])[:4], 'ex': [[x['ex'], '']] if x.get('ex') else [],
        'zh_wd': x['zh'], 'zh_hd': [], 'extra': None, 'sources': ['Wiktionary (kaikki.org)', '中文释义：机器翻译']
    }
    for key in dict.fromkeys([(x.get('base') or '').lower().strip(), x['de'].lower().strip(), x['de'].lower().replace('der ', '').replace('die ', '').replace('das ', '').strip()]):
        if key and key not in DICT:
            DICT[key] = d

out_vocab.sort(key=lambda z: (lv_order.get(z['level'], 9), z['de'].lower()))
print('final vocab', len(out_vocab))
from collections import Counter
print('by level', Counter(x['level'] for x in out_vocab))

json.dump(out_vocab, open(os.path.join(DATA, 'vocab_full.json'), 'w', encoding='utf-8'), ensure_ascii=False)
with open(os.path.join(JS, 'data-vocab.js'), 'w', encoding='utf-8') as f:
    f.write('/* ==========================================================================\n   Vocabulary Data · 全量分级词库 (A1–C1)\n   ========================================================================== */\n')
    f.write('window.DATA_VOCAB = ' + json.dumps(out_vocab, ensure_ascii=False, separators=(',', ':')) + ';\n')

json.dump(DICT, open(os.path.join(DATA, 'dict_full.json'), 'w', encoding='utf-8'), ensure_ascii=False)
with open(os.path.join(JS, 'data-dict-full.js'), 'w', encoding='utf-8') as f:
    f.write('/* Professional Dictionary Data: Ding/FreeDict (GPLv3/AGPLv3) · HanDeDict (CC BY-SA) · Wiktionary zh (CC BY-SA) · Wiktionary kaikki (CC BY-SA) */\n')
    f.write('window.DICT_FULL = ' + json.dumps(DICT, ensure_ascii=False, separators=(',', ':')) + ';\n')
print('dict entries after', len(DICT))

# audio manifest for new ids
manifest = [{'id': x['id'], 'de': x['de'], 'out': 'assets/audio/vocab/' + x['id'] + '.mp3'} for x in clean_new]
json.dump(manifest, open(os.path.join(SC, 'new_vocab_audio_manifest.json'), 'w', encoding='utf-8'), ensure_ascii=False)
print('audio manifest', len(manifest))
