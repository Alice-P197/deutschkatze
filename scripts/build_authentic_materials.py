"""
Build authentic public-domain / official materials:
- German Grimm tales from Project Gutenberg #77905 (Deutsche Märchen gesammelt durch die Brüder Grimm)
- Kafka: Die Verwandlung (Project Gutenberg #22367)
- Deutsche Welle: Langsam Gesprochene Nachrichten (8 episodes with real MP3 + transcripts)
Output: assets/js/data-authentic.js
"""
import json, re, os, html

ROOT = r'C:\Users\Fischer\Desktop\德语学习'
DATA = os.path.join(ROOT, 'assets', 'data')
JS = os.path.join(ROOT, 'assets', 'js')

# ---------- 1. Grimm German tales ----------
grim_lines = open(os.path.join(ROOT, 'assets', 'materials', 'literatur', 'grimm-deutsche-maerchen-77905.txt'), encoding='utf-8').read().splitlines()

head_re = re.compile(r'^\s{12,}([A-ZÄÖÜ][A-Za-zÄÖÜäöüß\-\s]{2,48})$')
headings = []
for i, l in enumerate(grim_lines):
    s = l.strip()
    if head_re.match(l) and not s.isupper():
        headings.append((i, s))

TARGET = [
    ('Rotkäppchen', 'B2', '小红帽'),
    ('Rumpelstilzchen', 'B2', '侏儒怪'),
    ('Dornröschen', 'B2', '睡美人'),
    ('Frau Holle', 'B2', '霍勒太太'),
    ('Die Bremer Stadtmusikanten', 'B1', '不来梅的城市音乐家'),
    ('Der Froschkönig oder der eiserne Heinrich', 'B2', '青蛙王子'),
    ('Hänsel und Gretel', 'B2', '糖果屋'),
    ('Aschenputtel', 'B2', '灰姑娘'),
    ('Sneewittchen', 'B2', '白雪公主'),
    ('Rapunzel', 'B2', '长发公主'),
    ('Die Wichtelmänner', 'B1', '小精灵鞋匠'),
    ('Der Wolf und die sieben jungen Geisslein', 'B1', '狼和七只小山羊'),
]
TITLE_ZH = {t: zh for t, lv, zh in TARGET}

