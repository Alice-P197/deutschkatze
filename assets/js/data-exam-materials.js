/* ==========================================================================
   Exam Prep & Materials Data
   - DATA_EXAM_GUIDES: 官考与专四专八指南
   - DATA_EXAMS: A1–B2 综合模拟测评
   - DATA_MATERIALS: 本地已下载开放教材与真实语料库
   ========================================================================== */
window.DATA_EXAM_GUIDES = [
  {
    id: 'goethe', name: 'Goethe-Zertifikat', zh: '歌德学院德语证书考试',
    levels: 'A1 · A2 · B1 · B2 · C1 · C2',
    target: '全球最通用的德语水平证书，被德国高校、签证与跨国企业广泛认可。A1–B1 适合零基础逐步晋级，C1 为德国名校入学常见门槛。',
    sections: 'Lesen（阅读）· Hören（听力）· Schreiben（写作）· Sprechen（口语），四科均达 60% 即通过。',
    fit: '零基础系统进阶、留学/工作签证与语言能力证明。',
    link: 'https://www.goethe.de/de/spr/kup/prf.html',
    tips: '从 A1 起就应同时训练听、说、读、写，尤其注重冠词/格变位与动词框架结构。'
  },
  {
    id: 'testdaf', name: 'TestDaF（德福）', zh: '外国学生申请德国大学入学语言考试',
    levels: 'B2–C1（TDN 3 / 4 / 5）',
    target: '面向赴德读本科或硕士的非德语母语者，每科按 TDN 3/4/5 评级，多数理工与人文专业要求 4×4（相当于 C1）。',
    sections: 'Leseverstehen · Hörverstehen · Schriftlicher Ausdruck（图表+论证）· Mündlicher Ausdruck（机房录音口试）。',
    fit: '英语专业高年级/考研/留德深造；高价值学术词汇与名词化表达。',
    link: 'https://www.testdaf.de/',
    tips: '重点攻克 B2/C1 学术语法：名词化、功能动词结构、被动替代形式、分词定语与 Konjunktiv I 间接引语。'
  },
  {
    id: 'dsh', name: 'DSH', zh: '德国高校入学德语考试',
    levels: 'B2–C1（DSH-1 / DSH-2 / DSH-3）',
    target: '由各德国大学自主命题，通常要求 DSH-2 才可注册入学，阅读与科学文本理解比重高。',
    sections: 'Leseverstehen & Textproduktion · Hörverstehen · Wissenschaftssprachliche Strukturen（语法）。',
    fit: '已拿到德国大学条件录取的学生；强调学术阅读与重构复述。',
    link: 'https://www.sprachenzentrum.uni-heidelberg.de/',
    tips: '多做学术文本段落摘要训练（Zusammenfassung）与图表/论证写作。'
  },
  {
    id: 'telc', name: 'telc Deutsch', zh: 'telc 欧洲语言测试',
    levels: 'A1–C2（含 Beruf 职业德语、C1 Hochschule）',
    target: '由德国成人教育测试机构开发，B1/B2 在护理、工程、服务业与移民融入领域被广泛采用。',
    sections: 'Leseverstehen, Sprachbausteine, Hörverstehen, Schreiben, Mündlicher Ausdruck。',
    fit: '希望在德就业或申请国际职业认证。',
    link: 'https://www.telc.net/',
    tips: 'telc 的 Sprachbausteine 对介词搭配、连词与词形变化考察极细，可用本站语法与打字模块强化。'
  },
  {
    id: 'pgg', name: '德语专业四级 & 八级（PGG / PGH）', zh: '中国高校德语专业测试',
    levels: 'PGG（大二）· PGH（大四）',
    target: '国内高校德语专业核心等级考试，英语专业选修德语或德语第二外语学生亦常以此为进阶标杆。',
    sections: '听写、听力、完形、语法词汇、阅读理解、书面表达与翻译。',
    fit: '英语专业/外语学院学生、国内考研与德语专业能力背书。',
    link: 'https://www.gut.edu.cn/',
    tips: '专四重基础语法与听写；专八重文学文化常识、长难句翻译与综合阅读。'
  },
  {
    id: 'oed', name: 'ÖSD Zertifikat', zh: '奥地利德语证书',
    levels: 'A1–C2',
    target: '奥地利官方认可的德语证书，适用于德国、奥地利及瑞士部分高校和职业移民项目。',
    sections: 'Lesen, Hören, Schreiben, Sprechen（与欧标 CEFR 对齐）。',
    fit: '留学或移居奥地利/德语区。',
    link: 'https://www.osd.at/',
    tips: '题型与歌德考试高度互通，可共用核心课程体系备考。'
  }
];

