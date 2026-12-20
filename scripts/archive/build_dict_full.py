"""
Build professional dictionary enrichment for all 7,234 vocabulary entries:
Sources:
- FreeDict German-English (Ding 1.9) TEI: pos, gender, English definitions, examples (GPLv3/AGPLv3)
- HanDeDict (CC BY-SA): Chinese headwords mapped from German definitions
- wikidict-zh de-zh (CC BY-SA): Chinese definitions
- DICT_EXTRA (curated)
Output: assets/data/dict_full.json + assets/js/data-dict-full.js
"""
import json, re, os, time
import xml.etree.ElementTree as ET

ROOT = r'C:\Users\Fischer\Desktop\德语学习'
DATA = os.path.join(ROOT, 'assets', 'data')
JS = os.path.join(ROOT, 'assets', 'js')

v = json.load(open(os.path.join(DATA, 'vocab_full.json'), encoding='utf-8'))

# Target key set
targets = {}
for x in v:
    keys = {
        (x.get('base') or '').strip().lower(),
        x['de'].strip().lower(),
        re.sub(r'^(der|die|das)\s+', '', x['de'].strip()).lower()
    }
    for k in keys:
        if k:
            targets.setdefault(k, set()).add(x['id'])

def norm_key(s):
    return re.sub(r'\s+', ' ', (s or '').strip().lower()).strip(' -')

# 1. FreeDict TEI parse
print('Parsing FreeDict TEI...', flush=True)
t0 = time.time()
ns = '{http://www.tei-c.org/ns/1.0}'
fd = {}
path = os.path.join(DATA, 'freedict', 'deu-eng', 'deu-eng.tei')
for event, elem in ET.iterparse(path, events=('end',)):
    if elem.tag == ns + 'entry':
        orth = elem.find('.//' + ns + 'orth')
        word = norm_key(orth.text) if orth is not None and orth.text else ''
        if word in targets:
            pos_el = elem.find('.//' + ns + 'pos')
            gen_el = elem.find('.//' + ns + 'gen')
            pos = pos_el.text.strip() if pos_el is not None and pos_el.text else ''
            gen = gen_el.text.strip() if gen_el is not None and gen_el.text else ''
            defs = []
            examples = []
            for s in elem.findall('.//' + ns + 'sense'):
                for cit in s.findall(ns + 'cit'):
                    ctype = cit.get('type', '')
                    qs = cit.findall(ns + 'quote')
                    if ctype == 'trans':
                        for q in qs:
                            if q.get('{http://www.w3.org/XML/1998/namespace}lang') in ('en', None) and q.text:
                                t = q.text.strip()
                                if t and t not in defs:
                                    defs.append(t)
                    elif ctype == 'example':
                        de_t = ''
                        en_t = ''
                        for q in qs:
                            lang = q.get('{http://www.w3.org/XML/1998/namespace}lang')
                            t = ' '.join(q.itertext()).strip()
                            if lang == 'de': de_t = t
                            elif lang == 'en': en_t = t
                        for inner in cit.findall('.//' + ns + 'cit'):
                            for q in inner.findall(ns + 'quote'):
                                t = ' '.join(q.itertext()).strip()
                                if q.get('{http://www.w3.org/XML/1998/namespace}lang') == 'en': en_t = t
                        if de_t and len(examples) < 1:
                            examples.append([de_t, en_t])
            if word not in fd or (len(defs) > len(fd[word]['en'])):
                fd[word] = {
                    'pos': pos, 'gen': gen,
                    'en': defs[:4],
                    'ex': examples[:1]
                }
        elem.clear()
print('FreeDict matched:', len(fd), 'time', round(time.time() - t0, 1), flush=True)

# 2. HanDeDict reverse & wikidict
hrev = json.load(open(os.path.join(DATA, 'handedict_rev.json'), encoding='utf-8'))
wd = json.load(open(os.path.join(DATA, 'wikidict_map.json'), encoding='utf-8'))

# Load curated DICT_EXTRA by executing JS via node? We'll parse data-dictionary.js roughly with node.
import subprocess
node_code = r'''
const fs=require('fs'), vm=require('vm');
global.window={};
vm.runInThisContext(fs.readFileSync('C:\\Users\\Fischer\\Desktop\\德语学习\\assets\\js\\data-dictionary.js','utf8'));
console.log(JSON.stringify(window.DICT_EXTRA));
'''
res = subprocess.run(['node', '-e', node_code], capture_output=True, text=True, encoding='utf-8')
dict_extra = json.loads(res.stdout)

# 3. Build dict map keyed by base lower and full de lower
out = {}
for x in v:
    base = norm_key(x.get('base') or x['de'])
    de = norm_key(x['de'])
    noart = norm_key(re.sub(r'^(der|die|das)\s+', '', x['de']))
    keys = [k for k in dict.fromkeys([base, de, noart]) if k]
    entry = {'pos': '', 'gen': '', 'en': [], 'ex': [], 'zh_wd': '', 'zh_hd': [], 'extra': None, 'sources': []}

    for k in keys:
        if k in fd:
            entry['pos'] = entry['pos'] or fd[k]['pos']
            entry['gen'] = entry['gen'] or fd[k]['gen']
            if fd[k]['en']: entry['en'] = fd[k]['en']
            if fd[k]['ex']: entry['ex'] = fd[k]['ex']
            entry['sources'].append('Ding/FreeDict')
            break
    for k in keys:
        if k in wd and wd[k]:
            entry['zh_wd'] = wd[k]
            entry['sources'].append('维基词典')
            break
    for k in keys:
        if k in hrev and hrev[k]:
            entry['zh_hd'] = hrev[k][:3]
            entry['sources'].append('HanDeDict')
            break
    # curated extra
    extra = dict_extra.get(x['de']) or dict_extra.get(x.get('base', '')) or dict_extra.get(re.sub(r'^(der|die|das)\s+','',x['de']))
    if extra:
        entry['extra'] = extra
        if '精选词典' not in entry['sources']: entry['sources'].append('精选词典')

    # keep only non-empty
    if entry['en'] or entry['zh_wd'] or entry['zh_hd'] or entry['extra'] or entry['pos']:
        # avoid huge duplication: store under both base and de? store under base only, plus de alias if different
        out[base] = entry
        if de != base: out[de] = entry

json.dump(out, open(os.path.join(DATA, 'dict_full.json'), 'w', encoding='utf-8'), ensure_ascii=False)
with open(os.path.join(JS, 'data-dict-full.js'), 'w', encoding='utf-8') as f:
    f.write('/* Professional Dictionary Data: Ding/FreeDict (GPLv3/AGPLv3) · HanDeDict (CC BY-SA) · Wiktionary zh (CC BY-SA) */\n')
    f.write('window.DICT_FULL = ' + json.dumps(out, ensure_ascii=False, separators=(',', ':')) + ';\n')

covered = sum(1 for x in v if any(k in out for k in [norm_key(x.get('base') or x['de']), norm_key(x['de']), norm_key(re.sub(r'^(der|die|das)\s+','',x['de']))]))
print('Dict entries:', len(out), 'Js size KB:', os.path.getsize(os.path.join(JS, 'data-dict-full.js')) // 1024, flush=True)
print('Vocab covered:', covered, '/', len(v), f'{covered/len(v)*100:.1f}%', flush=True)
print('Sample Haus:', json.dumps(out.get('haus', {}), ensure_ascii=False)[:500], flush=True)