STORY_QUESTIONS = {
    'Rotkäppchen': [
        {'q': 'Wer schickt Rotkäppchen zur Großmutter?', 'options': ['Die Mutter', 'Der Vater', 'Der Jäger', 'Der Wolf'], 'answer': 0, 'explain': 'Die Mutter schickt Rotkäppchen mit Kuchen und Wein zur kranken Großmutter.'},
        {'q': 'Was bringt Rotkäppchen der Großmutter?', 'options': ['Brot und Milch', 'Kuchen und Wein', 'Blumen und Obst', 'Käse und Wurst'], 'answer': 1, 'explain': 'Sie trägt ein Stück Kuchen und eine Flasche Wein in ihrem Korb.'},
    ],
    'Rumpelstilzchen': [
        {'q': 'Was verspricht die Müllerstochter dem Männlein zuletzt?', 'options': ['Gold', 'Ihr erstes Kind', 'Ihren Ring', 'Das ganze Stroh'], 'answer': 1, 'explain': 'Als sie nichts mehr hat, verspricht sie dem Männlein ihr erstes Kind.'},
        {'q': 'Wie wird die Müllerstochter vom Männlein befreit?', 'options': ['Sie errät seinen Namen', 'Sie flieht in den Wald', 'Der König hilft ihr', 'Sie verbrennt das Stroh'], 'answer': 0, 'explain': 'Die Botin belauscht das Männlein und nennt seinen Namen: Rumpelstilzchen.'},
    ],
    'Dornröschen': [
        {'q': 'Wie lange soll die Königstochter schlafen?', 'options': ['Zehn Jahre', 'Hundert Jahre', 'Ein Jahr', 'Tausend Jahre'], 'answer': 1, 'explain': 'Die böse Fee bestimmt: Nach hundert Jahren wird die Königstochter wieder erwachen.'},
        {'q': 'Was wächst um das Schloss herum?', 'options': ['Ein dichter Dornwald', 'Ein großer See', 'Eine Steinmauer', 'Ein dunkler Wald aus Tannen'], 'answer': 0, 'explain': 'Um das Schloss wächst eine große Dornhecke, die niemand durchdringen kann.'},
    ],
    'Frau Holle': [
        {'q': 'Wofür wird die fleißige Stieftochter belohnt?', 'options': ['Mit einem goldenen Ring', 'Mit Goldregen', 'Mit einem neuen Kleid', 'Mit einem Schloss'], 'answer': 1, 'explain': 'Als sie unter dem Tor steht, fällt Gold auf sie herab.'},
        {'q': 'Was macht die Frau Holle, wenn sie die Betten schüttelt?', 'options': ['Es schneit auf der Erde', 'Es regnet', 'Der Wind weht', 'Die Sonne scheint'], 'answer': 0, 'explain': 'Wenn Frau Holle die Bettfedern schüttelt, schneit es auf der Welt.'},
    ],
    'Die Bremer Stadtmusikanten': [
        {'q': 'Welche Tiere machen sich gemeinsam auf den Weg nach Bremen?', 'options': ['Pferd, Ziege, Schaf und Ente', 'Esel, Hund, Katze und Hahn', 'Fuchs, Bär, Wolf und Hase', 'Kuh, Schwein, Gans und Huhn'], 'answer': 1, 'explain': 'Esel, Hund, Katze und Hahn wollen zusammen Stadtmusikanten in Bremen werden.'},
        {'q': 'Warum wollen die Tiere nach Bremen?', 'options': ['Um dort zu studieren', 'Weil sie keine Lust mehr auf die Arbeit haben und Musik machen wollen', 'Um den König zu besuchen', 'Um im Winter warm zu bleiben'], 'answer': 1, 'explain': 'Die Tiere sind alt geworden und wollen als Stadtmusikanten in Bremen ihr Glück versuchen.'},
    ],
    'Der Froschkönig oder der eiserne Heinrich': [
        {'q': 'Was verlangt der Frosch für das Zurückholen der goldenen Kugel?', 'options': ['Die goldene Krone', 'Perlen und Edelsteine', 'Bei ihr essen, trinken und schlafen zu dürfen', 'Ihre Kleider'], 'answer': 2, 'explain': 'Der Frosch will, dass die Königstochter ihn lieb hat und er bei ihr essen, trinken und in ihrem Bett schlafen darf.'},
        {'q': 'Was passiert, als der Frosch im Schlafzimmer auf den Boden fällt?', 'options': ['Er bleibt ein Frosch', 'Er verwandelt sich in einen schönen Prinzen', 'Er verschwindet', 'Er wird wieder in den Brunnen geworfen'], 'answer': 1, 'explain': 'In der Nacht verwandelt sich der Frosch in einen Prinzen.'},
    ],
    'Hänsel und Gretel': [
        {'q': 'Welche Spur legt Hänsel zuerst aus, um den Heimweg zu finden?', 'options': ['Brotkrumen', 'Kieselsteine', 'Blumen', 'Blätter'], 'answer': 1, 'explain': 'Hänsel steckt zuerst Kieselsteine in die Tasche und wirft sie auf den Weg.'},
        {'q': 'Aus was besteht das Haus im Wald?', 'options': ['Aus Stein und Holz', 'Aus Kuchen und Zucker (Lebkuchenhaus)', 'Aus Stroh und Lehm', 'Aus Schnee und Eis'], 'answer': 1, 'explain': 'Das Haus ist aus Brot, Kuchen und Zucker gebaut.'},
    ],
    'Aschenputtel': [
        {'q': 'Welche Tiere helfen Aschenputtel beim Erbsen-Auslesen?', 'options': ['Zwei weiße Tauben', 'Ein Fuchs und ein Bär', 'Drei Mäuse', 'Ein Rabe'], 'answer': 0, 'explain': 'Zwei weiße Tauben lesen die Linsen für sie aus der Asche.'},
        {'q': 'Wie findet der Prinz Aschenputtel wieder?', 'options': ['Durch ihr goldenes Kleid', 'Durch den goldenen Schuh', 'Durch ihren Ring', 'Durch ihre Stimme'], 'answer': 1, 'explain': 'Der Prinz probiert den goldenen Schuh allen Mädchen an; nur Aschenputtel passt er.'},
    ],
    'Sneewittchen': [
        {'q': 'Was fragt die böse Königin täglich ihren Spiegel?', 'options': ['Wer ist am reichsten im ganzen Land?', 'Spieglein, Spieglein an der Wand, wer ist die Schönste im ganzen Land?', 'Wer ist die klügste Frau im Land?', 'Wo ist mein Mann?'], 'answer': 1, 'explain': 'Die Königin fragt ihren Zauberspiegel, wer die Schönste im ganzen Land ist.'},
        {'q': 'Bei wem findet Sneewittchen Schutz im Wald?', 'options': ['Bei den sieben Zwergen', 'Bei einer guten Fee', 'Bei einem Fischer', 'Bei den sieben Räubern'], 'answer': 0, 'explain': 'Sneewittchen kommt zu den sieben Zwergen und bleibt in ihrem Häuschen.'},
    ],
    'Rapunzel': [
        {'q': 'Womit klettert die Zauberin zu Rapunzel hinauf?', 'options': ['Mit einer Leiter', 'Mit den langen Zöpfen Rapunzels', 'An einem Seil', 'Über einen Balkon'], 'answer': 1, 'explain': 'Die Zauberin ruft: „Rapunzel, Rapunzel, laß mir dein Haar herunter!“ und klettert daran hinauf.'},
        {'q': 'Wohin muss Rapunzel am Ende fliehen?', 'options': ['In eine Einöde', 'In das Königsschloss', 'In den Wald zu den Tieren', 'In ein Kloster'], 'answer': 0, 'explain': 'Die Zauberin bringt Rapunzel in eine Einöde, wo sie einsam leben muss.'},
    ],
    'Die Wichtelmänner': [
        {'q': 'Warum ist der Schuhmacher verzweifelt?', 'options': ['Weil er nur noch Leder für ein Paar Schuhe hat', 'Weil er krank ist', 'Weil die Miete steigt', 'Weil sein Haus brennt'], 'answer': 0, 'explain': 'Er hat nur noch Leder für ein einziges Paar Schuhe.'},
        {'q': 'Was machen die Wichtelmänner in der Nacht?', 'options': ['Sie reparieren das Dach', 'Sie nähen die Schuhe fertig', 'Sie backen Brot', 'Sie putzen das Haus'], 'answer': 1, 'explain': 'Nachts kommen zwei nackte Männlein und nähen die Schuhe fertig.'},
    ],
    'Der Wolf und die sieben jungen Geisslein': [
        {'q': 'Woran erkennt man den Wolf am meisten?', 'options': ['An seinen roten Augen', 'An seiner rauen Stimme und den schwarzen Pfoten', 'An seinem Schwanz', 'An seinen Ohren'], 'answer': 1, 'explain': 'Die Geißlein prüfen Stimme und Pfote; der Wolf hat eine raue Stimme und schwarze Pfoten.'},
        {'q': 'Was fragt die Mutter, als sie nach Hause kommt?', 'options': ['Wo seid ihr?', 'Was habt ihr gemacht?', 'Kinder, seid ihr da?', 'Wer war hier?'], 'answer': 2, 'explain': 'Die Mutter ruft: „Kinder, seid ihr da?“ und nur das jüngste antwortet.'},
    ],
}

