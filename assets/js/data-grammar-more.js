/* ==========================================================================
   Grammar Extra 2 · 15 个深度语法专题（g50–g64）
   涵盖不定式结构、间接问句、祈使句、情态小品词、比较结构、名词语法等
   ========================================================================== */
(function () {
  const EXTRA = [
    {
      id: 'g50', level: 'A2', category: '动词与不定式', title: '不定式结构：zu + Infinitiv 与 um ... zu',
      enTitle: 'Infinitive Clauses: zu + Infinitive & um ... zu',
      summary: '许多动词、形容词和名词后接 zu + 不定式；目的结构 um ... zu 要求主从句主语一致。',
      explanation: [
        '基本形式：动词原形前加 zu（可分动词 zu 夹在前缀与词干之间：aufzustehen, einzukaufen）。当动词带反身代词或宾语时一起放在 zu 不定式短语中：Ich versuche, Deutsch zu lernen / mich zu konzentrieren.',
        '常见搭配词：versuchen（尝试）、beginnen（开始）、aufhören（停止）、vergessen（忘记）、planen（计划）、vorhaben（打算）、scheinen（似乎）、schaffen（做到）；形容词 leicht/schwer/wichtig/möglich + zu；名词 die Zeit/die Lust/die Möglichkeit + zu。',
        'um ... zu + Infinitiv 表目的（同主语）：Ich lerne Deutsch, um in Deutschland zu studieren. 如果主从句主语不同，必须改用 damit + 从句：Ich spreche laut, damit alle mich verstehen.',
        'statt/anstatt ... zu 表“而不是做…”：Er ging spazieren, statt zu Hause zu bleiben. ohne ... zu 表“没有做…”：Sie ging weg, ohne sich zu verabschieden.',
        '语序：zu + Infinitiv 永远位于句尾，构成“框型结构”的右框：Ich habe vor, nächstes Jahr nach Deutschland zu gehen.'
      ],
      formula: '主句 + , + [宾语/状语] + zu + 动词原形  ｜  um ... zu + Inf  ｜  damit + 从句',
      tables: [
        { title: '带 zu 不定式的常见动词/形容词', headers: ['类型', '典型词', '例句'], rows: [
          ['动词', 'versuchen, planen, vorhaben, vergessen, aufhören', 'Ich versuche, mehr zu lesen.'],
          ['形容词', 'leicht, schwer, wichtig, möglich, interessant', 'Es ist wichtig, pünktlich zu sein.'],
          ['名词', 'die Zeit, die Lust, die Möglichkeit, der Wunsch', 'Ich habe keine Lust, heute auszugehen.'],
          ['固定结构', 'um ... zu, statt ... zu, ohne ... zu', 'Ich lerne Deutsch, um zu studieren.']
        ]}
      ],
      examples: [
        { de: 'Ich versuche, jeden Tag zwanzig Minuten Deutsch zu sprechen.', zh: '我尝试每天说二十分钟德语。', en: 'I try to speak German for twenty minutes every day.' },
        { de: 'Wir gehen früh los, um den Zug nicht zu verpassen.', zh: '我们早出发，以免错过火车。', en: 'We leave early so as not to miss the train.' },
        { de: 'Er verließ den Raum, ohne ein Wort zu sagen.', zh: '他一句话没说就离开了房间。', en: 'He left the room without saying a word.' }
      ],
      pitfalls: '可分动词的 zu 要插在中间：aufzustehen（不是 zu aufstehen）；不同主语目的不能用 um...zu 而必须用 damit + 从句。',
      quiz: [
        { q: '填空：Ich habe vor, nächstes Jahr nach Berlin ___.', options: ['gehen', 'zu gehen', 'gehe', 'gegangen'], answer: 1, explain: 'vorhaben 后接 zu + 不定式：zu gehen。' },
        { q: '填空：Ich lerne Deutsch, ___ in Deutschland zu studieren.', options: ['damit', 'um', 'dass', 'weil'], answer: 1, explain: '同主语目的用 um ... zu。' },
        { q: '填空：Er kommt zu spät, ___ sich zu entschuldigen.', options: ['um', 'ohne', 'damit', 'statt'], answer: 1, explain: '语义“没有道歉就迟到”或“未道歉”：ohne ... zu。' }
      ]
    },
    {
      id: 'g51', level: 'A2', category: '疑问与从句', title: '间接问句与 ob 从句',
      enTitle: 'Indirect Questions & ob-Clauses',
      summary: '把直接疑问句转为宾语从句时：是非疑问用 ob，W 疑问用原疑问词，变位动词移到句尾。',
      explanation: [
        '是非疑问句转间接引语：直接 Kommt er morgen? → 间接 Ich frage, ob er morgen kommt. ob（是否）引导从句，动词 kommt 置句尾。',
        'W 疑问句转间接引语：直接 Wo wohnt er? → 间接 Ich weiß nicht, wo er wohnt. 疑问词保留，动词置句尾。',
        '常用引导主句：Ich weiß nicht / Können Sie mir sagen / Ich möchte wissen / Es ist unklar / Ich frage mich，后接逗号和从句。',
        '间接问句也可作主语或介词宾语：Ob das stimmt, ist unklar. / Es hängt davon ab, ob wir Zeit haben.',
        '区分 ob（是否，引导从句）与 wenn（如果/每当，条件时间）以及 wenn 与 wann（何时，疑问词）。'
      ],
      formula: '主句 + , + ob + 主语 + ... + V  ｜  主句 + , + W-Wort + ... + V',
      tables: [
        { title: '直接问句 vs 间接问句', headers: ['类型', '直接问句', '间接问句'], rows: [
          ['是非疑问', 'Kommt er heute?', 'Ich weiß nicht, ob er heute kommt.'],
          ['W 疑问', 'Wo wohnst du?', 'Kannst du mir sagen, wo du wohnst?'],
          ['W 疑问（时间）', 'Wann beginnt der Kurs?', 'Weißt du, wann der Kurs beginnt?'],
          ['选择疑问', 'Trinkst du Tee oder Kaffee?', 'Er fragt, ob ich Tee oder Kaffee trinke.']
        ]}
      ],
      examples: [
        { de: 'Ich weiß nicht, ob das Wetter morgen schön wird.', zh: '我不知道明天天气会不会好。', en: 'I don’t know whether the weather will be nice tomorrow.' },
        { de: 'Könnten Sie mir sagen, wo ich die Fahrkarten kaufen kann?', zh: '您能告诉我在哪里买票吗？', en: 'Could you tell me where I can buy the tickets?' },
        { de: 'Es ist noch unklar, ob die Veranstaltung stattfindet.', zh: '活动是否举行尚未明确。', en: 'It is still unclear whether the event will take place.' }
      ],
      pitfalls: '间接问句末尾用句号而不是问号（除非主句本身是问句）；从句中变位动词一定放最后。wann（何时）与 wenn（如果/每当）拼写与用法切勿混淆。',
      quiz: [
        { q: '填空：Kannst du mir sagen, ___ der Zug abfährt?', options: ['ob', 'wann', 'wenn', 'dass'], answer: 1, explain: '询问“何时”用疑问词 wann。' },
        { q: '填空：Ich weiß nicht, ___ er heute kommt.', options: ['wann', 'wenn', 'ob', 'dass'], answer: 2, explain: '“是否”来用 ob。' }
      ]
    },
    {
      id: 'g52', level: 'A2', category: '句型与语气', title: '祈使句与礼貌请求（Imperativ）',
      enTitle: 'Imperative & Polite Requests',
      summary: '德语祈使句分 du / ihr / Sie 三套；正式场合用 Sie 形式并加 bitte 或第二虚拟式更礼貌。',
      explanation: [
        'du 祈使句：去掉词干 -st 和 du，多数动词直接词干（Komm! Geh! Mach!）；强变音动词在祈使句通常不变音（Sprich! Fahr! Nimm!）。词干以 -t/-d/-ig 结尾加 -e（Arbeite! Rede!）。可分动词前缀放句尾：Steh bitte auf! Mach das Fenster zu!',
        'ihr 祈使句：用动词现在时 ihr 形式去掉 -t（Kommt! Macht! Sprecht!）。',
        'Sie 祈使句：变位动词 + Sie（Komme Sie? 注意是 Kommen Sie! 动词原形 + Sie）：Kommen Sie bitte herein! Nehmen Sie Platz! 与前两句不同，Sie 形式必须保留代词 Sie。',
        '礼貌升级：加 bitte；用第二虚拟式情态动词 Könnten Sie / Würden Sie / Dürfte ich / Wäre es möglich, ...；用名词化短语如 Entschuldigung, ...。',
        '否定祈使：不要做某事用 Mach das nicht! / Bitte nicht rauchen!；建议用 Du solltest ... / An deiner Stelle würde ich ...。'
      ],
      formula: 'du: (词干)!  ｜  ihr: 动词-t!  ｜  Sie: 动词-Sie!  ｜  礼貌: Könnten Sie bitte ...?',
      tables: [
        { title: '祈使句三套形式（kommen / aufstehen / sprechen）', headers: ['对象', 'kommen', 'aufstehen（可分）', 'sprechen（变音）'], rows: [
          ['du', 'Komm!', 'Steh auf!', 'Sprich!'],
          ['ihr', 'Kommt!', 'Steht auf!', 'Sprecht!'],
          ['Sie', 'Kommen Sie!', 'Stehen Sie auf!', 'Sprechen Sie!'],
          ['礼貌句', 'Kommen Sie bitte!', 'Würden Sie bitte aufstehen?', 'Könnten Sie bitte sprechen?']
        ]}
      ],
      examples: [
        { de: 'Steh bitte auf und mach das Fenster zu.', zh: '请起床并把窗户关上。', en: 'Please get up and close the window.' },
        { de: 'Kommen Sie bitte herein und nehmen Sie Platz!', zh: '请进，请坐！', en: 'Please come in and take a seat!' },
        { de: 'Würden Sie mir bitte den Weg zum Bahnhof zeigen?', zh: '您能告诉我去火车站的路吗？', en: 'Would you please show me the way to the station?' }
      ],
      pitfalls: '可分动词祈使句别忘把前缀放句尾；sprechen/nahmen 等强变化动词 du 祈使句通常保留变音：Sprich! Nimm!；Sie 祈使句不能去掉 Sie。',
      quiz: [
        { q: '“请起床！”对 du 说：', options: ['Stehst du auf!', 'Steh bitte auf!', 'Aufstehen Sie!', 'Du steh auf!'], answer: 1, explain: 'du 祈使句用词干 Steh，可分前缀 auf 在句尾。' },
        { q: '最礼貌地请对方重复：', options: ['Wiederhol!', 'Wiederholen!', 'Könnten Sie das bitte wiederholen?', 'Sie wiederholen!'], answer: 2, explain: '第二虚拟式情态动词问句是最得体的礼貌请求。' }
      ]
    },
    {
      id: 'g53', level: 'B1', category: '语用与语气', title: '德语情态小品词：denn, doch, mal, ja, eigentlich',
      enTitle: 'Modal Particles: denn, doch, mal, ja, eigentlich',
      summary: '德语口语灵魂：小品词不改变句子命题，却决定语气、亲切度与说话者态度。中国学生常漏用导致“生硬”。',
      explanation: [
        'denn：用于是非疑问句缓和语气、表达好奇或关心：Wie geht es dir denn? / Warum kommst du denn nicht? 不是“因为”，只是让问题更自然。',
        'doch：表提醒、缓和或反驳：Komm doch mit!（来嘛！）/ Das weißt du doch.（你知道的呀。）/ Doch!（不，你没说对/就是！——反驳否定）。',
        'mal：软化祈使和请求，让指令不那么生硬：Komm mal her! / Schau mal! / Gib mir mal das Buch. 也表“顺便一下”。',
        'ja：表示双方已知或理所当然：Du weißt ja, dass ich keine Zeit habe. / Das ist ja schön!（表达轻微惊讶或确认）。',
        'eigentlich：表“其实/本来/顺便问一下”，常用于开启话题或委婉纠偏：Was wolltest du eigentlich sagen? / Eigentlich habe ich keine Zeit. 还有 halt（无奈地“只好”）、eben（就是那样）、wohl（大概吧）、schon（确实/已经）。'
      ],
      formula: '疑问 + denn?（关切）  ｜  祈使 + doch/mal（缓和）  ｜  陈述 + ja/doch（双方已知/提醒）',
      tables: [
        { title: '高频情态小品词语气功能', headers: ['小品词', '核心语气', '中性句 → 自然句'], rows: [
          ['denn', '关切/好奇（疑问句）', 'Wie geht es dir? → Wie geht es dir denn?'],
          ['doch', '提醒/建议/反驳', 'Komm mit! → Komm doch mit!'],
          ['mal', '轻松请求/尝试', 'Schau hier! → Schau mal hier!'],
          ['ja', '共同知晓/理所当然', 'Das weißt du. → Das weißt du ja.'],
          ['eigentlich', '其实/顺便问', 'Warum lernst du Deutsch? → Warum lernst du eigentlich Deutsch?'],
          ['wohl', '推测（大概）', 'Er ist krank. → Er ist wohl krank.']
        ]}
      ],
      examples: [
        { de: 'Wie geht es dir denn? Du siehst müde aus.', zh: '你怎么了？看起来很累。', en: 'How are you then? You look tired.' },
        { de: 'Komm doch mal vorbei, wenn du Zeit hast!', zh: '有空就来坐坐嘛！', en: 'Do drop by sometime when you have time!' },
        { de: 'Was wolltest du eigentlich sagen?', zh: '你其实想说什么？', en: 'What did you actually want to say?' }
      ],
      pitfalls: '小品词不可随意堆砌、也不重读；denn 放句首才是“因为”，句中/句末读轻声是疑问小品词；doch 单独回答否定问句时表“不/有”。',
      quiz: [
        { q: '哪句语气最自然、亲切？', options: ['Komm mit!', 'Komm doch mal mit!', 'Sie kommen mit.', 'Mitkommen!'], answer: 1, explain: 'doch + mal 软化祈使，使邀请亲切口语化。' },
        { q: '“你其实想说什么？”用哪个小品词最地道？', options: ['denn', 'doch', 'eigentlich', 'mal'], answer: 2, explain: 'eigentlich 表示“其实/本来”。' }
      ]
    },
    {
      id: 'g54', level: 'B1', category: '句型与比较', title: '比较结构进阶：immer + 比较级、je ... desto、so ... dass',
      enTitle: 'Advanced Comparison & Consequence Structures',
      summary: '除比较级原级外，掌握“越来越…”，“越…越…”以及结果从句 so...dass 的搭配。',
      explanation: [
        'immer + 比较级 = 越来越…：Es wird immer kälter. / Immer mehr Menschen arbeiten zu Hause. 也可用 zunehmend + 比较级（书面）。',
        'je + 比较级 + 从句，desto/umso + 比较级 + 倒装主句：Je mehr ich übe, desto besser spreche ich. 注意 je 从句尾位动词，desto 后比较级紧接变位动词再接主语。',
        'so + 形容词/副词 + dass 结果从句：Es war so kalt, dass wir nicht rausgingen. / Er sprach so schnell, dass ich ihn nicht verstand.',
        'nicht so ... wie（不如…那样）；so ... wie möglich（尽可能…）：Komm so früh wie möglich.；noch + 比较级（更…一些）：noch besser。',
        '比较级扩展修饰：viel / weit / bedeutend / erheblich / ein bisschen / etwas + 比较级；最高级作定语必须带定冠词变格：der höchste Berg, mit dem besten Freund。'
      ],
      formula: 'immer + 比较级  ｜  je + 比较级 + 从句, desto + 比较级 + V + 主语  ｜  so + Adj + dass',
      tables: [
        { title: '比较结构句型总结', headers: ['句型', '示例', '中文'], rows: [
          ['so ... wie', 'Er ist so groß wie sein Vater.', '和…一样'],
          ['nicht so ... wie', 'Das ist nicht so schwer, wie es aussieht.', '不如…那么'],
          ['比较级 + als', 'Sie ist älter als ich.', '比…更'],
          ['immer + 比较级', 'Die Preise werden immer höher.', '越来越'],
          ['je ... desto ...', 'Je länger ich lese, desto müder werde ich.', '越…越'],
          ['so ... dass', 'Er war so müde, dass er sofort einschlief.', '如此…以至于']
        ]}
      ],
      examples: [
        { de: 'Je intensiver man eine Sprache nutzt, desto weniger vergisst man.', zh: '一门语言用得越频繁，忘得越少。', en: 'The more intensively one uses a language, the less one forgets.' },
        { de: 'Es wird immer dunkler; wir sollten so schnell wie möglich nach Hause gehen.', zh: '天越来越黑，我们应该尽快回家。', en: 'It is getting darker and darker; we should go home as quickly as possible.' },
        { de: 'Der Vortrag war so kompliziert, dass viele Zuhörer den Faden verloren.', zh: '讲座太复杂，许多听众都跟丢了思路。', en: 'The lecture was so complicated that many listeners lost the thread.' }
      ],
      pitfalls: 'desto 后必须倒装（desto besser spreche ich，不是 desto ich spreche besser）；je 从句尾位动词；immer 后接比较级表示“越来越”。',
      quiz: [
        { q: '填空：___ mehr ich lese, desto größer wird mein Wortschatz.', options: ['Wenn', 'Je', 'Obwohl', 'Damit'], answer: 1, explain: 'je ... desto 固定结构。' },
        { q: '填空：Es war so dunkel, ___ wir nichts mehr sehen konnten.', options: ['weil', 'dass', 'obwohl', 'damit'], answer: 1, explain: 'so ... dass 结果从句。' }
      ]
    },
    {
      id: 'g55', level: 'B1', category: '名词体系', title: '名词后缀、连接成分与复合词重音',
      enTitle: 'Noun Affixes, Linking Elements & Compound Stress',
      summary: '掌握来自拉丁/希腊的学术名词后缀、复合词连接音 s/en/n/er 及重音规律，阅读长词不再慌。',
      explanation: [
        '抽象/学科后缀（多阴性）：-ung（Bildung, Entwicklung）, -heit/-keit（Freiheit, Möglichkeit）, -schaft（Gesellschaft, Wissenschaft）, -tion（Information, Situation）, -tät（Universität, Qualität）, -ik（Politik, Musik）, -ie（Energie, Philosophie）, -ur（Kultur, Natur）。',
        '职业与阳性后缀：-er/-ler/-ner（Lehrer, Sportler）, -ist（Journalist, Aktivist）, -ent/-ant（Student, Praktikant）, -eur（Friseur）, -or（Direktor）, -ismus（Realismus, Tourismus）。',
        '中性后缀：-chen/-lein（Mädchen, Büchlein）, -ment（Dokument, Medikament）, -um/-ium（Museum, Zentrum）, -nis（Ergebnis, Zeugnis）。',
        '复合词连接成分（Fugenlaute）：-s-（Arbeitsplatz, Lieblingsbuch）, -n-/-en-（Sonnenblume, Straßenbahn）, -er-（Kinderwagen）, -e-（Wohnungsschlüssel? 注意无连接音）。连接成分不改变语义但影响拼写。',
        '重音：复合词主重音一般在第一成分（ˈHausaufgabe, ˈGeburtstag），次重音在最后成分；外来复合词按来源重音。阅读时先找最右核心词判断词性与基本义，再从左逐段拆解修饰成分。'
      ],
      formula: '长词拆解：修饰语1 + 连接音 + 修饰语2 + 核心词（决定词性与性别）',
      tables: [
        { title: '常见后缀与词性/语义', headers: ['后缀', '词性/性别', '例词', '语义'], rows: [
          ['-ung', 'die（阴性）', 'Lösung, Bewerbung', '动作/结果名词'],
          ['-keit/-heit', 'die（阴性）', 'Möglichkeit, Freiheit', '性质/抽象'],
          ['-tion/-tät', 'die（阴性）', 'Information, Identität', '学术/抽象'],
          ['-chen/-lein', 'das（中性）', 'Büchlein, Mädchen', '小称'],
          ['-er/-ist', 'der（阳性）', 'Lehrer, Journalist', '人或工具'],
          ['-los/-bar/-reich', '形容词', 'arbeitslos, lösbar, erfolgreich', '无…/可…/富含…']
        ]}
      ],
      examples: [
        { de: 'Die Arbeitslosigkeit ist in ländlichen Regionen oft höher als in Großstädten.', zh: '农村地区的失业率往往高于大城市。', en: 'Unemployment is often higher in rural regions than in large cities.' },
        { de: 'Die Kinderwagenfabrik produziert seit hundert Jahren in derselben Stadt.', zh: '这家婴儿车工厂在同一座城市生产了一百年。', en: 'The pram factory has been producing in the same city for a hundred years.' },
        { de: 'Seine Argumentation ist nachvollziehbar und überzeugend.', zh: '他的论证可以理解且有说服力。', en: 'His argumentation is comprehensible and convincing.' }
      ],
      pitfalls: '复合词性别永远由最后一个词决定（die Tischdecke = die Decke）；-bar 形容词隐含被动“可以被…”；不要误把长词拆成不认识的两个词而忽略连接音。',
      quiz: [
        { q: '复合词 „die Umweltverschmutzung“ 的性别由哪部分决定？', options: ['die Umwelt', 'die Verschmutzung', '整体无性别', 'verschmutzen'], answer: 1, explain: '最右核心词 die Verschmutzung 决定词性为阴性。' },
        { q: '下列哪个词表示“可理解的”？', options: ['verstehend', 'verständlich', 'Verständnis', 'unverständig'], answer: 1, explain: 'verstehen → verständlich（可以理解的）。' }
      ]
    },
    {
      id: 'g56', level: 'B2', category: '动词体系', title: '反身动词深化与中间态表达',
      enTitle: 'Advanced Reflexive Verbs & Middle Voice',
      summary: '区分真假反身动词、第三格反身与相互反身；掌握反身表达被动/中动意义（sich verkaufen, sich lesen）。',
      explanation: [
        '真反身（必须带 sich）：sich erholen, sich beeilen, sich erinnern, sich entscheiden, sich verhalten, sich irren；假反身（可替换为其他宾语）：Ich wasche das Kind / Ich wasche mich.',
        '第三格反身（反身代词表利益/所属）：Ich wasche mir die Hände. / Ich kaufe mir ein Buch. / Sie putzt sich die Zähne. 注意身体部位/衣物不另用物主冠词，用定冠词。',
        '相互反身：Wir sehen uns oft（彼此）；Sie helfen sich gegenseitig. 加 gegenseitig 消除歧义。',
        '中动反身（表事物属性/被动意义）：Das Buch liest sich gut（读起来好）/ Das Material wäscht sich leicht（好洗）/ Die Tür öffnet sich automatisch。常与 lassen sich + Inf 互换：Das Buch lässt sich gut lesen.',
        '反身动词的介词搭配必须整块记：sich beschäftigen mit + D, sich erinnern an + A, sich bewerben um + A, sich entscheiden für + A, sich konzentrieren auf + A, sich ärgern über + A, sich interessieren für + A。'
      ],
      formula: '主 + V + 反身代词  ｜  中动：Das Buch liest sich gut.  ｜  第三格：Ich wasche mir die Hände.',
      tables: [
        { title: '反身代词与高频反身搭配', headers: ['搭配', '格', '例句'], rows: [
          ['sich freuen auf + A', 'A', 'Ich freue mich auf die Ferien.'],
          ['sich erinnern an + A', 'A', 'Er erinnert sich an seinen Lehrer.'],
          ['sich bewerben um + A', 'A', 'Sie bewirbt sich um eine Stelle.'],
          ['sich beschäftigen mit + D', 'D', 'Wir beschäftigen uns mit dem Thema.'],
          ['sich konzentrieren auf + A', 'A', 'Konzentriere dich auf die Aufgabe!'],
          ['sich waschen + D（身体部位）', 'D', 'Ich wasche mir die Hände.']
        ]}
      ],
      examples: [
        { de: 'Dieses Sachbuch liest sich trotz seines Umfangs erstaunlich flüssig.', zh: '这本非虚构书尽管很厚，读起来却出人意料地流畅。', en: 'This non-fiction book reads surprisingly fluently despite its length.' },
        { de: 'Sie bewirbt sich um ein Stipendium und konzentriert sich auf die Prüfung.', zh: '她申请奖学金并专注于考试。', en: 'She applies for a scholarship and concentrates on the exam.' },
        { de: 'Nach der Arbeit erhole ich mich am besten im Park.', zh: '下班后我在公园恢复得最好。', en: 'After work I recover best in the park.' }
      ],
      pitfalls: '不要用物主冠词说 *Ich wasche meine Hände（更地道是 mir die Hände）；中动反身不能随便改成被动（*Das Buch wird gut gelesen 侧重动作，不表属性）。',
      quiz: [
        { q: '“这本书读起来很流畅”最地道表达是：', options: ['Das Buch liest sich flüssig.', 'Das Buch liest flüssig.', 'Das Buch wird flüssig lesen.', 'Das Buch hat flüssig gelesen.'], answer: 0, explain: '中动反身：sich lesen 表事物属性。' },
        { q: '填空：Ich wasche ___ die Hände.', options: ['mich', 'mir', 'mein', 'meine'], answer: 1, explain: '第三格反身 mir + 定冠词 die Hände。' }
      ]
    },
    {
      id: 'g57', level: 'B2', category: '被动与替代', title: '中动态、无人称被动与被动替代扩展',
      enTitle: 'Middle Voice, Impersonal Passive & Passive Alternatives',
      summary: '德语常避免“死被动”：无人称被动（Es wird getanzt）、man 主动、sich lassen、-bar 形容词与 sein+zu 各有语用分工。',
      explanation: [
        '无人称被动（Subjektloses Passiv）：句首 Es 占位，实际无主语：Es wird getanzt / Gestern wurde viel diskutiert. 动作被突出，不出现行动者。',
        'man 主动句：Man spricht hier Deutsch. 语气中性，适合通知与说明；比被动更简洁。',
        'sich lassen + Infinitiv：Das Problem lässt sich lösen = Das Problem kann gelöst werden. 最地道书面替代。',
        '-bar/-lich 形容词：lösbar, machbar, erreichbar, verständlich；常与 sein 连用：Das Ziel ist erreichbar.',
        'sein + zu + Infinitiv：表“必须/应当被”或“可以被”：Die Formulare sind bis Freitag auszufüllen. 注意可分动词加 zu：auszufüllen, einzureichen.',
        '被动语用：被动适合学术/新闻突出过程与客观性；日常与通知更常用 man、sich lassen 或 sein+zu。'
      ],
      formula: 'Es wird + Partizip II（无人称）  ｜  sich lassen + Inf  ｜  sein + zu + Inf  ｜  Nomen + -bar',
      tables: [
        { title: '五种“解决问题”表达对比', headers: ['表达', '例句', '语用色彩'], rows: [
          ['过程被动', 'Das Problem kann gelöst werden.', '客观但稍长'],
          ['man 主动', 'Man kann das Problem lösen.', '口语/通知常用'],
          ['sich lassen', 'Das Problem lässt sich lösen.', '简洁地道书面'],
          ['sein + zu', 'Das Problem ist zu lösen.', '带“有待/必须”意味'],
          ['-bar 形容词', 'Das Problem ist lösbar.', '最凝练书面']
        ]}
      ],
      examples: [
        { de: 'Auf dem Fest wurde bis spät in die Nacht getanzt.', zh: '节庆上人们跳舞到深夜。（无人称被动）', en: 'At the festival people danced until late into the night.' },
        { de: 'Diese Aufgabe ist in Gruppenarbeit bis Montag zu erledigen.', zh: '这项任务必须在周一前小组完成。', en: 'This task must be completed in group work by Monday.' },
        { de: 'Die Ergebnisse lassen sich nur bedingt verallgemeinern.', zh: '这些结果只能在有限条件下推广。', en: 'The results can only be generalized to a limited extent.' }
      ],
      pitfalls: 'sein + zu + Inf 隐含“必须/有待”，别一律译成“可以被”；可分动词必须写成 auszufüllen 而不是 zu ausfüllen；无人称被动只能第三人称单数。',
      quiz: [
        { q: '“这里不能停车。”最简洁德语：', options: ['Hier wird nicht geparkt.', 'Hier ist nicht zu parken.', 'Hier lässt nicht parken.', 'Both A and B are fine'], answer: 3, explain: 'Hier wird nicht geparkt 与 Hier ist nicht zu parken 都正确表禁止/不得停车。' },
        { q: '填空：Das Formular ist vollständig ___.', options: ['ausfüllen', 'auszufüllen', 'ausgefüllt', 'ausfüllte'], answer: 1, explain: 'sein + zu + Inf，可分动词 zu 夹在中间：auszufüllen。' }
      ]
    },
    {
      id: 'g58', level: 'B2', category: '虚拟式扩展', title: '愿望句、非真实比较与含蓄让步（Konjunktiv II 扩展）',
      enTitle: 'Optative, Comparative & Concessive Subjunctive II',
      summary: '第二虚拟式还用于感叹/愿望（Wenn ich nur...）、非真实比较（als ob）与含蓄让步/礼貌建议。',
      explanation: [
        '愿望句（Optativ）：Wenn ich nur mehr Zeit hätte! / Hätte ich doch früher davon gewusst! 常以 wenn nur / doch 加强情感。',
        '非真实比较：Er tut so, als ob er es wüsste / als wüsste er es. 与事实相反或夸大。',
        '含蓄让步/委婉：Es wäre besser, wenn ... / An deiner Stelle würde ich ... / Ich würde sagen, dass ... / Könnten Sie eventuell ...?',
        '非真实结果：Er hätte das Chaos vermeiden können, ohne dass jemand eingegriffen hätte. / Fast hätte ich den Bus verpasst（差点…）。',
        '第二虚拟式替代形式：当 würde + Inf 与 würde 被动/将来冲突时优先用简单动词 KII（如 käme, gäbe, wüsste, fände, ließe）；高频独立形式要熟记。'
      ],
      formula: 'Wenn ich nur ... hätte/wäre!  ｜  Fast hätte ich ...  ｜  als ob / als + V(KII)',
      tables: [
        { title: '高频独立第二虚拟式', headers: ['不定式', 'KII 形式', '例句'], rows: [
          ['sein', 'wäre', 'Wenn ich reich wäre, ...'],
          ['haben', 'hätte', 'Ich hätte eine Frage.'],
          ['kommen', 'käme', 'Wenn er pünktlich käme, ...'],
          ['geben (es)', 'gäbe', 'Es gäbe genug Zeit.'],
          ['wissen', 'wüsste', 'Wenn ich das wüsste, ...'],
          ['finden', 'fände', 'Ich fände das gut.'],
          ['lassen', 'ließe', 'Das ließe sich ändern.']
        ]}
      ],
      examples: [
        { de: 'Wenn ich nur mehr Zeit für das Lesen hätte!', zh: '要是我有更多时间读书就好了！', en: 'If only I had more time for reading!' },
        { de: 'Fast hätte ich meine Fahrkarte zu Hause vergessen.', zh: '我差点把车票忘在家里。', en: 'I almost forgot my ticket at home.' },
        { de: 'Er redet, als wäre er selbst dabei gewesen.', zh: '他说得好像自己当时在场一样。', en: 'He talks as if he had been there himself.' }
      ],
      pitfalls: '非真实比较用虚拟式，真实比较用直陈式；Fast hätte ich ... 是固定“差点…”结构，不要写 *Fast habe ich... 表反事实。',
      quiz: [
        { q: '填空：Fast ___ ich den Zug verpasst.', options: ['habe', 'hätte', 'hatte', 'würde'], answer: 1, explain: 'Fast hätte ich ... 表示“差点就…”。' },
        { q: '填空：Er tut so, als ___ er alles.', options: ['weiß', 'wüsste', 'wusste', 'wissen'], answer: 1, explain: 'als ob/als + 第二虚拟式 wüsste。' }
      ]
    },
    {
      id: 'g59', level: 'B2', category: '学术语篇', title: '转述动词、信息来源标记与客观化表达',
      enTitle: 'Reporting Verbs & Hedging in Academic German',
      summary: '学术德语区别于口语的关键：用转述动词、信息来源标记与委婉限制语（Hedging）保持客观距离。',
      explanation: [
        '转述动词分类：中性（sagen, berichten, angeben）；肯定（betonen, hervorheben, feststellen）；讨论（diskutieren, erörtern, untersuchen）；要求/建议（fordern, empfehlen, vorschlagen, plädieren für）；质疑（bezweifeln, kritisieren, in Frage stellen）。',
        '信息来源：laut + D（据…）、nach Angaben von + D、laut einer Studie、dem Bericht zufolge、wie aus der Studie hervorgeht、in Bezug auf + A。',
        'Hedging 委婉限制语（降低武断感）：möglicherweise, vermutlich, offenbar, scheinbar, tendenziell, weitgehend, in der Regel, unter bestimmten Umständen, es lässt sich vermuten, dass ...；用 könnte/müsste 代替 ist。',
        '强调与转折：besonders hervorzuheben ist, dass...；entscheidend ist...；allerdings, jedoch, dennoch；im Gegensatz dazu；zwar ... aber。',
        '引用与指代：Autor/-in betont, dass ...；laut dem Autor/dem Text zufolge；bezogen auf + A（针对…）；in diesem Zusammenhang（在此背景下）；vor diesem Hintergrund。'
      ],
      formula: 'Autor betont / betont, dass...  ｜  Laut Studie ...  ｜  Es lässt sich vermuten, dass ...',
      tables: [
        { title: '学术表达功能句库', headers: ['功能', '功能动词/句型', '示例'], rows: [
          ['指出', 'feststellen, hervorheben', 'Die Studie stellt fest, dass ...'],
          ['质疑', 'in Frage stellen, bezweifeln', 'Kritiker stellen die These in Frage.'],
          ['建议', 'plädieren für, empfehlen', 'Die Autoren plädieren für eine Reform.'],
          ['限制', 'tendenziell, weitgehend, unter Vorbehalt', 'Das gilt tendenziell für Großstädte.'],
          ['总结', 'zusammenfassend, insgesamt', 'Zusammenfassend lässt sich sagen, dass ...']
        ]}
      ],
      examples: [
        { de: 'Die Autorin hebt hervor, dass die Ergebnisse nur bedingt verallgemeinerbar sind.', zh: '作者强调这些结果仅具有限的推广性。', en: 'The author emphasizes that the results are only conditionally generalizable.' },
        { de: 'Laut einer aktuellen Umfrage befürwortet eine Mehrheit der Befragten die Maßnahme.', zh: '据最新调查，多数受访者支持该措施。', en: 'According to a recent survey, a majority of respondents support the measure.' },
        { de: 'Es lässt sich vermuten, dass weitere Faktoren eine Rolle spielen.', zh: '可以推测还有其他因素在起作用。', en: 'It can be assumed that further factors play a role.' }
      ],
      pitfalls: '避免通篇“Ich denke/ Ich finde”；正式写作优先用功能动词与名词化；引用研究结论用 Konjunktiv I 或 laut/ nach Angaben 保持客观。',
      quiz: [
        { q: '表示“据一项研究”的正式说法是：', options: ['laut einer Studie', 'mit einer Studie', 'für eine Studie', 'an einer Studie'], answer: 0, explain: 'laut + Dativ = 据…称。' },
        { q: '哪个表达属于 Hedging（委婉限制）？', options: ['tendenziell', 'immer', 'niemals', 'unbedingt'], answer: 0, explain: 'tendenziell“总体上/倾向于”用于降低武断程度。' }
      ]
    },
    {
      id: 'g60', level: 'C1', category: '学术句法', title: '复杂句压缩与名词风格转换（Verbalstil ↔ Nominalstil）',
      enTitle: 'Clause Condensation & Nominal vs Verbal Style',
      summary: '把复句压缩为介词/名词短语、分词结构或功能动词组合，是 C1 学术写作与翻译的核心技术。',
      explanation: [
        '压缩手段一（介词 + 名词化）：weil die Nachfrage steigt → wegen der steigenden Nachfrage；wenn man Daten vergleicht → beim Vergleich der Daten；nachdem das Gesetz verabschiedet wurde → nach Verabschiedung des Gesetzes.',
        '压缩手段二（分词短语）：weil er von der Kritik nicht beirrt wurde → von der Kritik unbeirrt；wenn man es genau betrachtet → genau betrachtet；nachdem sie das Examen bestanden hatte → das Examen bestanden.',
        '压缩手段三（功能动词结构）：man muss entscheiden → eine Entscheidung treffen müssen；das ist verfügbar → zur Verfügung stehen；es wird angewendet → zur Anwendung kommen.',
        '语体平衡：学术德语不是越名词化越好。每段保留 1–2 个清晰主谓句防止晦涩，其余可做适度压缩；名词化过多称为 Nominalstil-Überlastung。',
        '常见压缩对照：wenn man bedenkt, dass ... → angesichts + G；trotz der Tatsache, dass ... → ungeachtet + G；im Hinblick darauf, dass ... → hinsichtlich + G；aus diesem Grund → infolgedessen。'
      ],
      formula: '从句压缩 = 介词 + 名词化（wegen / trotz / durch / nach / bei + G/D）',
      tables: [
        { title: '从句 → 名词化短语压缩表', headers: ['原从句', '压缩后', '中文'], rows: [
          ['Weil die Kosten steigen, ...', 'Aufgrund steigender Kosten ...', '由于成本上升'],
          ['Obwohl es Kritik gibt, ...', 'Trotz der Kritik ...', '尽管有批评'],
          ['Indem man Daten vergleicht, ...', 'Durch den Vergleich von Daten ...', '通过比较数据'],
          ['Nachdem die Studie erschienen ist, ...', 'Nach Erscheinen der Studie ...', '研究发表后'],
          ['Wenn man die Lage betrachtet, ...', 'Angesichts der Lage ...', '鉴于局势']
        ]}
      ],
      examples: [
        { de: 'Angesichts steigender Lebenshaltungskosten gewinnt bezahlbarer Wohnraum an Bedeutung.', zh: '鉴于生活成本不断上涨，可负担住房愈发重要。', en: 'In view of rising living costs, affordable housing is gaining importance.' },
        { de: 'Durch den Vergleich der beiden Studien lassen sich deutliche Unterschiede erkennen.', zh: '通过比较两项研究可以识别出明显差异。', en: 'By comparing the two studies, clear differences can be identified.' },
        { de: 'Trotz erheblicher Fortschritte bleibt das Problem ungelöst.', zh: '尽管取得显著进展，问题仍未解决。', en: 'Despite considerable progress, the problem remains unsolved.' }
      ],
      pitfalls: '压缩后必须保持逻辑主语清楚，避免悬垂修饰；名词化后的介词和格必须准确（aufgrund + Genitiv, durch + Akkusativ, nach + Dativ）。',
      quiz: [
        { q: '将 „Weil das Wetter schlecht war, blieben wir zu Hause.“ 压缩为名词短语：', options: ['Wegen des schlechten Wetters blieben wir zu Hause.', 'Obwohl das Wetter schlecht war, ...', 'Trotz des schlechten Wetters ...', 'Mit schlechtem Wetter ...'], answer: 0, explain: 'weil → wegen + Genitiv（des schlechten Wetters）。' }
      ]
    },
    {
      id: 'g61', level: 'C1', category: '语篇与修辞', title: '论证结构、让步与反事实论证（C1 写作核心）',
      enTitle: 'Argumentation, Concession & Counterfactuals at C1',
      summary: '高阶写作不只是语法正确，更要有清晰的论证链条：论点—论据—让步—反驳—结论。',
      explanation: [
        '标准学术论证段（PEEL）：Point（主题句）→ Evidence（例证/数据）→ Explanation（解释机制）→ Link（回扣论点或过渡）。每段一个核心论点。',
        '让步与反驳模板：Zwar räumen Kritiker ein, dass ...; dennoch übersehen sie, dass ... / Ein häufiger Einwand lautet, ... Diesem Einwand lässt sich entgegenhalten, dass ...',
        '反事实论证：Wäre ... nicht geschehen, hätte ...；Ohne Maßnahme X würde sich das Problem verschärfen；Andernfalls droht ...',
        '因果链表达：führt zu, resultiert aus, hat zur Folge, zieht ... nach sich, trägt bei zu, wirkt sich aus auf + A.',
        '结论段：Zusammenfassend lässt sich festhalten, dass ...; Vor diesem Hintergrund plädiere ich dafür, ...; Entscheidend ist daher, ... 避免空泛口号，回到前文论证。'
      ],
      formula: 'Zwar räumen ... ein, dass ..., dennoch ...  ｜  Diesem Einwand lässt sich entgegenhalten, dass ...',
      tables: [
        { title: 'C1 论证句型库', headers: ['论证环节', '常用表达'], rows: [
          ['提出论点', 'Im Zentrum der Debatte steht ... / Entscheidend ist ...'],
          ['举例论证', 'Ein prägnantes Beispiel hierfür ist ... / Wie aus ... hervorgeht ...'],
          ['让步', 'Zwar mag ..., doch ... / Zugegebenermaßen ...'],
          ['反驳', 'Diesem Einwand lässt sich entgegenhalten, dass ...'],
          ['因果', 'Dies führt dazu, dass ... / Daraus resultiert ...'],
          ['结论', 'Zusammenfassend lässt sich festhalten, dass ...']
        ]}
      ],
      examples: [
        { de: 'Zwar mag die Digitalisierung Arbeitsplätze verändern, doch übersieht diese Sichtweise die neu entstehenden Berufsfelder.', zh: '数字化固然会改变岗位，但这种看法忽视了新兴职业领域。', en: 'Admittedly digitalization may change jobs, yet this view overlooks newly emerging occupational fields.' },
        { de: 'Diesem Einwand lässt sich entgegenhalten, dass Investitionen langfristig Kosten senken.', zh: '可以反驳这一异议：投资从长期看会降低成本。', en: 'To this objection one can counter that investments lower costs in the long run.' },
        { de: 'Vor diesem Hintergrund plädiere ich dafür, Bildung und Forschung stärker zu verzahnen.', zh: '在此背景下，我主张更紧密地结合教育与科研。', en: 'Against this background, I advocate linking education and research more closely.' }
      ],
      pitfalls: '避免“一边倒”或只罗列观点不解释；让步句后必须有转折结论；不要用口语化表达（如 ich denke mal）代替学术连接。',
      quiz: [
        { q: '“这一异议可以反驳为：…”的规范表达是：', options: ['Diesem Einwand lässt sich entgegenhalten, dass ...', 'Dieser Einwand sagt nein, dass ...', 'Gegen Einwand ist, dass ...', 'Der Einwand antwortet, dass ...'], answer: 0, explain: '固定学术反驳句型：Diesem Einwand lässt sich entgegenhalten, dass ...' }
      ]
    },
    {
      id: 'g62', level: 'A2', category: '介词深化', title: '地点、方向与时间介词全表（含固定搭配）',
      enTitle: 'Prepositions of Place, Direction & Time',
      summary: '系统整理 in/an/auf/zu/nach/aus/von/bei 的空间分工与 seit/vor/nach/in/während 的时间分工，减少中式直译。',
      explanation: [
        '地点（Wo? + Dativ）：in（封闭空间/国家/城市：im Haus, in Deutschland）, an（边界/水边/垂直面：am Fenster, am Rhein, an der Wand）, auf（平面/上面/公共机构：auf dem Tisch, auf der Post）, bei（某人处/公司：bei mir, bei Siemens）, zu Hause。',
        '方向（Wohin? + Akkusativ，双向介词）：in + A（进入：in die Stadt, ins Kino）, an + A（到边上：ans Meer, an den Tisch）, auf + A（放到上面：auf den Tisch, aufs Land）；专用方向词：nach（城市/中性无冠词国家：nach Berlin, nach Deutschland）, zu（去人或机构：zum Arzt, zur Schule, zu Anna）, in（带冠词国家：in die Schweiz, in die USA）。',
        '来源（Woher?）：aus（从封闭空间/城市/国家出来：aus dem Zimmer, aus China）；von（从某人/表面/机构来：von meinem Freund, vom Tisch）；ab（从…起：ab morgen, ab Frankfurt）。',
        '时间：um（钟点：um 8 Uhr）, am（星期/日期：am Montag, am 1. Mai）, im（月/季/年：im Juli, im Sommer, im Jahr 2026）, in（多久之后：in zwei Tagen；也用于阶段：in der Zukunft）, vor（…之前：vor dem Essen；多久前：vor drei Jahren）, nach（…之后：nach dem Essen）, seit（自从…以来+现在时：seit 2020）, während（在…期间）, bis（直到）, zwischen ... und ...。',
        '固定搭配易错：zur Arbeit gehen, nach Hause gehen（方向）, zu Hause sein（位置）, auf Deutsch（用德语）, am Bahnhof（车站）, in der Stadt（城里）, im Internet, auf dem Land（乡下）, an der Universität（在大学）。'
      ],
      formula: 'Wo? in/an/auf + D  ｜  Wohin? in/an/auf + A / nach / zu  ｜  Woher? aus / von / ab',
      tables: [
        { title: '空间介词三问对照', headers: ['介词', 'Wo? (+D)', 'Wohin? (+A)', 'Woher?'], rows: [
          ['in', 'im Zimmer / in der Stadt', 'ins Zimmer / in die Stadt', 'aus dem Zimmer'],
          ['an', 'am Fenster / am Meer', 'ans Fenster / ans Meer', 'vom Meer'],
          ['auf', 'auf dem Tisch / auf dem Land', 'auf den Tisch / aufs Land', 'vom Land'],
          ['zu / bei / von', 'bei Anna / zu Hause', 'zu Anna / nach Hause', 'von Anna / von zu Hause'],
          ['nach / aus', '—', 'nach Berlin / nach Deutschland', 'aus Berlin / aus Deutschland']
        ]},
        { title: '时间介词核心规则', headers: ['介词', '用法', '示例'], rows: [
          ['um', '钟点', 'um 7 Uhr'],
          ['am', '星期/日期', 'am Montag, am 3. Oktober'],
          ['im', '月份/季节/年份', 'im Mai, im Winter'],
          ['in', '…之后', 'in zehn Minuten'],
          ['vor / nach', '之前 / 之后', 'vor dem Essen / nach dem Essen'],
          ['seit', '自从（+现在时）', 'seit drei Jahren']
        ]}
      ],
      examples: [
        { de: 'Am Morgen fahre ich mit dem Bus zur Arbeit, und am Abend gehe ich zu Fuß nach Hause.', zh: '早上我坐公交去上班，晚上步行回家。', en: 'In the morning I take the bus to work, and in the evening I walk home.' },
        { de: 'Seit letztem Jahr wohne ich in Berlin, aber im Sommer fahre ich ans Meer.', zh: '自去年起我住在柏林，但夏天会去海边。', en: 'Since last year I have lived in Berlin, but in summer I go to the sea.' },
        { de: 'Das Buch liegt auf dem Tisch; bitte leg es in die Tasche.', zh: '书在桌上，请把它放进包里。', en: 'The book is on the table; please put it in the bag.' }
      ],
      pitfalls: '“去中国”用 nach China（无冠词），但“去瑞士”用 in die Schweiz（阴性带冠词）；“在家”是 zu Hause，“回家”是 nach Hause；“用德语说”是 auf Deutsch。',
      quiz: [
        { q: '填空：Ich fahre morgen ___ Schweiz.', options: ['nach', 'in die', 'zu', 'bei'], answer: 1, explain: 'die Schweiz 带冠词，方向用 in + Akkusativ：in die Schweiz。' },
        { q: '填空：___ 2020 lerne ich Deutsch.', options: ['Vor', 'Seit', 'In', 'Nach'], answer: 1, explain: '持续到现在用 seit + Dativ。' },
        { q: '“我回家”正确表达是：', options: ['Ich gehe zu Hause.', 'Ich gehe nach Hause.', 'Ich gehe im Haus.', 'Ich gehe beim Haus.'], answer: 1, explain: '方向“回家”用 nach Hause；位置“在家”是 zu Hause。' }
      ]
    },
    {
      id: 'g63', level: 'B1', category: '时态与体', title: '状态被动、过程被动与“即将/正在”表达',
      enTitle: 'Aspect & Passive: Zustand, Vorgang & Prospective',
      summary: '同一动词的 sein + Partizip II 与 werden + Partizip II 意义截然不同；掌握 sein dabei zu / im Begriff sein zu 等表达。',
      explanation: [
        '状态被动（Zustandspassiv = sein + Partizip II）：强调动作完成后的结果/状态：Die Tür ist geschlossen（门关着）；Das Fenster ist geöffnet（窗开着）。常配 schon, bereits, noch nicht, endlich。',
        '过程被动（Vorgangspassiv = werden + Partizip II）：强调动作过程/正在发生：Die Tür wird geschlossen（门正在被关上）；Das Fenster wird geöffnet。',
        '反身中动与被动区别：Die Tür öffnet sich（门自动开了）；Die Tür wird geöffnet（有人开/被打开）；Die Tür ist geöffnet（开着的结果状态）。',
        '“即将做/正在做”：im Begriff sein zu + Inf（正要…）、dabei sein zu + Inf（正在…）、kurz davor stehen zu + Inf（即将…）：Er ist im Begriff abzufahren. / Sie ist dabei, den Bericht zu schreiben.',
        '过去习惯与变化：früher/pflegte zu + Inf（过去常常）、nicht mehr/kaum noch（不再/几乎不）、tun + 动词原形（口语强调，如 Er tut nur so）。'
      ],
      formula: '过程被动：werden + P II  ｜  状态被动：sein + P II  ｜  反身：V + sich（自动/属性）',
      tables: [
        { title: '同一动词四种语态对比（öffnen）', headers: ['形式', '例句', '语义焦点'], rows: [
          ['主动', 'Der Hausmeister öffnet die Tür.', '谁开门'],
          ['过程被动', 'Die Tür wird geöffnet.', '开门动作/过程'],
          ['状态被动', 'Die Tür ist geöffnet.', '开着的状态'],
          ['反身中动', 'Die Tür öffnet sich.', '自动/机械地开了']
        ]}
      ],
      examples: [
        { de: 'Als wir ankamen, waren die Fenster bereits geöffnet.', zh: '我们到达时，窗户已经开着。', en: 'When we arrived, the windows were already open.' },
        { de: 'Sie ist gerade dabei, ihren Vortrag vorzubereiten.', zh: '她正在准备她的报告。', en: 'She is currently preparing her presentation.' },
        { de: 'Die Reform ist im Begriff, im Parlament verabschiedet zu werden.', zh: '这项改革即将在议会获得通过。', en: 'The reform is about to be passed in parliament.' }
      ],
      pitfalls: '过程被动完成时是 ist geöffnet worden，状态被动是 ist geöffnet；不要把“门开着”说成 *Die Tür wird geöffnet（变成“正在被打开”）。',
      quiz: [
        { q: '“门开着”最准确表达是：', options: ['Die Tür wird geöffnet.', 'Die Tür ist geöffnet.', 'Die Tür öffnet.', 'Die Tür wird geöffnet worden.'], answer: 1, explain: '状态被动 sein + Partizip II 表开着的状态。' },
        { q: '“她正要离开。”地道德语：', options: ['Sie ist im Begriff abzufahren.', 'Sie ist abgefahren.', 'Sie wird abfahren werden.', 'Sie hat abzufahren.'], answer: 0, explain: 'im Begriff sein zu + Inf = 正要/即将。' }
      ]
    },
    {
      id: 'g64', level: 'C1', category: '综合语用', title: '德语学术文体特征与高频功能表达总表',
      enTitle: 'German Academic Register: Key Features & Formulas',
      summary: '汇总 C1 学术德语核心特征：名词化、功能动词、被动替代、分词结构、虚拟式间接引语与显性逻辑连接，并给出可直接套用的句架。',
      explanation: [
        '文体特征一：高名词化密度与复合词（die Umsetzung wirtschaftspolitischer Maßnahmen）；特征二：被动、反身中动与 sein+zu 交替避免重复；特征三：分词结构（ausgehend von, gemessen an, streng genommen）；特征四：Konjunktiv I 客观转述。',
        '句架一（图表/趋势描述）：Aus der Grafik geht hervor, dass ... um X Prozent gestiegen/gesunken ist. Im Vergleich zum Vorjahr zeigt sich ein deutlicher Anstieg/Rückgang.',
        '句架二（问题与对策）：Angesichts des Problems bedarf es einer differenzierten Betrachtung. Eine vielversprechende Maßnahme besteht darin, ... zu + Inf.',
        '句架三（论证与评价）：Es lässt sich kaum bestreiten, dass ...; Allerdings wäre es verkürzt, daraus abzuleiten, dass ...; Entscheidend ist vielmehr, ...',
        '句架四（结论与展望）：Zusammenfassend lässt sich festhalten, dass ...; Vor diesem Hintergrund erscheint es sinnvoll, ... zu + Inf; Künftige Untersuchungen müssten prüfen, inwieweit ...',
        '避免中式/英式直译：*Ich think → Meines Erachtens; *In a word → Kurz gesagt/Insgesamt; *More and more → Zunehmend; *play a role → eine Rolle spielen / von Bedeutung sein; *make a decision → eine Entscheidung treffen。'
      ],
      formula: 'Aus der Grafik geht hervor, dass ...  ｜  Es bedarf + G  ｜  Es lässt sich festhalten, dass ...',
      tables: [
        { title: 'C1 学术写作高频句式总表', headers: ['场景', '推荐句式', '中文'], rows: [
          ['开题', 'Im Zentrum der Betrachtung steht ...', '考察的核心是…'],
          ['数据', 'Aus der Darstellung geht hervor, dass ...', '从图表可看出…'],
          ['原因', 'Dies ist vor allem auf ... zurückzuführen.', '这主要归因于…'],
          ['对比', 'Im Gegensatz dazu zeigt sich ...', '与此相反…'],
          ['限制', 'Dies gilt jedoch nur unter der Voraussetzung, dass ...', '但这仅在…前提下成立'],
          ['结论', 'Aus den genannten Gründen plädiere ich dafür, ...', '基于上述理由我主张…']
        ]}
      ],
      examples: [
        { de: 'Aus der Grafik geht hervor, dass der Anteil erneuerbarer Energien seit 2015 kontinuierlich gestiegen ist.', zh: '从图表可以看出，自 2015 年以来可再生能源占比持续上升。', en: 'The chart shows that the share of renewable energies has risen continuously since 2015.' },
        { de: 'Es bedarf einer differenzierten Betrachtung, um unerwünschte Nebenwirkungen zu vermeiden.', zh: '需要细致考察以避免不良副作用。', en: 'A differentiated examination is needed to avoid undesirable side effects.' },
        { de: 'Vor diesem Hintergrund erscheint es sinnvoll, frühzeitige Förderung auszubauen.', zh: '在此背景下，扩大早期支持显得合理。', en: 'Against this background, expanding early support seems sensible.' }
      ],
      pitfalls: '学术写作忌堆砌大词却逻辑跳跃；每段应有清晰主题句与连接词；功能动词结构要搭配正确介词（in Betracht ziehen, zur Verfügung stellen, es bedarf + Genitiv）。',
      quiz: [
        { q: '表示“这主要归因于…”的规范学术表达是：', options: ['Dies ist vor allem auf + A zurückzuführen.', 'Dies kommt vor allem von ...', 'Dies macht vor allem ...', 'Dies liegt vor allem bei ...'], answer: 0, explain: 'zurückzuführen sein auf + Akkusativ = 归因于。' },
        { q: '“需要…（名词）”用哪个结构最正式？', options: ['Es bedarf + Genitiv', 'Man braucht + Akk', 'Ich will + Inf', 'Es gibt + Akk'], answer: 0, explain: 'es bedarf + Genitiv（需要…）是典型学术表达。' }
      ]
    }
  ];
  window.DATA_GRAMMAR = (window.DATA_GRAMMAR || []).concat(EXTRA);
})();
