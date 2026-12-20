import os as _os
_ROOT = _os.path.dirname(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))))
_WORK = _os.path.join(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))), '_work')
_SCRATCH = _WORK
import json, os, re, time, concurrent.futures, requests
from collections import Counter
SC = _WORK
ROOT = _ROOT
DATA = os.path.join(ROOT, 'assets', 'data')
JS = os.path.join(ROOT, 'assets', 'js')

cands = json.load(open(os.path.join(SC, 'vocab_candidates.json'), encoding='utf-8'))
k = json.load(open(os.path.join(SC, 'kaikki_selected.json'), encoding='utf-8'))
kelly = {x['word'].lower(): x['rank'] for x in json.load(open(os.path.join(SC, 'kelly_de.json'), encoding='utf-8'))['full_list']}
V = json.load(open(os.path.join(DATA, 'vocab_full.json'), encoding='utf-8'))
print('existing vocab', len(V))

STOP = set('''der die das den dem des ein eine einen einem einer eines und oder aber denn sondern doch ich du er sie es wir ihr man sich mir mich dir dich ihn ihnen uns euch ihm mein dein sein unser euer dieser diese dieses diesen diesem jede jeder jedes alle allen welcher welche welches welchen welchem hier dort da dann darum dafür dagegen dabei dazu davon damit daran darauf darin daraus wann wo warum weshalb wozu wer was wem wen wessen bin bist sind ist seid war waren wird werden wurde wurden worden hat haben hatte hatten habe hast kann können konnte konnten muss müssen musste mussten soll sollen sollte sollten will wollen wollte wollten darf dürfen mochte möchte möchten nicht kein keine keinen keinem keiner nichts etwas jemand niemand am im um zu zur zum mit von vom bei beim nach aus vor für über unter auf an in neben zwischen hinter durch gegen ohne bis seit während trotz wegen als wie so wenn dass ob weil damit obwohl während nachdem bevor seitdem falls indem sodass so'''.split())
EXCLUDE = set('''englisch deutsch spanisch russisch französisch japanisch portugiesisch chinesisch italienisch türkisch polnisch top das du ihr einen am na hi cool fit live okay brach brüder bären noten hühner zwerge'''.split())
FEM_SUF = ('ung', 'heit', 'keit', 'schaft', 'arbeit', 'tion', 'sion', 'tät', 'ik', 'ie', 'ei', 'ur', 'istik', 'logie', 'nomie', 'grafie', 'othek')
NEU_SUF = ('chen', 'lein', 'ium')
ZH_OVERRIDE = {
    'frühling': '春天', 'los': '走开；离开；开始', 'hinein': '进去（向里）', 'heraus': '出来', 'hinaus': '出去（向外）', 'hinauf': '上去',
    'hinab': '下去', 'heran': '靠近', 'hinüber': '过去（到对面）', 'herüber': '过来', 'herbei': '过来', 'herab': '下来', 'herauf': '上来',
    'voran': '向前；先行', 'zu hause': '在家', 'nach hause': '回家', 'an bord': '在船上；登机/登船', 'mit freundlichen grüßen': '此致敬礼',
    'da sein': '在场；存在', 'dabeihaben': '随身携带', 'hin und her': '来来回回', 'in ordnung': '没问题；妥当', 'e-mail-adresse': '电子邮箱地址',
    'wi-fi': '无线网络（Wi-Fi）', 'format': '格式；版式', 'pink': '粉红色；粉色的', 'probe': '排练；试验；样品', 'abruf': '调用（数据）；取用',
    'irgend': '到底；任何', 'ansatz': '方法；开端；方案', 'hass': '仇恨',
}
POS_OK = {'noun', 'verb', 'adj', 'adv', 'num'}
NUMBERS = {'eins':'一','zwei':'二','drei':'三','vier':'四','fünf':'五','sechs':'六','sieben':'七','acht':'八','neun':'九','zehn':'十','elf':'十一','zwölf':'十二','dreizehn':'十三','vierzehn':'十四','fünfzehn':'十五','sechzehn':'十六','siebzehn':'十七','achtzehn':'十八','neunzehn':'十九','zwanzig':'二十','dreißig':'三十','vierzig':'四十','fünfzig':'五十','sechzig':'六十','siebzig':'七十','achtzig':'八十','neunzig':'九十','hundert':'一百','tausend':'一千'}