# Build heading index for slicing
heading_indices = [i for i, s in headings]
story_items = []
for title, lv, zh in TARGET:
    idx = next((i for i, s in headings if s == title), None)
    if idx is None:
        print('MISSING heading:', title, flush=True)
        continue
    nxt = next((i for i in heading_indices if i > idx), len(grim_lines))
    raw_lines = []
    for l in grim_lines[idx+1:nxt]:
        s = l.strip()
        if not s: continue
        if s.startswith('[') and 'Illustration' in s: continue
        if len(s) < 50 and s.isupper(): continue
        raw_lines.append(s)
    text = ' '.join(raw_lines)
    text = text.replace('&#160;', ' ').replace('&amp;', '&')
    text = re.sub(r'\s+', ' ', text).strip()
    # cut excessive length at sentence boundary ~1300 words
    words = text.split()
    truncated = False
    if len(words) > 1400:
        cut = ' '.join(words[:1400])
        last_dot = cut.rfind('. ')
        if last_dot > 500: cut = cut[:last_dot+1]
        text = cut
        truncated = True
    # split into paragraphs of 4 sentences
    sents = re.split(r'(?<=[.!?«»"])\s+', text)
    paras = []
    cur = []
    for s in sents:
        cur.append(s)
        if len(cur) >= 4:
            paras.append(' '.join(cur)); cur = []
    if cur: paras.append(' '.join(cur))
    sid = 'grimm_' + re.sub(r'[^a-z0-9]+', '_', title.lower()).strip('_')
    story_items.append({
        'id': sid, 'level': lv, 'category': '德语原版 · 格林童话',
        'title': title + (' (Auszug)' if truncated else ''),
        'titleZh': zh + (' · 节选' if truncated else ' · 全文'),
        'enSubtitle': 'Brüder Grimm · Kinder- und Hausmärchen',
        'readTime': f'{max(2, len(paras)//3 + 1)} 分钟',
        'source': 'Project Gutenberg #77905 · Public Domain · 德语原版',
        'paragraphs': paras, 'zhParagraphs': [], 'glossary': [],
        'audio': '', 'questions': STORY_QUESTIONS.get(title, []), 'authentic': True
    })