window.DATA_EXAMS = [
  {
    id: 'ex-a1', level: 'A1', title: 'A1 综合模拟测试', subtitle: 'Goethe A1 题型导向 · 10 题 · 建议 15 分钟',
    timeLimit: 900,
    questions: [
      { section: '词汇语法', q: 'Ich ___ Student und möchte Deutsch lernen.', options: ['bin', 'bist', 'ist', 'sind'], answer: 0, explain: '主语 Ich 对应 sein 变位 bin。' },
      { section: '词汇语法', q: 'Wie heißt ___ Frau dort? — Das ist Frau Weber.', options: ['ein', 'eine', 'die', 'den'], answer: 2, explain: '特指“那边那位女士”，阴性第一格定冠词 die。' },
      { section: '词汇语法', q: '“这本书很有趣。”应表达为：', options: ['Dieses Buch ist sehr interessant.', 'Diese Buch ist sehr interessant.', 'Dieser Buch ist sehr interessant.', 'Den Buch ist sehr interessant.'], answer: 0, explain: 'Buch 是中性 das Buch，第一格指示代词用 dieses。' },
      { section: '词汇语法', q: '否定句填空：Ich habe ___ Zeit.', options: ['nicht', 'kein', 'keinen', 'keine'], answer: 3, explain: 'Zeit 为阴性 die Zeit，第四格否定冠词为 keine。' },
      { section: '介词', q: 'Das Buch liegt ___ Tisch. (der Tisch，静止)', options: ['auf den', 'auf dem', 'in den', 'über die'], answer: 1, explain: 'liegen 表静止（Wo?）用第三格：auf dem Tisch。' },
      { section: '动词', q: 'Am Sonntag ___ ich um acht Uhr ___. (aufstehen)', options: ['stehe ... auf', 'aufstehe ... —', 'stehe ... ein', 'gehe ... auf'], answer: 0, explain: '可分动词 aufstehen 在陈述句中分开：Ich stehe ... auf.' },
      { section: '阅读', q: '阅读：„Anna kommt aus China und wohnt seit zwei Jahren in München. Sie arbeitet als Ingenieurin.“ Wo wohnt Anna?', options: ['In China.', 'In München.', 'In Berlin.', 'In Österreich.'], answer: 1, explain: '原文明确：wohnt seit zwei Jahren in München。' },
      { section: '阅读', q: '根据上文：Was ist Anna von Beruf?', options: ['Lehrerin', 'Studentin', 'Ingenieurin', 'Ärztin'], answer: 2, explain: 'Sie arbeitet als Ingenieurin.' },
      { section: '听力', audio: 'assets/audio/listening/l01.mp3', q: '听对话选择：Was bestellt der Kunde?', options: ['Tee und Kuchen', 'Kaffee mit Milch und Apfelkuchen', 'Wasser und Brot', 'Kakao mit Zucker'], answer: 1, explain: 'l01 中点了咖啡加奶（不加糖）和一块苹果蛋糕。' },
      { section: '听力', audio: 'assets/audio/listening/l02.mp3', q: '听问路对话：Wie weit ist der Bahnhof?', options: ['Zehn Minuten mit dem Taxi.', 'Fünf Minuten zu Fuß.', 'Eine Stunde zu Fuß.', 'Sehr weit.'], answer: 1, explain: 'l02 回答：Nein, nur fünf Minuten zu Fuß.' }
    ]
  },
  {
    id: 'ex-a2', level: 'A2', title: 'A2 综合模拟测试', subtitle: 'Goethe A2 / 专四基础 · 10 题 · 建议 18 分钟',
    timeLimit: 1080,
    questions: [
      { section: '时态', q: 'Wir ___ letzten Sommer nach Berlin ___.', options: ['haben ... gefahren', 'sind ... gefahren', 'sind ... fahrt', 'waren ... fahren'], answer: 1, explain: 'fahren 表位移，完成时用 sein：sind ... gefahren。' },
      { section: '时态', q: 'Als Kind ___ ich in einer kleinen Stadt.', options: ['wohnte', 'wohne', 'gewohnt', 'wohnen'], answer: 0, explain: '过去叙事用 Präteritum：wohnte。' },
      { section: '格变', q: 'Kannst du ___ Freund bitte helfen? (der Freund)', options: ['der', 'den', 'dem', 'des'], answer: 2, explain: 'helfen 支配第三格，阳性 der Freund → dem Freund。' },
      { section: '介词', q: '___ drei Jahren lerne ich Deutsch.', options: ['Vor', 'Seit', 'Für', 'In'], answer: 1, explain: '持续到现在用 seit + Dativ：Seit drei Jahren。' },
      { section: '从句', q: 'Ich bleibe zu Hause, weil ich krank ___.', options: ['bin', 'ist', 'bist', 'sein'], answer: 0, explain: 'weil 从句尾位动词随 ich 变为 bin。' },
      { section: '反身', q: 'Interessierst du ___ für deutsche Literatur?', options: ['mich', 'dich', 'dir', 'sich'], answer: 1, explain: 'sich interessieren für 随主语 du 用 dich。' },
      { section: '比较级', q: 'Mein Bruder ist zwei Jahre ___ als ich.', options: ['groß', 'größer', 'am größten', 'mehr groß'], answer: 1, explain: '有 als 用比较级 größer。' },
      { section: '阅读', q: '阅读：„In Münster gibt es mehr Fahrräder als Einwohner. Autos fahren in der Altstadt nur langsam.“ Warum fahren Autos langsam?', options: ['Weil die Straßen eng und für Räder und Fußgänger reserviert sind.', 'Weil es keine Autos gibt.', 'Weil alle Bus fahren.', 'Weil die Stadt zu klein ist.'], answer: 0, explain: 'r04 明确指出狭窄街道留给自行车和行人。' },
      { section: '听力', audio: 'assets/audio/listening/l04.mp3', q: '听看房对话：Wie hoch ist die Gesamtmiete (Kaltmiete + Nebenkosten)?', options: ['650 Euro', '120 Euro', '770 Euro', '1.300 Euro'], answer: 2, explain: '650 + 120 = 770 Euro。' },
      { section: '听力', audio: 'assets/audio/listening/l05.mp3', q: '听医生问诊：Was hat der Patient?', options: ['Eine Erkältung.', 'Einen Beinbruch.', 'Zahnschmerzen.', 'Nichts.'], answer: 0, explain: '医生诊断：Sie haben eine Erkältung.' }
    ]
  },
  {
    id: 'ex-b1', level: 'B1', title: 'B1 综合模拟测试', subtitle: 'Goethe B1 / TestDaF 预备 · 10 题 · 建议 20 分钟',
    timeLimit: 1200,
    questions: [
      { section: '形容词', q: 'Mit ___ Wasser wäscht er sich das Gesicht. (kalt, 零冠词阳性第三格)', options: ['kalten', 'kalter', 'kaltem', 'kaltes'], answer: 2, explain: 'mit 支配第三格，零冠词阳性词尾 -em：kaltem Wasser。' },
      { section: '关系从句', q: 'Die Frau, ___ ich geholfen habe, ist meine Nachbarin.', options: ['die', 'der', 'den', 'dem'], answer: 1, explain: 'helfen 支配第三格，先行词 die Frau 阴性 → der。' },
      { section: '被动', q: 'Das Museum ___ 1830 eröffnet.', options: ['wird', 'wurde', 'hat', 'ist'], answer: 1, explain: '过去时过程被动：wurde + Partizip II。' },
      { section: '虚拟式', q: '礼貌请求：___ Sie mir bitte helfen?', options: ['Können', 'Könnten', 'Konnten', 'Könne'], answer: 1, explain: 'Könnten Sie... 使用第二虚拟式表示礼貌。' },
      { section: '介词动词', q: '___ hängt deine Entscheidung ab?', options: ['Von wem', 'Wovon', 'Woran', 'Womit'], answer: 1, explain: 'abhängen von + D 对事物提问用 Wovon。' },
      { section: '连接词', q: 'Ich lerne Deutsch, ___ ich in Deutschland studieren möchte.', options: ['denn', 'weil', 'deshalb', 'trotzdem'], answer: 1, explain: '从句变位动词 möchte 在句尾，用从属连词 weil。' },
      { section: '连接副词', q: 'Es regnete stark, ___ blieben wir zu Hause.', options: ['weil', 'deshalb', 'obwohl', 'dass'], answer: 1, explain: '后半句动词 blieben 在主语 wir 之前（倒装），用连接副词 deshalb。' },
      { section: '阅读', q: '阅读：„Die duale Ausbildung verbindet Praxis im Betrieb mit Theorie in der Berufsschule.“ Was ist das Besondere daran?', options: ['Sie findet nur in der Schule statt.', 'Sie kombiniert Arbeit im Betrieb und Unterricht in der Berufsschule.', 'Sie dauert nur drei Monate.', 'Sie ist nur für Universitätsstudenten.'], answer: 1, explain: 'r06 指出双元制将企业实践和职校理论结合。' },
      { section: '听力', audio: 'assets/audio/listening/l07.mp3', q: '听面试对话：Was hat Frau Chen studiert?', options: ['Medizin', 'Germanistik', 'Maschinenbau', 'Jura'], answer: 1, explain: 'Frau Chen：Ich habe in China Germanistik studiert.' },
      { section: '听力', audio: 'assets/audio/listening/l08.mp3', q: '听车站广播：Warum hat der ICE 572 Verspätung?', options: ['Wegen Schnee.', 'Wegen einer technischen Störung im Bereich Fulda.', 'Wegen eines Streiks.', 'Wegen Wagen 12.'], answer: 1, explain: 'Grund dafür ist eine technische Störung im Bereich Fulda.' }
    ]
  },
  {
    id: 'ex-b2', level: 'B2', title: 'B2 综合模拟测试', subtitle: 'Goethe B2 / TestDaF 进阶 · 10 题 · 建议 22 分钟',
    timeLimit: 1320,
    questions: [
      { section: '分词定语', q: '„die ständig steigenden Lebenshaltungskosten“ 的含义是：', options: ['已经下降的生活成本', '持续上涨的生活成本', '被固定住的生活成本', '将要下降的生活成本'], answer: 1, explain: '第一分词 steigend 表主动持续进行：不断上升的。' },
      { section: '被动替代', q: '以下哪句等价于 „Man kann den Text leicht verstehen.“？', options: ['Der Text ist leicht zu verstehen.', 'Der Text wird leicht versteht.', 'Der Text hat leicht verstanden.', 'Den Text lässt leicht verstehen.'], answer: 0, explain: 'sein + zu + Infinitiv 是被动态替代形式。' },
      { section: '被动态替代', q: 'Das Problem ___ sich leicht lösen.', options: ['ist', 'lässt', 'wird', 'hat'], answer: 1, explain: 'sich lassen + Infinitiv 表“可以被…”。' },
      { section: '虚拟式I', q: '间接引语：Der Experte betont, die Digitalisierung ___ eine Chance.', options: ['ist', 'sei', 'wäre gewesen', 'wird'], answer: 1, explain: 'Konjunktiv I 第三人称单数 sein → sei。' },
      { section: '从句连接', q: '___ ich mehr lese, desto größer wird mein Wortschatz.', options: ['Wenn', 'Je', 'Obwohl', 'Damit'], answer: 1, explain: 'je + 比较级 + 从句, desto + 比较级 + 倒装。' },
      { section: '方式连接', q: 'Man fördert kritisches Denken, ___ man offene Fragen stellt.', options: ['damit', 'indem', 'obwohl', 'bevor'], answer: 1, explain: 'indem 表示“通过…方式”。' },
      { section: '名词化', q: '形容词 möglich 对应的名词化形式是：', options: ['die Möglichung', 'die Möglichkeit', 'das Möglich', 'der Möglich'], answer: 1, explain: 'möglich + -keit → die Möglichkeit。' },
      { section: '阅读', q: '阅读：„Kritiker fordern verbindliche Transparenzregeln und eine gesellschaftliche Debatte über KI.“ Was fordern Kritiker?', options: ['Ein komplettes KI-Verbot.', 'Verbindliche Transparenzregeln und gesellschaftliche Debatte.', 'Weniger Forschung.', 'Mehr Werbung für Algorithmen.'], answer: 1, explain: 'r10 明确列出透明规则与社会辩论。' },
      { section: '听力', audio: 'assets/audio/listening/l10.mp3', q: '听市中心步行区讨论：Was zeigen Studien über Fußgängerzonen?', options: ['Sie senken den Umsatz langfristig.', 'Sie steigern den Umsatz langfristig sogar.', 'Sie haben keine Wirkung.', 'Nur Händler profitieren nicht.'], answer: 1, explain: 'Fußgängerzonen langfristig sogar den Umsatz steigern.' },
      { section: '听力', audio: 'assets/audio/listening/l11.mp3', q: '听媒体素养节目：Warum bevorzugen Algorithmen emotionale Inhalte?', options: ['Weil sie leichter zu lesen sind.', 'Weil sie mehr Klicks und Reaktionen erzeugen.', 'Weil sie staatlich gefördert werden.', 'Weil sie immer wahr sind.'], answer: 1, explain: 'weil sie mehr Klicks und Reaktionen erzeugen.' }
    ]
  }
];