# existing base set for plural-form skip
def strip_art(s):
    return re.sub(r'^(der|die|das)\s+', '', (s or '').strip().lower())
existing_bases = set()
for v in V:
    existing_bases.add(strip_art(v['de']))
    if v.get('base'): existing_bases.add(v['base'].lower())
    if v.get('base'): existing_bases.add(re.sub(r'^sich\s+', '', v['base'].lower()))

def norm_umlaut(s):
    return s.replace('ä', 'a').replace('ö', 'o').replace('ü', 'u').replace('ß', 'ss')

def is_plural_of(w, bases):
    for b in bases:
        if not b or abs(len(b) - len(w)) > 3 or len(b) < 3: continue
        for u in (b, b.replace('a', 'ä').replace('o', 'ö').replace('u', 'ü')):
            if w == u and w != b: return True
            if w in (u + 'e', u + 'en', u + 'n', u + 'er', u + 's', u + 'es', u + 'nen', u + 'se') or u in (w + 'e', w + 'en', w + 'n', w + 'er'):
                return True
    return False

def gender_plural(exp, word):
    g = ''
    m = re.search(r'(?:^|\s)' + re.escape(word) + r'\s+([fmn])\b', exp)
    if m: g = {'f': 'fem', 'm': 'masc', 'n': 'neut'}[m.group(1)]
    if not g:
        low = exp.lower()
        if 'feminine' in low: g = 'fem'
        elif 'masculine' in low: g = 'masc'
        elif 'neuter' in low: g = 'neut'
    pl = ''
    if 'no plural' in exp.lower(): pl = '—'
    else:
        mp = re.search(r'plural\s+([^,;)]+)', exp)
        if mp: pl = mp.group(1).strip()
    return g, pl

def kelly_level(w):
    r = kelly.get(w)
    if r is None: return 'C1'
    if r <= 2200: return 'A1'
    if r <= 4200: return 'A2'
    if r <= 9000: return 'B1'
    if r <= 20000: return 'B2'
    return 'C1'

def clean_gloss(g):
    g = re.sub(r'\s+', ' ', g).strip()
    # drop outer long parentheses
    g = re.sub(r'\s*\([^)]{60,}\)\s*$', '', g)
    return g[:110]