print('Grimm stories:', len(story_items), [s['id'] for s in story_items], flush=True)

# ---------- 2. Kafka: Die Verwandlung (excerpt) ----------
kaf_text = open(os.path.join(ROOT, 'assets', 'materials', 'literatur', 'kafka-die-verwandlung-22367.txt'), encoding='utf-8').read()
start = kaf_text.find('Als Gregor Samsa eines Morgens')
if start > 0:
    kaf = kaf_text[start:start+7000]
    last_dot = kaf.rfind('. ')
    if last_dot > 500: kaf = kaf[:last_dot+1]
    kaf = re.sub(r'\s+', ' ', kaf)
    sents = re.split(r'(?<=[.!?]) (?=[A-ZÄÖÜ])', kaf)
    paras = []
    for i in range(0, len(sents), 4):
        paras.append(' '.join(sents[i:i+4]))
    story_items.append({
        'id': 'kafka_verwandlung', 'level': 'C1', 'category': '德语原版 · 现代经典',
        'title': 'Die Verwandlung (Anfang)', 'titleZh': '卡夫卡《变形记》（开篇）',
        'enSubtitle': 'Franz Kafka · Die Verwandlung (1915)', 'readTime': '5 分钟',
        'source': 'Project Gutenberg #22367 · Public Domain · 德语原版',
        'paragraphs': paras, 'zhParagraphs': [], 'glossary': [], 'audio': '',
        'questions': [
            {'q': 'In was für ein Wesen verwandelt sich Gregor Samsa?', 'options': ['In einen Hund', 'In ein ungeheueres Ungeziefer (Riesenkäfer)', 'In einen Vogel', 'In einen Fisch'], 'answer': 1, 'explain': 'Der erste Satz der Erzählung: Gregor Samsa erwacht als „ungeheueres Ungeziefer“.'},
            {'q': 'Was ist Gregors erste Sorge nach dem Erwachen?', 'options': ['Dass er zu spät zur Arbeit kommt', 'Dass seine Eltern hungern', 'Dass das Wetter schlecht ist', 'Dass sein Zimmer brennt'], 'answer': 0, 'explain': 'Gregor blickt zum Wecker und sorgt sich, den Zug zur Arbeit zu verpassen.'},
        ],
        'authentic': True
    })

# ---------- 3. Deutsche Welle slow news ----------
dw_raw = json.load(open(os.path.join(DATA, 'dw_news_raw.json'), encoding='utf-8'))
SENSITIVE = ('Missbrauch', 'Vergewaltigung', 'Kinderpornografie', 'Drogenterrorismus', 'tödlichen Schüssen', 'Schusswaffenangriff', 'Sprengstoff', 'ум')

def clean_p(s):
    s = html.unescape(s)
    s = s.replace('\u200b', '').replace('\u200c', '').replace('\u200d', '').replace('\u2060', '')
    s = re.sub(r'\s+', ' ', s).strip()
    return s

