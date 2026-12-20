import os as _os
_ROOT = _os.path.dirname(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))))
_WORK = _os.path.join(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))), '_work')
_SCRATCH = _WORK
import json, re, os
from collections import Counter

ROOT = _ROOT
SC = _WORK

V = json.load(open(os.path.join(ROOT, 'assets', 'data', 'vocab_full.json'), encoding='utf-8'))
def norm(s):
    s = (s or '').lower().strip()
    s = re.sub(r'\s+', ' ', s)
    s = re.sub(r'^(der|die|das)\s+', '', s)
    return s
have = set()
for v in V:
    have.add(norm(v['de'])); have.add(norm(v.get('base', '')))
    have.add(norm(v.get('base', '').replace('sich ', '')))
print('existing unique', len(have))

kelly = {x['word'].lower(): x['rank'] for x in json.load(open(os.path.join(SC, 'kelly_de.json'), encoding='utf-8'))['full_list']}
print('kelly', len(kelly))

STOP = set('''aber alle allem allen aller alles als also andere anderem anderen anderer anderes auch auf aus bei beim bin bis bist bitte da dabei dabei dadurch dafür dagegen daher dahinter damals damit danach daneben dann daran darauf daraus darf darin darüber darunter das dass dasselbe davon dazu dein deine deinem deinen deiner deines dem den denen denn dennoch der deren derer derselbe des deshalb dessen dich die dies diese dieselbe diesem diesen dieser dieses dir doch dort du durch ein eine einem einen einer eines einige einigen einiger einiges einmal er erst es etwa etwas euch euer eure eurem euren eurer eures für gegen gegenüber gewesen hab habe haben habe hast hatte hatten hätte hätten hier hinter ich ihm ihn ihnen ihr ihre ihrem ihren ihrer ihres im immer in indem infolge ins ist ja jede jedem jeden jeder jedes jene jenem jenen jener jenes jetzt kann kannst können könnte könnten machen man manche manchem manchen mancher manches mehr mein meine meinem meinen meiner meines mich mir mit muss müssen musste mussten nach nachdem neben nein nicht nichts noch nun nur ob obwohl oder ohne sehr sein seine seinem seinen seiner seines seit seitdem selbst sich sie sind so solche solchem solchen solcher solches soll sollen sollte sollten sondern sonst über um und uns unser unsere unserem unseren unserer unseres unter viel viele vielem vielen vieler vieles vom von vor wann war waren warum was weg wegen weil weiter weitere weiteren welch welche welchem welchen welcher welches wem wen wenig wenige wenigen wenigstens wenn wer werde werden werdet weshalb wessen wie wieder will willst wir wird wirst wo wobei wohl woher wohin wollen wollte wollten würde würden während wär wäre wären zu zum zur zwar zwischen'''.split())

# candidates from DeutscheWoeter
dw = json.load(open(os.path.join(SC, 'dw_words', 'new_candidates.json'), encoding='utf-8'))
cands = {}
def add(key, meta):
    key = key.lower().strip()
    if not key or len(key) < 2: return
    if key in have: return
    if key not in cands: cands[key] = meta

for it in dw:
    w = it['word'].strip()
    if not re.match(r'^[A-Za-zÄÖÜäöüß\- ]+$', w): continue
    key = norm(w.replace('/', ''))
    if not re.match(r'^[a-zäöüß\- ]{2,}$', key): continue
    typ = it.get('type', '')
    gender = it.get('gender', '')
    plural = it.get('plural', '')
    if plural in ('nan', 'o.Pl'): plural = '' if plural == 'nan' else '—'
    add(key, {
        'de_raw': ((gender + ' ') if gender in ('der', 'die', 'das') else '') + w.replace('/', ''),
        'pos': {'nom': 'noun', 'inf': 'verb', 'adj': 'adj', 'adv': 'adv'}.get(typ, ''),
        'gender': gender if gender in ('der', 'die', 'das') else '',
        'plural': plural if plural and plural != 'nan' else '',
        'zh_hint': it.get('chinese', ''),
        'example': it.get('example', ''),
        'src': 'DeutscheWoeter B' + it['file'][1] + ' · ' + it['file'],
        'level_hint': ''
    })
print('DW candidates', len(cands))

# candidates from B2/C1 site texts
texts = json.load(open(os.path.join(SC, 'b2c1_texts.json'), encoding='utf-8'))
freq = Counter()
capfreq = Counter()
for t in texts:
    for m in re.finditer(r"[A-Za-zÄÖÜäöüß]+(?:-[A-Za-zÄÖÜäöüß]+)*", t['text']):
        w = m.group(0)
        lw = w.lower()
        if len(lw) < 4 or lw in STOP: continue
        freq[lw] += 1
        if w[0].isupper(): capfreq[lw] += 1
new_text = 0
for w, c in freq.most_common():
    if c < 3: break
    if w in have: continue
    if not re.match(r'^[a-zäöüß]{4,}$', w): continue
    # skip if any vocab base starts with same stem of length>=5 (rough inflection check)
    stem = w[:5]
    if any(h.startswith(stem) and abs(len(h) - len(w)) <= 2 for h in have): continue
    if w not in cands:
        is_noun = capfreq[w] > c * 0.55
        cands[w] = {
            'de_raw': w,
            'pos': 'noun' if is_noun else '',
            'gender': '', 'plural': '',
            'zh_hint': '',
            'example': '',
            'src': f'B2/C1 语料词频 ×{c}',
            'level_hint': 'C1' if c <= 8 else 'B2'
        }
        new_text += 1
print('text candidates added', new_text, 'total', len(cands))
json.dump(cands, open(os.path.join(SC, 'vocab_candidates.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
print('sample text cands:', list(cands.items())[-15:])