sel = {}
bases_for_plural = set(existing_bases)
for w, e in k.items():
    cand = cands[w]
    if w in STOP or w in EXCLUDE or w in sel: continue
    if w in NUMBERS:
        sel[w] = {'w': w, 'src': 'NUM', 'pos': 'num', 'gender': '', 'plural': '', 'glosses': [NUMBERS[w]], 'zh': NUMBERS[w],
                  'example': '', 'orig_src': '基础核心词表补全（数字）', 'level': 'A1', 'hint': '', 'file': ''}
        continue
    src = cand['src']
    is_dw = src.startswith('Deutsche')
    is_core = src.startswith('基础')
    hint = cand.get('pos') or ''
    pos = e['pos']
    if hint in POS_OK and hint != pos: continue
    if pos not in POS_OK: continue
    word = e.get('word') or w
    gl = [clean_gloss(g) for g in (e.get('glosses') or []) if g]
    gl = [g for g in gl if g]
    if not gl: continue
    g, pl = gender_plural(e.get('expansion', ''), word)
    if cand.get('gender') in ('der', 'die', 'das'):
        g = {'der': 'masc', 'die': 'fem', 'das': 'neut'}[cand['gender']]
    if cand.get('plural') and cand['plural'] not in ('nan', 'o.Pl', '—'):
        pl = cand['plural']
    elif cand.get('plural') == 'o.Pl':
        pl = '—'
    if pos == 'noun':
        wl = word.lower()
        if wl.endswith(FEM_SUF) and not wl.endswith(('lein', 'chen')):
            g = 'fem'
        elif wl.endswith(NEU_SUF):
            g = 'neut'
    ex = ''
    for exi in (e.get('examples') or []):
        if exi and exi[0] and 8 <= len(exi[0]) <= 150 and re.search(r'[.!?]$', exi[0]):
            ex = exi[0]; break
    if not ex and is_dw and cand.get('example'):
        dwex = cand['example'].strip()
        if 8 <= len(dwex) <= 120 and dwex[0].isupper():
            ex = dwex if re.search(r'[.!?]$', dwex) else dwex + '.'
    if is_dw:
        lv = 'A1' if ('goethe_A1' in src or src.endswith('B0') or ' Bo ' in src) else kelly_level(w)
        filetag = 'goethe_A1' if 'goethe_A1' in src else src.split('· ')[-1].replace('.js', '')
        src_label = 'DeutscheWoeter · ' + filetag
    elif is_core:
        lv = 'A1'; src_label = '基础核心词表补全'
    else:
        if len(w) < 4: continue
        if pos == 'noun':
            if not word[:1].isupper(): continue
            if 'pl' in (e.get('expansion') or '').split() or re.search(r'\bplural\b', ' '.join(gl).lower()): continue
            if is_plural_of(w, bases_for_plural): continue
        if pos == 'verb':
            if not re.search(r'(en|ern|eln)$', w): continue
            if re.match(r'^ge.*(en|t)$', w) and w not in ('gefallen', 'gehen', 'gehören', 'gewinnen', 'genießen', 'geschehen', 'gestehen', 'gebären', 'gedeihen'): continue
            if w.startswith('zu') and len(w) > 6 and w.endswith('en'): continue
        if pos == 'adj':
            if re.search(r'(e|en|er|es|em|ste|sten|ster|stes|stem)$', w) and w not in ('leise', 'reife', 'gelbe'): continue
        if pos == 'adv' and len(w) < 4: continue
        lv = kelly_level(w)
        src_label = 'B2/C1 语段词频'
    if pos == 'noun':
        word = word[0].upper() + word[1:]
    sel[w] = {'w': word, 'src': 'DW' if is_dw else ('CORE' if is_core else 'TXT'), 'orig_src': src_label, 'pos': pos,
              'gender': g if pos == 'noun' else '', 'plural': pl if pos == 'noun' else '', 'glosses': gl[:4], 'zh': cand.get('zh_hint', ''),
              'example': ex, 'level': lv}
    if pos == 'noun':
        bases_for_plural.add(strip_art(word))

print('selected', len(sel), Counter(v['src'] for v in sel.values()), Counter(v['level'] for v in sel.values()))

# ---- translate gloss0 en -> zh (cached) ----
CACHE = os.path.join(SC, 'exp_zh_cache.json')
cache = json.load(open(CACHE, encoding='utf-8')) if os.path.exists(CACHE) else {}
need = []
for w, v in sel.items():
    v['en'] = v['glosses'][0]
    if v['src'] == 'NUM': continue
    g0 = v['en']
    if g0 not in cache: need.append(g0)
need = list(dict.fromkeys(need))
print('need translate', len(need), flush=True)
HDR = {'User-Agent': 'Mozilla/5.0'}
def translate_chunk(chunk):
    q = '\n'.join(chunk)
    for attempt in range(4):
        try:
            r = requests.get('https://translate.google.com/translate_a/single', params={'client': 'gtx', 'sl': 'en', 'tl': 'zh-CN', 'dt': 't', 'q': q}, headers=HDR, timeout=20)
            if r.status_code == 200:
                data = r.json()
                seg = ''.join(s[0] for s in data[0] if s and s[0])
                lines = [x.strip() for x in seg.split('\n')]
                if len(lines) == len(chunk): return list(zip(chunk, lines))
                # fallback single
                out = []
                for term in chunk:
                    try:
                        r2 = requests.get('https://translate.google.com/translate_a/single', params={'client': 'gtx', 'sl': 'en', 'tl': 'zh-CN', 'dt': 't', 'q': term}, headers=HDR, timeout=15)
                        out.append((term, ''.join(x[0] for x in r2.json()[0] if x and x[0]).strip()))
                    except Exception:
                        out.append((term, ''))
                return out
        except Exception:
            time.sleep(0.8 * (attempt + 1))
    return [(t, '') for t in chunk]