DW_SPEC = [
    # (idx, level, safe paragraph indices, questions)
    (0, 'B2', [0, 1, 2, 4], [
        {'q': 'Worum geht es im ersten Beitrag?', 'options': ['Um einen Vertrag zwischen Deutschland und Israel über Raketenlieferungen', 'Um einen Handelsvertrag mit China', 'Um eine neue EU-Verordnung', 'Um einen Streik bei der Bahn'], 'answer': 0, 'explain': 'Deutschland und Israel schlossen einen milliardenschweren Vertrag über Präzisions- und Übungsraketen für die Bundeswehr.'},
        {'q': 'Was will der britische Premierminister Andy Burnham?', 'options': ['Das House of Lords durch einen gewählten Senat ersetzen', 'Das Unterhaus abschaffen', 'Neuwahlen sofort durchführen', 'Großbritannien aus der NATO führen'], 'answer': 0, 'explain': 'Er will das nicht gewählte Oberhaus (House of Lords) durch einen gewählten Senat ersetzen.'},
        {'q': 'Was hat die Europäische Zentralbank beschlossen?', 'options': ['Die Leitzinsen zum dritten Mal in diesem Jahr erhöht', 'Die Leitzinsen gesenkt', 'Den Euro abgeschafft', 'Neue Banknoten sofort eingeführt'], 'answer': 0, 'explain': 'Die EZB hat zum dritten Mal in diesem Jahr die Leitzinsen erhöht; der Einlagenzins steigt von 2,5 auf 2,75 Prozent.'},
    ]),
    (1, 'B2', [0, 1, 2, 3, 4], [
        {'q': 'Wovor warnt der dänische Militärnachrichtendienst?', 'options': ['Vor einer militärischen Eskalation zwischen Russland und der NATO im Ostseeraum', 'Vor einem Vulkanausbruch', 'Vor einer Energiekrise', 'Vor einem Handelskrieg'], 'answer': 0, 'explain': 'Der Dienst warnt vor der wachsenden Gefahr einer militärischen Eskalation im Ostseeraum.'},
        {'q': 'Wer wird neuer Präsident der Europäischen Zentralbank?', 'options': ['Pablo Hernández de Cos', 'Christine Lagarde', 'António Costa', 'Hubertus Heil'], 'answer': 0, 'explain': 'Der spanische Ökonom Pablo Hernández de Cos wird neuer EZB-Präsident.'},
    ]),
    (2, 'C1', [0, 3, 4], [
        {'q': 'Worauf verständigten sich Trump und Xi Jinping beim G20-Gipfel?', 'options': ['Auf eine Zusammenarbeit im Halbleitersektor', 'Auf ein Ende des Handels', 'Auf gemeinsame Militärübungen', 'Auf ein Klimaabkommen'], 'answer': 0, 'explain': 'Sie verständigten sich auf eine Zusammenarbeit im Halbleitersektor; auch Künstliche Intelligenz war Gesprächsthema.'},
        {'q': 'Was können Autofahrer in Deutschland ab diesem Mittwoch tun?', 'options': ['Den digitalen Führerschein in der Smartphone-App einrichten', 'Kostenlos tanken', 'Ohne Zulassung fahren', 'Die Umweltplakette online kündigen'], 'answer': 0, 'explain': 'Ab Mittwoch lässt sich der digitale Führerschein in der i-Kfz-App einstellen.'},
    ]),
    (3, 'B2', [0, 1, 2, 3, 4], [
        {'q': 'Wie viele Menschen kündigte Venezuelas geschäftsführende Präsidentin Delcy Rodríguez zu begnadigen an?', 'options': ['Etwa 1200 Menschen', 'Etwa 100 Menschen', 'Etwa 5000 Menschen', 'Zwölf Menschen'], 'answer': 0, 'explain': 'Sie kündigte die Begnadigung von etwa 1200 Menschen an, darunter mehr als 300 Inhaftierte.'},
        {'q': 'Welche Tiere sollen künftig auf den neuen Euro-Banknoten zu sehen sein?', 'options': ['Vögel wie der Eisvogel und der Weißstorch', 'Löwen und Tiger', 'Fische und Schiffe', 'Berge und Schlösser'], 'answer': 0, 'explain': 'Die Kategorie „Flüsse und Vögel“ setzte sich durch; genannt werden Eisvogel und Weißstorch.'},
    ]),
    (4, 'B2', [0, 1, 4], [
        {'q': 'Wer nimmt laut Donald Trump per Videoschalte am G20-Gipfel in den USA teil?', 'options': ['Russlands Präsident Wladimir Putin', 'Der ukrainische Präsident Selenskyj', 'Der chinesische Staatschef Xi Jinping', 'Der französische Präsident Macron'], 'answer': 0, 'explain': 'Putin soll per Videoschalte teilnehmen; Selenskyj wurde nicht eingeladen.'},
        {'q': 'Was stellte die EZB-Präsidentin in Frankfurt vor?', 'options': ['Das Design der neuen Euro-Banknoten', 'Neue Zinssätze', 'Ein neues Wirtschaftsprogramm', 'Den neuen Haushalt der EU'], 'answer': 0, 'explain': 'Christine Lagarde will das Design der neuen Euro-Banknoten vorstellen.'},
    ]),
    (5, 'B2', [2, 3, 4], [
        {'q': 'Was sieht das neue EU-Sanktionspaket vor?', 'options': ['Ausschluss russischer Mannschaften von Sportwettbewerben in der EU', 'Ein Einreiseverbot für alle Russen', 'Ein Verbot von Ölimporten', 'Die Schließung der EU-Grenzen'], 'answer': 0, 'explain': 'Russische Mannschaften sollen von Sportwettbewerben in der EU ausgeschlossen werden.'},
        {'q': 'Was hat Polens Präsident Karol Nawrocki unterzeichnet?', 'options': ['Ein Gesetz gegen nächtlichen Alkoholverkauf', 'Ein Gesetz für kostenlosen Nahverkehr', 'Ein Verbot von Autos in Städten', 'Ein neues Steuergesetz'], 'answer': 0, 'explain': 'Das Gesetz verbietet den Alkoholverkauf in Geschäften von 22 bis 6 Uhr.'},
    ]),
    (6, 'B2', [0, 1, 2, 3, 4], [
        {'q': 'Was ergab die Oxfam-Analyse zum Vermögen der Superreichen?', 'options': ['Die Milliardäre erhöhten ihr Vermögen in einem Jahr um rund 630 Milliarden US-Dollar', 'Die Zahl der Milliardäre sank stark', 'Das Vermögen blieb unverändert', 'Nur in Europa sank das Vermögen'], 'answer': 0, 'explain': 'Ihr Gesamtvermögen wuchs innerhalb eines Jahres um rund 630 Milliarden US-Dollar.'},
        {'q': 'Wen kürte das Magazin „Time“ zur Person des Jahres?', 'options': ['Dario Amodei, Chef des KI-Unternehmens Anthropic', 'Donald Trump', 'Wladimir Putin', 'Elon Musk'], 'answer': 0, 'explain': 'Time kürte Dario Amodei zur Person des Jahres.'},
    ]),
    (7, 'B2', [0, 1, 2, 3, 4], [
        {'q': 'Was forderte Bundespräsident Frank-Walter Steinmeier von der AfD-Landesregierung?', 'options': ['Die Pflichten aus dem Grundgesetz zu beachten', 'Sofort zurückzutreten', 'Neuwahlen abzuhalten', 'Das Land zu verlassen'], 'answer': 0, 'explain': 'Er erinnerte die Landesregierung an ihre Pflichten aus dem Grundgesetz und warnte vor Verstößen.'},
        {'q': 'Was hat die amerikanische Notenbank Federal Reserve beschlossen?', 'options': ['Den Leitzins um 0,25 Prozentpunkte erhöht', 'Den Leitzins gesenkt', 'Die Zinsen unverändert gelassen', 'Ein neues Kreditprogramm gestartet'], 'answer': 0, 'explain': 'Die Fed erhöhte den Leitzins um 0,25 Prozentpunkte auf eine Spanne von 4,0 bis 4,25 Prozent.'},
    ]),
]