window.DATA_MATERIALS = [
  {
    group: '核心开放教材（已下载至本地 PDF）',
    items: [
      { id: 'dib-01', title: 'Deutsch im Blick · Kapitel 1: Willkommen in Würzburg', level: 'A1', author: 'COERLL · University of Texas at Austin', license: 'CC BY 4.0', pages: 'PDF 原版分章', size: '2.9 MB', path: 'assets/materials/coerll-dib/chapters/deutsch-im-blick-kapitel-01.pdf', desc: '问候、自我介绍、数字与颜色，配原版听力与词汇练习。' },
      { id: 'dib-02', title: 'Deutsch im Blick · Kapitel 2: An der Uni', level: 'A1', author: 'COERLL · University of Texas at Austin', license: 'CC BY 4.0', pages: 'PDF 原版分章', size: '10.8 MB', path: 'assets/materials/coerll-dib/chapters/deutsch-im-blick-kapitel-02.pdf', desc: '大学生活、专业、宿舍与日常时间表达。' },
      { id: 'dib-03', title: 'Deutsch im Blick · Kapitel 3: Der Alltag', level: 'A1–A2', author: 'COERLL · University of Texas at Austin', license: 'CC BY 4.0', pages: 'PDF 原版分章', size: '8.4 MB', path: 'assets/materials/coerll-dib/chapters/deutsch-im-blick-kapitel-03.pdf', desc: '日常作息、课程表、午饭与可分离动词。' },
      { id: 'dib-04', title: 'Deutsch im Blick · Kapitel 4: Freizeit und Ausgehen', level: 'A2', author: 'COERLL · University of Texas at Austin', license: 'CC BY 4.0', pages: 'PDF 原版分章', size: '7.8 MB', path: 'assets/materials/coerll-dib/chapters/deutsch-im-blick-kapitel-04.pdf', desc: '休闲活动、服装、音乐、体育与外出就餐。' },
      { id: 'dib-05', title: 'Deutsch im Blick · Kapitel 5: Familie, Feste und Feiertage', level: 'A2', author: 'COERLL · University of Texas at Austin', license: 'CC BY 4.0', pages: 'PDF 原版分章', size: '9.9 MB', path: 'assets/materials/coerll-dib/chapters/deutsch-im-blick-kapitel-05.pdf', desc: '家庭、节日、庆祝活动与格变化进阶。' },
      { id: 'dib-06', title: 'Deutsch im Blick · Kapitel 6: Durch Deutschland und die Welt reisen', level: 'A2', author: 'COERLL · University of Texas at Austin', license: 'CC BY 4.0', pages: 'PDF 原版分章', size: '12.7 MB', path: 'assets/materials/coerll-dib/chapters/deutsch-im-blick-kapitel-06.pdf', desc: '德国与世界旅行、订票住宿、交通与天气。' },
      { id: 'dib-07', title: 'Deutsch im Blick · Kapitel 7: Gesundheit & Fitness', level: 'A2–B1', author: 'COERLL · University of Texas at Austin', license: 'CC BY 4.0', pages: 'PDF 原版分章', size: '9.1 MB', path: 'assets/materials/coerll-dib/chapters/deutsch-im-blick-kapitel-07.pdf', desc: '健康生活、身体部位、看病就医、情态动词与建议。' },
      { id: 'dib-08', title: 'Deutsch im Blick · Kapitel 8: Beziehungen, Wohnen & Karriere', level: 'B1', author: 'COERLL · University of Texas at Austin', license: 'CC BY 4.0', pages: 'PDF 原版分章', size: '5.9 MB', path: 'assets/materials/coerll-dib/chapters/deutsch-im-blick-kapitel-08.pdf', desc: '人际关系、租房居住、职业规划与过去时。' },
      { id: 'dib-09', title: 'Deutsch im Blick · Kapitel 9: Was ist deutsch?', level: 'B1', author: 'COERLL · University of Texas at Austin', license: 'CC BY 4.0', pages: 'PDF 原版分章', size: '8.7 MB', path: 'assets/materials/coerll-dib/chapters/deutsch-im-blick-kapitel-09.pdf', desc: '德国认同、政治、学校教育与环境议题。' },
      { id: 'dib-10', title: 'Deutsch im Blick · Kapitel 10: Auf nach Berlin!', level: 'B1', author: 'COERLL · University of Texas at Austin', license: 'CC BY 4.0', pages: 'PDF 原版分章', size: '14.9 MB', path: 'assets/materials/coerll-dib/chapters/deutsch-im-blick-kapitel-10.pdf', desc: '柏林历史与文化、统一记忆、名人、歌剧与城市探索。' },
      { id: 'uw-read', title: 'A Foundation Course in Reading German', level: 'A2–C1', author: 'Howard Martin & Alan Ng · UW-Madison', license: 'CC BY-NC-SA 4.0', pages: 'PDF 阅读教程', size: '779 KB', path: 'assets/materials/uw-madison/foundation-course-reading-german.pdf', desc: '专为英语专业及学术阅读设计的德语长难句与文献精读教程。' },
      { id: 'goethe-a2-wl', title: 'Goethe-Zertifikat A2 · Offizielle Wortliste (官方完整词表 PDF)', level: 'A2', author: 'Goethe-Institut', license: '官方公开词表', pages: '32 页 PDF 原版', size: '1.2 MB', path: 'assets/materials/goethe-testdaf/goethe-a2-wortliste.pdf', desc: '歌德学院官方 A2 词汇表，站内「核心词汇」A2 词库据此完整覆盖。' }
    ]
  },
  {
    group: '免费原版语法讲义（deutschunddeutlich.de · Lorenz Derungs）',
    items: [
      { id: 'gr-01', title: '01 · Die Wortarten im Überblick 词类总览', level: 'A1–B1', author: 'Lorenz Derungs · deutschunddeutlich.de', license: '免费教学讲义', pages: 'PDF 讲义', size: '180 KB', path: 'assets/materials/grammatik-pdf/01-wortarten-uebersicht.pdf', desc: '德语十大词类结构总图与识别规则。' },
      { id: 'gr-02', title: '02 · Die vier Fälle 四格全解', level: 'A1–B1', author: 'Lorenz Derungs · deutschunddeutlich.de', license: '免费教学讲义', pages: 'PDF 讲义', size: '112 KB', path: 'assets/materials/grammatik-pdf/02-die-vier-faelle.pdf', desc: 'Nominativ / Akkusativ / Dativ / Genitiv 系统训练。' },
      { id: 'gr-03', title: '03 · Personalpronomen 人称代词', level: 'A1–A2', author: 'Lorenz Derungs · deutschunddeutlich.de', license: '免费教学讲义', pages: 'PDF 讲义', size: '138 KB', path: 'assets/materials/grammatik-pdf/03-personalpronomen.pdf', desc: '各格人称代词替换与介词搭配。' },
      { id: 'gr-04', title: '04 · Das / Dass 规则辨析', level: 'A2–B2', author: 'Lorenz Derungs · deutschunddeutlich.de', license: '免费教学讲义', pages: 'PDF 讲义', size: '126 KB', path: 'assets/materials/grammatik-pdf/04-das-dass-regel.pdf', desc: '冠词/代词 das 与连词 dass 的区分方法。' },
      { id: 'gr-05', title: '05 · Nebensatz & Satzgefüge 复合从句', level: 'B1–B2', author: 'Lorenz Derungs · deutschunddeutlich.de', license: '免费教学讲义', pages: 'PDF 讲义', size: '98 KB', path: 'assets/materials/grammatik-pdf/05-nebensatz-satzgefuege.pdf', desc: '各类从属连词、句框与主从句语序。' },
      { id: 'gr-06', title: '06 · Relativsatz 关系从句', level: 'B1–B2', author: 'Lorenz Derungs · deutschunddeutlich.de', license: '免费教学讲义', pages: 'PDF 讲义', size: '135 KB', path: 'assets/materials/grammatik-pdf/06-relativsatz.pdf', desc: '关系代词格判断与介词提前结构。' },
      { id: 'gr-07', title: '07 · Konjunktiv II 虚拟式', level: 'B1–C1', author: 'Lorenz Derungs · deutschunddeutlich.de', license: '免费教学讲义', pages: 'PDF 讲义', size: '97 KB', path: 'assets/materials/grammatik-pdf/07-konjunktiv-subjekt-objekt.pdf', desc: '非真实条件、礼貌委婉、间接引语。' },
      { id: 'gr-08', title: '08 · Satzlehre 句法总论', level: 'B2–C1', author: 'Lorenz Derungs · deutschunddeutlich.de', license: '免费教学讲义', pages: 'PDF 讲义', size: '208 KB', path: 'assets/materials/grammatik-pdf/08-satzlehre.pdf', desc: '句子成分分析、扩展定语与复杂语序。' }
    ]
  },
  {
    group: '配套语音/词汇原版包（COERLL · Deutsch im Blick）',
    items: [
      { id: 'pack-pho', title: 'COERLL 语音课原版包（6 专题 · 65 个母语录音 MP3）', level: 'A1–B2', author: 'COERLL UT Austin', license: 'CC BY 4.0', pages: '6 个 ZIP 原包 + 65 MP3', size: '约 9 MB', path: 'assets/audio/phonetics/coerll/pho_01_01_abc.mp3', desc: '字母表、Umlaut、s/z、r/ch、Diphthong、清浊对比与绕口令；可在「语音室」直接播放全部 65 个音频。' },
      { id: 'pack-voc', title: 'COERLL 词汇主题音频包（10 章 · 91 个主题录音 MP3）', level: 'A1–B1', author: 'COERLL UT Austin', license: 'CC BY 4.0', pages: '10 个 ZIP 原包 + 91 MP3', size: '约 5 MB', path: 'assets/audio/vocab/coerll/voc_01_01_begr.mp3', desc: '覆盖 10 大生活与校园主题的德语词汇朗读音频。' },
      { id: 'grimm-gg', title: 'Grimm Grammar 语法全书离线版（98 个专题）', level: 'A1–B1', author: 'COERLL UT Austin', license: 'CC BY 4.0', pages: 'JSON 全文 + 原始索引 ZIP', size: '480 KB+', path: 'assets/data/grimm_grammar.js', desc: 'COERLL 经典童话风英语讲解语法参考书，本站「语法百科」内可直接全文检索。' },
      { id: 'grimm-txt', title: 'Kinder- und Hausmärchen · 格林童话全本（公版德语原著）', level: 'B1–C2', author: 'Jacob & Wilhelm Grimm', license: 'Public Domain', pages: 'TXT 全文（560 KB）', size: '560 KB', path: 'assets/materials/literatur/grimm-kinder-und-hausmaerchen.txt', desc: 'Project Gutenberg #2591 德语原版全本，适合进阶原文阅读与词汇拓展。' },
      { id: 'tatoeba-c', title: 'Tatoeba 真实德语—中文双语句库（2,837 对齐句对）', level: 'A1–B2', author: 'Tatoeba Contributors', license: 'CC BY 2.0 FR', pages: '本地 JSON/JS 库', size: '483 KB', path: 'assets/data/tatoeba_de_cmn.js', desc: '来自真实语料社区，已在站内「真实语料检索」与「句子打字练习」中集成。' },
      { id: 'tatoeba-e', title: 'Tatoeba 真实德语—英文双语句库（3,000 对齐句对）', level: 'A1–B2', author: 'Tatoeba Contributors', license: 'CC BY 2.0 FR', pages: '本地 JSON/JS 库', size: '520 KB', path: 'assets/data/tatoeba_de_eng.js', desc: '适合英语专业学生利用英语对照快速扩大德语阅读与打字语料。' },
      { id: 'aspekte-c1', title: 'Aspekte Neu C1 · 完整词汇表（879 条德中+例句）', level: 'C1', author: 'Kutlu24 / Aspekte Neu C1', license: '开源整理词表', pages: 'JSON 完整词表', size: '319 KB', path: 'assets/data/aspekt_neu_c1.json', desc: '覆盖 Aspekte Neu C1 全书 10 个单元 879 个真实 C1 词汇与例句，已并入本站 C1 词库。' }
    ]
  },
  {
    group: '精选外部开放德语资源入口',
    items: [
      { id: 'ext-dw', title: 'Deutsche Welle · Nicos Weg (A1–B1)', level: 'A1–B1', author: 'Deutsche Welle', license: '官方免费', pages: '在线剧集课程', size: '外部链接', url: 'https://learngerman.dw.com/en/overview', desc: '德国之声出品的情景剧德语入门课程，配互动练习与字幕。' },
      { id: 'ext-goethe', title: 'Goethe-Institut · Übungsmaterialien (A1–C2)', level: 'A1–C2', author: 'Goethe-Institut', license: '官方免费模考', pages: '官方模考 PDF/音频', size: '外部链接', url: 'https://www.goethe.de/de/spr/kup/prf.html', desc: '各等级 Goethe-Zertifikat 官方模拟试题与评分标准。' },
      { id: 'ext-testdaf', title: 'TestDaF-Institut · Vorbereitung & Modellsätze', level: 'B2–C1', author: 'g.a.s.t. / TestDaF', license: '官方信息', pages: '官方备考门户', size: '外部链接', url: 'https://www.testdaf.de/', desc: '德福考试报名、数字模考与官方备考资料。' },
      { id: 'ext-iq', title: 'iQ Lingua · Sprachtraining DaF (A1–B2)', level: 'A1–B2', author: 'iQ Lingua', license: '免费在线书', pages: 'A1–B2 互动电子书', size: '外部链接', url: 'https://www.iq-lingua.de/', desc: '含语法、正字法、阅读写作练习与答案的免费德语在线教材。' },
      { id: 'ext-zum', title: 'ZUM Deutsch Lernen · OER 开放练习库', level: 'A1–C1', author: 'ZUM / 德国教育社区', license: 'CC BY', pages: '开放课件平台', size: '外部链接', url: 'https://deutsch-lernen.zum.de/wiki/Hauptseite', desc: '按 A1–C1 组织的交互式练习、语法卡片与阅读材料。' },
      { id: 'ext-wiki', title: 'Wikibooks · German Textbook', level: 'A1–B2', author: 'Wikibooks Contributors', license: 'CC BY-SA', pages: '开放维基教材', size: '外部链接', url: 'https://en.wikibooks.org/wiki/German', desc: '适合英语专业自学的英文讲解德语开放教材。' }
    ]
  }
];
