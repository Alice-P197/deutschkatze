import os as _os
_ROOT = _os.path.dirname(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))))
_WORK = _os.path.join(_os.path.dirname(_os.path.dirname(_os.path.abspath(__file__))), '_work')
_SCRATCH = _WORK
import json, os, re
SC = _WORK
cands = json.load(open(os.path.join(SC, 'vocab_candidates.json'), encoding='utf-8'))
print('existing candidates', len(cands))

CORE = [
    # numbers
    ('eins', '', 'num', '', '', '一'), ('zwei', '', 'num', '', '', '二'), ('drei', '', 'num', '', '', '三'), ('vier', '', 'num', '', '', '四'),
    ('fünf', '', 'num', '', '', '五'), ('sechs', '', 'num', '', '', '六'), ('sieben', '', 'num', '', '', '七'), ('acht', '', 'num', '', '', '八'),
    ('neun', '', 'num', '', '', '九'), ('zehn', '', 'num', '', '', '十'), ('elf', '', 'num', '', '', '十一'), ('zwölf', '', 'num', '', '', '十二'),
    ('dreizehn', '', 'num', '', '', '十三'), ('vierzehn', '', 'num', '', '', '十四'), ('fünfzehn', '', 'num', '', '', '十五'), ('sechzehn', '', 'num', '', '', '十六'),
    ('siebzehn', '', 'num', '', '', '十七'), ('achtzehn', '', 'num', '', '', '十八'), ('neunzehn', '', 'num', '', '', '十九'), ('zwanzig', '', 'num', '', '', '二十'),
    ('dreißig', '', 'num', '', '', '三十'), ('vierzig', '', 'num', '', '', '四十'), ('fünfzig', '', 'num', '', '', '五十'), ('sechzig', '', 'num', '', '', '六十'),
    ('siebzig', '', 'num', '', '', '七十'), ('achtzig', '', 'num', '', '', '八十'), ('neunzig', '', 'num', '', '', '九十'), ('hundert', '', 'num', '', '', '一百'), ('tausend', '', 'num', '', '', '一千'),
    # months
    ('der Januar', 'der', 'noun', 'der', 'die Januar', '一月'), ('der Februar', 'der', 'noun', 'der', 'die Februar', '二月'), ('der März', 'der', 'noun', 'der', 'die März', '三月'),
    ('der April', 'der', 'noun', 'der', 'die April', '四月'), ('der Mai', 'der', 'noun', 'der', 'die Mai', '五月'), ('der Juni', 'der', 'noun', 'der', 'die Juni', '六月'),
    ('der Juli', 'der', 'noun', 'der', 'die Juli', '七月'), ('der August', 'der', 'noun', 'der', 'die August', '八月'), ('der September', 'der', 'noun', 'der', 'die September', '九月'),
    ('der Oktober', 'der', 'noun', 'der', 'die Oktober', '十月'), ('der November', 'der', 'noun', 'der', 'die November', '十一月'), ('der Dezember', 'der', 'noun', 'der', 'die Dezember', '十二月'),
    # weekdays
    ('der Montag', 'der', 'noun', 'der', 'die Montage', '星期一'), ('der Dienstag', 'der', 'noun', 'der', 'die Dienstage', '星期二'), ('der Mittwoch', 'der', 'noun', 'der', 'die Mittwoche', '星期三'),
    ('der Donnerstag', 'der', 'noun', 'der', 'die Donnerstage', '星期四'), ('der Freitag', 'der', 'noun', 'der', 'die Freitage', '星期五'), ('der Samstag', 'der', 'noun', 'der', 'die Samstage', '星期六'),
    ('der Sonntag', 'der', 'noun', 'der', 'die Sonntage', '星期日'),
    # seasons
    ('der Frühling', 'der', 'noun', 'der', 'die Frühlinge', '春天'), ('der Sommer', 'der', 'noun', 'der', 'die Sommer', '夏天'), ('der Herbst', 'der', 'noun', 'der', 'die Herbst', '秋天'), ('der Winter', 'der', 'noun', 'der', 'die Winter', '冬天'),
    # other missing basics
    ('der Vogel', 'der', 'noun', 'der', 'die Vögel', '鸟'), ('die Kuh', 'die', 'noun', 'die', 'die Kühe', '奶牛'), ('die Minute', 'die', 'noun', 'die', 'die Minuten', '分钟'),
    ('der Onkel', 'der', 'noun', 'der', 'die Onkel', '叔叔；舅舅'), ('die Tante', 'die', 'noun', 'die', 'die Tanten', '阿姨；姑姑'), ('der Cousin', 'der', 'noun', 'der', 'die Cousins', '堂/表兄弟'),
    ('die Cousine', 'die', 'noun', 'die', 'die Cousinen', '堂/表姐妹'), ('der Planet', 'der', 'noun', 'der', 'die Planeten', '行星'), ('die Waffe', 'die', 'noun', 'die', 'die Waffen', '武器'),
    ('die Sekunde', 'die', 'noun', 'die', 'die Sekunden', '秒'), ('heilig', '', 'adj', '', '', '神圣的'),
]
have = set(cands.keys())
for de_full, art, pos, gender, plural, zh in CORE:
    base = de_full[len(art) + 1:] if art else de_full
    key = base.lower()
    if key in have: continue
    cands[key] = {
        'de_raw': de_full, 'pos': pos, 'gender': gender, 'plural': plural,
        'zh_hint': zh, 'example': '', 'src': '基础核心词表补全（A1 标准）', 'level_hint': 'A1'
    }
print('total candidates', len(cands))
json.dump(cands, open(os.path.join(SC, 'vocab_candidates.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