dw_items = []
for idx, lv, safe_idx, qs in DW_SPEC:
    ep = dw_raw[idx]
    paras = [clean_p(ep['paras'][j]) for j in safe_idx if j < len(ep['paras']) and clean_p(ep['paras'][j]) and not any(w in ep['paras'][j] for w in SENSITIVE)]
    if not paras:
        paras = [clean_p(ep['paras'][0])]
    date = ep['title'].split(' – ')[0]
    dw_items.append({
        'id': f'dw_news_{idx+1:02d}', 'level': lv, 'category': 'DW 慢速新闻',
        'title': f'Langsam gesprochene Nachrichten · {date}',
        'titleZh': f'德国之声慢速新闻 · {date}',
        'enTitle': 'Deutsche Welle · Slow-Spoken News (B2/C1)',
        'transcript': ' '.join(paras),
        'zh': '', 'en': '',
        'vocab': [],
        'audio': f'assets/audio/listening/dw_{idx+1:02d}.mp3',
        'questions': qs,
        'source': 'Deutsche Welle · Langsam Gesprochene Nachrichten',
        'authentic': True
    })
print('DW news items:', len(dw_items), flush=True)

out_js = os.path.join(JS, 'data-authentic.js')
with open(out_js, 'w', encoding='utf-8') as f:
    f.write('/* Authentic public-domain & official materials: Project Gutenberg #77905/#22367, Deutsche Welle */\n')
    f.write('window.DATA_AUTHENTIC_READING = ' + json.dumps(story_items, ensure_ascii=False) + ';\n')
    f.write('window.DATA_AUTHENTIC_LISTENING = ' + json.dumps(dw_items, ensure_ascii=False) + ';\n')
print('Wrote', out_js, os.path.getsize(out_js)//1024, 'KB', flush=True)
