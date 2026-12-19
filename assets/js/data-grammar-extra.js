/* ==========================================================================
   Grammar Extra · 18 个深度语法专题（追加至 DATA_GRAMMAR）
   从基础规则、词法、句法到学术语篇，共 52 专题
   ========================================================================== */
(function () {
  const EXTRA = [
    {
      id: 'g31', level: 'A1', category: '基础总纲 · 拼写', title: '德语字母、拼写规则与音节划分',
      enTitle: 'Alphabet, Orthography & Syllabification',
      summary: '德语 26 个基本字母 + 三个变元音 ä ö ü + 字母 ß；所有名词首字母大写，拼写与音节划分直接影响元音长短与重音。',
      explanation: [
        '德语共有 30 个字母：A–Z 加上 ä, ö, ü 和 ß（Eszett，只在词中或词尾出现，永远不写在词首；瑞士和列支敦士登用 ss 代替）。字母组合 ch, sch, sp, st, ei, ie, eu, äu, tsch, pf, qu 等要当作一个整体来读。',
        '拼写核心规则：（1）名词、名词化形容词和动词不定式作名词时首字母大写：das Lesen, das Gute；（2）句首大写；（3）所有正式代词称呼 Sie / Ihnen / Ihr 大写；（4）ä/ö/ü 在能避免歧义或表示变音时使用，但习惯上某些词仍写 e（如 Eltern, fertig）。',
        '名词大小写辨析：形容词/动词本身小写（schön, lesen），但带冠词作名词后大写（das Schöne, das Lesen）；时间状语如 heute morgen（小写）与 gestern Abend（大写）仍需注意固定习惯。',
        '音节划分与长短音关系：开音节中单个元音通常发长音（Va-ter, le-sen），闭音节中元音通常发短音（Stadt, Kat-ze）。但当音节划分变化时，如 Staat（双写元音表长音）与 Stadt（双辅音表短音）必须从拼写一眼分辨。连字符分音节规则：在元音之间划分，但 ch, sch, st, sp, ck, ß 不可拆（ma-chen, Tisch, trin-ken, aber Stra-ße）。',
        '德语 ch 有两种读音：[ç] 在 e/i/ä/ö/ü 后及辅音后（ich, Milch），[x] 在 a/o/u/au 后（Buch, auch）。词首 sp/st 读 [ʃp]/[ʃt]，但词中或词尾仍读 [sp]/[st]（Wespe, Küste）。'
      ],
      formula: '30 字母：A–Z + ä ö ü ß  ｜  所有名词首字母大写  ｜  双元音 ie [iː] ≠ 双元音 ei [aɪ̯]',
      tables: [
        { title: '易错字母组合与读音', headers: ['组合', '读音', '例词', '说明'], rows: [
          ['ei / ai', '[aɪ̯]', 'ein, Mai', '类似英语 eye'],
          ['ie', '[iː]', 'lieben, Bier', '长元音 i，不是双元音'],
          ['eu / äu', '[ɔɪ̯]', 'neu, Häuser', '类似“奥一”合读'],
          ['ch', '[ç] / [x]', 'ich / Buch', '前元音后软，后元音后喉'],
          ['sp-/st- 词首', '[ʃp] / [ʃt]', 'sprechen, Straße', '词中/词尾仍读 [sp]/[st]'],
          ['v / w', '[f] / [v]', 'Vater / Wasser', 'w 永远读 [v]']
        ]}
      ],
      examples: [
        { de: 'Das Lesen macht Spaß, und das Schöne daran ist die Ruhe.', zh: '阅读让人愉快，其中的美妙之处在于宁静。', en: 'Reading is fun, and the beauty of it is the calm.' },
        { de: 'Ich trinke gern grünen Tee, aber mein Bruder mag lieber Kaffee.', zh: '我喜欢喝绿茶，但我弟弟更喜欢咖啡。', en: 'I like drinking green tea, but my brother prefers coffee.' },
        { de: 'Am Abend gehen wir zusammen in die Stadt.', zh: '晚上我们一起进城。', en: 'In the evening we go into town together.' }
      ],
      pitfalls: '常见错误：把 ie 读成 [aɪ̯]（lieben 读成“来本”）；名词不大写；混淆 sein（是）和 sein（他的）。动词不定式作名词必须大写：das Essen, das Trinken。',
      quiz: [
        { q: '哪个字母组合读长元音 [iː]？', options: ['ei', 'ie', 'eu', 'au'], answer: 1, explain: 'ie 是德语固定的长元音 [iː]；ei 读 [aɪ̯]。' },
        { q: '德语名词的首字母必须：', options: ['小写', '大写', '仅在句首大写', '可随意'], answer: 1, explain: '德语所有名词无论位于句中何处，首字母一律大写。' },
        { q: 'ß 的使用规则是：', options: ['可以放在词首', '只能出现在词中或词尾', '只能出现在句首', '与字母 s 完全无关'], answer: 1, explain: 'ß 永远不位于词首，只出现在元音后或词尾，如 Straße, groß。' }
      ]
    },
    {
      id: 'g32', level: 'A2', category: '名词变格 · 进阶', title: '名词弱变化（n-Deklination）',
      enTitle: 'Weak Noun Declension (n-Deklination)',
      summary: '约 90% 的阳性弱变化名词除第一格单数外，其余所有格和复数词尾都加 -(e)n。这是德语名词变格中最常被忽略的规则。',
      explanation: [
        '所谓“弱变化”不是随格改变元音，而是：阳性名词除第一格单数保持原形外，第二、三、四格单数以及所有复数形式一律加 -(e)n。典型代表：der Student → den/dem/des Studenten → die Studenten。',
        '哪些词属于弱变化？主要记忆四类：（1）以 -e 结尾的阳性名词：der Name（名字）, der Junge（男孩）, der Kunde（顾客）, der Kollege（同事）, der Neffe（侄子）, der Gast?（Gast 属于特殊）；（2）表示人或动物的阳性派生词：以 -ist, -ent, -ant, -al, -ar, -oge, -at, -eur 结尾：der Journalist, der Student, der Praktikant, der Kriminal? 如 der Diplomat, der Biologe, der Ingenieur?（Ingenieur 属例外）；（3）以 -ismus 结尾：der Journalismus（复数少见）；（4）少数特殊词：der Mensch（人）, der Nachbar（邻居）, der Herr（先生）, der Bär（熊）, der Bauer（农民）, der Held（英雄）, der Graf（伯爵）, der Fürst（公爵）。',
        '注意混合变化（gemischte Deklination）：少数阳性中性词单数第二、三格加 -s/-es，但弱变化类加 -en；而 der Name, der Gedanke, der Glaube, der Wille, der Friede（弱变化混合型）单数第二、三、四格加 -n，第二格另加 -s：des Namens, dem Namen, den Namen。',
        '易混辨析：der Herr 的变格非常不规则：des Herrn, dem Herrn, den Herrn, die Herren；在信函中称呼 Sehr geehrter Herr Müller（无词尾）与 Sehr geehrte Herren（复数）。'
      ],
      formula: '阳性弱变化名词：N 单数 = 原形；A/D/G 单数 = 原形 + -(e)n；复数 = 原形 + -(e)n',
      tables: [
        { title: '弱变化名词完整变格表（der Student / der Herr）', headers: ['格', 'der Student', 'der Herr', 'der Name（混合变格）'], rows: [
          ['N 单数', 'der Student', 'der Herr', 'der Name'],
          ['A 单数', 'den Studenten', 'den Herrn', 'den Namen'],
          ['D 单数', 'dem Studenten', 'dem Herrn', 'dem Namen'],
          ['G 单数', 'des Studenten', 'des Herrn', 'des Namens'],
          ['复数', 'die Studenten', 'die Herren', 'die Namen']
        ]}
      ],
      examples: [
        { de: 'Ich helfe dem neuen Studenten bei den Hausaufgaben.', zh: '我帮助那位新同学做作业。', en: 'I help the new student with the homework.' },
        { de: 'Das ist das Fahrrad des Studenten, der im dritten Stock wohnt.', zh: '这是三楼那位学生的自行车。', en: 'That is the bicycle of the student who lives on the third floor.' },
        { de: 'Die Nachbarn haben uns beim Umzug geholfen.', zh: '邻居们帮我们搬了家。', en: 'The neighbours helped us move.' }
      ],
      pitfalls: '高频扣分点：写出 *mit dem Student 或 *Ich sehe den Student 都错了，应为 Studenten。写作前先判断阳性名词是否属于弱变化词族。',
      quiz: [
        { q: '填空：Ich spreche gerade mit einem ___. (der Kollege)', options: ['Kollege', 'Kollegen', 'Kollegem', 'Kolleges'], answer: 1, explain: 'der Kollege 是弱变化阳性名词，第三格为 Kollegen。' },
        { q: '填空：Das ist das Buch ___（der Name 的第二格）', options: ['des Namen', 'des Namens', 'dem Namen', 'den Namen'], answer: 1, explain: 'der Name 属于混合弱变化：第二格为 des Namens。' },
        { q: '下列哪个不是弱变化阳性名词？', options: ['der Junge', 'der Mensch', 'der Tisch', 'der Nachbar'], answer: 2, explain: 'der Tisch 是普通强变化名词：des Tisches, die Tische。' }
      ]
    },
    {
      id: 'g33', level: 'A2', category: '代词全体系', title: '代词全体系：人称 / 反身 / 物主 / 指示 / 不定',
      enTitle: 'Pronoun System Overview',
      summary: '德语代词按格变化并区分性数；掌握人称代词、物主冠词、指示代词、不定代词和反身代词的变格与功能是准确表达指代关系的基础。',
      explanation: [
        '人称代词（Personalpronomen）：第一格 N：ich, du, er/sie/es, wir, ihr, sie/Sie；第四格 A：mich, dich, ihn/sie/es, uns, euch, sie/Sie；第三格 D：mir, dir, ihm/ihr/ihm, uns, euch, ihnen/Ihnen。第二格人称代词（meiner, deiner, seiner 等）仅书面或固定短语使用（meinetwegen 等）。',
        '物主冠词（Possessivartikel）：词干表示“谁的”（mein-, dein-, sein-, ihr-, unser-, euer-, ihr-/Ihr-），词尾按后面名词的性数格变化，与不定冠词 ein 的词尾规律相同（但复数有词尾：meine Bücher）。注意 euer 在带词尾时省略 e → eure, eurem。',
        '指示代词（Demonstrativpronomen）：der/die/das/die 在口语作指示代词时重读，变格同定冠词（第三格 dem/der/dem/denen，第二格 dessen/deren）；dieser/diese/dieses 变格同定冠词；jener 较书面；derselbe/die selbe（同一个）变化较特殊。',
        '不定代词（Indefinitpronomen）：man（泛指人，动词用第三人称单数，第四格 einen，第三格 einem）；jemand/niemand；etwas/nichts（只用于物，不变格）；alle（所有人，复数变化）；jeder（每个，按单数变格）；einige/viele/wenige/manche（复数变化同形容词强变化）；selbst/selber（自己）。',
        '反身代词（Reflexivpronomen）：只用于第一、二、三人称的 mich/dich/sich/uns/euch/sich；第三格为 mir/dir/sich/uns/euch/sich。注意在某些表达中反身代词是第三格：Ich wasche mir die Hände（我洗手，mir 表所属利益）。'
      ],
      formula: 'N: ich du er/sie/es wir ihr sie/Sie  ·  A: mich dich ihn/sie/es uns euch sie/Sie  ·  D: mir dir ihm/ihr/ihm uns euch ihnen/Ihnen',
      tables: [
        { title: '人称代词与反身代词格变化', headers: ['人称', 'N 主格', 'A 宾格', 'D 与格', '反身 A/D'], rows: [
          ['ich', 'ich', 'mich', 'mir', 'mich / mir'],
          ['du', 'du', 'dich', 'dir', 'dich / dir'],
          ['er', 'er', 'ihn', 'ihm', 'sich'],
          ['sie (她)', 'sie', 'sie', 'ihr', 'sich'],
          ['es', 'es', 'es', 'ihm', 'sich'],
          ['wir', 'wir', 'uns', 'uns', 'uns'],
          ['ihr', 'ihr', 'euch', 'euch', 'euch'],
          ['sie/Sie', 'sie/Sie', 'sie/Sie', 'ihnen/Ihnen', 'sich']
        ]},
        { title: '物主冠词词干速查', headers: ['所有者', '词干', '阳性 N', '阴性 N', '中性 N', '复数 N'], rows: [
          ['我 ich', 'mein-', 'mein Vater', 'meine Mutter', 'mein Kind', 'meine Eltern'],
          ['你 du', 'dein-', 'dein Vater', 'deine Mutter', 'dein Kind', 'deine Eltern'],
          ['他/它 er/es', 'sein-', 'sein Vater', 'seine Mutter', 'sein Kind', 'seine Eltern'],
          ['她 sie', 'ihr-', 'ihr Vater', 'ihre Mutter', 'ihr Kind', 'ihre Eltern'],
          ['我们 wir', 'unser-', 'unser Vater', 'unsere Mutter', 'unser Kind', 'unsere Eltern'],
          ['你们 ihr', 'euer-', 'euer Vater', 'eure Mutter', 'euer Kind', 'eure Eltern'],
          ['他们/您', 'ihr-/Ihr-', 'ihr/Ihr Vater', 'ihre/Ihre Mutter', 'ihr/Ihr Kind', 'ihre/Ihre Eltern']
        ]}
      ],
      examples: [
        { de: 'Gib mir bitte deinen Stift; ich habe meinen vergessen.', zh: '请把你的笔给我，我忘了带我的。', en: 'Please give me your pen; I forgot mine.' },
        { de: 'Man darf hier nicht rauchen, deshalb bittet man die Gäste, draußen zu rauchen.', zh: '这里不允许吸烟，因此请客人们到外面去吸。', en: 'One may not smoke here, so guests are asked to smoke outside.' },
        { de: 'Alle waren müde, aber niemand wollte nach Hause gehen.', zh: '大家都累了，但没人想回家。', en: 'Everyone was tired, but nobody wanted to go home.' }
      ],
      pitfalls: 'sein 与 ihr 要根据“所有者性别”判断：指男性用 sein（他的），指女性用 ihr（她的），与所修饰名词的性别无关。物主冠词后的名词变格由名词性数格决定，不要混淆。',
      quiz: [
        { q: '填空：Das ist Anna und das ist ___ Bruder.', options: ['sein', 'ihr', 'ihre', 'ihren'], answer: 1, explain: 'Anna 是女性，所有者为“她”用 ihr 词干；Bruder 为阳性第一格 → ihr Bruder。' },
        { q: '填空：Wie geht es ___? — Danke, mir geht es gut.', options: ['du', 'dich', 'dir', 'dein'], answer: 2, explain: 'es geht + Dativ，du 的第三格为 dir。' },
        { q: '填空：Ich kaufe ___（mir/mein）ein neues Buch.', options: ['mich', 'mir', 'mein', 'meinen'], answer: 1, explain: '“给自己买”用第三格反身代词 mir：Ich kaufe mir ein neues Buch。' }
      ]
    },
    {
      id: 'g34', level: 'A2', category: '情态动词深化', title: '情态动词全解：客观情态、主观推测与过去时',
      enTitle: 'Modal Verbs: Objective, Subjective & Past Forms',
      summary: '情态动词既有客观含义（能力/必须/许可/意愿），也可表达主观推测（大概、应该、可能）；过去时形式和完成时形式需熟练掌握。',
      explanation: [
        '六大情态动词：können（能够/可能）、müssen（必须/不得不）、wollen（想要/意愿）、dürfen（被允许/许可）、sollen（应该/被要求）、mögen（喜欢/愿意）。变位特点：第一、三人称单数不加 -t 词尾，且词干元音常变音（kann, muss, will, darf, soll, mag）。',
        '客观用法：können 表能力或许可（Ich kann schwimmen / Kann ich hier parken?）；müssen 表必须（Ich muss gehen）或否定表“不必”（Du musst nicht kommen）；nicht müssen（不必）与 nicht dürfen（禁止）语义相反，这是高频考点。',
        '主观推测用法（B1+）：表达对事实的猜测强弱顺序：müssen（几乎肯定，≈ 一定）+ 不定式原形；dürfen/können（可能）；sollen（据他人说应该）；wollen（声称）；mögen（也许，多见于书面）。例如：Er muss krank sein.（他一定病了）vs Er wird krank sein.（他大概病了）vs Er könnte krank sein.（他可能病了）。',
        '过去时（Präteritum）：konnte, musste, wollte, durfte, sollte, mochte。口语叙述过去常用过去时而非完成时：Ich konnte gestern nicht kommen. 完成时形式为 haben + 不定式 + 情态动词原形（Ich habe nicht kommen können），但较少用。',
        'mögen 与 möchte：mögen 表示长期喜欢（Ich mag Kaffee）；möchte 是 mögen 的第二虚拟式，表示礼貌愿望（Ich möchte einen Kaffee, bitte），日常点餐购物必用。'
      ],
      formula: '情态动词 + ... + 不定式原形（句尾）  ｜  过去时：konnte / musste / wollte / durfte / sollte / mochte',
      tables: [
        { title: '情态动词现在时、过去时与主观推测', headers: ['动词', '现在时 (ich/er)', '过去时 (ich/er)', '主观推测含义'], rows: [
          ['können', 'kann', 'konnte', '可能是 / 能够'],
          ['müssen', 'muss', 'musste', '一定 / 必须'],
          ['dürfen', 'darf', 'durfte', '可以 / 被允许'],
          ['sollen', 'soll', 'sollte', '应该 / 据传'],
          ['wollen', 'will', 'wollte', '想要 / 声称'],
          ['mögen / möchte', 'mag / möchte', 'mochte', '喜欢 / 想要']
        ]}
      ],
      examples: [
        { de: 'Du musst nicht warten, aber du darfst nicht ohne Ticket fahren.', zh: '你不必等，但你不能无票乘车。', en: 'You don’t have to wait, but you must not travel without a ticket.' },
        { de: 'Er muss zu Hause sein, denn das Licht ist noch an.', zh: '他一定在家，因为灯还亮着。', en: 'He must be at home, because the light is still on.' },
        { de: 'Als Kind wollte ich Pilot werden, aber ich konnte nicht gut sehen.', zh: '小时候我想当飞行员，但我视力不好。', en: 'As a child I wanted to become a pilot, but I couldn’t see well.' }
      ],
      pitfalls: 'nicht müssen = 不必；nicht dürfen = 禁止，意思完全相反。表示“不允许”不能说 *Du musst nicht rauchen，必须说 Du darfst hier nicht rauchen。',
      quiz: [
        { q: '“图书馆里禁止大声说话。”正确表达是：', options: ['In der Bibliothek musst du nicht laut sprechen.', 'In der Bibliothek darfst du nicht laut sprechen.', 'In der Bibliothek willst du nicht laut sprechen.', 'In der Bibliothek sollst du nicht laut sprechen.'], answer: 1, explain: '“禁止”用 nicht dürfen；nicht müssen 表示“不必”。' },
        { q: '填空：Er ___ krank sein – er sieht sehr blass aus.（主观推测：一定）', options: ['muss', 'darf', 'will', 'möchte'], answer: 0, explain: 'muss + 不定式表示高度肯定的推测：他一定病了。' },
        { q: 'mögen 的第二虚拟式常用于礼貌愿望，形式是：', options: ['möchte', 'machte', 'mögte', 'moechte'], answer: 0, explain: 'Ich möchte... 是德语点餐、购物、请求的标准礼貌表达。' }
      ]
    },
    {
      id: 'g35', level: 'B1', category: '时态全景', title: '德语五大时态全景：Präsens / Präteritum / Perfekt / Plusquamperfekt / Futur',
      enTitle: 'Complete Tense System Overview',
      summary: '德语共有六个时态，日常口语与书面各有分工：口语叙事多用 Perfekt，书面叙事用 Präteritum，先过去用 Plusquamperfekt，将来常用 Präsens + 时间词。',
      explanation: [
        '1) Präsens（现在时）：既表现在也表将来（+ 时间状语：Morgen fahre ich nach Berlin）和普遍真理（Die Erde ist rund）。所有动词需按人称变位。',
        '2) Präteritum（过去时）：书面叙事、故事、新闻报道的主时态；口语中仅 sein（war）、haben（hatte）和情态动词（konnte 等）常用。弱变化词干加 -te-，强变化需背词干元音变化。',
        '3) Perfekt（现在完成时）：口语表达过去经历的主要时态，由 haben/sein 现在时 + Partizip II 构成。位移与状态改变动词（gehen, fahren, fliegen, aufstehen, einschlafen, werden, bleiben, sein, passieren）用 sein，其余大多用 haben。',
        '4) Plusquamperfekt（过去完成时）：表示“过去的过去”，由 hatte/war + Partizip II 构成，常与 nachdem（在…之后）连用：Nachdem ich gegessen hatte, ging ich spazieren.',
        '5) Futur I（将来时）：werden（变位） + 不定式原形。用于预测（Es wird morgen regnen）、承诺或强调意图；日常德语更多直接用 Präsens + morgen/nächstes Jahr 表达将来。',
        '6) Futur II（将来完成时）：werden + Partizip II + haben/sein，表未来某时已完成或对过去的推测（Er wird angekommen sein），高级书面与考试偶见。'
      ],
      formula: 'Perfekt: haben/sein + Partizip II  ｜  Plusquamperfekt: hatte/war + Partizip II  ｜  Futur I: werden + Infinitiv',
      tables: [
        { title: '五时态对照（machen / fahren）', headers: ['时态', 'machen（做）', 'fahren（开车/去）', '典型使用场景'], rows: [
          ['Präsens 现在', 'ich mache', 'ich fahre', '现在、将来+时间词'],
          ['Präteritum 过去', 'ich machte', 'ich fuhr', '书面叙事、故事'],
          ['Perfekt 完成', 'ich habe gemacht', 'ich bin gefahren', '口语叙述过去'],
          ['Plusquamperfekt 过完', 'ich hatte gemacht', 'ich war gefahren', '过去的过去、nachdem'],
          ['Futur I 将来', 'ich werde machen', 'ich werde fahren', '预测、承诺、强调']
        ]}
      ],
      examples: [
        { de: 'Nachdem wir den Gipfel erreicht hatten, machten wir eine Pause.', zh: '我们到达山顶后，休息了一会儿。', en: 'After we had reached the summit, we took a break.' },
        { de: 'Gestern habe ich meine Freunde getroffen, und wir sind ins Kino gegangen.', zh: '昨天我见了朋友们，然后我们去看了电影。', en: 'Yesterday I met my friends, and we went to the cinema.' },
        { de: 'Nächstes Jahr wird sie ihr Studium abschließen.', zh: '明年她将完成大学学业。', en: 'Next year she will complete her studies.' }
      ],
      pitfalls: '常见错误：在口语中滥用 Präteritum 说 *Gestern machte ich... 显得生硬；相反，在书面报告里全用 Perfekt 也不够正式。另注意完成时 sein 助动词只用于位移/状态变化/sein/bleiben/werden/passieren。',
      quiz: [
        { q: '填空：Nachdem er seine Hausaufgaben ___ hatte, spielte er Fußball.', options: ['gemacht', 'macht', 'machen', 'machte'], answer: 0, explain: 'Plusquamperfekt：hatte + Partizip II（gemacht）。' },
        { q: '口语中最常用来叙述昨天发生的位移动作“我去柏林了”：', options: ['Ich fuhr nach Berlin.', 'Ich bin nach Berlin gefahren.', 'Ich werde nach Berlin fahren.', 'Ich habe nach Berlin gefahren.'], answer: 1, explain: 'fahren 是位移动词，完成时用 sein：Ich bin nach Berlin gefahren。' },
        { q: 'Futur I 的正确结构是：', options: ['werden + Partizip II', 'werden + 不定式原形', 'haben + Partizip II', 'sein + zu + 不定式'], answer: 1, explain: 'werden（变位）+ 句尾不定式原形构成 Futur I。' }
      ]
    },
    {
      id: 'g36', level: 'A2', category: '动词结构', title: '可分与不可分动词全表与语义辨析',
      enTitle: 'Separable vs Inseparable Verbs & Semantic Pairs',
      summary: '可分前缀重读并在主句中分离至句尾；不可分前缀（be-, ge-, er-, ver-, zer-, ent-, emp-, miss-）不重读不分离。同一词根搭配不同前缀会派生出一整个词义家族。',
      explanation: [
        '不可分前缀（始终连写、不重读、无 ge-）：be-（besuchen 拜访, bezahlen 支付, beginnen 开始）、ge-（gefallen 讨喜, gehören 属于, gewinnen 赢得）、er-（erzählen 讲述, erreichen 达到, erklären 解释）、ver-（verstehen 理解, vergessen 忘记, verkaufen 卖）、zer-（zerbrechen 打碎, zerstören 毁坏）、ent-（entscheiden 决定, entwickeln 发展）、emp-（empfehlen 推荐, empfangen 接收）、miss-（missverstehen 误解）。',
        '可分前缀（重读、陈述句主句中分离到句尾、Partizip II 插入 ge-）：ab-（abfahren 出发, abgeben 交出）、an-（ankommen 到达, anrufen 打电话）、auf-（aufstehen 起床, aufmachen 打开）、aus-（ausgehen 外出, ausfüllen 填写）、bei-（beitragen 贡献）、ein-（einkaufen 购物, einladen 邀请）、mit-（mitkommen 一起来, mitmachen 参加）、nach-（nachsehen 查阅）、vor-（vorbereiten 准备, vorstellen 介绍）、weg-（weggehen 离开）、zu-（zumachen 关, zuhören 倾听）、zurück-（zurückkommen 回来）、zusammen-（zusammenarbeiten 合作）。',
        '同根动词语义对比（高频辨析）：stehen（站）→ aufstehen（起床）/ verstehen（理解）/ bestehen（通过、存在）/ entstehen（产生）/ umstehen?；kommen → ankommen（到达）/ mitkommen（同来）/ bekommen（收到）/ zukommen（走向）；machen → aufmachen（打开）/ zumachen（关闭）/ anmachen（开电器）/ ausmachen（关电器）/ mitmachen（参加）。',
        '双前缀特例：一些动词带“不可分前缀 + 可分前缀”时，按最外层决定：vorbereiten → Ich bereite mich vor.（可分，前缀 vor- 重读）；anerkennen → Er erkennt es an.（可分出 ge-?）；与情态动词连用时，可分动词不分离而是与情态动词原形一起放句尾：Ich muss morgen früh aufstehen。'
      ],
      formula: '可分：Ich stehe um 7 Uhr auf. / Ich habe um 7 Uhr aufgestanden.  ｜  不可分：Ich verstehe das nicht. / Ich habe das nicht verstanden.',
      tables: [
        { title: '常见可分前缀语义及例词', headers: ['前缀', '核心方向/含义', '例词', '中文'], rows: [
          ['ab-', '离开/向下', 'abfahren, abnehmen, ablehnen', '出发 / 减重 / 拒绝'],
          ['an-', '靠近/开启', 'ankommen, anrufen, anmachen', '到达 / 打电话 / 打开'],
          ['auf-', '向上/打开', 'aufstehen, aufmachen, aufhören', '起床 / 打开 / 停止'],
          ['aus-', '出去/完成', 'ausgehen, ausfüllen, ausziehen', '外出 / 填写 / 搬出'],
          ['ein-', '进入', 'einkaufen, einladen, einziehen', '购物 / 邀请 / 搬入'],
          ['mit-', '一起/携带', 'mitkommen, mitbringen, mitmachen', '同来 / 带来 / 参加'],
          ['vor-', '前/预先', 'vorbereiten, vorstellen, vorlesen', '准备 / 介绍 / 朗读'],
          ['zu-', '朝/关闭', 'zuhören, zumachen, zurückkehren', '倾听 / 关闭 / 返回']
        ]}
      ],
      examples: [
        { de: 'Ich rufe meine Mutter jeden Abend an, aber gestern habe ich sie nicht erreicht.', zh: '我每天晚上给妈妈打电话，但昨天我没联系上她。', en: 'I call my mother every evening, but yesterday I didn’t reach her.' },
        { de: 'Er hat das Geschenk nicht angenommen, weil er die Bedingungen nicht verstand.', zh: '他没有接受礼物，因为他没理解条件。', en: 'He did not accept the gift because he did not understand the conditions.' },
        { de: 'Wir müssen die Formulare vor der Abreise ausfüllen.', zh: '我们必须在出发前填好表格。', en: 'We have to fill out the forms before departure.' }
      ],
      pitfalls: '记忆误区：把不可分动词的第二分词误加 ge-，如 *geverstanden / *bebesucht。可分动词完成时 ge- 夹在前缀和词干之间：aufgestanden, eingekauft, angerufen。',
      quiz: [
        { q: '“我晚上给朋友打电话。”正确德语是：', options: ['Ich anrufe abends meinen Freund.', 'Ich rufe abends meinen Freund an.', 'Ich habe abends meinen Freund angerufen?', 'Ich anrufen abends meinen Freund.'], answer: 1, explain: 'anrufen 是可分动词，主句中 an 放句尾：Ich rufe ... an。' },
        { q: '下列哪个动词属于不可分动词（第二分词不加 ge-）？', options: ['aufstehen', 'einkaufen', 'verstehen', 'mitmachen'], answer: 2, explain: 'verstehen 带不可分前缀 ver-，第二分词为 verstanden。' },
        { q: '填空：Gestern hat sie das Formular ___. (ausfüllen)', options: ['ausgefüllt', 'ausfüllen', 'geausfüllt', 'füllte aus'], answer: 0, explain: '可分动词 ausfüllen 的第二分词为 ausgefüllt（ge- 插在前缀与词干之间）。' }
      ]
    },
    {
      id: 'g37', level: 'B1', category: '动词配价', title: '动词与介词搭配总表（A1–C1 高频）',
      enTitle: 'Verb + Preposition Collocations',
      summary: '德语动词常与固定介词和格搭配，意义可能与动词本义相去甚远。必须整块记忆“动词 + 介词 + 格”。',
      explanation: [
        '德语中大量动词支配固定介词，介词后的格分三类：只接 Dativ（bei, mit, nach, von, zu, aus, seit）、只接 Akkusativ（an, auf, für, über, um, durch, gegen, ohne）、以及双向介词按动词固定决定（如 denken an + A, teilnehmen an + D）。',
        '高频 A1–A2 搭配：warten auf + A（等）, sich freuen auf + A（期待）/ über + A（为已发生高兴）, sich interessieren für + A（感兴趣）, denken an + A（想起）, sprechen über + A（谈论）/ mit + D（与…说）, helfen bei + D（在某事上帮忙）, fragen nach + D（询问）, suchen nach + D（寻找）, fahren mit + D（乘…）。',
        '高频 B1–B2 搭配：abhängen von + D（取决于）, teilnehmen an + D（参加）, sich kümmern um + A（照顾）, sich beschäftigen mit + D（从事/研究）, sich bewerben um + A / bei + D（申请）, sich entscheiden für + A（决定选）, sich erinnern an + A（回忆起）, berichten über + A / von + D（报道）, verfügen über + A（拥有）, führen zu + D（导致）, bestehen aus + D（由…组成）/ auf + D（坚持）/ in + D（通过考试）。',
        '高频 C1 搭配：beruhen auf + D（基于）, sich auseinandersetzen mit + D（深入探讨/批判）, plädieren für + A（呼吁支持）, differenzieren zwischen + D（区分）, abweichen von + D（偏离）, verfügen über + A（具备）, resultieren aus + D（由…产生）, sich belaufen auf + A（总计达）, einhergehen mit + D（伴随）, angewiesen sein auf + A（依赖）。',
        '代词副词与提问：事物用 da(r)+介词（darauf, dafür, davon, daran, damit）指代，提问用 wo(r)+介词（worauf, wofür, wovon, woran, womit）；人用介词+人称代词（auf ihn, für sie），提问用介词+wen/wem（Auf wen wartest du?）。'
      ],
      formula: '事物指代：da(r)+介词 (darauf / daran)  ｜  事物提问：wo(r)+介词 (Worauf? / Woran?)',
      tables: [
        { title: '按介词归类的高频动词搭配', headers: ['介词 + 格', '高频动词搭配', '中文'], rows: [
          ['auf + A', 'warten auf, sich freuen auf, achten auf, hoffen auf, sich konzentrieren auf', '等 / 期待 / 注意 / 希望 / 专注'],
          ['auf + D', 'beruhen auf, basieren auf, bestehen auf', '基于 / 基于 / 坚持'],
          ['an + A', 'denken an, sich erinnern an, glauben an, sich gewöhnen an', '想起 / 回忆 / 相信 / 习惯于'],
          ['an + D', 'teilnehmen an, arbeiten an, leiden an, sich beteiligen an, erkennen an', '参加 / 从事 / 患 / 参与 / 认出'],
          ['für + A', 'sich interessieren für, sich entscheiden für, sich einsetzen für, plädieren für', '感兴趣 / 决定选 / 致力于 / 呼吁'],
          ['über + A', 'sprechen über, sich freuen über, berichten über, verfügen über, sich ärgern über', '谈论 / 为…高兴 / 报道 / 拥有 / 生气'],
          ['von + D', 'abhängen von, träumen von, überzeugen von, absehen von, ausgehen von', '取决于 / 梦见 / 说服 / 撇开 / 以…为出发点'],
          ['mit + D', 'sich beschäftigen mit, sich treffen mit, rechnen mit, einhergehen mit', '从事 / 会见 / 预计 / 伴随'],
          ['zu + D', 'führen zu, beitragen zu, gehören zu, passen zu, kommen zu', '导致 / 贡献 / 属于 / 配 / 得出'],
          ['vor + D', 'Angst haben vor, sich fürchten vor, warnen vor, schützen vor', '害怕 / 害怕 / 警告 / 保护免受']
        ]}
      ],
      examples: [
        { de: 'Das Ergebnis hängt stark von der Qualität der Daten ab.', zh: '结果在很大程度上取决于数据质量。', en: 'The result strongly depends on the quality of the data.' },
        { de: 'Wir freuen uns sehr auf Ihren Besuch und bereiten alles dafür vor.', zh: '我们非常期待您的到访，并为此做好了一切准备。', en: 'We are very much looking forward to your visit and are preparing everything for it.' },
        { de: 'Die Studie setzt sich kritisch mit den Folgen der Digitalisierung auseinander.', zh: '该研究批判性地探讨了数字化的后果。', en: 'The study critically examines the consequences of digitalization.' }
      ],
      pitfalls: '常见错误：受英语影响说 *Ich warte für den Bus（应为 auf den Bus），*Ich interessiere mich in Musik（应为 für Musik）。介词后格必须固定，不能凭感觉。',
      quiz: [
        { q: '填空：Wir warten ___ den nächsten Zug.', options: ['für', 'auf', 'an', 'über'], answer: 1, explain: 'warten auf + Akkusativ 是固定搭配。' },
        { q: '填空：Sie interessiert sich ___ alte Sprachen.', options: ['in', 'für', 'auf', 'über'], answer: 1, explain: 'sich interessieren für + Akkusativ。' },
        { q: '对事物提问：___ hast du Angst? — Vor Spinnen.', options: ['Wovor', 'Woran', 'Wofür', 'Womit'], answer: 0, explain: 'Angst haben vor + D，对事物提问用 wo + vor → Wovor。' }
      ]
    },
    {
      id: 'g38', level: 'B1', category: '从句全体系', title: '状语从句全体系：时间 / 原因 / 条件 / 让步 / 目的 / 方式 / 结果',
      enTitle: 'Complete Adverbial Clause System',
      summary: '德语从句的核心特征是变位动词位于句尾。掌握每类逻辑关系的从属连词、连接副词与介词短语三种表达方式的转换，是考试写作与阅读的关键。',
      explanation: [
        '时间从句（Temporalsätze）：als（仅用于一次过去事件：Als ich Kind war, ...）、wenn（每当/现在或将来的每次：Immer wenn es regnet, ...）、während（在…同时）、bevor/ehe（在…之前）、nachdem（在…之后，主从句时态错开：从句先发生用完成时）、seitdem（自从…以来）、bis（直到）、sobald（一…就）。',
        '原因与结果：weil/da（因为，从句）、denn（因为，并列零位）、deshalb/deswegen/daher（因此，连接副词倒装主句）、wegen/aufgrund + G（介词短语）。结果从句：sodass / so ... dass。',
        '条件与让步：wenn/falls/sofern（如果）、obwohl/obgleich（尽管）、trotzdem/dennoch（尽管如此，连接副词）、trotz + G（介词短语）；疑问引导让步：wer auch immer（无论谁）、wie auch immer。',
        '目的与方式：um ... zu + Infinitiv（同主语目的）、damit + 从句（不同主语目的）；indem（通过…方式，尾位动词）、dadurch, dass；ohne ... zu（没有做…）；anstatt/statt ... zu（而不是做…）。',
        '转换练习（B1 写作核心）：Weil der Zug Verspätung hat, komme ich später. = Wegen der Verspätung des Zuges komme ich später. = Der Zug hat Verspätung, deshalb komme ich später. = Der Zug hat Verspätung, denn ... 三种说法语义相同，语序不同。'
      ],
      formula: '主句 + [连词 + ... + V]  ｜  [连词 + ... + V], + V + 主语（从句前置，主句倒装）',
      tables: [
        { title: '状语从句逻辑关系四形式转换表', headers: ['逻辑', '从属连词（尾位V）', '连接副词（倒装）', '介词 + 格'], rows: [
          ['原因', 'weil, da', 'deshalb, daher', 'wegen / aufgrund + G'],
          ['让步', 'obwohl, obgleich', 'trotzdem, dennoch', 'trotz + G'],
          ['条件', 'wenn, falls, sofern', 'sonst, andernfalls', 'bei + D / im Falle + G'],
          ['结果', 'sodass', 'folglich, also', 'infolgedessen + G'],
          ['时间-之后', 'nachdem', 'danach, anschließend', 'nach + D'],
          ['时间-同时', 'während, solange', 'gleichzeitig', 'während + G'],
          ['目的', 'damit', 'dazu, dafür', 'zu / zwecks + D/G'],
          ['方式', 'indem', 'dadurch', 'durch + A']
        ]}
      ],
      examples: [
        { de: 'Nachdem der Vertrag unterschrieben worden war, begannen die Bauarbeiten.', zh: '合同签署之后，施工开始了。', en: 'After the contract had been signed, construction began.' },
        { de: 'Obwohl die Kosten gestiegen sind, bleibt das Projekt attraktiv.', zh: '尽管成本上升，该项目仍然具有吸引力。', en: 'Although costs have risen, the project remains attractive.' },
        { de: 'Man verbessert sein Deutsch, indem man täglich liest und schreibt.', zh: '人们通过每天阅读和写作来提高德语。', en: 'One improves one\'s German by reading and writing daily.' }
      ],
      pitfalls: '最大陷阱：nachdem 从句若先发生，从句要用完成时或过去完成时，主句用现在时或过去时（不能主从句都用现在时画等号）。另外位于句首的从句整体算第一位，主句变位动词必须紧接在逗号后。',
      quiz: [
        { q: '填空：___ ich in Deutschland war, habe ich viele Städte besucht.', options: ['Wenn', 'Als', 'Obwohl', 'Damit'], answer: 1, explain: '过去发生的一次性事件用 als。' },
        { q: '填空：___ es stark regnete, gingen wir spazieren.', options: ['Weil', 'Obwohl', 'Damit', 'Sodass'], answer: 1, explain: '语义为让步“尽管下大雨”，用 obwohl。' },
        { q: '填空：Man lernt eine Sprache besser, ___ man sie täglich benutzt.', options: ['damit', 'indem', 'bevor', 'bis'], answer: 1, explain: 'indem 表方式“通过…方式”。' }
      ]
    },
    {
      id: 'g39', level: 'A2', category: '比较与程度', title: '比较级、最高级与程度修饰进阶',
      enTitle: 'Comparatives, Superlatives & Degree Modifiers',
      summary: '除了 -er/als 与 am -sten，还需掌握 viel/immer/wesentlich 等程度副词、so...wie 等同句以及越…越…结构。',
      explanation: [
        '原级等同：so + 形容词原级 + wie（和…一样）：Er ist so groß wie sein Vater.；否定不等同：nicht so ... wie。比较级：形容词比较级 + als：Sie ist älter als ich. 最高级：作表语用 am + -sten（Das ist am besten），作定语用定冠词 + -ste（der beste Schüler）。',
        '不规则与变音：gut → besser → am besten；viel → mehr → am meisten；gern → lieber → am liebsten；hoch → höher → am höchsten；nah → näher → am nächsten；groß → größer → am größten；alt → älter → am ältesten；jung → jünger → am jüngsten。',
        '程度副词修饰比较级：viel / weit / bedeutend / erheblich + 比较级（…得多）：Er ist viel größer als ich.；noch + 比较级（更…一些）；immer + 比较级（越来越…）：Es wird immer kälter.；je ... desto/umso + 比较级（越…越…）。',
        '最高级的替代表达：用 sehr + 形容词，或用 absolut / äußerst / höchst / extrem 等强化副词；在比较范围中用 von allen / unter allen + Dativ：Sie ist die Beste unter allen Teilnehmern。'
      ],
      formula: 'so + Adj + wie  ｜  Adj-er + als  ｜  am + Adj-sten / der/die/das + Adj-ste  ｜  je + 比较级, desto + 比较级',
      tables: [
        { title: '常用不规则/变音比较级', headers: ['原级', '比较级', '最高级', '中文'], rows: [
          ['gut', 'besser', 'am besten', '好'],
          ['viel', 'mehr', 'am meisten', '多'],
          ['gern', 'lieber', 'am liebsten', '乐意'],
          ['hoch', 'höher', 'am höchsten', '高'],
          ['nah', 'näher', 'am nächsten', '近'],
          ['alt', 'älter', 'am ältesten', '年老/旧'],
          ['jung', 'jünger', 'am jüngsten', '年轻'],
          ['groß', 'größer', 'am größten', '大']
        ]}
      ],
      examples: [
        { de: 'Je länger ich in Deutschland lebe, desto besser verstehe ich die Kultur.', zh: '我在德国住得越久，就越能理解当地文化。', en: 'The longer I live in Germany, the better I understand the culture.' },
        { de: 'Dieses Hotel ist wesentlich teurer als das andere, aber es ist am bequemsten.', zh: '这家酒店比另一家贵得多，但最舒适。', en: 'This hotel is considerably more expensive than the other one, but it is the most comfortable.' },
        { de: 'Es wird immer wärmer, deshalb trinke ich lieber kaltes Wasser.', zh: '天气越来越热，所以我更愿意喝冷水。', en: 'It is getting warmer and warmer, so I prefer drinking cold water.' }
      ],
      pitfalls: '比较级后必须用 als，不能用 wie（*größer wie ich 错误）；原级等同才用 wie。最高级作定语必须带定冠词变格词尾：mit dem besten Freund。',
      quiz: [
        { q: '填空：Mein Bruder spricht ___ Englisch als ich.（好）', options: ['gut', 'besser', 'am besten', 'mehr gut'], answer: 1, explain: '有 als 用比较级，gut 的比较级为 besser。' },
        { q: '填空：___ mehr man übt, desto sicherer wird man.', options: ['Wenn', 'Je', 'Obwohl', 'Damit'], answer: 1, explain: 'je ... desto ... 固定结构“越…越…”。' },
        { q: '“和…一样大”的表达是：', options: ['größer als', 'so groß wie', 'am größten', 'mehr groß als'], answer: 1, explain: '原级等同用 so + Adj + wie。' }
      ]
    },
    {
      id: 'g40', level: 'A1', category: '实用表达', title: '数词、时间、日期与金额表达',
      enTitle: 'Numbers, Time, Dates & Money',
      summary: '德语数字读法“先个位后十位”，时间有正式与非正式两套表达，日期序数词与介词 am 密不可分。',
      explanation: [
        '基数词：0–12 为独立词（null, eins, zwei, drei, vier, fünf, sechs, sieben, acht, neun, zehn, elf, zwölf）；13–19 加 -zehn（dreizehn, vierzehn, sechzehn 去 s, siebzehn 去 en）；20–90 加 -zig/-ßig（zwanzig, dreißig, vierzig, fünfzig, sechzig, siebzig, achtzig, neunzig）；21–99 先个位后 und 再十位，连写：einundzwanzig, fünfundvierzig。',
        '大数：100 hundert (einhundert), 1000 tausend, 10000 zehntausend, 100000 hunderttausend, 1 000 000 eine Million（复数 Millionen），1 000 000 000 eine Milliarde。金额：1,50 € = ein Euro fünfzig（口语）；2,80 € = zwei Euro achtzig。',
        '时间（Uhrzeit）：正式/书面（24 小时制）：14:30 = vierzehn Uhr dreißig；口语 12 小时制：um halb drei（两点半!——注意 halb 表“半点前”，halb drei = 2:30）、Viertel nach drei（三点一刻）、Viertel vor vier（差一刻四点）、fünf nach halb vier（3:35）。提问：Wie spät ist es? / Wie viel Uhr ist es? / Um wie viel Uhr?',
        '日期与星期：日期用序数词 + am：am ersten Mai（5月1日）、am dritten Oktober（10月3日）、am 14. März（am vierzehnten März）。星期与月份：Montag–Sonntag（am Montag），Januar–Dezember（im Januar）。年：Jahr 1900 = neunzehnhundert；2000 = zweitausend；2010 = zweitausendzehn。',
        '时间介词：um（几点）、am（星期/日期）、im（月/季）、in（多少时间后：in zwei Wochen）、vor（…之前）、nach（…之后）、seit（自从…以来）、für（持续多久）、während（在…期间）。'
      ],
      formula: '21 = einundzwanzig  ｜  halb drei = 2:30  ｜  Viertel vor vier = 3:45  ｜  am ersten Mai',
      tables: [
        { title: '时间、日期与数字常用表达', headers: ['类别', '表达', '含义'], rows: [
          ['时间（正式）', '17:45 Uhr', 'siebzehn Uhr fünfundvierzig'],
          ['时间（口语）', 'halb neun', '8:30（八点半）'],
          ['时间（口语）', 'Viertel nach acht', '8:15'],
          ['日期', 'am 3. Oktober', 'am dritten Oktober（10月3日）'],
          ['年份', 'im Jahr 2026', 'im Jahr zweitausendsechsundzwanzig'],
          ['价格', '3,50 €', 'drei Euro fünfzig']
        ]}
      ],
      examples: [
        { de: 'Der Zug fährt um 14:45 Uhr von Gleis drei ab und kommt um halb fünf an.', zh: '火车 14:45 从 3 号站台出发，四点半到达。', en: 'The train departs at 14:45 from platform three and arrives at half past four.' },
        { de: 'Die Konferenz findet am fünften Mai im Hotel statt.', zh: '会议于五月五日在酒店举行。', en: 'The conference takes place on the fifth of May at the hotel.' },
        { de: 'Das Buch kostet zwölf Euro neunzig.', zh: '这本书 12.90 欧元。', en: 'The book costs twelve euros ninety.' }
      ],
      pitfalls: '最易错：halb drei 不是 3:30 而是 2:30；Viertel vor vier 是 3:45；问价格说 Was kostet...? 或 Wie viel kostet...?，不能直译英语 Wie viel Geld kostet...。',
      quiz: [
        { q: '口语时间 „halb acht“ 指的是：', options: ['8:30', '7:30', '8:00', '7:00'], answer: 1, explain: '德语 halb acht = 七点半（“向八点走去的一半”）。' },
        { q: '数字 47 的德语写法是：', options: ['vierzigsieben', 'siebenundvierzig', 'vierundsiebzig', 'siebzigvier'], answer: 1, explain: '德语先个位后十位：sieben + und + vierzig。' },
        { q: '“我在五月一号出发。”正确表达是：', options: ['Ich fahre im ersten Mai.', 'Ich fahre am ersten Mai.', 'Ich fahre um ersten Mai.', 'Ich fahre an der ersten Mai.'], answer: 1, explain: '具体日期用介词 am + 序数词变格：am ersten Mai。' }
      ]
    },
    {
      id: 'g41', level: 'B2', category: '学术写作', title: '语篇连接词与论证框架（B2–C1 写作必备）',
      enTitle: 'Discourse Connectors & Argumentative Framework',
      summary: '德福、DSH 与专八写作的得分关键之一：用逻辑连接词清晰组织“引入—支持—让步反驳—结论”四步论证。',
      explanation: [
        '引入观点：Zunächst einmal / Einerseits / In der heutigen Gesellschaft / Immer mehr Menschen ... 注意名词化主语比“ich denke”更正式。',
        '递进与补充：außerdem, darüber hinaus, zudem, des Weiteren（此外）；nicht nur ... sondern auch ...（不仅…而且）；ein weiterer Aspekt ist ...',
        '对比与转折：andererseits（另一方面）、im Gegensatz dazu（与此相反）、hingegen（相比之下）、jedoch/wiederum（然而）；让步：zwar ... aber/doch ...（固然…但是…）、obwohl ... dennoch ...、zugegebenermaßen（诚然）、einschränkend muss man sagen, dass ...',
        '因果与论证：daher, deshalb, aus diesem Grund, folglich, infolgedessen, demzufolge；belegt durch / gestützt auf / wie aus den Daten hervorgeht ...；Es lässt sich zeigen, dass ...',
        '总结与立场：Zusammenfassend / Insgesamt betrachtet / Aus den genannten Gründen ergibt sich, dass ... / Meines Erachtens (Erachten) nach ... / Es plädiert für ... 避免在正式学术写作中频繁用口语式 Ich finde...。'
      ],
      formula: '结构四步：Einleitung → Pro/Argumente → Contra/Abwägung → Fazit mit eigener Position',
      tables: [
        { title: '连接词语序与语体对照', headers: ['功能', '从属连词（尾位动词）', '连接副词（倒装主句）', '正式/书面表达'], rows: [
          ['递进', '—', 'außerdem, zudem', 'darüber hinaus, des Weiteren'],
          ['转折/对比', 'während, wohingegen', 'hingegen, jedoch', 'im Gegensatz dazu'],
          ['让步', 'obwohl, wenngleich', 'dennoch, trotzdem', 'zugegebenermaßen'],
          ['因果', 'weil, da', 'deshalb, folglich', 'infolgedessen, aus diesem Grund'],
          ['总结', '—', 'also, insgesamt', 'zusammenfassend betrachtet']
        ]}
      ],
      examples: [
        { de: 'Zwar bringt die Technik viele Erleichterungen, jedoch darf man ihre sozialen Folgen nicht übersehen.', zh: '技术固然带来许多便利，但不应忽视其社会后果。', en: 'Admittedly technology brings many conveniences, yet its social consequences must not be overlooked.' },
        { de: 'Darüber hinaus ist darauf hinzuweisen, dass Bildung eine langfristige Investition darstellt.', zh: '此外还应指出，教育是一项长期投资。', en: 'Furthermore, it should be pointed out that education represents a long-term investment.' },
        { de: 'Aus den genannten Gründen plädiere ich dafür, frühzeitige Sprachförderung auszubauen.', zh: '基于上述理由，我主张大力发展早期语言支持。', en: 'For the reasons mentioned, I advocate expanding early language support.' }
      ],
      pitfalls: '写作扣分点：连接词语序错误（deshalb 后必须动词+主语）；通篇只用 und/aber/weil；过度堆砌高难词导致逻辑断裂。每段第一句应是主题句（Thesis statement）。',
      quiz: [
        { q: '下列哪个连接副词后主句需要倒装（动词在主语前）？', options: ['obwohl', 'deshalb', 'weil', 'dass'], answer: 1, explain: 'deshalb 是连接副词，占主句第一位，变位动词第二位、主语第三位。' },
        { q: '表示“固然…然而…”的典型学术句式是：', options: ['Zwar ..., jedoch ...', 'Weil ..., deshalb ...', 'Wenn ..., dann ...', 'Damit ..., sodass ...'], answer: 0, explain: 'Zwar ... jedoch/aber ... 表让步转折，语体正式。' }
      ]
    },
    {
      id: 'g42', level: 'B1', category: '构词法', title: '德语构词法：前缀、后缀与复合词',
      enTitle: 'Word Formation: Prefixes, Suffixes & Compounds',
      summary: '掌握高频前缀后缀可快速猜出陌生词词性与词义，是 A2–C1 阅读词汇量暴增的核心杠杆。',
      explanation: [
        '名词后缀（决定性别）：-ung（die Zeitung, die Entwicklung, die Lösung）几乎全为阴性；-heit/-keit（die Freiheit, die Möglichkeit, die Schwierigkeit）阴性；-schaft（die Freundschaft, die Wissenschaft）阴性；-tion/-sion（die Information, die Diskussion）阴性；-tät/-ion/-ik（die Universität, die Politik）阴性；-chen/-lein（das Mädchen, das Büchlein）中性；-ment/-um/-ium（das Dokument, das Museum）中性；-er/-ler/-ner（der Lehrer, der Künstler）阳性；-ismus（der Tourismus, der Realismus）阳性。',
        '形容词后缀：-ig（wichtig, ruhig）、-lich（freundlich, verständlich）、-isch（typisch, politisch）、-bar（machbar, lösbar 表“可…的”）、-sam（achtsam, sparsam）、-los（arbeitslos, hoffnungslos 表“无…的”）、-reich（erfolgreich, hilfreich 表“富含…的”）、-voll（sinnvoll, respektvoll）。',
        '动词不可分前缀语义：be-（使及物/获得：besuchen, bekommen）、ent-（去除/开始：entfernen, entstehen）、er-（使成为/结果：erklären, erleichtern）、ge-（结果状态：gefallen, gehören）、ver-（错误/离开/消耗：vergessen, verreisen, verbrauchen）、zer-（破坏：zerbrechen, zerstören）。',
        '复合词（Komposita）：德语可将多个词干拼成一个长词，最右词决定词性及性别（der Tisch + die Decke → die Tischdecke；die Arbeit + der Platz → der Arbeitsplatz；注意连接符 -s-, -en-, -n-, -er-）。阅读长词时从右往左拆解即可：Arbeitslosigkeitsversicherung = Arbeit + s + los + ig + keit + s + Versicherung。',
        '形容词名词化：由形容词/分词直接大写作名词，仍按形容词词尾变格：der Deutsche（德国人）、ein Bekannter（一位熟人）、das Gute（善/好处）、die Erwachsenen（成年人）。'
      ],
      formula: '名词化：Verb + -ung (die) / Adj + -heit,-keit (die)  ｜  形容词：Nomen + -los/-bar/-reich/-voll',
      tables: [
        { title: '高频前缀后缀构词规律', headers: ['类别', '后缀/前缀', '例词', '词性或含义'], rows: [
          ['名词阴性', '-ung, -heit, -keit, -schaft, -tion', 'Entwicklung, Freiheit, Möglichkeit, Freundschaft', '全部 die'],
          ['名词中性', '-chen, -lein, -ment, -um', 'Mädchen, Büchlein, Dokument, Museum', '全部 das'],
          ['形容词', '-bar, -los, -reich, -voll, -sam', 'lösbar, arbeitslos, erfolgreich, sinnvoll', '可…/无…/富含…'],
          ['动词不可分', 'be-, ver-, er-, ent-, zer-', 'besuchen, verstehen, erklären, entstehen', '不重读、不加 ge-'],
          ['动词可分', 'ab-, an-, auf-, aus-, ein-, mit-', 'abfahren, anrufen, aufstehen, einkaufen', '重读、主句分离']
        ]}
      ],
      examples: [
        { de: 'Durch die zunehmende Arbeitslosigkeit entstand großer politischer Handlungsbedarf.', zh: '由于失业率不断上升，产生了巨大的政治行动需求。', en: 'Due to increasing unemployment, there was a great need for political action.' },
        { de: 'Diese Aufgabe ist ohne Hilfsmittel leider nicht lösbar.', zh: '可惜这项任务没有辅助工具就无法解决。', en: 'Unfortunately this task is not solvable without aids.' },
        { de: 'Ein guter Arbeitsplatz setzt eine sinnvolle Work-Life-Balance voraus.', zh: '一份好的工作需要合理的工作与生活平衡作为前提。', en: 'A good job presupposes a meaningful work-life balance.' }
      ],
      pitfalls: '不要把 -bar 形容词误解为一般形容词：lösbar = 可以被解决的（含被动含义）；-los 表否定（arbeitslos 失业）；复合词的性别看最后一个词，不要看第一个词。',
      quiz: [
        { q: '“可解决的”对应哪个德语词？', options: ['lösend', 'lösbar', 'löslich?', 'gelöst'], answer: 1, explain: 'lösen + -bar → lösbar（可解决的）。' },
        { q: '复合词 „die Arbeitsstelle“ 的性别由哪个成分决定？', options: ['die Arbeit', 'die Stelle', '整体无性别', '取决于语境'], answer: 1, explain: '德语复合词的词性与性由最右侧的基本词决定：die Stelle → die Arbeitsstelle。' },
        { q: '下列哪个后缀构成的形容词表示“没有…的”？', options: ['-reich', '-voll', '-los', '-bar'], answer: 2, explain: '-los 表示缺乏/没有：arbeitslos（失业的）, hoffnungslos（绝望的）。' }
      ]
    },
    {
      id: 'g43', level: 'B2', category: '语态进阶', title: '被动语态进阶：情态被动、状态被动与不可分动词',
      enTitle: 'Advanced Passive: Modal, Stative & Inseparable Verbs',
      summary: '区分过程被动（Vorgangspassiv）与状态被动（Zustandspassiv），掌握情态动词被动、完成时被动（worden）及被动中的施事与工具。',
      explanation: [
        '过程被动（Vorgangspassiv）强调动作过程：werden（各时态变位） + Partizip II。现在时：Das Haus wird gebaut；过去时：wurde gebaut；现在完成时：ist gebaut worden（注意是 worden，不是 geworden，因为无表语功能）；过去完成时：war gebaut worden；将来时：wird gebaut werden。',
        '状态被动（Zustandspassiv）强调动作完成后的结果状态：sein + Partizip II：Das Haus ist gebaut（房子建好了，状态）；Das Fenster ist geöffnet（窗开着）对比 Das Fenster wird geöffnet（窗正在被打开）。时态一般只有现在时和过去时（war gebaut）。',
        '情态动词被动：müssen/können/sollen/dürfen/wollen + Partizip II + werden（原形放句尾）：Die Hausaufgaben müssen heute gemacht werden.；过去时：mussten gemacht werden；完成时：haben gemacht werden müssen。',
        '施事与工具：人用 von + Dativ；媒介/工具/原因用 durch + Akkusativ；无施事时常用 man + 主动句替代。不可分动词（besuchen, erklären, entwickeln）同样可构成被动：Das Museum wird täglich besucht. 反身动词不能构成被动。',
        '被动与中动态/替代形式的辨析：Das Buch verkauft sich gut（这本书卖得好，反身中动）vs Das Buch wird gut verkauft（书被卖得不错）；Das Problem lässt sich lösen = Das Problem kann gelöst werden。'
      ],
      formula: 'Vorgang: werden + Partizip II  ｜  Zustand: sein + Partizip II  ｜  Modal: Modalverb + Partizip II + werden',
      tables: [
        { title: '过程被动 vs 状态被动时态表（öffnen）', headers: ['时态', '过程被动（动作）', '状态被动（结果）', '中文'], rows: [
          ['现在时', 'Die Tür wird geöffnet.', 'Die Tür ist geöffnet.', '门正在被打开 / 门开着'],
          ['过去时', 'Die Tür wurde geöffnet.', 'Die Tür war geöffnet.', '门当时被打开了 / 当时开着'],
          ['现在完成时', 'Die Tür ist geöffnet worden.', '—（少见）', '门已经被打开'],
          ['情态被动', 'Die Tür muss geöffnet werden.', '—（少见）', '门必须被打开']
        ]}
      ],
      examples: [
        { de: 'Die Unterlagen müssen bis Ende der Woche eingereicht werden.', zh: '材料必须在本周末前提交。', en: 'The documents must be submitted by the end of the week.' },
        { de: 'Der Unfall wurde von einem Zeugen gemeldet und von der Polizei untersucht.', zh: '事故由一名目击者报告，并由警方调查。', en: 'The accident was reported by a witness and investigated by the police.' },
        { de: 'Nach dem Umbau ist die Bibliothek modern eingerichtet.', zh: '翻修后，图书馆布置得很现代化（状态）。', en: 'After the renovation, the library is modernly furnished.' }
      ],
      pitfalls: '高频错误：完成时写成 *ist gemacht geworden（应为 worden）；状态被动和过程被动混用；情态被动把 werden 漏掉。',
      quiz: [
        { q: '填空：Die Rechnung muss heute ___ werden.', options: ['bezahlen', 'bezahlt', 'bezahlte', 'bezahlen wird'], answer: 1, explain: '情态动词被动：muss + Partizip II（bezahlt）+ werden。' },
        { q: '下列句子中哪一句是状态被动（Zustandspassiv）？', options: ['Das Fenster wird geöffnet.', 'Das Fenster ist geöffnet.', 'Das Fenster wurde geöffnet.', 'Man öffnet das Fenster.'], answer: 1, explain: 'sein + Partizip II 表结果状态：窗户开着。' },
        { q: '过程被动现在完成时的正确形式是：', options: ['ist gemacht geworden', 'ist gemacht worden', 'wird gemacht worden', 'hat gemacht werden'], answer: 1, explain: '过程被动完成时用 worden（无 ge-）。' }
      ]
    },
    {
      id: 'g44', level: 'B2', category: '间接引语', title: '间接引语与转述动词（Konjunktiv I 深化）',
      enTitle: 'Reported Speech & Reporting Verbs',
      summary: '新闻与学术写作中使用 Konjunktiv I（第一虚拟式）客观转述他人观点，与说话人拉开距离、不背书其真实性。',
      explanation: [
        '构成：不定式词干 + 第一虚拟式词尾：-e, -est, -e, -en, -et, -en。例：sagen → er sage；kommen → er komme；studieren → er studiere；sein 特殊：ich sei, du seiest, er sei, wir seien, ihr seiet, sie seien；haben：er habe；werden：er werde；können：er könne；müssen：er müsse；dürfen：er dürfe；wollen：er wolle；sollen：er solle。',
        '无歧义替代原则：当 Konjunktiv I 形式与直陈式现在时同形时（如复数 sie haben，或多数动词的 wir/sie 形式），改用 Konjunktiv II（hätten, würden, könnten）以避免读成直接引语：Sie sagen, sie hätten keine Zeit.',
        '各时态构成：（1）同时：直接使用 KI 现在时（Er sagt, er sei krank）；（2）先时（过去）：haben/sein 的 KI + Partizip II（Er sagte, er habe das Buch gelesen / er sei nach Berlin gefahren）；（3）将来：werden 的 KI + 不定式（Er sagt, er werde kommen）。',
        '常见转述动词与句型：behaupten（声称）、betonen（强调）、erklären（解释）、feststellen（指出）、hinzufügen（补充）、fordern（要求，常配 zu 不定式）、berichten（报道）、laut + D/G（据…称：Laut dem Bericht sei ...）、zufolge（据…：Dem Bericht zufolge ...）。',
        '客观性标记与立场距离：不仅用 KI，还可使用 angeblich（据称）、angeblich? / vorgeblich、nach Angaben von + D、wie es heißt 等；直接引语转为间接引语时注意人称代词（ich → er/sie）和物主冠词（mein → sein/ihr）同步转换。'
      ],
      formula: '转述动词 + , + 主语 + 动词(KI) + ...  ｜  过去：habe/sei + Partizip II  ｜  同形时改用 KII（würde/hätte/könnte）',
      tables: [
        { title: 'Konjunktiv I 高频变位与替代', headers: ['动词', '直陈式 er', 'Konjunktiv I er', '复数 sie (KI)'], rows: [
          ['sein', 'ist', 'sei', 'seien'],
          ['haben', 'hat', 'habe', 'hätten (KII)'],
          ['werden', 'wird', 'werde', 'würden (KII)'],
          ['können', 'kann', 'könne', 'könnten (KII)'],
          ['kommen', 'kommt', 'komme', 'kommen (同形→KII kämen)'],
          ['studieren', 'studiert', 'studiere', 'studierten (KII)']
        ]}
      ],
      examples: [
        { de: 'Der Minister betonte, die Reform sei notwendig und werde noch in diesem Jahr umgesetzt.', zh: '部长强调，改革是必要的，并将于今年内落实。', en: 'The minister emphasized that the reform was necessary and would be implemented this year.' },
        { de: 'Die Zeitung berichtete, der Fahrer habe das Signal übersehen.', zh: '报纸报道称，司机当时没看到信号灯。', en: 'The newspaper reported that the driver had overlooked the signal.' },
        { de: 'Viele Experten fordern, mehr Geld in die Bildung zu investieren.', zh: '许多专家要求向教育投入更多资金。', en: 'Many experts demand investing more money in education.' }
      ],
      pitfalls: '不要把第一虚拟式（Konjunktiv I）和第二虚拟式（Konjunktiv II）混淆：间接引语优先 KI，仅在同形歧义时退用 KII。写作中若直接引语标点去掉后人称未转换也是常见错误。',
      quiz: [
        { q: '间接引语填空：Er sagt, er ___ müde.（sein 的 KI）', options: ['ist', 'sei', 'wäre', 'seien'], answer: 1, explain: 'sein 的第三人称单数第一虚拟式为 sei。' },
        { q: '转述过去发生的事：Sie behauptet, sie ___ das nicht gewusst.', options: ['hat', 'habe', 'hätte', 'wird'], answer: 1, explain: 'Konjunktiv I 完成时：habe + Partizip II（gewusst）。' },
        { q: '当 Konjunktiv I 与直陈式同形时，通常使用：', options: ['Konjunktiv II 替代', '一律用现在时', '改为祈使句', '直接删掉动词'], answer: 0, explain: '为避免与直陈式歧义，同形时改用 Konjunktiv II（如 hätten, würden, könnten）。' }
      ]
    },
    {
      id: 'g45', level: 'B2', category: '虚拟式深化', title: '第二虚拟式特殊句型：als ob、ohne dass、an deiner Stelle',
      enTitle: 'Special Subjunctive II Constructions',
      summary: '除基本 wenn 非真实条件句外，als ob、ohne dass/zu、als wäre、固定建议句型与委婉表达都是 B2/C1 口语写作高频结构。',
      explanation: [
        '非真实比较从句：als ob / als wenn + 第二虚拟式（变位动词在从句末尾；或 als + 变位动词紧接第二位）：Er tut so, als ob er alles wüsste. = Er tut so, als wüsste er alles.（他装得好像什么都懂。）',
        '非真实结果/伴随：ohne dass + 虚拟式（不同主语）或 ohne ... zu + Infinitiv（同主语）：Er ging weg, ohne dass wir es bemerkten. / Er ging weg, ohne sich zu verabschieden.',
        '非真实条件句倒装省略 wenn：Wäre ich reicher, würde ich mehr reisen. = Wenn ich reicher wäre, ...；Hätte ich das gewusst, wäre ich gekommen. 这种倒装在考试写作中非常地道。',
        '建议与立场句型：An deiner/Ihrer Stelle würde ich ...（如果我是你…）；Es wäre besser, wenn ...；Ich würde vorschlagen, dass ...；Statt ... würde ich lieber ...；虚拟式情态动词表礼貌或谨慎：Ich könnte mir vorstellen, dass ... / Dürfte ich ...? / Wäre es möglich, ...?',
        '过去非真实（C1）：hätte/wäre + Partizip II：Wenn wir früher losgefahren wären, hätten wir den Zug erreicht. 情态动词替换：hätte + 不定式 + 情态原形（hätte helfen können / hätte warten müssen）。'
      ],
      formula: 'als ob + ... + V(KII)  ｜  Wäre ich ..., würde ich ...  ｜  An deiner Stelle würde ich ...',
      tables: [
        { title: '第二虚拟式高频固定句型', headers: ['句型', '示例', '中文'], rows: [
          ['als ob / als wenn', 'Er tut so, als ob er nichts wüsste.', '他装得好像什么都不知道。'],
          ['ohne ... zu', 'Sie ging, ohne ein Wort zu sagen.', '她一句话没说就走了。'],
          ['wenn 省略倒装', 'Hätte ich Zeit, würde ich mitkommen.', '如果我有时间就一起来。'],
          ['An deiner Stelle', 'An deiner Stelle würde ich das Angebot annehmen.', '如果我是你，我会接受提议。'],
          ['过去非真实', 'Wenn ich das gewusst hätte, wäre ich gekommen.', '早知道我就来了。']
        ]}
      ],
      examples: [
        { de: 'Er tat so, als hätte er die Nachricht nie erhalten.', zh: '他装得好像从没收到那条消息一样。', en: 'He acted as if he had never received the message.' },
        { de: 'An Ihrer Stelle würde ich vor der Unterschrift einen Anwalt konsultieren.', zh: '如果我是您，签字前我会咨询律师。', en: 'If I were you, I would consult a lawyer before signing.' },
        { de: 'Ohne deine Unterstützung hätte ich das Projekt nicht rechtzeitig abschließen können.', zh: '没有你的支持，我不可能按时完成项目。', en: 'Without your support, I would not have been able to finish the project on time.' }
      ],
      pitfalls: 'als ob 从句里也可用直陈式（表真实），但虚拟式更规范；ohne ... zu 要求主从句主语一致，主语不一致必须用 ohne dass + 虚拟式。',
      quiz: [
        { q: '填空：Er tut so, ___ er alles wüsste.', options: ['als ob', 'weil', 'damit', 'bevor'], answer: 0, explain: '非真实比较从句固定用 als ob + 虚拟式。' },
        { q: '把 “Wenn ich Zeit hätte, ...” 用倒装改写（省略 wenn）：', options: ['Habe ich Zeit, ...', 'Hätte ich Zeit, ...', 'Habe ich Zeit hätte, ...', 'Hätte Zeit ich, ...'], answer: 1, explain: '省略 wenn 时，第二虚拟式变位动词 hätte 置于句首。' }
      ]
    },
    {
      id: 'g46', level: 'B2', category: '关系从句进阶', title: '关系从句进阶：介词提前、dessen/deren 与 was/wo',
      enTitle: 'Advanced Relative Clauses',
      summary: '除基本 der/die/das 关系代词外，需掌握介词 + 关系代词、第二格 dessen/deren、关系副词 wo/wohin/woher 以及 was/womit 指代整句。',
      explanation: [
        '介词 + 关系代词：介词可放在关系代词前（书面正式），也可放从句末尾（口语）：Die Stadt, in der ich wohne, ... = Die Stadt, die ich in wohne? 不可省略介词，但口语中常把介词放句尾（Die Stadt, die ich in wohne — 较少见，标准仍以介词提前为主）。',
        '第二格关系代词：dessen/deren 表所属，且其后的名词不加定冠词：Der Mann, dessen Auto vor der Tür steht, ...（那个车停在门前的男人）；Die Frau, deren Kinder in Berlin leben, ...；复数 deren。',
        '指代整句或不定代词：用 was 作关系代词指代前面整个陈述、alles, nichts, etwas, vieles 等：Er hat alles gesagt, was er wusste.（他说了所知道的一切）；Was du sagst, stimmt（你说得对）。介词形式为 womit, worüber, woran 等：Das ist alles, worüber wir gesprochen haben.',
        '关系副词与地点：wo 指地点（Die Stadt, wo ich aufgewachsen bin，口语/替代 in der），wohin（方向，书面较少，常用 in das/in die），woher。时间关系也可用 wo/da：In dem Moment, wo er kam, ...',
        '扩展关系从句：关系代词前带形容词词尾按所属格变化，关系从句嵌套时注意保持各从句尾位动词。写作中适度使用关系从句可提升句子复杂度和得分。'
      ],
      formula: '先行词 , [介词 + 关系代词（性数看先行词，格看从句）] + ... + V',
      tables: [
        { title: '关系代词与替代形式', headers: ['形式', '用法', '示例'], rows: [
          ['der/die/das/die', '指代名词，按性数格变化', 'Der Mann, den ich gesehen habe, ...'],
          ['介词 + dem/der/denen', '从句需要介词宾语', 'Die Stadt, in der ich wohne, ...'],
          ['dessen/deren', '表所属（第二格）', 'Die Frau, deren Sohn Arzt ist, ...'],
          ['was', '指代整句 / alles, nichts, etwas', 'Alles, was er sagte, war richtig.'],
          ['womit/worüber/woran', '指代整句 + 介词', 'Das Thema, worüber wir diskutieren, ...'],
          ['wo/wohin/woher', '地点/方向关系副词', 'Das Haus, wo wir wohnen, ...']
        ]}
      ],
      examples: [
        { de: 'Die Universität, an der ich studiert habe, hat einen sehr guten Ruf.', zh: '我读过书的那所大学声誉很好。', en: 'The university where I studied has a very good reputation.' },
        { de: 'Die Autorin, deren Bücher weltweit gelesen werden, lebt in Berlin.', zh: '那位作品风靡全球的女作家住在柏林。', en: 'The author whose books are read worldwide lives in Berlin.' },
        { de: 'Alles, worauf es in diesem Projekt ankommt, ist eine klare Kommunikation.', zh: '这个项目的关键所在，是清晰的沟通。', en: 'Everything that matters in this project is clear communication.' }
      ],
      pitfalls: '关系代词的性数永远看先行词，格看从句；dessen/deren 后面的名词不加冠词；指代整句不能用 der/die/das，要用 was 或 wo(r)+介词。',
      quiz: [
        { q: '填空：Das ist der Kollege, ___ ich das Buch geliehen habe.', options: ['dem', 'den', 'der', 'dessen'], answer: 0, explain: '先行词 der Kollege 阳性，从句动词 leihen 搭配 Dativ（给某人借）→ dem。' },
        { q: '填空：Die Stadt, ___ ich aufgewachsen bin, liegt am Rhein.', options: ['wo', 'wohin', 'woher', 'was'], answer: 0, explain: '表静态地点用关系副词 wo（或 in der）。' },
        { q: '填空：Das Buch, ___ Titel mir gefällt, ist neu.', options: ['der', 'dessen', 'deren', 'dem'], answer: 1, explain: '书名“属于”书，用第二格关系代词 dessen（中性单数 Buch）。' }
      ]
    },
    {
      id: 'g47', level: 'C1', category: '学术句法', title: '分词结构与状语从句压缩（Partizipialkonstruktionen 深化）',
      enTitle: 'Advanced Participial Constructions & Clause Condensation',
      summary: '科技、新闻与学术德语的标志性句法：用第一/第二分词短语代替 weil/wenn/nachdem/indem 从句，使表达凝练客观。',
      explanation: [
        '第一分词（Partizip I = Infinitiv + d）表主动、同时或持续：die steigende Nachfrage（不断上升的需求）；作状语表原因/方式/同时：Von den Ergebnissen ausgehend, formulierte er neue Hypothesen（从结果出发…）；Sich auf Studien stützend, argumentiert der Autor...（作者依托研究论证…）。',
        '第二分词（Partizip II）表被动、完成或状态：Gemessen an den Vorjahren（与往年相比）、Genauer betrachtet（仔细来看）、Streng genommen（严格来说）、Gestützt auf neue Daten（基于新数据）、Vor diesem Hintergrund betrachtet（在此背景下审视）。',
        '压缩规则：当从句与主句主语一致且表原因/时间/让步时，可压缩为分词短语：（1）主动：weil er die Lage kennt → Die Lage kennend, ...；（2）被动：weil er von der Kritik nicht beirrt wurde → Von der Kritik unbeirrt, ...；（3）完成先时：nachdem sie das Examen bestanden hatte → Das Examen bestanden, begann sie zu arbeiten。',
        '学术固定分词短语与功能表达：ausgehend von + D（从…出发）、abgesehen von + D（撇开…）、angesichts + G（鉴于）、gemessen an + D（与…相比）、vorausgesetzt, dass...（前提是…）、davon unberührt / ungeachtet + G（不受…影响）。',
        '注意事项：分词短语必须有逻辑主语并与主句主语一致（避免悬垂修饰）；阅读长句时先找主句的谓语动词，把逗号之间的分词短语剥离出来理解。'
      ],
      formula: 'Partizip I + 宾语/状语 , 主句  ｜  Partizip II + 状语 , 主句',
      tables: [
        { title: '分词短语 ↔ 从句转换', headers: ['分词结构', '等值从句', '中文'], rows: [
          ['Von der Kritik unbeirrt, setzte sie ihre Arbeit fort.', 'Obwohl sie von der Kritik nicht beirrt wurde, ...', '不为批评所动'],
          ['Genauer betrachtet, ist das Ergebnis überzeugend.', 'Wenn man es genauer betrachtet, ...', '仔细来看'],
          ['Gestützt auf neue Studien, argumentiert der Autor ...', 'Weil sich der Autor auf neue Studien stützt, ...', '基于新研究'],
          ['Das Examen bestanden, begann sie zu arbeiten.', 'Nachdem sie das Examen bestanden hatte, ...', '通过考试后']
        ]}
      ],
      examples: [
        { de: 'Streng genommen erfüllt der Entwurf nicht alle Anforderungen der Ausschreibung.', zh: '严格来说，这份方案并未满足招标的所有要求。', en: 'Strictly speaking, the draft does not meet all requirements of the tender.' },
        { de: 'Gemessen an den Erwartungen fiel das Ergebnis überraschend positiv aus.', zh: '与预期相比，结果出乎意料地积极。', en: 'Measured against expectations, the result turned out surprisingly positive.' },
        { de: 'Ausgehend von diesen Befunden lässt sich ableiten, dass frühzeitige Förderung wirksam ist.', zh: '基于这些发现可以推导出，早期支持是有效的。', en: 'Starting from these findings, it can be deduced that early support is effective.' }
      ],
      pitfalls: '常见错误：分词短语主语与主句不一致（如 *In Berlin angekommen, war das Hotel schön —— angekommen 的主语应是“我/他们”而非酒店）。写作时若不确定直接用从句或介词短语替代更安全。',
      quiz: [
        { q: '“严格来说”的规范德语固定分词短语是：', options: ['Streng genommen', 'Streng nehmen', 'Streng genommene', 'Zu streng nehmen'], answer: 0, explain: 'Streng genommen 是第二分词固定短语“严格来说”。' },
        { q: '“基于新数据”可表达为：', options: ['Gestützt auf neue Daten', 'Stützt auf neue Daten', 'Stützen neue Daten', 'Zu stützen neue Daten'], answer: 0, explain: '第二分词短语 Gestützt auf + A（基于/依托…）。' }
      ]
    },
    {
      id: 'g48', level: 'B1', category: '语序总复习', title: '德语语序总复习：框型结构、倒装与强调',
      enTitle: 'German Word Order: Bracket, Inversion & Emphasis',
      summary: '德语语序的核心不是固定 SVO，而是“动词第二位”与“框型结构（Satzklammer）”：变位动词占第二位，其余动词成分（前缀/不定式/分词）放句尾。',
      explanation: [
        '陈述句框型（Satzklammer）：第一位可以是主语、时间/地点状语、从句等；第二位永远是变位动词；句尾是动词剩余部分（不定式、第二分词、可分前缀）：Heute hat er seine Hausaufgaben gemacht. / Morgen muss ich früh aufstehen.',
        '倒装规则：当状语或从句位于句首占第一位时，变位动词保持第二位，主语移到动词之后（Inversion）：Am Wochenende gehe ich ins Kino. / Wenn es regnet, bleibe ich zu Hause.',
        '从句语序（尾位动词 / Verbendstellung）：从属连词（dass, weil, wenn, obwohl, dass 等）或关系代词引导的从句中，变位动词位于句尾：Ich weiß, dass er morgen nach Berlin fährt. 可分动词在从句中不分离：..., weil er früh aufsteht.',
        '特殊语序：是非疑问句动词居首位（Kommst du?）；祈使句动词居首位（Komm bitte!）；W 疑问句疑问词第一位、动词第二位；比较结构 je ... desto ... 中 desto 后必须“比较级 + 动词 + 主语”。',
        '信息焦点与语序调整：德语倾向于把已知信息放前、新信息或强调成分放后（主谓宾常有“旧→新”倾向）；强调成分可通过前置或 nur/auch/sogar 等焦点词突出。'
      ],
      formula: '[成分1] + V(第二位) + 主语(若成分1非主语) + ... + [动词剩余部分：前缀/不定式/分词]',
      tables: [
        { title: '各类句型动词位置对照', headers: ['句型', '位置结构', '示例'], rows: [
          ['陈述句', '成分1 + V + 主语 + ... + 动词尾', 'Heute kaufe ich ein Buch.'],
          ['W 疑问句', 'W词 + V + 主语 + ...', 'Wo wohnst du?'],
          ['是非疑问句', 'V + 主语 + ...?', 'Wohnst du in Berlin?'],
          ['从句', '连词 + 主语 + ... + V', 'Ich bleibe, weil ich krank bin.'],
          ['可分动词从句', '连词 + 主语 + ... + 前缀+V', '..., weil er um 7 Uhr aufsteht.'],
          ['je...desto', 'Je + 比较级 + ... + V, desto + 比较级 + V + 主语', 'Je mehr ich übe, desto besser spreche ich.']
        ]}
      ],
      examples: [
        { de: 'Am Montag muss ich leider sehr früh aufstehen.', zh: '周一我不得不很早就起床。', en: 'On Monday I unfortunately have to get up very early.' },
        { de: 'Er sagt, dass er das Buch, das ich empfohlen habe, schon gelesen hat.', zh: '他说他已经读了我推荐的那本书。', en: 'He says that he has already read the book I recommended.' },
        { de: 'Je intensiver man eine Sprache nutzt, desto schneller vergisst man sie nicht.', zh: '一门语言用得越频繁，就越不容易忘记。', en: 'The more intensively one uses a language, the less quickly one forgets it.' }
      ],
      pitfalls: '最常错：把状语提前后忘记倒装（*Heute ich gehe...）；从句里可分动词拆开写（*..., weil er steht früh auf）；nesting 从句时忘记各从句都要尾位动词。',
      quiz: [
        { q: '选择正确倒装：Heute ___ ich zur Universität.', options: ['ich gehe', 'gehe', 'geht', 'gehen'], answer: 1, explain: 'Heute 占第一位，变位动词 gehe 第二位，主语 ich 第三位。' },
        { q: '填空：Er bleibt zu Hause, weil er heute viel ___ . (arbeiten)', options: ['arbeitet', 'arbeitet er', 'er arbeitet', 'arbeiten'], answer: 0, explain: 'weil 从句变位动词置句尾，er 对应 arbeitet。' }
      ]
    },
    {
      id: 'g49', level: 'B1', category: '易混辨析', title: '英德“假朋友”与高频易混词辨析',
      enTitle: 'False Friends & High-Frequency Confusables',
      summary: '英语专业学生最容易踩坑的不是生词，而是形似义异的假朋友与容易混淆的德语近义词对。',
      explanation: [
        '经典英德假朋友：bekommen（得到/收到）≠ become（变成，应为 werden）；Gift（毒药）≠ gift（礼物，应为 Geschenk）；Handy（手机）≠ handy（方便）；also（因此/那么）≠ also（也，应为 auch）；bald（不久）≠ bald（秃头，应为 glatzköpfig）；fast（几乎）≠ fast（快，应为 schnell）；wichtig（重要的）≠ weighty?；sensibel（敏感的）≠ sensible（明智的，应为 vernünftig）；realisieren（意识到/实现）≠ realize（意识到）；bekommen vs erhalten vs kriegen。',
        '高频近义词辨析：（1）bekommen（收到，中性）/ erhalten（获得，正式）/ kriegen（得到，口语）/ empfangen（接收，正式）；（2）werden（变成/将来/被动）vs sein（是/存在）vs bleiben（保持）；（3）machen（做）vs tun（做具体行为，口语）vs handeln（行动/斡旋）；（4）sagen（说）vs erzählen（讲述）vs reden/sprechen（谈话/说话）；（5）stehen（站）vs stellen（放，及物）vs liegen（躺/位于）vs legen（平放，及物）；（6）sitzen（坐）vs setzen（使坐/放，及物）；（7）wissen（知道）vs kennen（认识/熟悉）。',
        '常用副词与小品词：auch（也）、noch（还/又）、schon（已经）、erst（才）、nur（只）、schon vs erst 对比（表时间早/晚的语用差异）；denn（究竟/因为）、doch（但是/确实）、mal（一下），这些情态小品词对口语自然度极关键。',
        '介词与连词易混：als（比较/过去一次当…时）vs wie（同样/像）；wenn（每当/如果）vs wann（何时，疑问）；denn（因为，零位）vs weil（因为，尾位）vs deshalb（因此，倒装）；trotz（尽管 + G）vs obwohl（尽管 + 从句）；weder ... noch（既不…也不）vs entweder ... oder（要么…要么）。'
      ],
      formula: '假朋友：bekommen=收到, Gift=毒药, bald=不久, fast=几乎, also=因此, sensibel=敏感, Handy=手机',
      tables: [
        { title: '高频英德假朋友与正确表达', headers: ['德语词', '易误解为英语', '真实含义', '英语对应'], rows: [
          ['bekommen', 'become', '得到 / 收到', 'to receive / get'],
          ['Gift', 'gift', '毒药', 'poison'],
          ['Handy', 'handy', '手机', 'mobile phone'],
          ['also', 'also', '因此 / 那么', 'so / therefore'],
          ['bald', 'bald', '不久', 'soon'],
          ['fast', 'fast', '几乎', 'almost'],
          ['sensibel', 'sensible', '敏感的', 'sensitive'],
          ['wichtig', '—', '重要的', 'important']
        ]},
        { title: '易混近义词对', headers: ['词对', '区别', '例句'], rows: [
          ['wissen / kennen', 'wissen 知道事实；kennen 熟悉人/事物', 'Ich weiß die Antwort. / Ich kenne den Mann.'],
          ['stellen / stehen', 'stellen 及物“放”；stehen 不及物“站/立”', 'Ich stelle die Flasche hin. / Die Flasche steht da.'],
          ['legen / liegen', 'legen 及物“平放”；liegen 不及物“躺/位于”', 'Ich lege das Buch hin. / Das Buch liegt da.'],
          ['setzen / sitzen', 'setzen 及物“使坐”；sitzen 不及物“坐”', 'Sie setzt das Kind hin. / Das Kind sitzt.'],
          ['als / wie', 'als 比较级后“比”/过去一次；wie 等同“像”', 'älter als ich / so groß wie ich'],
          ['wenn / wann', 'wenn 每当/如果；wann 疑问“何时”', 'Wenn ich Zeit habe... / Wann kommst du?']
        ]}
      ],
      examples: [
        { de: 'Ich habe dein Geschenk bekommen – vielen Dank!', zh: '我收到了你的礼物——非常感谢！', en: 'I received your gift — thank you very much!' },
        { de: 'Er ist fast fertig, aber er hat noch eine wichtige Aufgabe.', zh: '他快完成了，但还有一项重要任务。', en: 'He is almost done, but he still has an important task.' },
        { de: 'Ich stelle die Tasse auf den Tisch; dort steht sie dann gut.', zh: '我把杯子放到桌上，它就放在那里了。', en: 'I put the cup on the table; there it stands well.' }
      ],
      pitfalls: '英语专业学生写作高频错误：*Ich werde Lehrer（想表达“我收到…”却写成“我将成为老师”），应分清 bekommen 与 werden；*Ich bin interessiert in（德语用 an + D：Ich bin an ... interessiert）。',
      quiz: [
        { q: '“我收到了你的邮件。”正确德语是：', options: ['Ich bin deine E-Mail geworden.', 'Ich habe deine E-Mail bekommen.', 'Ich werde deine E-Mail.', 'Ich bin deine E-Mail fast.'], answer: 1, explain: 'bekommen = 收到；werden = 变成，不要受英语 become 干扰。' },
        { q: '“我不认识他，但我知道他的名字。”应使用：', options: ['Ich weiß ihn nicht, aber ich kenne seinen Namen.', 'Ich kenne ihn nicht, aber ich weiß seinen Namen.', 'Ich kann ihn nicht, aber ich weiß seinen Namen.', 'Ich sehe ihn nicht, aber ich kenne seinen Namen.'], answer: 1, explain: 'kennen 用于认识人/熟悉事物，wissen 用于知道事实/信息。' },
        { q: '哪个词在德语中意思是“几乎”？', options: ['fast', 'bald', 'schnell', 'fest'], answer: 0, explain: 'fast = 几乎；schnell = 快；bald = 不久。' }
      ]
    }
  ];

  window.DATA_GRAMMAR = (window.DATA_GRAMMAR || []).concat(EXTRA);
})();
