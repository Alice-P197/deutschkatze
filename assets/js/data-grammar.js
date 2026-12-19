/* ==========================================================================
   Grammar Data · A1–C1 德语语法精讲（34 个专题 · 从性、数、格讲起）
   对应 Goethe / TestDaF / DSH / 专四专八
   ========================================================================== */
window.DATA_GRAMMAR = [
  /* ----------------------------- 基础总纲：性、数、格 ----------------------------- */
  {
    id: 'g00a', level: 'A1', category: '基础总纲 · 性', title: '名词的性：der / die / das',
    enTitle: 'Grammatical Gender of Nouns',
    summary: '德语每个名词都有固定语法性别（阳性 der、阴性 die、中性 das），这是后面所有冠词、形容词和代词变格的根源。',
    explanation: [
      '德语名词首字母永远大写。与英语不同，德语按语法性别把名词分成三类：阳性（der Mann）、阴性（die Frau）、中性（das Kind）。生物学性别与语法性别并不总一致：das Mädchen（女孩）因小称后缀 -chen 变成中性。',
      '词义规律：男性职业/亲属多为阳性（der Vater, der Lehrer）；女性职业/亲属多为阴性（die Mutter, die Ärztin）；幼小动物与表示“小”的词常为中性（das Kind, das Tier, das Baby）。',
      '后缀规律：-ung, -heit, -keit, -schaft, -tion, -tät, -ik, -ei, -in 几乎必为阴性（die Zeitung, die Freiheit, die Universität）；-chen, -lein, -ment, -um, -ium 多为中性（das Mädchen, das Buch? 例外需记）；-er, -ling, -ismus, -ist 多为阳性（der Lehrer, der Journalist）。',
      '学习铁律：背单词时必须连同冠词一起背（der Tisch / die Lampe / das Fenster），不要孤立记 Tisch。'
    ],
    formula: '阳性: der (≈25%)  ·  阴性: die (≈50%)  ·  中性: das (≈25%)',
    tables: [
      { title: '常见性别后缀速查表', headers: ['性别', '典型后缀', '例词', '中文'], rows: [
        ['阳性 der', '-er, -ling, -ist, -ismus, -ant, -ent', 'der Lehrer, der Frühling, der Student', '老师 / 春天 / 学生'],
        ['阴性 die', '-ung, -heit, -keit, -schaft, -tion, -tät, -ik, -in', 'die Zeitung, die Freiheit, die Universität, die Freundin', '报纸 / 自由 / 大学 / 女友'],
        ['中性 das', '-chen, -lein, -ment, -ium, -o (外来)', 'das Mädchen, das Büchlein, das Museum', '女孩 / 小书 / 博物馆']
      ]}
    ],
    examples: [
      { de: 'Der Tisch ist neu, die Lampe ist alt und das Fenster ist groß.', zh: '桌子是新的，台灯是旧的，窗户很大。', en: 'The table is new, the lamp is old and the window is big.' },
      { de: 'Das Mädchen heißt Anna und spielt im Garten.', zh: '小女孩叫安娜，正在花园里玩。', en: 'The little girl is called Anna and is playing in the garden.' },
      { de: 'Die Freiheit und die Bildung sind wichtige Werte.', zh: '自由与教育是重要的价值观。', en: 'Freedom and education are important values.' }
    ],
    pitfalls: '不要按自然性别硬套：das Mädchen 是中性，das Weib 也是中性；而 die Person 虽然指人却是阴性。后缀规律也仅适用于约 80% 的词，仍需查词典确认。',
    quiz: [
      { q: '请选出正确的冠词：___ Zeitung', options: ['der', 'die', 'das', 'den'], answer: 1, explain: '后缀 -ung 构成阴性名词：die Zeitung（报纸）。' },
      { q: '请选出正确的冠词：___ Mädchen', options: ['der', 'die', 'das', 'dem'], answer: 2, explain: '小称后缀 -chen 使名词中性：das Mädchen。' },
      { q: '请选出正确的冠词：___ Universität', options: ['der', 'die', 'das', 'den'], answer: 1, explain: '后缀 -tät 为阴性：die Universität。' }
    ]
  },
  {
    id: 'g00b', level: 'A1', category: '基础总纲 · 数', title: '名词的复数：五大构词规律',
    enTitle: 'German Noun Plurals',
    summary: '德语复数没有英语那样单一的 -s，而是有 -e, -(e)n, -er, -s 和无词尾五种主要方式，并常伴随变音（ä/ö/ü）。',
    explanation: [
      '规律 1（-e / 变音 -e）：多见于阳性单音节和部分中性词：der Tisch → die Tische；der Stuhl → die Stühle；das Jahr → die Jahre。',
      '规律 2（-(e)n / -nen）：绝大多数阴性名词采用：die Frau → die Frauen；die Lampe → die Lampen；die Studentin → die Studentinnen。',
      '规律 3（-er / 变音 -er）：多为中性及少量阳性：das Kind → die Kinder；das Buch → die Bücher；der Mann → die Männer。',
      '规律 4（-s）：外来词与缩写词：das Auto → die Autos；das Hotel → die Hotels；der Computer → die Computer（也作 Computers）。',
      '规律 5（无词尾，部分变音）：-er/-el/-en 结尾的阳性/中性词：der Lehrer → die Lehrer；das Fenster → die Fenster；der Apfel → die Äpfel。',
      '第三格复数特例：名词复数若本身不以 -n 或 -s 结尾，在第三格时必须再加 -n：mit den Kindern / mit den Freunden。'
    ],
    formula: '复数定冠词永远是 die；Dativ 复数名词尾须有 -n（den Kindern）',
    tables: [
      { title: '复数五大规律总览', headers: ['规律', '常见对象', '单数 → 复数', '中文'], rows: [
        ['-e（常变音）', '多数阳性 / 部分中性', 'der Tisch → die Tische / der Stuhl → die Stühle', '桌子 / 椅子'],
        ['-(e)n', '几乎全部阴性', 'die Frau → die Frauen / die Lampe → die Lampen', '女士 / 台灯'],
        ['-er（常变音）', '多数中性 / 少量阳性', 'das Kind → die Kinder / das Buch → die Bücher', '孩子 / 书'],
        ['-s', '外来词 / 缩写', 'das Auto → die Autos / das Hotel → die Hotels', '汽车 / 酒店'],
        ['无词尾（可变音）', '-er / -el / -en 结尾', 'der Lehrer → die Lehrer / der Apfel → die Äpfel', '老师 / 苹果']
      ]}
    ],
    examples: [
      { de: 'Die Kinder spielen mit den Freunden im Park.', zh: '孩子们在公园和朋友们一起玩。', en: 'The children are playing with their friends in the park.' },
      { de: 'In der Stadt gibt es viele Bücherläden und Cafés.', zh: '城里有不少书店和咖啡馆。', en: 'There are many bookshops and cafés in the city.' },
      { de: 'Die Studentinnen lernen in der Bibliothek.', zh: '女大学生们在图书馆学习。', en: 'The female students study in the library.' }
    ],
    pitfalls: '德语复数没有“不定冠词复数”：说“书们”直接写 Bücher，不能写 eine Bücher；否定复数用 keine Bücher。Dativ 复数别忘了名词加 -n（mit den Kindern）。',
    quiz: [
      { q: 'das Buch 的复数形式是：', options: ['die Buchs', 'die Bücher', 'die Buchen', 'die Buche'], answer: 1, explain: '中性名词常见 -er 复数并变音：das Buch → die Bücher。' },
      { q: 'die Studentin 的复数形式是：', options: ['die Studentins', 'die Studentines', 'die Studentinnen', 'die Studentine'], answer: 2, explain: '阴性职业 -in 结尾复数加 -nen：die Studentin → die Studentinnen。' },
      { q: 'Dativ 复数正确形式：Ich helfe den ___. (das Kind)', options: ['Kinder', 'Kindern', 'Kinderen', 'Kinds'], answer: 1, explain: '复数第三格定冠词 den 后名词需加 -n：den Kindern。' }
    ]
  },
  {
    id: 'g00c', level: 'A1', category: '基础总纲 · 格', title: '四个格全景：Nom / Akk / Dat / Gen',
    enTitle: 'The Four German Cases Overview',
    summary: '“格”表示名词在句子中承担的语法角色。掌握“谁/什么（N）— 直接宾语（A）— 间接宾语（D）— 所属（G）”四问，就掌握了德语半壁江山。',
    explanation: [
      '第一格 Nominativ（主格）：回答 Wer? / Was?（谁/什么）——作主语和系词表语：Der Mann liest das Buch.（Mann 是主语 → N）。',
      '第四格 Akkusativ（宾格）：回答 Wen? / Was?（把谁/什么）——作及物动词的直接宾语或支配四格的介词宾语：Ich sehe den Mann.（Mann 是直接宾语 → A）。',
      '第三格 Dativ（与格）：回答 Wem?（给谁/帮谁/对谁）——作间接宾语或支配三格的动词/介词宾语：Ich helfe dem Mann.（helfen 支配 D）。',
      '第二格 Genitiv（属格）：回答 Wessen?（谁的）——表示所属与属性：das Auto des Mannes.（男人的车 → G），也可由介词 wegen / trotz / während 等支配。',
      '重要规律：德语靠冠词（der → den → dem → des）变化来标明格，因此语序比英语更灵活；即使主语放到最后，读者仍能通过冠词判断谁是主谁宾。'
    ],
    formula: 'N: 主语/表语 (Wer/Was?)  ·  A: 直接宾语 (Wen/Was?)  ·  D: 间接宾语 (Wem?)  ·  G: 所属 (Wessen?)',
    tables: [
      { title: '四格提问与核心功能对照', headers: ['格', '德语名', '提问', '典型作用', '示例句子'], rows: [
        ['N 第一格', 'Nominativ', 'Wer? / Was?', '主语、表语', 'Der Mann liest das Buch.'],
        ['A 第四格', 'Akkusativ', 'Wen? / Was?', '直接宾语、部分介词', 'Ich sehe den Mann.'],
        ['D 第三格', 'Dativ', 'Wem?', '间接宾语、部分动词/介词', 'Ich helfe dem Mann.'],
        ['G 第二格', 'Genitiv', 'Wessen?', '所属关系、部分介词', 'das Buch des Mannes']
      ]}
    ],
    examples: [
      { de: 'Der Lehrer gibt den Studenten das Buch.', zh: '老师把书给学生们。（Lehrer=N, Buch=A, Studenten=D）', en: 'The teacher gives the students the book.' },
      { de: 'Das ist das Auto meines Vaters.', zh: '这是我父亲的车。（Vaters=G 表所属）', en: 'This is my father’s car.' },
      { de: 'Den Mann kenne ich nicht, aber dem Mann habe ich geholfen.', zh: '那个男人我不认识，但我帮过他。', en: 'I do not know the man, but I helped him.' }
    ],
    pitfalls: '很多初学者只记 N 和 A，忽略 D 和 G。遇到动词先问“它支配几格？”——helfen/danken/gefallen/gehören 支配 D，这是最高频出题点。',
    quiz: [
      { q: '“我把书给他。”中“他”是第几格？Ich gebe ihm das Buch.', options: ['第一格 N', '第二格 G', '第三格 D', '第四格 A'], answer: 2, explain: 'gebe 的间接宾语（给谁）用第三格：ihm。' },
      { q: '句子 „Der Hund beißt den Mann.“ 中 den Mann 是：', options: ['主语（第一格）', '直接宾语（第四格）', '间接宾语（第三格）', '所属（第二格）'], answer: 1, explain: 'beißen（咬）是及物动词，den Mann 为第四格直接宾语。' }
    ]
  },
  {
    id: 'g00d', level: 'A1', category: '基础总纲 · 变格表', title: '冠词变格总表：一张表看懂四格',
    enTitle: 'Master Article Declension Table',
    summary: '把定冠词 der/die/das 和不定冠词 ein/eine 在四格中的变化背成肌肉记忆，所有形容词词尾与代词变格都由此推导。',
    explanation: [
      '观察表格的三大规律：（1）第四格只有阳性会变：der → den，ein → einen；（2）第三格阳性和中性都是 -em，阴性是 -er；（3）第二格阳性和中性都是 -es（des/eines），阴性是 -er（der/einer）。',
      '复数只有两个关键变化：N/A 都是 die，第三格变成 den（且名词加 -n），第二格也是 der。',
      '不定冠词没有复数形式；需要表达“一些/几个”时用复数词尾的词（meine, keine, zwei, viele）或直接用零冠词（Bücher）。',
      '背表方法：按“阳、阴、中、复”竖着背，再按 N-A-D-G 横着背，两周即可形成条件反射。'
    ],
    formula: '定冠词：N(der die das die) · A(den die das die) · D(dem der dem den) · G(des der des der)',
    tables: [
      { title: '定冠词变格总表', headers: ['格', '阳性 der', '阴性 die', '中性 das', '复数 die'], rows: [
        ['Nominativ (N)', 'der', 'die', 'das', 'die'],
        ['Akkusativ (A)', 'den', 'die', 'das', 'die'],
        ['Dativ (D)', 'dem', 'der', 'dem', 'den (+n)'],
        ['Genitiv (G)', 'des (+s/-es)', 'der', 'des (+s/-es)', 'der']
      ]},
      { title: '不定冠词变格总表', headers: ['格', '阳性 ein', '阴性 eine', '中性 ein', '复数 —'], rows: [
        ['Nominativ (N)', 'ein', 'eine', 'ein', '—'],
        ['Akkusativ (A)', 'einen', 'eine', 'ein', '—'],
        ['Dativ (D)', 'einem', 'einer', 'einem', '—'],
        ['Genitiv (G)', 'eines (+s/-es)', 'einer', 'eines (+s/-es)', '—']
      ]}
    ],
    examples: [
      { de: 'Der Mann kauft dem Kind einen Tisch des Nachbarn.', zh: '（覆盖四格）那个男人给孩子买了邻居的一张桌子。', en: 'The man buys the child a table of the neighbour’s.' },
      { de: 'Mit einem guten Buch und einer Tasse Tee ist der Abend perfekt.', zh: '有一本好书和一杯茶，这个夜晚就很完美。', en: 'With a good book and a cup of tea, the evening is perfect.' },
      { de: 'Die Farbe des Autos gefällt mir sehr.', zh: '我很喜欢这辆车的颜色。', en: 'I like the colour of the car very much.' }
    ],
    pitfalls: '易混点：阳性第三格 dem 和中性第三格 dem 相同；阳性第四格只有 den；切勿把第二格 des 后面名词的 -s/-es 忘掉（des Mannes, des Kindes）。',
    quiz: [
      { q: '填写定冠词：Ich wohne in ___ schönen Stadt. (die Stadt, Dativ)', options: ['die', 'der', 'dem', 'den'], answer: 1, explain: 'in 表静态位置用 Dativ，阴性 die 变格为 der：in der schönen Stadt。' },
      { q: '填写不定冠词：Das ist das Zimmer ___ Kindes. (das Kind, Genitiv)', options: ['ein', 'eine', 'eines', 'einem'], answer: 2, explain: '中性单数第二格用 eines，名词加 -es：eines Kindes。' },
      { q: '填写定冠词：Ich danke ___ Lehrer. (der Lehrer, Dativ)', options: ['der', 'den', 'dem', 'des'], answer: 2, explain: 'danken 支配 Dativ，阳性 der Lehrer → dem Lehrer。' }
    ]
  },
  /* ----------------------------- A1 ----------------------------- */
  {
    id: 'g01', level: 'A1', category: '名词与冠词', title: '名词性别与定/不定冠词',
    enTitle: 'Noun Gender & Definite/Indefinite Articles',
    summary: '德语所有名词首字母大写，且每个名词都自带语法性别（阳性 der、阴性 die、中性 das）。',
    explanation: [
      '英语只有 the / a，而德语名词有三性：阳性 (maskulin: der)、阴性 (feminin: die)、中性 (neutral: das)。冠词必须与名词的性、数、格保持一致。',
      '对零基础学习者：背单词时一定要连同冠词一起背（如 der Tisch, die Lampe, das Fenster），比单独背 Tisch 有效十倍。',
      '英语专业迁移提示：英语受拉丁/法语影响倾向按自然性别划分，德语语法性别并非总与自然性别一致——das Mädchen（女孩）因为后缀 -chen 变小称而呈中性！'
    ],
    formula: '阳性: der / ein  ·  阴性: die / eine  ·  中性: das / ein  ·  复数: die',
    tables: [
      { title: '第一格定冠词与不定冠词（单数/复数）', headers: ['性别', '定冠词', '不定冠词', '示例'], rows: [
        ['阳性', 'der', 'ein', 'der Tisch / ein Tisch（桌子）'],
        ['阴性', 'die', 'eine', 'die Lampe / eine Lampe（灯）'],
        ['中性', 'das', 'ein', 'das Buch / ein Buch（书）'],
        ['复数', 'die', '— (无不定冠词)', 'die Bücher / Bücher（书-复）']
      ]}
    ],
    examples: [
      { de: 'Der Mann liest ein Buch.', zh: '这个男人在读一本书。', en: 'The man is reading a book.' },
      { de: 'Die Stadt hat ein Museum.', zh: '这座城市有一座博物馆。', en: 'The city has a museum.' },
      { de: 'Das Kind spielt im Garten.', zh: '孩子在花园里玩耍。', en: 'The child is playing in the garden.' }
    ],
    pitfalls: '切勿把英语 the/a 直接套到德语；另外在否定句中不定冠词 ein 要用 kein 否定，而不是 nicht ein。',
    quiz: [
      { q: '请选出正确搭配：___ Mädchen（女孩）', options: ['der', 'die', 'das', 'den'], answer: 2, explain: 'Mädchen 是中性的名词（因小称后缀 -chen），所以用 das Mädchen。' },
      { q: '“一本书”用不定冠词应表达为：', options: ['ein Buch', 'eine Buch', 'der Buch', 'ein Bücher'], answer: 0, explain: 'Buch 是中性名词 das Buch，不定冠词为 ein Buch。' }
    ]
  },
  {
    id: 'g02', level: 'A1', category: '动词变位', title: '人称代词与规则动词现在时',
    enTitle: 'Personal Pronouns & Present Tense Conjugation',
    summary: '德语动词现在时需按人称变位，掌握词尾规律即可覆盖 70% 的日常动词。',
    explanation: [
      '人称代词：ich（我）, du（你，非正式）, er/sie/es（他/她/它）, wir（我们）, ihr（你们）, sie/Sie（他们/您）。',
      '规则动词变位法：去掉词尾 -en，再依次加上 -e, -(e)st, -(e)t, -en, -(e)t, -en。',
      '两条重要拼写规则：若词干以 -t/-d 结尾（如 arbeiten, finden），du/er/ihr 要加插音 e：du arbeitest, er arbeitet；若词干以 -s/-ß/-z/-x 结尾（如 heißen, tanzen），du 只加 -t：du heißt。'
    ],
    formula: 'lernen → ich lern-e, du lern-st, er/sie/es lern-t, wir lern-en, ihr lern-t, sie/Sie lern-en',
    tables: [
      { title: '规则动词 lernen（学习）与 arbeiten（工作）现在时', headers: ['人称', 'lernen', 'arbeiten（词干 t/d）', '中文'], rows: [
        ['ich', 'lerne', 'arbeite', '我'],
        ['du', 'lernst', 'arbeitest', '你'],
        ['er/sie/es', 'lernt', 'arbeitet', '他/她/它'],
        ['wir', 'lernen', 'arbeiten', '我们'],
        ['ihr', 'lernt', 'arbeitet', '你们'],
        ['sie/Sie', 'lernen', 'arbeiten', '他们/您']
      ]}
    ],
    examples: [
      { de: 'Ich lerne Deutsch an der Universität.', zh: '我在大学学德语。', en: 'I study German at the university.' },
      { de: 'Arbeitest du heute im Büro?', zh: '你今天在办公室工作吗？', en: 'Are you working in the office today?' },
      { de: 'Wie heißt du?', zh: '你叫什么名字？', en: 'What is your name?' }
    ],
    pitfalls: 'heißt 的 du 形式没有 -st；另外动词变位后不要被英语习惯误导——德语口语里经常用 er/sie/es 指代事物（如 Er ist gut.）。',
    quiz: [
      { q: '填空：du ___（finden）', options: ['findst', 'findest', 'findet', 'finden'], answer: 1, explain: 'finden 词干以 -d 结尾，du 形式需插入 e：du findest。' },
      { q: '填空：Wie ___ du?（heißen）', options: ['heißst', 'heißest', 'heißt', 'heißen'], answer: 2, explain: '词干以 -ß 结尾时，du 形式只加 -t：du heißt。' }
    ]
  },
  {
    id: 'g03', level: 'A1', category: '基础不规则动词', title: 'sein / haben / werden 三大核心动词',
    enTitle: 'The Three Auxiliaries: sein, haben, werden',
    summary: '这三个不规则动词不仅是高频实义动词，更是构成完成时、被动语态与将来时的骨架。',
    explanation: [
      'sein（是/存在）相当于英语 be，是所有系表句的核心；haben（有）构成现在完成时并表达所有关系；werden（变成/将）构成将来时和被动语态。',
      '德语中没有英语 “I am 20 years old” 的说法，年龄表达必须用 sein：Ich bin 20 (Jahre alt).'
    ],
    formula: 'sein: bin / bist / ist / sind / seid / sind  ·  haben: habe / hast / hat / haben / habt / haben  ·  werden: werde / wirst / wird / werden / werdet / werden',
    tables: [
      { title: '现在时与过去时（Präteritum）对照', headers: ['人称', 'sein 现在/过去', 'haben 现在/过去', 'werden 现在/过去'], rows: [
        ['ich', 'bin / war', 'habe / hatte', 'werde / wurde'],
        ['du', 'bist / warst', 'hast / hattest', 'wirst / wurdest'],
        ['er/sie/es', 'ist / war', 'hat / hatte', 'wird / wurde'],
        ['wir', 'sind / waren', 'haben / hatten', 'werden / wurden'],
        ['ihr', 'seid / wart', 'habt / hattet', 'werdet / wurdet'],
        ['sie/Sie', 'sind / waren', 'haben / hatten', 'werden / wurden']
      ]}
    ],
    examples: [
      { de: 'Ich bin Student und wohne in Hangzhou.', zh: '我是学生，住在杭州。', en: 'I am a university student and live in Hangzhou.' },
      { de: 'Haben Sie einen Moment Zeit?', zh: '您现在有空吗？', en: 'Do you have a moment of time?' },
      { de: 'Es wird kälter.', zh: '天气变冷了。', en: 'It is getting colder.' }
    ],
    pitfalls: '英语 “I am 25” 的直译在德语必须说 Ich bin 25。另外说职业时德语通常省略冠词：Er ist Lehrer（而不是 ein Lehrer）。',
    quiz: [
      { q: '“我今年二十二岁。”最地道的德语是：', options: ['Ich habe 22 Jahre.', 'Ich bin 22 Jahre alt.', 'Mein Alter hat 22.', 'Ich werde 22 Jahre sein.'], answer: 1, explain: '表达年龄使用 sein + 数字 + Jahre alt。' },
      { q: '填空：Wie alt ___ du?', options: ['hast', 'bist', 'wirst', 'seid'], answer: 1, explain: 'Wie alt bist du?（你多大了？）属于典型 sein 系表结构。' }
    ]
  },
  {
    id: 'g04', level: 'A1', category: '格与变格', title: '第一格与第四格（Nominativ & Akkusativ）',
    enTitle: 'Nominative and Accusative Cases',
    summary: '第一格作主语/表语；第四格作及物动词直接宾语或特定介词宾语。最明显变化仅在阳性单数。',
    explanation: [
      '德语通过冠词变化表达句子成分的语法功能（“格”），而不是像英语那样主要依靠语序。',
      '只有当名词是阳性单数时，定冠词从 der 变为 den，不定冠词从 ein 变为 einen；阴性、中性和复数第一格与第四格完全相同。',
      '常见支配第四格的及物动词：haben, kaufen, sehen, brauchen, suchen, lesen, essen, fragen 等。'
    ],
    formula: 'N: der / ein / die / eine / das / ein / die  →  A: den / einen / die / eine / das / ein / die',
    tables: [
      { title: '定冠词与不定冠词 N vs A', headers: ['性别', 'Nominativ (主语)', 'Akkusativ (直接宾语)', '示例句子'], rows: [
        ['阳性', 'der / ein', 'den / einen', 'Der Mann hat einen Hund.'],
        ['阴性', 'die / eine', 'die / eine', 'Die Frau liest eine Zeitung.'],
        ['中性', 'das / ein', 'das / ein', 'Das Kind kauft das Spielzeug.'],
        ['复数', 'die / —', 'die / —', 'Die Studenten kaufen die Bücher.']
      ]}
    ],
    examples: [
      { de: 'Der Lehrer erklärt den Studenten den Text.', zh: '老师给学生讲解课文。', en: 'The teacher explains the text to the students.' },
      { de: 'Ich sehe einen schwarzen Hund im Park.', zh: '我看到公园里有一只黑狗。', en: 'I see a black dog in the park.' },
      { de: 'Hast du einen Kugelschreiber?', zh: '你有一支圆珠笔吗？', en: 'Do you have a ballpoint pen?' }
    ],
    pitfalls: '不要因为主语放在句尾就失去格标记——德语靠冠词（den/einen）区分主宾，所以语序可以更自由。',
    quiz: [
      { q: '选择正确形式：Ich kaufe ___ neuen Computer.', options: ['ein', 'einen', 'eine', 'der'], answer: 1, explain: 'kaufen 支配第四格，Computer 为阳性，不定冠词第四格为 einen。' },
      { q: '选择正确形式：Die Studentin braucht ___ Buch.', options: ['ein', 'einen', 'eine', 'dem'], answer: 0, explain: 'Buch 为中性 das Buch，第四格不变，仍为 ein。' }
    ]
  },
  {
    id: 'g05', level: 'A1', category: '介词入门', title: '静三动四介词（in, an, auf, unter, über）',
    enTitle: 'Two-way Prepositions: Wo? (Dativ) vs Wohin? (Akkusativ)',
    summary: '9 个双向介词根据“静止位置（第三格）”还是“方向移动（第四格）”决定格。',
    explanation: [
      '九个双向介词记忆口诀：in（里）, an（边上）, auf（上面/活动面）, neben（旁边）, hinter（后）, vor（前）, über（上方/越过）, unter（下方）, zwischen（之间）。',
      '判断核心两问：回答 Wo?（在哪里，静止）用第三格 Dativ；回答 Wohin?（去哪里，移动方向）用第四格 Akkusativ。',
      '常搭配移动动词：gehen, fahren, fliegen, reisen, setzen, legen, stellen（均接第四格）；静止动词：sein, bleiben, wohnen, stehen, liegen, sitzen（均接第三格）。'
    ],
    formula: 'Wo? → Dativ（dem/der/dem/den+n）  ｜  Wohin? → Akkusativ（den/die/das/die）',
    tables: [
      { title: 'Dativ vs Akkusativ 冠词对比', headers: ['性别', 'Dativ (Wo?)', 'Akkusativ (Wohin?)', '示例'], rows: [
        ['阳性', 'dem / einem', 'den / einen', 'im Museum / ins Museum'],
        ['阴性', 'der / einer', 'die / eine', 'in der Küche / in die Küche'],
        ['中性', 'dem / einem', 'das / ein', 'auf dem Tisch / auf den Tisch'],
        ['复数', 'den + -n（名词加n）', 'die', 'in den Büchern / in die Regale']
      ]}
    ],
    examples: [
      { de: 'Das Buch liegt auf dem Tisch. (Wo?)', zh: '书放在桌子上。（静止 → 第三格）', en: 'The book is lying on the table.' },
      { de: 'Ich lege das Buch auf den Tisch. (Wohin?)', zh: '我把书放到桌上去。（移动 → 第四格）', en: 'I put the book onto the table.' },
      { de: 'Wir fahren in die Stadt und bleiben im Hotel.', zh: '我们进城，然后住在酒店里。', en: 'We go into town and stay at the hotel.' }
    ],
    pitfalls: '英语 “go home” 与 “at home”：德语是 nach Hause（方向）与 zu Hause（位置），不要混用 in Haus。',
    quiz: [
      { q: '填空：Die Katze schläft ___ Sofa. (das Sofa)', options: ['auf dem', 'auf das', 'auf den', 'auf die'], answer: 0, explain: '睡觉是静止动作（Wo?），中性 das Sofa 第三格为 auf dem Sofa。' },
      { q: '填空：Ich stelle die Flasche ___ Kühlschrank. (der Kühlschrank)', options: ['in dem', 'in den', 'in die', 'auf dem'], answer: 1, explain: 'stellen 表示放置（方向 Wohin?），阳性 der Kühlschrank 第四格为 in den。' }
    ]
  },
  {
    id: 'g06', level: 'A1', category: '否定与限定', title: '物主冠词与否定词 nicht / kein',
    enTitle: 'Possessive Articles & Negation with nicht and kein',
    summary: 'kein 否定带不定冠词或零冠词的名词；nicht 否定动词、形容词、专有名词或带定冠词的成分。',
    explanation: [
      '物主冠词词干：ich→mein, du→dein, er/es→sein, sie→ihr, wir→unser, ihr→euer（词尾 e 省略为 eure）, sie/Sie→ihr/Ihr。词尾变化与不定冠词 ein 完全一致，只是复数也有词尾：meine Bücher。',
      '否定规则：名词前原本用 ein/eine 或没有冠词 → 用 kein（变格同 ein）；名词前用定冠词 der/die/das 或否定动词/其他句子成分 → 用 nicht（放在句末或否定成分前）。'
    ],
    formula: 'kein 变格同 ein: N(kein/keine/kein/keine) · A(keinen/keine/kein/keine) · D(keinem/keiner/keinem/keinen)',
    tables: [
      { title: '物主冠词（以 mein 为例）', headers: ['格', '阳性', '阴性', '中性', '复数'], rows: [
        ['第一格 N', 'mein Vater', 'meine Mutter', 'mein Kind', 'meine Eltern'],
        ['第四格 A', 'meinen Vater', 'meine Mutter', 'mein Kind', 'meine Eltern'],
        ['第三格 D', 'meinem Vater', 'meiner Mutter', 'meinem Kind', 'meinen Eltern']
      ]}
    ],
    examples: [
      { de: 'Das ist nicht mein Regenschirm.', zh: '这不是我的雨伞。', en: 'This is not my umbrella.' },
      { de: 'Ich habe keine Zeit.', zh: '我没有时间。', en: 'I have no time.' },
      { de: 'Sie kommt heute nicht.', zh: '她今天不来。', en: 'She is not coming today.' }
    ],
    pitfalls: 'euer 在加词尾时省略 -e-：eure Bücher（不是 euere）；“我不是学生”用 Ich bin kein Student（习惯性用 kein + 职业）。',
    quiz: [
      { q: '填空：Ich trinke ___ Kaffee. (否定喝咖啡)', options: ['nicht', 'kein', 'keinen', 'keiner'], answer: 2, explain: 'Kaffee 为阳性无冠词名词，第四格否定用 keinen。' },
      { q: '填空：Das ist ___ Hund! (你们的狗)', options: ['euer', 'eure', 'euren', 'eur'], answer: 0, explain: 'Hund 为阳性第一格，euer 不加词尾（N. Maskulin）。' }
    ]
  },
  {
    id: 'g07', level: 'A1', category: '动词结构', title: '可分动词、情态动词与框架结构',
    enTitle: 'Separable Verbs, Modal Verbs & Sentence Bracket',
    summary: '德语简单陈述句的核心特色：变位动词占第二位，其余动词成分（前缀或原形动词）放到句尾，形成“框架”。',
    explanation: [
      '情态动词（können 能, müssen 必须, wollen 想要, mögen/dürfen 可以/喜欢, sollen 应该）变位后，实义动词以不定式形式放在句尾：Ich will Deutsch lernen.',
      '可分动词（aufstehen 起床, einkaufen 购物, anrufen 打电话）重音在可分前缀，陈述句中前缀分离到句尾：Ich stehe um 7 Uhr auf. 在带情态动词或 zu 不定式时则重新合并：Ich muss früh aufstehen.',
      '常见不可分前缀：be-, ge-, er-, ver-, zer-, ent-, emp-, miss-（不分离且不重读）。'
    ],
    formula: '主语 + [变位动词 第二位] + 其他成分 + [不定式/可分前缀 句尾]',
    tables: [
      { title: '情态动词变位表', headers: ['人称', 'können', 'müssen', 'wollen', 'dürfen', 'sollen'], rows: [
        ['ich', 'kann', 'muss', 'will', 'darf', 'soll'],
        ['du', 'kannst', 'musst', 'willst', 'darfst', 'sollst'],
        ['er/sie/es', 'kann', 'muss', 'will', 'darf', 'soll'],
        ['wir', 'können', 'müssen', 'wollen', 'dürfen', 'sollen'],
        ['ihr', 'könnt', 'müsst', 'wollt', 'dürft', 'sollt'],
        ['sie/Sie', 'können', 'müssen', 'wollen', 'dürfen', 'sollen']
      ]}
    ],
    examples: [
      { de: 'Am Montag stehe ich immer um sieben Uhr auf.', zh: '周一我总是七点起床。', en: 'On Mondays I always get up at seven o’clock.' },
      { de: 'Ich muss heute meine Hausaufgaben machen.', zh: '我今天必须做我的作业。', en: 'I have to do my homework today.' },
      { de: 'Darf ich Sie etwas fragen?', zh: '我可以问您一件事吗？', en: 'May I ask you something?' }
    ],
    pitfalls: '情态动词和可分动词同时出现时，可分动词不分离：Ich will morgen früh aufstehen（不能写 auf will ... stehen）。',
    quiz: [
      { q: '正确排列句子：Ich / heute / einkaufen / muss', options: ['Ich muss einkaufen heute.', 'Ich einkaufe muss heute.', 'Ich muss heute einkaufen.', 'Heute einkaufen muss ich.'], answer: 2, explain: '情态动词第二位，可分动词以原形 einkaufen 位于句尾。' },
      { q: '“你会说德语吗？”正确德语：', options: ['Sprechen du Deutsch?', 'Kannst du Deutsch sprechen?', 'Du kannst Deutsch?', 'Sprache du Deutsch können?'], answer: 1, explain: '一般疑问句把变位情态动词放句首，实义动词原形在句尾。' }
    ]
  },
  {
    id: 'g08', level: 'A1', category: '句型与语序', title: '陈述句语序、W 疑问句与一般疑问句',
    enTitle: 'Word Order, W-Questions and Yes/No Questions',
    summary: '德语动词永远在简单陈述句和特殊疑问句的“第二位”；一句和是非问句动词居首位。',
    explanation: [
      '陈述句：变位动词固定占第二位（V2）。若时间/地点状语提前占第一位，主语紧跟动词之后（倒装）：Heute gehe ich ins Kino.',
      '特殊疑问句（W-Frage）：W-疑问词（wer, was, wo, wann, wie, warum, wie viel）+ 变位动词 + 主语 + 其余：Wo wohnst du?',
      '一般疑问句（Ja/Nein-Frage）：变位动词放句首 + 主语 + 其余 + 升调：Wohnst du in Berlin?'
    ],
    formula: '陈述句: [成分1] + V(第二位) + 主语 + ...  ｜  W问: W词 + V + 主语 + ...  ｜  是非问: V + 主语 + ...?',
    tables: [
      { title: '核心 W-疑问词', headers: ['疑问词', '含义', '例句', '中文'], rows: [
        ['wer', '谁', 'Wer ist das?', '这是谁？'],
        ['was', '什么', 'Was machst du?', '你在做什么？'],
        ['wo / wohin / woher', '在哪 / 去哪 / 从哪来', 'Woher kommst du?', '你来自哪里？'],
        ['wann / wie lange', '什么时候 / 多久', 'Wann beginnt der Kurs?', '课程什么时候开始？'],
        ['wie / warum / wie viel', '怎样 / 为什么 / 多少', 'Wie viel kostet das?', '这个多少钱？']
      ]}
    ],
    examples: [
      { de: 'Heute lernen wir die deutsche Grammatik.', zh: '今天我们学习德语语法。', en: 'Today we are studying German grammar.' },
      { de: 'Wann fährt der nächste Zug nach München?', zh: '下一班去慕尼黑的火车什么时候出发？', en: 'When does the next train to Munich leave?' },
      { de: 'Sprechen Sie Englisch? — Ja, ein bisschen.', zh: '您说英语吗？——是的，会说一点。', en: 'Do you speak English? — Yes, a little.' }
    ],
    pitfalls: '不可说 Heute ich lerne...（动词必须在第二位，不能像英语允许多种状语提前）。',
    quiz: [
      { q: '选择语法正确的句子：', options: ['Morgen ich fahre nach Berlin.', 'Morgen fahre ich nach Berlin.', 'Morgen nach Berlin ich fahre.', 'Ich morgen fahre nach Berlin.'], answer: 1, explain: '状语 Morgen 居首位时，变位动词 fahre 仍占第二位，主语 ich 紧随其后。' },
      { q: '“你来自哪里？”的地道德语：', options: ['Woher kommst du?', 'Wo kommst du her?', 'Woher du kommst?', 'Von wo du kommen?'], answer: 0, explain: 'woher kommen 是固定搭配：Woher kommst du?（口语也听得到 Wo kommst du her? 但标准书面首选前者）。' }
    ]
  },

  /* ----------------------------- A2 ----------------------------- */
  {
    id: 'g09', level: 'A2', category: '时态', title: '现在完成时 Perfekt 与第二分词',
    enTitle: 'Present Perfect (Perfekt) and Past Participle',
    summary: '口语与日常交流中叙述过去最常用的时态：haben / sein + 第二分词（Partizip II）置于句尾。',
    explanation: [
      '构成：助动词 haben（绝大多数动词）或 sein（表示位置改变、状态改变或本身是 sein/bleiben/werden）的现在时变位 + 句尾第二分词。',
      '规则动词第二分词：ge- + 词干 + -(e)t（machen → gemacht, arbeiten → gearbeitet）。',
      '不规则动词第二分词：ge- + 变化词干 + -en（sprechen → gesprochen, gehen → gegangen）。可分动词：前缀保留，不加 ge-（aufstehen → aufgestanden）；不可分前缀动词（be-, ver-, er- 等）也不加 ge-（besuchen → besucht, verstehen → verstanden）。',
      '英语对比：英语的现在完成时强调对现在影响，而德语 Perfekt 在口语中直接替代过去时，常与 gestern / letztes Jahr 等明确过去时间连用。'
    ],
    formula: '主语 + haben/sein（第二位变位） + ... + Partizip II（句尾）',
    tables: [
      { title: 'Partizip II 构成规律', headers: ['类型', '规则', '不定式 → 第二分词', '助动词'], rows: [
        ['规则弱变化', 'ge- + 词干 + -(e)t', 'machen → gemacht', 'haben'],
        ['强变化', 'ge- + 变干 + -en', 'trinken → getrunken', 'haben'],
        ['可分动词', '前缀 + ge- + 词干+t', 'einkaufen → eingekauft', 'haben'],
        ['不可分前缀', '词干 + -(e)t（无 ge-）', 'besuchen → besucht', 'haben'],
        ['移位/状态变化', '强变化 / 特殊', 'gehen → gegangen, bleiben → geblieben', 'sein']
      ]}
    ],
    examples: [
      { de: 'Gestern habe ich einen Film gesehen.', zh: '昨天我看了一部电影。', en: 'Yesterday I watched a movie.' },
      { de: 'Wir sind letzten Sommer nach Wien gefahren.', zh: '我们去年夏天去了维也纳。', en: 'We went to Vienna last summer.' },
      { de: 'Hast du schon gefrühstückt?', zh: '你已经吃过早饭了吗？', en: 'Have you had breakfast yet?' }
    ],
    pitfalls: '用 sein 还是 haben 是高频扣分点：凡是“位移”（gehen, fahren, fliegen, reisen）和“状态转变”（aufstehen, einschlafen, sterben）以及 bleiben/sein/werden 一律用 sein。',
    quiz: [
      { q: '填空：Wir ___ gestern im Kino gewesen.', options: ['haben', 'sind', 'waren', 'werden'], answer: 1, explain: 'gewesen 是 sein 的第二分词，完成时搭配 sein：Wir sind ... gewesen。' },
      { q: '“我买了东西”Perfekt 正确形式：', options: ['Ich habe eingekauft.', 'Ich bin eingekauft.', 'Ich habe geeinkauft.', 'Ich habe kauft ein.'], answer: 0, explain: 'einkaufen 是可分动词，第二分词为 eingekauft，助动词用 haben。' }
    ]
  },
  {
    id: 'g10', level: 'A2', category: '时态', title: '过去时 Präteritum',
    enTitle: 'Simple Past (Präteritum)',
    summary: '主要用于书面叙述、故事以及 sein / haben / 情态动词的日常口语。',
    explanation: [
      '规则动词过去时：词干 + -te + 人称词尾（machen → machte, machtest, machte, machten, machtet, machten）；词干以 t/d 结尾加 -ete（arbeitete）。',
      '强变化动词需记忆词干元音变换（gehen → ging, kommen → kam, sehen → sah, sprechen → sprach, lesen → las）。',
      '口语中 sein（war）、haben（hatte）、情态动词（konnte, musste, wollte, durfte, sollte）通常直接用过去时而非完成时。'
    ],
    formula: '弱变化: 词干 + te + 词尾  ｜  强变化: 改词干（无词尾 1/3 单数）',
    tables: [
      { title: '高频强变化动词过去时', headers: ['不定式', 'ich', 'du', 'er/sie/es', '中文'], rows: [
        ['gehen', 'ging', 'gingst', 'ging', '去/走'],
        ['kommen', 'kam', 'kamst', 'kam', '来'],
        ['sehen', 'sah', 'sahst', 'sah', '看见'],
        ['sprechen', 'sprach', 'sprachst', 'sprach', '说'],
        ['lesen', 'las', 'lasest', 'las', '读'],
        ['schreiben', 'schrieb', 'schriebst', 'schrieb', '写']
      ]}
    ],
    examples: [
      { de: 'Als Kind lebte ich in einer kleinen Stadt.', zh: '小时候我住在一座小城市里。', en: 'As a child I lived in a small town.' },
      { de: 'Früher war alles einfacher.', zh: '以前一切都更简单。', en: 'In the past everything was simpler.' },
      { de: 'Er konnte gestern nicht kommen.', zh: '他昨天不能来。', en: 'He could not come yesterday.' }
    ],
    pitfalls: '口语里不要说 Ich habe sein können，而常说 Ich konnte；而阅读文学作品时几乎全篇使用 Präteritum。',
    quiz: [
      { q: '填空：Ich ___ gestern keine Zeit.（haben 过去时）', options: ['habte', 'hatte', 'hätte', 'habe'], answer: 1, explain: 'haben 的过去时词干为 hatt-，ich hatte。' },
      { q: '填空：Er ___ nach Hause.（gehen 过去时）', options: ['gehte', 'ging', 'gegangen', 'geht'], answer: 1, explain: 'gehen 是强变化动词，过去时 er ging。' }
    ]
  },
  {
    id: 'g11', level: 'A2', category: '格与变格', title: '第三格 Dativ 全解',
    enTitle: 'The Dative Case',
    summary: '第三格表示间接宾语（给谁、对谁、帮谁）、特定动词/形容词/介词搭配。',
    explanation: [
      '第三格变化口诀：阳性 der→dem，中性 das→dem，阴性 die→der，复数 die→den + 名词词尾加 -n（若本身无 -n/-s）。',
      '不定冠词/否定冠词：einem（阳/中）、einer（阴）、keinem/keiner/keinen+n。',
      '常见支配第三格的动词：helfen（帮助）, danken（感谢）, gefallen（讨喜）, gehören（属于）, antworten（回答）, passen（合身）, schmecken（好吃）。'
    ],
    formula: 'Dativ: dem / der / dem / den(+n)  ｜  einem / einer / einem / —(+n)',
    tables: [
      { title: '第三格冠词与名词变化', headers: ['性别', '定冠词 D', '不定冠词 D', '名词词尾变化', '例句'], rows: [
        ['阳性', 'dem', 'einem', '不变', 'Ich helfe dem Mann.'],
        ['阴性', 'der', 'einer', '不变', 'Ich danke der Frau.'],
        ['中性', 'dem', 'einem', '不变', 'Das Buch gehört dem Kind.'],
        ['复数', 'den', '—', '名词加 -n', 'Ich helfe den Kindern.']
      ]}
    ],
    examples: [
      { de: 'Kannst du mir bitte helfen?', zh: '你能帮我一下吗？', en: 'Can you please help me?' },
      { de: 'Das Geschenk gefällt meiner Mutter sehr.', zh: '这份礼物我母亲非常喜欢。', en: 'My mother likes the gift very much.' },
      { de: 'Ich gebe dem Lehrer die Hausaufgaben.', zh: '我把作业交给老师。', en: 'I give the teacher the homework.' }
    ],
    pitfalls: '双宾语动词（geben, schenken, zeigen, schicken）人称宾语用第三格（人），物用第四格：Ich gebe meinem Freund ein Buch.',
    quiz: [
      { q: '填空：Das Fahrrad gehört ___ Kind. (das Kind)', options: ['das', 'dem', 'den', 'des'], answer: 1, explain: 'gehören（属于）支配第三格，das Kind → dem Kind。' },
      { q: '填空：Ich helfe ___ Freunden. (die Freunde 复)', options: ['die', 'den', 'der', 'dem'], answer: 1, explain: '复数第三格用 den + 名词词尾 -n：den Freunden。' }
    ]
  },
  {
    id: 'g12', level: 'A2', category: '介词体系', title: '重要介词分类全览',
    enTitle: 'Prepositions by Case',
    summary: '德语介词必须连同其支配的“格”一起背诵：纯第三格、纯第四格、双向介词与时间介词。',
    explanation: [
      '纯第三格（Dativ）：mit（和/用）, nach（之后/去某地）, aus（从…出来）, zu（去某人/某处）, von（从…来/属于）, bei（在某人处/公司）, seit（自从）, gegenüber（对面）。',
      '纯第四格（Akkusativ）：durch（穿过）, für（为了/对于）, gegen（反对/大约）, ohne（没有）, um（围绕/在几点）, bis（直到）, entlang（沿着）。',
      '时间介词关键区分：um（几点）, am（星期/日期）, im（月份/季节）, in（几年后 / 一段时间后）, vor（…之前）, nach（…之后）, seit（自从…以来，持续到现在）。'
    ],
    formula: 'Dativ: mit nach aus zu von bei seit gegenüber  ｜  Akkusativ: durch für gegen ohne um bis',
    tables: [
      { title: '常见易混介词搭配', headers: ['介词', '支配格', '核心用法', '示例'], rows: [
        ['nach', 'D', '去城市/国家（无冠词）、时间“之后”', 'nach Berlin, nach dem Essen'],
        ['zu', 'D', '去人/机构/地点', 'zum Arzt, zur Universität'],
        ['bei', 'D', '在某人处、在某公司工作', 'bei Siemens arbeiten'],
        ['seit', 'D', '自从（持续至今，常配现在时）', 'Seit drei Jahren lerne ich Deutsch.'],
        ['vor', 'D / A', '时间之前（D）/ 空间之前（静D动A）', 'vor dem Unterricht'],
        ['für', 'A', '为了/持续多久', 'für zwei Wochen']
      ]}
    ],
    examples: [
      { de: 'Seit einem Jahr wohne ich in Hangzhou.', zh: '我住在杭州已经一年了。', en: 'I have been living in Hangzhou for a year.' },
      { de: 'Nach dem Frühstück fahre ich mit dem Fahrrad zur Arbeit.', zh: '早饭后我骑自行车去上班。', en: 'After breakfast I ride my bike to work.' },
      { de: 'Ohne meinen Ausweis kann ich nicht einchecken.', zh: '没带证件我不能办理值机。', en: 'Without my ID I cannot check in.' }
    ],
    pitfalls: '“去某国/城市”用 nach（nach Deutschland），但“去有冠词国家”用 in + A（in die Schweiz, in die USA）；“在世/在某人处”用 bei，不用 an/zu。',
    quiz: [
      { q: '填空：___ wann lernst du Deutsch? — Seit zwei Monaten.', options: ['Vor', 'Seit', 'Für', 'In'], answer: 1, explain: '从过去持续到现在用 seit + Dativ。' },
      { q: '填空：Ich fahre ___ Deutschland.', options: ['nach', 'in', 'zu', 'bei'], answer: 0, explain: '中性国名 Deutschland 前不加冠词，去某地用 nach Deutschland。' }
    ]
  },
  {
    id: 'g13', level: 'A2', category: '动词结构', title: '反身动词与反身代词',
    enTitle: 'Reflexive Verbs & Pronouns',
    summary: '当动作的执行者与承受者为同一人时使用反身代词 mich/dich/sich/uns/euch/sich。',
    explanation: [
      '反身代词表：ich→mich, du→dich, er/sie/es→sich, wir→uns, ihr→euch, sie/Sie→sich。',
      '真反身动词必须带 sich：sich freuen（高兴）, sich erholen（休息恢复）, sich beeilen（赶快）, sich erinnern（想起）。',
      '假反身动词（既可及物也可反身）在第三格常出现，例如 Ich wasche mich（洗自己，四格）vs Ich wasche mir die Hände（洗手，mir 是利益第三格）。'
    ],
    formula: '主语 + 变位反身动词 + 反身代词（通常紧随变位动词）',
    tables: [
      { title: '反身代词一览', headers: ['人称', '第四格 (Akk)', '第三格 (Dat)', '例句'], rows: [
        ['ich', 'mich', 'mir', 'Ich freue mich. / Ich kaufe mir ein Buch.'],
        ['du', 'dich', 'dir', 'Beeil dich!'],
        ['er/sie/es', 'sich', 'sich', 'Er wäscht sich.'],
        ['wir', 'uns', 'uns', 'Wir treffen uns um 8 Uhr.'],
        ['ihr', 'euch', 'euch', 'Habt ihr euch gut erholt?'],
        ['sie/Sie', 'sich', 'sich', 'Sie interessieren sich für Kunst.']
      ]}
    ],
    examples: [
      { de: 'Ich freue mich auf das Wochenende.', zh: '我期待周末。', en: 'I am looking forward to the weekend.' },
      { de: 'Wir treffen uns vor dem Bahnhof.', zh: '我们在火车站前碰面。', en: 'We meet in front of the station.' },
      { de: 'Putzt du dir die Zähne?', zh: '你在刷牙吗？（第三格反身）', en: 'Are you brushing your teeth?' }
    ],
    pitfalls: '介词的固定搭配有时带反身代词在句尾介词前：Ich interessiere mich für Musik（sich interessieren für + A）。',
    quiz: [
      { q: '填空：Wir beeilen ___ , sonst verpassen wir den Zug.', options: ['uns', 'mich', 'sich', 'euch'], answer: 0, explain: 'wir 的反身代词是 uns。' },
      { q: '填空：Interessierst du ___ für Geschichte?', options: ['mich', 'dich', 'dir', 'sich'], answer: 1, explain: 'sich interessieren für 的反身代词随主语 du 变为 dich。' }
    ]
  },
  {
    id: 'g14', level: 'A2', category: '复合句', title: '并列连词与基础从句（weil / dass）',
    enTitle: 'Coordinating Conjunctions & Basic Subordinate Clauses',
    summary: '并列连词（und, aber, oder, denn, sondern）不改变语序；从属连词（weil, dass, wenn）把变位动词赶到句尾。',
    explanation: [
      '零位并列连词：und（和）, aber（但是）, oder（或者）, denn（因为）, sondern（而是，常与 nicht...sondern 连用）— 它们不占句子成分，后面保持常规主谓序。',
      '从句连词（Subjunktionen）：weil（因为）, dass（引导宾语/主语从句）, wenn（如果/每当）, ob（是否）, damit（以便）, bevor（在…之前）— 它们把变位动词推到从句末尾，形成 Nebensatz（尾位动词）。',
      '从句可放主句前或后：若放主句前，整个从句算“第一位”，主句变位动词必须紧接其后（倒装）：Weil ich müde bin, gehe ich früh ins Bett.'
    ],
    formula: '主句 + , + [从属连词 + ... + 变位动词]   ｜   [从属连词 + ... + V], + 变位动词 + 主语...',
    tables: [
      { title: '为什么 vs 因为 + 语序对比', headers: ['连接词', '类型', '语序', '例句'], rows: [
        ['denn', '并列（零位）', '主 + V + 主谓正常', 'Ich bleibe zu Hause, denn ich bin krank.'],
        ['weil', '从属（尾位）', '从 + 主语 + ... + V', 'Ich bleibe zu Hause, weil ich krank bin.'],
        ['deshalb', '连接副词（倒装）', '主句；deshalb + V + 主', 'Ich bin krank, deshalb bleibe ich zu Hause.']
      ]}
    ],
    examples: [
      { de: 'Ich lerne Deutsch, weil ich in Deutschland studieren möchte.', zh: '我学德语，因为我想去德国留学。', en: 'I am learning German because I want to study in Germany.' },
      { de: 'Er sagt, dass er morgen keine Zeit hat.', zh: '他说他明天没空。', en: 'He says that he has no time tomorrow.' },
      { de: 'Ich möchte keinen Tee, sondern einen Kaffee.', zh: '我不要茶，而是要一杯咖啡。', en: 'I don’t want tea, but rather a coffee.' }
    ],
    pitfalls: '在 weil 从句中绝对不能把变位动词放前面；而 denn 虽然意思同 weil，后面必须正常语序。',
    quiz: [
      { q: '选择正确从句：Ich komme nicht, weil ___.', options: ['ich habe keine Zeit', 'ich keine Zeit habe', 'habe ich keine Zeit', 'keine Zeit ich habe'], answer: 1, explain: 'weil 是从属连词，变位动词 habe 放句尾。' },
      { q: '填空：Er bleibt zu Hause, ___ er ist müde.', options: ['weil', 'denn', 'dass', 'wenn'], answer: 1, explain: '后半句是正常主谓语序（er ist），只能用零位并列连词 denn。' }
    ]
  },
  {
    id: 'g15', level: 'A2', category: '修饰与比较', title: '形容词比较级与最高级',
    enTitle: 'Comparative and Superlative',
    summary: '比较级加 -er，最高级用 am + -sten 或定冠词 + -ste；少数高频词有变元音。',
    explanation: [
      '原级：so ... wie（和…一样）；比较级：-er + als（比…更…）；最高级：am + -sten（作表语/状语）或 der/die/das + -ste + 名词（作定语）。',
      '单音节常用形容词常变元音：alt → älter → am ältesten；groß → größer → am größten；jung → jünger → am jüngsten；gut → besser → am besten；viel → mehr → am meisten；gern → lieber → am liebsten。'
    ],
    formula: '比较级: Adj-er + als  ｜  最高级: am Adj-sten / der/die/das Adj-ste',
    tables: [
      { title: '常见比较级/最高级变化', headers: ['原级', '比较级', '最高级', '中文'], rows: [
        ['klein', 'kleiner', 'am kleinsten', '小'],
        ['alt', 'älter', 'am ältesten', '老/旧'],
        ['groß', 'größer', 'am größten', '大'],
        ['gut', 'besser', 'am besten', '好'],
        ['viel', 'mehr', 'am meisten', '多'],
        ['gern', 'lieber', 'am liebsten', '乐意']
      ]}
    ],
    examples: [
      { de: 'Berlin ist größer als Hamburg.', zh: '柏林比汉堡大。', en: 'Berlin is larger than Hamburg.' },
      { de: 'Ich trinke lieber Tee als Kaffee.', zh: '比起咖啡，我更愿意喝茶。', en: 'I prefer drinking tea to coffee.' },
      { de: 'Das ist der höchste Berg in Deutschland.', zh: '这是德国最高的山。', en: 'That is the highest mountain in Germany.' }
    ],
    pitfalls: '比较级的“比”是 als，不是英语的 than；表示等同用 so ... wie，切勿用 als。',
    quiz: [
      { q: '填空：Mein Bruder ist zwei Jahre ___ als ich.', options: ['groß', 'größer', 'am größten', 'mehr groß'], answer: 1, explain: '有 als 就需要比较级 größer。' },
      { q: '填空：Sie spricht ___ Englisch als ich.（好）', options: ['gut', 'besser', 'am besten', 'mehr gut'], answer: 1, explain: 'gut 的比较级是不规则形式 besser。' }
    ]
  },

  /* ----------------------------- B1 ----------------------------- */
  {
    id: 'g16', level: 'B1', category: '修饰与变格', title: '形容词词尾变化（弱/混合/强变化）',
    enTitle: 'Adjective Declension',
    summary: '形容词作定语必须带词尾以标明名词的性、数、格；掌握 5 个词尾（-e, -en, -er, -es, -em）及三类变化。',
    explanation: [
      '弱变化（定冠词后）：除了阳性/中性第一格（-e）和阴性/中性第四格（-e），其余全是 -en。',
      '混合变化（不定冠词/kein/物主冠词后）：第一格阳/中为 -er/-es，阴/复为 -e，其余用 -e 或 -en。',
      '强变化（零冠词）：形容词必须自己携带冠词的信息——阳 -er、中 -es、阴 -e、复 -e，第三格阳/中 -em，第四格阳 -en。',
      '规律总结：复数及 Dativ 几乎永远 -en；记住定冠词词尾（der=er, das=es, die=e, dem=em, den=en）就能推导 95% 的词尾。'
    ],
    formula: '定冠词后: -e 或 -en  ｜  不定/物主后: -er/-es/-e/-en  ｜  零冠词: 带冠词词尾 (-er/-es/-e/-em/-en)',
    tables: [
      { title: '形容词词尾总表（gut）', headers: ['格/性', '定冠词后（弱）', '不定冠词后（混合）', '零冠词（强）'], rows: [
        ['N 阳性', 'der gute Mann', 'ein guter Mann', 'guter Mann'],
        ['N 阴性', 'die gute Frau', 'eine gute Frau', 'gute Frau'],
        ['N 中性', 'das gute Kind', 'ein gutes Kind', 'gutes Kind'],
        ['N 复数', 'die guten Kinder', 'keine guten Kinder', 'gute Kinder'],
        ['A 阳性', 'den guten Mann', 'einen guten Mann', 'guten Mann'],
        ['D 阳性', 'dem guten Mann', 'einem guten Mann', 'gutem Mann'],
        ['D 阴性', 'der guten Frau', 'einer guten Frau', 'guter Frau'],
        ['D 复数', 'den guten Kindern', 'keinen guten Kindern', 'guten Kindern']
      ]}
    ],
    examples: [
      { de: 'Eine gute Freundin hat mir ein tolles Buch empfohlen.', zh: '一位好朋友给我推荐了一本很棒的书。', en: 'A good friend recommended a great book to me.' },
      { de: 'Mit kaltem Wasser wäscht er sich das Gesicht.', zh: '他用冷水洗脸。', en: 'He washes his face with cold water.' },
      { de: 'Die neuen Studenten wohnen in einem modernen Gebäude.', zh: '新生们住在一座现代化的楼里。', en: 'The new students live in a modern building.' }
    ],
    pitfalls: '死记硬背表不如掌握规律：只要冠词已经充分标明格和性（如 dem, der, den+en, 复数 die），形容词就偷懒用 -en（或 -e）。',
    quiz: [
      { q: '填空：Ich trinke gern ___ Kaffee.（mit + 阳性）', options: ['starken', 'starker', 'starkem', 'starkes'], answer: 2, explain: 'mit 支配 Dativ，零冠词阳性第三格词尾 -em：mit starkem Kaffee。' },
      { q: '填空：Das ist ein ___ Wagen.（neu, 阳性第一格）', options: ['neue', 'neuen', 'neuer', 'neues'], answer: 2, explain: '不定冠词 ein 后阳性第一格混合变化为 -er：ein neuer Wagen。' }
    ]
  },
  {
    id: 'g17', level: 'B1', category: '复合句', title: '关系从句 Relativsatz',
    enTitle: 'Relative Clauses',
    summary: '用关系代词连接主句中的名词并作进一步说明，关系代词的性和数由先行词决定，格由从句中成分决定。',
    explanation: [
      '关系代词形式基本同定冠词：der/die/das/die，第三格 dem/der/dem/denen，第二格 dessen/deren/dessen/deren。',
      '关键两步：1) 性与数看先行词（das Buch → 中性单数）；2) 格看在从句里担任主语/宾语/介词宾语（Ich lese das Buch, das ich gestern gekauft habe. 此处 das 是 kaufen 的第四格宾语）。',
      '从句变位动词放句尾；介词可提前放在关系代词前：die Stadt, in der ich wohne（我居住的城市）。'
    ],
    formula: '先行词（性/数） , [介词 + 关系代词(格) + ... + 变位动词]',
    tables: [
      { title: '关系代词全表', headers: ['格', '阳性', '阴性', '中性', '复数'], rows: [
        ['Nominativ', 'der', 'die', 'das', 'die'],
        ['Akkusativ', 'den', 'die', 'das', 'die'],
        ['Dativ', 'dem', 'der', 'dem', 'denen'],
        ['Genitiv', 'dessen', 'deren', 'dessen', 'deren']
      ]}
    ],
    examples: [
      { de: 'Das ist der Mann, der neben mir wohnt.', zh: '这就是住在我旁边的那个男人。', en: 'That is the man who lives next to me.' },
      { de: 'Die Frau, der ich geholfen habe, ist meine Nachbarin.', zh: '我帮助过的那位女士是我的邻居。', en: 'The woman whom I helped is my neighbor.' },
      { de: 'Die Stadt, in der ich studiert habe, liegt am Rhein.', zh: '我读过书的城市位于莱茵河畔。', en: 'The city where I studied is on the Rhine.' }
    ],
    pitfalls: '复数第三格关系代词是 denen（不是 den）；第二格是 dessen/deren，不随格变而加 -s 在名词后。',
    quiz: [
      { q: '填空：Das Buch, ___ ich dir empfohlen habe, ist spannend.', options: ['der', 'die', 'das', 'dem'], answer: 2, explain: '先行词 das Buch 中性，在从句中作 empfehlen 的第四格宾语 → das。' },
      { q: '填空：Die Leute, mit ___ ich gesprochen habe, waren sehr freundlich.', options: ['die', 'denen', 'der', 'das'], answer: 1, explain: '复数第三格关系代词为 denen：mit denen。' }
    ]
  },
  {
    id: 'g18', level: 'B1', category: '语态', title: '被动语态 Passiv',
    enTitle: 'Passive Voice (Vorgangspassiv & Zustandspassiv)',
    summary: '强调动作本身而非执行者：werden + Partizip II；执行者用 von + D（人）或 durch + A（媒介）。',
    explanation: [
      '过程被动（Vorgangspassiv）：werden（变位） + 第二分词（句尾）。各时态：现在时 wird gemacht；过去时 wurde gemacht；完成时 ist gemacht worden；情态动词被动 muss gemacht werden。',
      '状态被动（Zustandspassiv）：sein + 第二分词，表示动作完成后的结果状态：Die Tür ist geschlossen（门关着，状态）对比 Die Tür wird geschlossen（门正在被关上，过程）。',
      '英语专业提示：德语被动不能像英语那样加 by + 人；人用 von，无执行者时德语更爱用 man 或反身中动结构。'
    ],
    formula: 'Vorgangspassiv: werden + Partizip II  ｜  Zustandspassiv: sein + Partizip II',
    tables: [
      { title: '被动语态时态表（bauen 建造）', headers: ['时态', '主动', '被动', '中文'], rows: [
        ['现在时', 'Man baut das Haus.', 'Das Haus wird gebaut.', '房子正在被建造'],
        ['过去时', 'Man baute das Haus.', 'Das Haus wurde gebaut.', '房子当时被建造'],
        ['现在完成时', 'Man hat das Haus gebaut.', 'Das Haus ist gebaut worden.', '房子已经被建造'],
        ['情态动词', 'Man muss das Haus bauen.', 'Das Haus muss gebaut werden.', '房子必须被建造']
      ]}
    ],
    examples: [
      { de: 'In Deutschland wird viel Bier getrunken.', zh: '在德国人们喝很多啤酒。（被动强调）', en: 'A lot of beer is drunk in Germany.' },
      { de: 'Das Museum wurde 1830 eröffnet.', zh: '这座博物馆于 1830 年开放。', en: 'The museum was opened in 1830.' },
      { de: 'Das Fenster ist bereits geöffnet.', zh: '窗户已经开着。（状态被动）', en: 'The window is already open.' }
    ],
    pitfalls: '完成时的 worden 末尾没有 ge-（不是 geworden）；情态动词被动用 werden 原形放句尾。',
    quiz: [
      { q: '填空：Die Hausaufgaben müssen heute ___ werden.', options: ['gemacht', 'machen', 'macht', 'machte'], answer: 0, explain: '情态动词被动结构：müssen + Partizip II + werden。' },
      { q: '填空：Der Unfall ___ von einem Zeugen gemeldet.（过去时被动）', options: ['wird', 'wurde', 'ist', 'hat'], answer: 1, explain: '过去时过程被动：wurde + Partizip II（gemeldet）。' }
    ]
  },
  {
    id: 'g19', level: 'B1', category: '虚拟式', title: '第二虚拟式 Konjunktiv II',
    enTitle: 'Subjunctive II: Politeness, Wishes & Hypotheticals',
    summary: '用于表达非真实条件、愿望、以及非常礼貌的请求（hätte, wäre, könnte, würde）。',
    explanation: [
      '构成：würde + 不定式（最常见）；以及高频动词的独立形式：hätte（haben）, wäre（sein）, könnte（können）, müsste（müssen）, dürfte（dürfen）, sollte（sollen）, wollte（wollen）, käme（kommen）, ginge（gehen）, wüsste（wissen）。',
      '非真实条件句：Wenn ich mehr Zeit hätte, würde ich mehr reisen. / Wenn ich reich wäre, ...（主从句都用虚拟式 II）。',
      '礼貌表达是 A2/B1 口语测试加分项：Könnten Sie mir bitte helfen? Ich hätte eine Frage. Wäre es möglich, ...?'
    ],
    formula: 'würde + Infinitiv  ｜  hätte / wäre / könnte / müsste + ...',
    tables: [
      { title: '直陈式 vs 第二虚拟式高频对比', headers: ['动词', '直陈式（present）', '第二虚拟式（KII）', '礼貌/非真实例句'], rows: [
        ['haben', 'ich habe', 'ich hätte', 'Ich hätte eine Frage.'],
        ['sein', 'ich bin', 'ich wäre', 'Wäre es Ihnen recht?'],
        ['können', 'ich kann', 'ich könnte', 'Könnten Sie das wiederholen?'],
        ['müssen', 'ich muss', 'ich müsste', 'Ich müsste eigentlich gehen.'],
        ['werden', 'ich werde', 'ich würde', 'Ich würde gern mitkommen.']
      ]}
    ],
    examples: [
      { de: 'Wenn ich in Berlin wohnen würde, wäre ich jeden Tag im Museum.', zh: '如果我住在柏林，我每天都会泡在博物馆里。', en: 'If I lived in Berlin, I would be in a museum every day.' },
      { de: 'Könnten Sie mir bitte den Weg zum Bahnhof zeigen?', zh: '您能告诉我怎么去火车站吗？', en: 'Could you please show me the way to the train station?' },
      { de: 'An deiner Stelle würde ich das Angebot annehmen.', zh: '如果我是你，我会接受这个提议。', en: 'If I were you, I would accept the offer.' }
    ],
    pitfalls: '英语专业注意：德语非真实条件句主从句通常均需虚拟式 II（不像英语只变过去时；If I were... I would...）。',
    quiz: [
      { q: '最礼貌的表达是：', options: ['Geben Sie mir das Buch!', 'Geben Sie mir bitte das Buch.', 'Könnten Sie mir bitte das Buch geben?', 'Ich will das Buch.'], answer: 2, explain: 'Könnten Sie... 使用第二虚拟式，是德语口语中最得体的礼貌请求。' },
      { q: '填空：Wenn ich Zeit ___, käme ich mit.', options: ['habe', 'hätte', 'hatte', 'haben'], answer: 1, explain: '非真实假设条件用第二虚拟式 hätte。' }
    ]
  },
  {
    id: 'g20', level: 'B1', category: '动词配价', title: '介词宾语动词与代词副词 (da(r)- / wo(r)-)',
    enTitle: 'Verbs with Prepositions & Pronominal Adverbs',
    summary: '德语大量动词固定搭配介词+格（如 warten auf + A）；指代事物用 da(r)+介词，提问用 wo(r)+介词。',
    explanation: [
      '必须整块记忆动词+介词+格：warten auf + A（等待）, denken an + A（想起）, sich freuen auf + A（期待未来）, sich freuen über + A（对已发生的事高兴）, sich interessieren für + A（感兴趣）, abhängen von + D（取决于）, teilnehmen an + D（参加）。',
      '若宾语是“事物”，用 da/dar + 介词指代（ dafür, darauf, daran, davon, damit）；若是“人”，直接用人称代词（介词 + 代词：auf ihn, von ihr）。',
      '提问时：事物用 wo(r)+介词（Worauf wartest du? — Auf den Bus.）；人用 介词 + wen/wem（Auf wen wartest du? — Auf meinen Freund.）。'
    ],
    formula: '事物: da(r)+介词 (darauf, dafür)  ｜  提问事物: wo(r)+介词 (worauf, wofür)',
    tables: [
      { title: 'B1 高频介词动词搭配', headers: ['动词 + 介词 + 格', '含义', '例句'], rows: [
        ['warten auf + A', '等待…', 'Ich warte auf den Zug.'],
        ['sich freuen auf + A', '期待（将来）', 'Ich freue mich auf die Ferien.'],
        ['sich freuen über + A', '因…而高兴（已发生）', 'Wir freuen uns über dein Geschenk.'],
        ['abhängen von + D', '取决于…', 'Das hängt vom Wetter ab.'],
        ['teilnehmen an + D', '参加…', 'Ich nehme an dem Seminar teil.'],
        ['denken an + A', '想起…', 'Ich denke oft an meine Heimat.']
      ]}
    ],
    examples: [
      { de: 'Worauf wartest du? — Ich warte auf meinen Freund.', zh: '你在等什么？——我在等我的朋友。', en: 'What are you waiting for? — I am waiting for my friend.' },
      { de: 'Ich freue mich sehr über Ihre Hilfe.', zh: '非常感谢您的帮助。（对收到的事物高兴）', en: 'I am very happy about your help.' },
      { de: 'Ob wir wandern gehen, hängt vom Wetter ab.', zh: '我们去不去徒步取决于天气。', en: 'Whether we go hiking depends on the weather.' }
    ],
    pitfalls: 'sich freuen auf（期待未来）vs sich freuen über（对已发生的事情高兴）是口语与写作考试常见辨析题。',
    quiz: [
      { q: '填空：Ich freue mich schon ___ das Wochenende!', options: ['über', 'auf', 'an', 'für'], answer: 1, explain: '期待未来的事情用 sich freuen auf + A。' },
      { q: '填空：___ hängt deine Entscheidung ab?', options: ['Von wem', 'Wovon', 'Woran', 'Auf was'], answer: 1, explain: 'abhängen von + D 对事物提问用 Wovon（wo + von）。' }
    ]
  },
  {
    id: 'g21', level: 'B1', category: '格与连接', title: '第二格 Genitiv 与连接副词',
    enTitle: 'Genitive Case & Conjunctive Adverbs',
    summary: '第二格表达所属关系（阳/中 -s/-es，阴/复无词尾）；连接副词（deshalb, trotzdem, außerdem）强制引发主句倒装。',
    explanation: [
      '第二格定冠词：des（阳/中）、der（阴/复），名词：阳性/中性加 -es 或 -s（das Buch des Studenten, das Auto meines Vaters）。',
      '第二格介词：wegen（因为）, trotz（尽管）, während（在…期间，也作连词）, innerhalb（在…内部）, außerhalb（在…外部）, dank（多亏）。',
      '连接副词如 deshalb/deswegen（因此）、trotzdem（尽管如此）、außerdem（此外）、zuerst/danach（首先/然后）、sonst（否则）本身占句子第一位，后面变位动词第二位、主语第三位。'
    ],
    formula: 'Genitiv: des (+s/-es) / der  ｜  连接副词 + V(第二位) + 主语 + ...',
    tables: [
      { title: '第二格冠词与词尾', headers: ['性别', '定冠词', '不定/物主', '名词词尾', '示例'], rows: [
        ['阳性', 'des', 'eines / meines', '+(e)s', 'die Tasche des Lehrers'],
        ['阴性', 'der', 'einer / meiner', '无', 'das Buch meiner Schwester'],
        ['中性', 'des', 'eines / meines', '+(e)s', 'das Dach des Hauses'],
        ['复数', 'der', 'keiner / meiner', '无', 'die Meinung der Studenten']
      ]}
    ],
    examples: [
      { de: 'Wegen des schlechten Wetters bleiben wir zu Hause.', zh: '由于天气不好，我们留在家里。', en: 'Because of the bad weather, we are staying home.' },
      { de: 'Trotz der Kälte schwimmen sie im See.', zh: '尽管很冷，他们还是在湖里游泳。', en: 'Despite the cold, they swim in the lake.' },
      { de: 'Das Wetter war schlecht, deshalb haben wir das Picknick abgesagt.', zh: '天气不好，因此我们取消了野餐。', en: 'The weather was bad, therefore we cancelled the picnic.' }
    ],
    pitfalls: 'deshalb 后面必须动词在主语前（deshalb haben wir...），不能像英语 therefore 接正常语序。',
    quiz: [
      { q: '填空：Das ist das Auto ___ Bruders.', options: ['mein', 'meines', 'meinem', 'meinen'], answer: 1, explain: '阳性/中性第二格用 meines + 名词词尾 -s：meines Bruders。' },
      { q: '选择正确语序：es / regnet / deshalb / bleiben wir zu Hause.', options: ['Es regnet, deshalb bleiben wir zu Hause.', 'Es regnet, deshalb wir bleiben zu Hause.', 'Es regnet, deshalb zu Hause wir bleiben.', 'Es regnet, bleiben deshalb wir zu Hause.'], answer: 0, explain: 'deshalb 占第一位，变位动词 bleiben 必须在第二位。' }
    ]
  },

  /* ----------------------------- B2 ----------------------------- */
  {
    id: 'g22', level: 'B2', category: '学术语法', title: '分词作定语与扩展定语',
    enTitle: 'Participles as Attributes & Extended Attributes',
    summary: 'Partizip I（-end，主动/进行）与 Partizip II（-t/-en，被动/完成）可像形容词一样带词尾修饰名词，是阅读长篇学术/新闻德语的核心难关。',
    explanation: [
      '第一分词（Partizip I）= 不定式 + d：lachen → lachend（正在笑的、主动的）；der lachende Junge（正在笑的男孩）。',
      '第二分词（Partizip II）作定语：及物动词通常表被动完成（das geschriebene Buch 写好的书）；不及物已完动词表主动完成（der angekommene Zug 已到达的列车）。',
      '扩展定语（erweiterte Partizipialattribute）：介词短语/副词夹在定冠词和分词之间，翻译成中文要拆成从句：der [von allen Studenten mit Spannung] erwartete Besuch（所有学生翘首以盼的来访）。'
    ],
    formula: 'Partizip I: Infinitiv + d + 词尾（主动、进行）  ｜  Partizip II + 词尾（被动、完成）',
    tables: [
      { title: '分词定语语义对比', headers: ['形式', '主动/被动', '示例', '中文'], rows: [
        ['Partizip I', '主动 + 进行', 'die steigenden Preise', '不断上涨的物价'],
        ['Partizip II（及物）', '被动 + 完成', 'die gekauften Tickets', '买好的票'],
        ['Partizip II（不及物移位）', '主动 + 完成', 'der abgefahrene Zug', '已经开走的火车'],
        ['扩展定语', '从句压缩', 'die von der Regierung geplante Reform', '政府计划中的改革']
      ]}
    ],
    examples: [
      { de: 'Die ständig steigenden Lebenshaltungskosten belasten viele Familien.', zh: '持续攀升的生活成本让许多家庭不堪重负。', en: 'Constantly rising costs of living burden many families.' },
      { de: 'Der gestern aus Tokio angekommene Flug hat Verspätung.', zh: '昨天从东京抵达的航班延误了。', en: 'The flight that arrived from Tokyo yesterday is delayed.' },
      { de: 'Das in Fachkreisen viel diskutierte Gesetz tritt bald in Kraft.', zh: '这项在业内广受讨论的法律即将生效。', en: 'The law much discussed among experts will soon take effect.' }
    ],
    pitfalls: '阅读时遇到长名词短语，先找出核心名词，再向前剥离分词短语；写作时不要滥用嵌套扩展定语，1-2 层即可。',
    quiz: [
      { q: '“正在等待的乘客”对应哪个表达？', options: ['die gewarteten Passagiere', 'die wartenden Passagiere', 'die das Warten Passagiere', 'die zu wartende Passagiere'], answer: 1, explain: 'warten 是持续主动动作，修饰复数 Passagiere 用第一分词 wartenden。' },
      { q: '“Das gestern geschriebene Protokoll” 的含义是：', options: ['昨天正在写的会议记录', '昨天写好的会议记录', '要明天写的会议记录', '昨天写完会议记录的人'], answer: 1, explain: '及物动词 schreiben 的第二分词 written/geschrieben 表被动完成：昨天写好的会议记录。' }
    ]
  },
  {
    id: 'g23', level: 'B2', category: '语态', title: '被动态替代形式 Passiversatzformen',
    enTitle: 'Passive Alternatives',
    summary: '德语书面语与科技说明文常避免直接用 werden 被动，而改用 sich lassen、-bar/-lich 形容词、sein + zu 等结构。',
    explanation: [
      'sich lassen + Infinitiv = 可以被（被动态替代）：Das Problem lässt sich leicht lösen.（问题容易解决。）',
      'sein + zu + Infinitiv = 必须被/可以被：Die Aufgabe ist bis Freitag zu erledigen.（任务必须在周五前完成。）',
      '形容词后缀 -bar / -lich（-able / -ible）：erreichbar（可达到的）, lösbar（可解的）, verständlich（可理解的）, essbar（可食用的）。',
      '主动反身中动结构：Das Buch liest sich gut.（这本书读起来很顺畅。）；man + 主动句常用于口语。'
    ],
    formula: 'sich lassen + Inf  ｜  sein + zu + Inf  ｜  Nomen + -bar/-lich',
    tables: [
      { title: '主动 / 被动 / 替代形式等效转换', headers: ['形式', '例句', '语义倾向'], rows: [
        ['过程被动', 'Das Problem kann leicht gelöst werden.', '中性客观'],
        ['sich lassen', 'Das Problem lässt sich leicht lösen.', '简洁地道'],
        ['sein + zu', 'Das Problem ist leicht zu lösen.', '常含“有待/必须”'],
        ['-bar 形容词', 'Das Problem ist leicht lösbar.', '最凝练书面'],
        ['man 主动', 'Man kann das Problem leicht lösen.', '口语常用']
      ]}
    ],
    examples: [
      { de: 'Diese Frage lässt sich nicht in zwei Sätzen beantworten.', zh: '这个问题无法用两句话回答。', en: 'This question cannot be answered in two sentences.' },
      { de: 'Die Formulare sind vollständig und leserlich auszufüllen.', zh: '表格必须完整且清晰可读地填写。', en: 'The forms must be filled out completely and legibly.' },
      { de: 'Für Studenten ist der Eintritt häufig kostenlos, sodass das Museum gut erreichbar ist.', zh: '学生入场往往免费，因此博物馆很容易前往。', en: 'For students admission is often free, so the museum is easily reachable.' }
    ],
    pitfalls: 'sein + zu + Inf 隐含“必须/应当做”的情态含义，不能一律翻译为一般的“能被”。',
    quiz: [
      { q: '以下哪句等价于 “Man kann den Text leicht verstehen.”？', options: ['Der Text ist leicht zu verstehen.', 'Der Text hat leicht verstanden.', 'Der Text wird leicht versteht.', 'Den Text lässt leicht verstehen.'], answer: 0, explain: 'sein + zu + 不定式是替代 man kann ... werden 的经典 B2/C1 句型。' }
    ]
  },
  {
    id: 'g24', level: 'B2', category: '文体与构词', title: '名词化与构词法（Nominalisierung）',
    enTitle: 'Nominalization & Word Formation',
    summary: '把动词/形容词名词化是德语学术与新闻文体的标志：-ung, -heit/-keit, -ierung, -nis 等后缀及词性转换。',
    explanation: [
      '动词 → 名词：直接大写不定式（das Lesen, das Rauchen）；加后缀 -ung（entwickeln → die Entwicklung, entscheiden → die Entscheidung）；-ion/-tät/-nis（diskutieren → die Diskussion, abhängig → die Abhängigkeit）。',
      '形容词 → 名词：-heit/-keit（frei → die Freiheit, möglich → die Möglichkeit）；形容词直接大写（das Gute, der Deutsche）。',
      '动名词短语需搭配适当的介词或第二格：die Entwicklung neuer Technologien（新技术的发展）；die Teilnahme an dem Projekt（参加项目）。'
    ],
    formula: 'Verb + -ung (阴性 die)  ｜  Adj + -heit/-keit (阴性 die)  ｜  动词不定式直接作中性名词 das + Inf',
    tables: [
      { title: '常见学术写作名词化配对', headers: ['动词/形容词', '名词（带冠词）', '中文'], rows: [
        ['entscheiden', 'die Entscheidung', '决定'],
        ['entwickeln', 'die Entwicklung', '发展'],
        ['vergleichen', 'der Vergleich', '比较'],
        ['möglich', 'die Möglichkeit', '可能性'],
        ['abhängig', 'die Abhängigkeit', '依赖性'],
        ['lernen', 'das Lernen', '学习（过程）']
      ]}
    ],
    examples: [
      { de: 'Die zunehmende Digitalisierung verändert die Arbeitswelt grundlegend.', zh: '日益加深的数字化正在根本性地改变职场。', en: 'Increasing digitalization is fundamentally changing the world of work.' },
      { de: 'Die Teilnahme an der Konferenz setzt gute Deutschkenntnisse voraus.', zh: '参加会议需要良好的德语能力。', en: 'Participation in the conference requires good knowledge of German.' },
      { de: 'Die Verbesserung der Luftqualität ist eine dringende Aufgabe.', zh: '改善空气质量是一项紧迫任务。', en: 'Improving air quality is an urgent task.' }
    ],
    pitfalls: '德语习惯在否定名词化时用 nicht 放在定冠词后（die nicht rechtzeitige Lieferung），别漏掉把否定移到名词前。',
    quiz: [
      { q: '哪个名词是形容词 “möglich” 的正确名词化形式？', options: ['die Möglichung', 'die Möglichkeit', 'das Möglich', 'der Möglich'], answer: 1, explain: '形容词 + -keit 构成阴性名词 die Möglichkeit。' }
    ]
  },
  {
    id: 'g25', level: 'B2', category: '复合句', title: '复杂从句与逻辑关系连接词',
    enTitle: 'Advanced Subordinate Clauses & Discourse Connectors',
    summary: '掌握让步（obwohl）、目的（damit/um...zu）、方式（indem）、比例（je...desto）和结果（sodass）等逻辑连接。',
    explanation: [
      '让步：obwohl（虽然，尾位动词）；trotzdem（尽管如此，连接副词倒装）。',
      '目的：um ... zu + Inf（同主语）；damit + 从句（不同主语）：Ich lerne Deutsch, um in Deutschland zu studieren. / Ich spreche laut, damit alle mich verstehen.',
      '方式：indem（通过…方式）+ 尾位动词；ohne ... zu（不…就）。',
      '比例：je + 比较级 + 从句，desto + 比较级 + 倒装主句：Je mehr ich übe, desto besser spreche ich.',
      '时间从句相对时态：nachdem + 完成时（主句也常用完成/过去）；bevor + 现在/过去；während（在…同时）。'
    ],
    formula: '[Je + 比较级 + ...], [desto + 比较级 + V + 主语]  ｜  dadurch, dass / indem ...',
    tables: [
      { title: '逻辑连接词速查', headers: ['逻辑关系', '从属连词(尾位动词)', '连接副词(倒装)', '介词短语+格'], rows: [
        ['原因', 'weil, da', 'deshalb, daher', 'wegen + G / aufgrund + G'],
        ['让步', 'obwohl, obgleich', 'trotzdem, dennoch', 'trotz + G'],
        ['目的', 'damit / um...zu', '—', 'zu + D / zwecks + G'],
        ['条件', 'wenn, falls', 'sonst, andernfalls', 'bei + D / im Falle + G'],
        ['结果', 'sodass', 'folglich, also', 'infolgedessen + G']
      ]}
    ],
    examples: [
      { de: 'Je intensiver man eine Sprache nutzt, desto schneller vergisst man sie nicht.', zh: '一门语言用得越频繁，就越不容易忘记。', en: 'The more intensively one uses a language, the less quickly one forgets it.' },
      { de: 'Obwohl es stark regnete, besuchten wir das Freilichtmuseum.', zh: '尽管下着大雨，我们还是参观了露天博物馆。', en: 'Although it rained heavily, we visited the open-air museum.' },
      { de: 'Man fördert kritisches Denken, indem man offene Fragen stellt.', zh: '人们通过提出开放性问题来促进批判性思维。', en: 'One promotes critical thinking by asking open questions.' }
    ],
    pitfalls: 'je...desto 中：je 从句动词在句尾，desto 后必须“比较级+变位动词+主语”，不能写成 desto ich spreche besser。',
    quiz: [
      { q: '填空：___ ich mehr lese, desto größer wird mein Wortschatz.', options: ['Wenn', 'Je', 'Obwohl', 'Damit'], answer: 1, explain: '固定结构 je + 比较级 + 从句, desto + 比较级 + 倒装主句。' },
      { q: '“通过使用手机应用学习”用哪个连接词？', options: ['damit', 'indem', 'obwohl', 'bevor'], answer: 1, explain: 'indem 表示方式“通过…方式”。' }
    ]
  },
  {
    id: 'g26', level: 'B2', category: '虚拟式', title: '第一虚拟式 Konjunktiv I：间接引语',
    enTitle: 'Subjunctive I: Reported Speech',
    summary: '新闻报道与 TestDaF/学术阅读中用于客观转述他人言论，与说话者本人立场保持距离。',
    explanation: [
      'Konjunktiv I 构成：不定式词干 + 虚拟词尾：-e, -est, -e, -en, -et, -en（machen → er mache; sein → er sei; haben → er habe; werden → er werde; können → er könne）。',
      '第三人称单数时，若形式与直陈式一致（如大多数动词复数形式或 sie），则改用 Konjunktiv II（würde/könnte/wäre）以避免歧义。',
      '常见学术转述动词：behaupten（声称）, betonen（强调）, erklären（解释）, fordern（要求）, feststellen（指出）。'
    ],
    formula: '主语 + 转述动词 + , + 从句主语 + 动词(KI) + ...',
    tables: [
      { title: 'KI 高频形式表', headers: ['动词', 'ich', 'er/sie/es', 'sie(复)', '中文'], rows: [
        ['sein', 'sei', 'sei', 'seien', '是'],
        ['haben', 'habe', 'habe', 'hätten (KII替代)', '有'],
        ['werden', 'werde', 'werde', 'würden (KII替代)', '将'],
        ['können', 'könne', 'könne', 'könnten (KII替代)', '能够'],
        ['studieren', 'studiere', 'studiere', 'studieren', '学习']
      ]}
    ],
    examples: [
      { de: 'Der Experte betont, die Digitalisierung sei eine Chance für den Mittelstand.', zh: '专家强调，数字化对中小企业是一个机遇。', en: 'The expert emphasizes that digitalization is an opportunity for SMEs.' },
      { de: 'Die Polizei meldete, der Fahrer habe nicht angehalten.', zh: '警方通报说，司机没有停车。', en: 'The police reported that the driver did not stop.' },
      { de: 'Viele Forscher fordern, mehr in erneuerbare Energien zu investieren.', zh: '许多研究人员呼吁向可再生能源投入更多资金。', en: 'Many researchers demand more investment in renewable energies.' }
    ],
    pitfalls: '写作时如果分不清 KI 和 KII 的替代，记住：第三人称单数一律优先 KI；与直陈式同形时（如 haben 的 sie haben → KI auch haben）改用 KII（hätten）。',
    quiz: [
      { q: '间接引语：Er sagt, er ___ krank. (sein 的 Konjunktiv I)', options: ['ist', 'sei', 'wäre', 'seinen'], answer: 1, explain: 'sein 的第三人称单数第一虚拟式是 sei。' }
    ]
  },

  /* ----------------------------- C1 ----------------------------- */
  {
    id: 'g27', level: 'C1', category: '虚拟式', title: '第二虚拟式过去时与过去完成时',
    enTitle: 'Past & Pluperfect Subjunctive II',
    summary: '表达对过去未能实现的事件的遗憾、反事实假设与推测：hätte / wäre + Partizip II；情态动词用 hätte ... können。',
    explanation: [
      '构成：hätte / wäre + Partizip II（Ich hätte mehr lernen sollen. / Wenn ich das gewusst hätte, wäre ich früher gekommen.）。',
      '情态动词的替代形式：hätte + 不定式 + 情态动词原形（hätte machen müssen / können / sollen），不可写成 *hätte gemusst。',
      '反事实过去推测：Fast hätte ich den Bus verpasst.（我差点就错过公交了。）与对现在推测对比：Er müsste jetzt zu Hause sein.（他现在应该在家吧。）'
    ],
    formula: 'hätte / wäre + Partizip II  ｜  hätte + Inf + können/müssen/sollen/dürfen',
    tables: [
      { title: '过去时虚拟式 II 范例', headers: ['动词短语', 'KII 过去形式', '含义'], rows: [
        ['gehen', 'ich wäre gegangen', '我本会去（但没去）'],
        ['machen', 'ich hätte gemacht', '我本会做（但没做）'],
        ['können + helfen', 'ich hätte helfen können', '我本可以帮忙（但未能）'],
        ['müssen + warten', 'du hättest warten müssen', '你本必须等（但你没等）']
      ]}
    ],
    examples: [
      { de: 'Wenn wir früher losgefahren wären, hätten wir den Zug noch erreicht.', zh: '要是我们早点出发，本来还能赶上火车的。', en: 'If we had left earlier, we would still have caught the train.' },
      { de: 'Ohne deine Unterstützung hätte ich das Projekt nicht abschließen können.', zh: '没有你的支持，我本不可能完成这个项目。', en: 'Without your support, I would not have been able to finish the project.' }
    ],
    pitfalls: '注意 ohne + 名词 + hätte ... 的隐含反事实结构，是 TestDaF 写作高频亮点句。',
    quiz: [
      { q: '填空：Wenn ich das früher gewusst ___, wäre ich nicht gekommen.', options: ['habe', 'hatte', 'hätte', 'würde'], answer: 2, explain: '对过去事实的反事实假设，用 hätte + Partizip II（gewusst）。' }
    ]
  },
  {
    id: 'g28', level: 'C1', category: '学术语法', title: '分词结构作状语（Partizipialkonstruktionen）',
    enTitle: 'Participial Clauses as Adverbials',
    summary: '在正式学术与新闻德语中，用第一/第二分词短语代替 weil/wenn/nachdem 等状语从句，使句子高度压缩。',
    explanation: [
      '第一分词短语表主动、同时或原因/方式：Ausgehend von den neuesten Daten ...（从最新数据出发…）；Angesichts der Lage ...',
      '第二分词短语表被动或先发生：Gemessen an den Vorjahren stiegen die Umsätze deutlich.（与前几年相比，营业额显著上升。）',
      '常见固定表达：genauer betrachtet（仔细看）, streng genommen（严格来说）, davon abgesehen（撇开这不说）, vorausgesetzt, dass（以…为前提）。'
    ],
    formula: 'Partizip I / II (+ 宾语/状语) , + 主句  ≈  状语从句压缩',
    tables: [
      { title: '分词短语 ↔ 从句转换', headers: ['分词结构', '等值从句', '中文'], rows: [
        ['Von der Kritik unbeirrt, setzte sie ihre Arbeit fort.', 'Obwohl sie von der Kritik nicht beirrt wurde, ...', '不为批评所动'],
        ['Genauer betrachtet, ist das Ergebnis überzeugend.', 'Wenn man es genauer betrachtet, ...', '仔细来看'],
        ['Gestützt auf neue Studien, argumentiert der Autor...', 'Weil sich der Autor auf neue Studien stützt, ...', '基于新研究']
      ]}
    ],
    examples: [
      { de: 'Streng genommen erfüllt der Entwurf nicht alle Kriterien.', zh: '严格来说，这份草案并未满足所有标准。', en: 'Strictly speaking, the draft does not meet all criteria.' },
      { de: 'Gemessen an den Erwartungen fiel die Bilanz überraschend positiv aus.', zh: '与预期相比，业绩表现得出人意料地积极。', en: 'Measured against expectations, the balance turned out surprisingly positive.' }
    ],
    pitfalls: '分词短语的主语默认与主句主语一致（同主语原则），否则会造成悬垂修饰错误（DSH/TestDaF 写作扣分项）。',
    quiz: [
      { q: '以下哪个短语等价于 “Wenn man es streng bewertet”？', options: ['Streng bewertet', 'Streng bewertend sich', 'Zu streng bewerten', 'Streng bewerten'], answer: 0, explain: '“严格评价的话”用第二分词短语 Streng bewertet（固定表达也可以说 Streng genommen）。' }
    ]
  },
  {
    id: 'g29', level: 'C1', category: '词块与搭配', title: '功能动词结构 Funktionsverbgefüge (FVG)',
    enTitle: 'Functional Verb Structures',
    summary: '由一个语义虚化的名词（常为动词名词化）+ 功能性动词组成固定搭配，是 B2/C1 书面语与学术写作的标志性表达。',
    explanation: [
      '常见功能动词：bringen, nehmen, stellen, ziehen, ausüben, leisten, treffen, geraten, setzen, machen。',
      '典型搭配：in Betracht ziehen（考虑）, zur Verfügung stellen（提供）, in Anspruch nehmen（占用/使用）, Einfluss ausüben auf（施加影响于）, eine Entscheidung treffen（做决定）, in Kraft treten（生效）, zur Anwendung kommen（得到应用）。',
      '写作中适度使用 2-3 个 FVG 可显著提升学术正式度，但整篇堆砌会显得空洞，应搭配具体动词。'
    ],
    formula: 'FG-Nomen (Akk/Dat/Präp) + Funktionsverb',
    tables: [
      { title: '高频功能动词结构', headers: ['结构', '简单动词等价', '中文'], rows: [
        ['in Betracht ziehen', 'berücksichtigen / erwägen', '予以考虑'],
        ['zur Verfügung stellen', 'bereitstellen', '提供'],
        ['eine Rolle spielen', 'relevant sein', '起作用/扮演角色'],
        ['Kritik üben an + D', 'kritisieren', '批评'],
        ['in Kraft treten', 'gültig werden', '生效'],
        ['in Anspruch nehmen', 'beanspruchen / nutzen', '占用/享用']
      ]}
    ],
    examples: [
      { de: 'Bei der Planung sollte man auch ökologische Faktoren in Betracht ziehen.', zh: '规划时也应把生态因素纳入考虑。', en: 'When planning, one should also take ecological factors into consideration.' },
      { de: 'Die Hochschule stellt den Studierenden moderne Labore zur Verfügung.', zh: '高校向学生提供现代化实验室。', en: 'The university provides modern laboratories to students.' }
    ],
    pitfalls: '动名词搭配的介词和冠词常常固定不可随意替换（in Betracht ziehen 不能说 auf Betracht ziehen）。',
    quiz: [
      { q: '“考虑到所有风险”用哪个 FVG 最地道？', options: ['Alle Risiken in Betracht ziehen', 'Alle Risiken in Betracht nehmen', 'Alle Risiken zur Betracht bringen', 'Alle Risiken aus Betracht stellen'], answer: 0, explain: '固定搭配：etwas in Betracht ziehen（考虑某事）。' }
    ]
  },
  {
    id: 'g30', level: 'C1', category: '学术写作', title: '学术论证与名词化文体转换（Verbalstil ↔ Nominalstil）',
    enTitle: 'Academic Style: Nominal vs Verbal Style & Argumentation Connectives',
    summary: '面向 TestDaF、DSH 与德语专业八级写作：掌握从日常口语句升级为严谨学术表达体的句法转换与论证框架。',
    explanation: [
      '动词风格（Verbalstil）生动直接，适合书信/口语；名词风格（Nominalstil）紧凑客观，适合学术报告/议论文。',
      '转换技巧：把 dass/weil 状语从句压缩为介词 + 名词化短语（weil die Nachfrage steigt → wegen der steigenden Nachfrage；indem man Daten vergleicht → durch den Vergleich von Daten）。',
      '学术论证句干：Es lässt sich festhalten, dass...（可以总结道…）；Davon zu unterscheiden ist...（与此需区分的是…）；Ausgehend von ... lässt sich ableiten, dass...（基于…可推导…）；Folglich / Infolgedessen / Im Gegensatz dazu / Zwar ..., jedoch ...（虽然…然而…）。',
      '专八/TestDaF 图表描述高频词：ein deutlicher Anstieg（明显上升）, ein Rückgang um 10%（下降 10%）, im Vergleich zu（与…相比）, eine Zunahme verzeichnen（录得增长）。'
    ],
    formula: 'Verbal: Weil die Kosten steigen, ... → Nominal: Aufgrund steigender Kosten ...',
    tables: [
      { title: '口语表达 vs 学术书面表达转换', headers: ['口语/动词风格', '学术名词风格', '中文'], rows: [
        ['weil das Wetter schlecht ist', 'aufgrund des schlechten Wetters', '由于天气不佳'],
        ['wenn man die Zahlen vergleicht', 'im Vergleich der Zahlen', '对比数据后'],
        ['man muss etwas ändern', 'es besteht Änderungsbedarf', '存在变革需求'],
        ['etwas wird immer wichtiger', 'die zunehmende Bedeutung von ...', '…日益重要'],
        ['deshalb machen wir das', 'daraus ergibt sich die Notwendigkeit', '由此产生…的必要性']
      ]}
    ],
    examples: [
      { de: 'Aufgrund der zunehmenden Urbanisierung verschärft sich die Wohnungsknappheit in Großstädten.', zh: '由于城市化不断加剧，大城市的住房短缺问题日益严峻。', en: 'Due to increasing urbanization, the housing shortage in major cities is worsening.' },
      { de: 'Zwar bringt die Digitalisierung Effizienzgewinne, jedoch birgt sie auch soziale Herausforderungen.', zh: '数字化固然带来了效率提升，但也蕴含着社会挑战。', en: 'Admittedly, digitalization brings efficiency gains, yet it also entails social challenges.' },
      { de: 'Zusammenfassend lässt sich festhalten, dass lebenslanges Lernen an Bedeutung gewinnt.', zh: '总而言之可以指出，终身学习正变得愈发重要。', en: 'In summary, it can be stated that lifelong learning is gaining importance.' }
    ],
    pitfalls: '名词化过度会让句子晦涩难读（Nominalstil 滥用），建议每段至少有一句清晰有力的主谓句，其余做适度压缩。',
    quiz: [
      { q: '将 “Weil die Nachfrage steigt, erhöhen sich die Preise.” 升级为更学术的名词化表达：', options: ['Wegen steigender Nachfrage erhöhen sich die Preise.', 'Weil Nachfrage steigen tut, Preise hoch.', 'Die Nachfrage steigt und so Preise hoch.', 'Steigende Nachfrage weil Preise erhöhen.'], answer: 0, explain: 'weil + 动词 steigt 转换为 wegen + 名词化 steigender Nachfrage。' }
    ]
  }
];