if need:
    chunks = [need[i:i+20] for i in range(0, len(need), 20)]
    done = 0
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as ex:
        futs = [ex.submit(translate_chunk, ch) for ch in chunks]
        for f in concurrent.futures.as_completed(futs):
            for kk, vv in f.result():
                if vv: cache[kk] = vv
            done += 1
            if done % 10 == 0:
                print('  chunks', done, '/', len(chunks), 'cache', len(cache), flush=True)
                json.dump(cache, open(CACHE, 'w', encoding='utf-8'), ensure_ascii=False)
json.dump(cache, open(CACHE, 'w', encoding='utf-8'), ensure_ascii=False)
print('cache size', len(cache), flush=True)

def short_zh(s):
    s = (s or '').strip()
    s = re.sub(r'[（(][^）)]*[）)]', '', s).strip()
    s = s.rstrip('。.')
    seen, parts = [], []
    for p in re.split(r'[；;，,、]', s):
        p = p.strip()
        if not p or p in seen: continue
        seen.append(p); parts.append(p)
    return '；'.join(parts[:3])[:30]

for w, v in sel.items():
    if v['src'] == 'NUM': continue
    key = w.lower()
    tr = short_zh(cache.get(v['en'], ''))
    if key in ZH_OVERRIDE:
        v['zh'] = ZH_OVERRIDE[key]
        continue
    hint = (v['zh'] or '').strip()
    hint_clean = short_zh(hint)
    # prefer curated DW hint when it exists; otherwise translated gloss
    if hint_clean and not re.search(r'[A-Za-z]{4,}', hint_clean):
        v['zh'] = hint_clean
    elif tr and not re.search(r'[A-Za-z]{4,}', tr):
        v['zh'] = tr
    else:
        v['zh'] = hint_clean or tr or v['en']

# ---- build entries ----
lv_order = {'A1': 1, 'A2': 2, 'B1': 3, 'B2': 4, 'C1': 5}
POS_ZH = {'noun': '名词', 'verb': '动词', 'adj': '形容词', 'adv': '副词', 'num': '数词'}
existing_ids = set(x['id'] for x in V)
counters = Counter()
new_items = []
for w, v in sorted(sel.items(), key=lambda kv: (lv_order[kv[1]['level']], kv[0])):
    lv = v['level']
    counters[lv] += 1
    nid = f"{lv.lower()}n{counters[lv]:03d}"
    while nid in existing_ids:
        counters[lv] += 1; nid = f"{lv.lower()}n{counters[lv]:03d}"
    art = {'masc': 'der', 'fem': 'die', 'neut': 'das'}.get(v['gender'], '')
    base = v['w']
    if v['pos'] == 'noun' and not re.match(r'^(der|die|das)\s+', base):
        base = re.sub(r'^(Der|Die|Das)\s+', '', base)
        de = (art + ' ' + base).strip()
    else:
        de = base
    item = {
        'id': nid, 'level': lv, 'topic': f'{lv} · {POS_ZH.get(v["pos"], "词汇")}',
        'de': de, 'article': art if v['pos'] == 'noun' else '', 'base': base,
        'plural': v['plural'] if v['pos'] == 'noun' and v['plural'] else '',
        'zh': v['zh'], 'en': v['en'], 'ex': v['example'], 'forms': '',
        'source': v['orig_src'].replace('DeutscheWoeter', 'DeutscheWoeter 教材词表'), 'hasAudio': False,
        '_pos': v['pos'], '_glosses': v['glosses'], '_ex_en': ''
    }
    new_items.append(item)

print('new items', len(new_items), Counter(x['level'] for x in new_items))
print('sample new:')
for x in new_items[:12]:
    print(' ', x['id'], x['level'], x['de'], '|', x['zh'], '|', x['en'][:50], '| pl:', x['plural'], '| ex:', x['ex'][:50])
print('samples per level:')
for lv in ['A1','A2','B1','B2','C1']:
    arr = [x for x in new_items if x['level'] == lv]
    print('==', lv, len(arr), [(x['de'], x['zh']) for x in arr[:15]])
json.dump(new_items, open(os.path.join(SC, 'vocab_new_items.json'), 'w', encoding='utf-8'), ensure_ascii=False)
