/* ==========================================================================
   Course Units · 四等级主题课程单元（16 单元主线）
   每个单元串联：语法卡 + 词汇 + 阅读 + 听力 + 打字 + 单元小测
   ========================================================================== */
window.DATA_COURSES = [
  /* ----------------------------- L1 入门 A1–A2 ----------------------------- */
  {
    id: 'u1-01', tier: 1, code: 'U1.1', title: '发音、问候与自我介绍', titleZh: 'Begrüßung & Vorstellung',
    goal: '掌握字母表与基础元音，能用现在时介绍姓名、来源与职业。',
    phoneticsIds: ['p01', 'p02', 'p23'],
    grammarIds: ['g31', 'g02', 'g08'],
    readingId: 'r01', listeningId: 'l01', typingMode: 'meaning',
    quiz: [
      { q: '“你叫什么名字？”正确德语是：', options: ['Wie heißt du?', 'Woher kommst du?', 'Wie geht es dir?', 'Was machst du?'], answer: 0, explain: 'Wie heißt du? = 你叫什么名字？' },
      { q: '填空：Ich ___ aus China.', options: ['bin', 'komme', 'heiße', 'wohne'], answer: 1, explain: 'kommen aus + Dativ 表示来自某地。' },
      { q: '字母组合 „ie“ 的读音是：', options: ['[aɪ̯]', '[iː]', '[eː]', '[ɪ]'], answer: 1, explain: 'ie 读长元音 [iː]，ei 才读 [aɪ̯]。' }
    ]
  },
  {
    id: 'u1-02', tier: 1, code: 'U1.2', title: '名词的性、复数与四格入门', titleZh: 'Genus, Numerus & Kasus',
    goal: '建立“性—数—格”框架，能用定冠词和不定冠词完成基础句子。',
    grammarIds: ['g00a', 'g00b', 'g00c', 'g00d'],
    readingId: 'r02', listeningId: 'l02', typingMode: 'meaning',
    quiz: [
      { q: '请选出正确冠词：___ Zeitung', options: ['der', 'die', 'das', 'den'], answer: 1, explain: '-ung 后缀为阴性：die Zeitung。' },
      { q: 'das Buch 的复数是：', options: ['die Buchs', 'die Bücher', 'die Buchen', 'die Buche'], answer: 1, explain: 'das Buch → die Bücher。' },
      { q: '“我帮助那位学生。”中 Student 是第三格还是第四格？', options: ['第一格', '第二格', '第三格', '第四格'], answer: 2, explain: 'helfen 支配第三格：Ich helfe dem Studenten。' }
    ]
  },
  {
    id: 'u1-03', tier: 1, code: 'U1.3', title: '日常动词、情态动词与时间', titleZh: 'Alltag, Modalverben & Zeit',
    goal: '能描述一天的作息、表达能力与许可，正确使用时间与日期介词。',
    grammarIds: ['g03', 'g07', 'g34', 'g40'],
    readingId: 'r15', listeningId: 'l03', typingMode: 'meaning',
    quiz: [
      { q: '“我每天七点起床。”正确德语是：', options: ['Ich stehe jeden Tag um sieben Uhr auf.', 'Ich aufstehe jeden Tag um sieben Uhr.', 'Ich stehe auf jeden Tag um sieben Uhr.', 'Ich hebe jeden Tag um sieben Uhr.'], answer: 0, explain: '可分动词 aufstehen：变位 stehe 第二位，前缀 auf 句尾。' },
      { q: '图书馆禁止大声说话：', options: ['Man muss nicht laut sprechen.', 'Man darf nicht laut sprechen.', 'Man will nicht laut sprechen.', 'Man soll nicht laut sprechen.'], answer: 1, explain: '禁止用 nicht dürfen；nicht müssen 表示不必。' },
      { q: '口语时间 „halb acht“ 指：', options: ['8:30', '7:30', '8:00', '7:00'], answer: 1, explain: 'halb acht = 七点半。' }
    ]
  },
  {
    id: 'u1-04', tier: 1, code: 'U1.4', title: '四格与基础介词实战', titleZh: 'Akkusativ, Dativ & Präpositionen',
    goal: '掌握及物动词第四格、静三动四介词与基础从句，能完成日常生活叙述。',
    grammarIds: ['g04', 'g05', 'g06', 'g12', 'g14'],
    readingId: 'r16', listeningId: 'l13', typingMode: 'sentence',
    quiz: [
      { q: '填空：Das Buch liegt ___ Tisch.', options: ['auf den', 'auf dem', 'in den', 'über die'], answer: 1, explain: 'liegen 表静止（Wo?）用第三格：auf dem Tisch。' },
      { q: '填空：___ drei Jahren lerne ich Deutsch.', options: ['Vor', 'Seit', 'Für', 'In'], answer: 1, explain: '持续到现在用 seit + Dativ。' },
      { q: '填空：Ich bleibe zu Hause, ___ ich krank bin.', options: ['denn', 'weil', 'deshalb', 'aber'], answer: 1, explain: 'weil 从句变位动词 bin 放句尾。' }
    ]
  },

  /* ----------------------------- L2 进阶 B1 ----------------------------- */
  {
    id: 'u2-01', tier: 2, code: 'U2.1', title: '过去时态与可分动词', titleZh: 'Perfekt, Präteritum & trennbare Verben',
    goal: '用完成时和过去时叙述过去经历，准确区分可分与不可分动词。',
    grammarIds: ['g09', 'g10', 'g35', 'g36'],
    readingId: 'r18', listeningId: 'l07', typingMode: 'sentence',
    quiz: [
      { q: 'Wir ___ letzten Sommer nach Wien gefahren.', options: ['haben', 'sind', 'waren', 'werden'], answer: 1, explain: 'fahren 表位移，完成时用 sein。' },
      { q: 'ausfüllen 的第二分词是：', options: ['ausgefüllt', 'geausfüllt', 'ausfüllen', 'füllte aus'], answer: 0, explain: '可分动词 ge- 插在前缀与词干之间：ausgefüllt。' },
      { q: 'Nachdem er gegessen ___, ging er spazieren.', options: ['hat', 'hatte', 'habe', 'wird'], answer: 1, explain: '过去完成时（Plusquamperfekt）：hatte + Partizip II。' }
    ]
  },
  {
    id: 'u2-02', tier: 2, code: 'U2.2', title: '形容词词尾与关系从句', titleZh: 'Adjektivdeklination & Relativsatz',
    goal: '正确变化形容词词尾，用关系代词扩展句子信息。',
    grammarIds: ['g16', 'g17', 'g46', 'g39'],
    readingId: 'r19', listeningId: 'l16', typingMode: 'cloze',
    quiz: [
      { q: '填空：Mit ___ Wasser wäscht er sich das Gesicht.', options: ['kaltem', 'kalten', 'kalter', 'kaltes'], answer: 0, explain: 'mit + Dativ，零冠词阳性词尾 -em。' },
      { q: '填空：Die Frau, ___ ich geholfen habe, ist meine Nachbarin.', options: ['die', 'der', 'den', 'dem'], answer: 1, explain: 'helfen 支配第三格，阴性 → der。' },
      { q: '填空：Das Buch, ___ Titel mir gefällt, ist neu.', options: ['der', 'dessen', 'deren', 'dem'], answer: 1, explain: '第二格关系代词 dessen（中性 Buch）。' }
    ]
  },
  {
    id: 'u2-03', tier: 2, code: 'U2.3', title: '被动态与第二虚拟式', titleZh: 'Passiv & Konjunktiv II',
    goal: '用被动态客观陈述过程，用第二虚拟式表达礼貌请求与非真实假设。',
    grammarIds: ['g18', 'g43', 'g19', 'g45'],
    readingId: 'r32', listeningId: 'l30', typingMode: 'sentence',
    quiz: [
      { q: 'Das Museum ___ 1830 eröffnet.', options: ['wird', 'wurde', 'hat', 'ist'], answer: 1, explain: '过去时过程被动态：wurde + Partizip II。' },
      { q: '礼貌请求：___ Sie mir bitte helfen?', options: ['Können', 'Könnten', 'Konnten', 'Könne'], answer: 1, explain: 'Könnten 使用第二虚拟式表礼貌。' },
      { q: 'Wenn ich reich ___, würde ich mehr reisen.', options: ['bin', 'wäre', 'war', 'sei'], answer: 1, explain: '非真实条件用第二虚拟式 wäre。' }
    ]
  },
  {
    id: 'u2-04', tier: 2, code: 'U2.4', title: '介词动词与复杂从句', titleZh: 'Verben mit Präpositionen & Nebensätze',
    goal: '整块记忆动词介词搭配，掌握目的、对比、方式等复杂从句与连接词。',
    grammarIds: ['g37', 'g20', 'g14', 'g38', 'g41'],
    readingId: 'r33', listeningId: 'l31', typingMode: 'cloze',
    quiz: [
      { q: 'Worauf wartest du? — Ich warte ___ den Bus.', options: ['auf', 'an', 'für', 'über'], answer: 0, explain: 'warten auf + Akkusativ。' },
      { q: 'Ich lerne Deutsch, ___ in Deutschland zu studieren.', options: ['um', 'damit', 'dass', 'weil'], answer: 0, explain: '同主语目的用 um ... zu + Infinitiv。' },
      { q: 'Man verbessert sein Deutsch, ___ man täglich liest.', options: ['damit', 'indem', 'bevor', 'bis'], answer: 1, explain: 'indem 表方式“通过…”。' }
    ]
  },

  /* ----------------------------- L3 高阶 B2 ----------------------------- */
  {
    id: 'u3-01', tier: 3, code: 'U3.1', title: '分词定语与被动替代形式', titleZh: 'Partizipialattribute & Passiversatz',
    goal: '读懂长名词短语中的分词扩展定语，用 sich lassen / -bar / sein+zu 替代被动。',
    grammarIds: ['g22', 'g23', 'g43'],
    readingId: 'r10', listeningId: 'l18', typingMode: 'sentence',
    quiz: [
      { q: '„die ständig steigenden Lebenshaltungskosten“ 含义是：', options: ['持续上涨的生活成本', '已经下降的生活成本', '被固定的生活成本', '将被削减的成本'], answer: 0, explain: '第一分词 steigend 表主动持续进行。' },
      { q: '等价于 „Man kann den Text leicht verstehen.“ 的是：', options: ['Der Text ist leicht zu verstehen.', 'Der Text wird leicht versteht.', 'Der Text hat leicht verstanden.', 'Den Text lässt leicht verstehen.'], answer: 0, explain: 'sein + zu + Infinitiv 是被动替代形式。' },
      { q: 'Das Problem ___ sich leicht lösen.', options: ['ist', 'lässt', 'wird', 'hat'], answer: 1, explain: 'sich lassen + Infinitiv 表“可以被…”。' }
    ]
  },
  {
    id: 'u3-02', tier: 3, code: 'U3.2', title: '名词化与构词法', titleZh: 'Nominalisierung & Wortbildung',
    goal: '掌握动词/形容词名词化、前缀后缀构词，读懂并写出学术化表达。',
    grammarIds: ['g24', 'g42', 'g41'],
    readingId: 'r20', listeningId: 'l32', typingMode: 'cloze',
    quiz: [
      { q: 'möglich 的名词化形式是：', options: ['die Möglichung', 'die Möglichkeit', 'das Möglich', 'der Möglich'], answer: 1, explain: '-keit 构成阴性名词 die Möglichkeit。' },
      { q: '复合词 „die Arbeitsstelle“ 的性别由什么决定？', options: ['die Arbeit', 'die Stelle', '整体无性别', '语境'], answer: 1, explain: '复合词性由最右侧基本词决定。' },
      { q: '下列哪个后缀表示“没有…的”？', options: ['-reich', '-voll', '-los', '-bar'], answer: 2, explain: '-los：arbeitslos, hoffnungslos。' }
    ]
  },
  {
    id: 'u3-03', tier: 3, code: 'U3.3', title: '间接引语与虚拟式深化', titleZh: 'Konjunktiv I & indirekte Rede',
    goal: '用第一虚拟式客观转述观点，掌握 als ob、ohne dass、过去非真实条件。',
    grammarIds: ['g26', 'g44', 'g45', 'g27'],
    readingId: 'r21', listeningId: 'l35', typingMode: 'sentence',
    quiz: [
      { q: '间接引语：Der Experte betont, die Digitalisierung ___ eine Chance.', options: ['ist', 'sei', 'wäre gewesen', 'wird'], answer: 1, explain: 'Konjunktiv I：sein → sei。' },
      { q: 'Er tut so, ___ er alles wüsste.', options: ['als ob', 'weil', 'damit', 'bevor'], answer: 0, explain: 'als ob + 第二虚拟式。' },
      { q: 'Wenn ich das früher gewusst ___, wäre ich gekommen.', options: ['habe', 'hätte', 'hatte', 'würde'], answer: 1, explain: '过去非真实假设：hätte + Partizip II。' }
    ]
  },
  {
    id: 'u3-04', tier: 3, code: 'U3.4', title: '学术语篇、分词结构与语序', titleZh: 'Wissenschaftlicher Stil & Satzgefüge',
    goal: '用分词结构压缩状语从句，组织“引入—论证—让步—结论”的完整议论文。',
    grammarIds: ['g47', 'g41', 'g48', 'g30'],
    readingId: 'r35', listeningId: 'l33', typingMode: 'sentence',
    quiz: [
      { q: '“严格来说”的固定分词表达是：', options: ['Streng genommen', 'Streng nehmen', 'Streng genommene', 'Zu streng nehmen'], answer: 0, explain: '第二分词短语 streng genommen。' },
      { q: '表示“固然…然而…”的学术句式是：', options: ['Zwar ..., jedoch ...', 'Weil ..., deshalb ...', 'Wenn ..., dann ...', 'Damit ..., sodass ...'], answer: 0, explain: 'Zwar ... jedoch 表让步转折。' },
      { q: 'Je intensiver man eine Sprache nutzt, ___ besser spricht man sie.', options: ['umso', 'desto', 'als', 'wie'], answer: 1, explain: 'je ... desto ... 结构。' }
    ]
  },

  /* ----------------------------- L4 精通 C1 ----------------------------- */
  {
    id: 'u4-01', tier: 4, code: 'U4.1', title: '高阶虚拟式与学术分词', titleZh: 'Konjunktiv II Vergangenheit & Partizipialkonstruktionen',
    goal: '熟练运用过去虚拟式、情感/学术分词短语，精准表达反事实与评价。',
    grammarIds: ['g27', 'g28', 'g47'],
    readingId: 'r22', listeningId: 'l20', typingMode: 'sentence',
    quiz: [
      { q: 'Ohne deine Unterstützung ___ ich das Projekt nicht abgeschlossen.', options: ['hätte', 'habe', 'würde', 'wäre'], answer: 0, explain: '对过去反事实：hätte ... abgeschlossen。' },
      { q: '下列哪句表达“尽管下着大雨，他们仍继续前行”？', options: ['Trotz des starken Regens setzten sie ihre Reise fort.', 'Wegen des starken Regens ...', 'Dank des starken Regens ...', 'Statt des Regens ...'], answer: 0, explain: 'trotz + Genitiv 表让步“尽管”。' }
    ]
  },
  {
    id: 'u4-02', tier: 4, code: 'U4.2', title: '功能动词结构与名词风格', titleZh: 'Funktionsverbgefüge & Nominalstil',
    goal: '使用功能动词短语与名词化压缩从句，写出紧凑的学术书面语。',
    grammarIds: ['g29', 'g30', 'g24'],
    readingId: 'r37', listeningId: 'l36', typingMode: 'cloze',
    quiz: [
      { q: '“考虑所有风险”地道的功能动词表达是：', options: ['alle Risiken in Betracht ziehen', 'alle Risiken in Betracht nehmen', 'alle Risiken zur Betracht bringen', 'alle Risiken aus Betracht stellen'], answer: 0, explain: '固定搭配 in Betracht ziehen。' },
      { q: '将 „Weil die Nachfrage steigt, erhöhen sich die Preise.“ 升级为名词化表达：', options: ['Wegen steigender Nachfrage erhöhen sich die Preise.', 'Weil Nachfrage steigen tut, Preise hoch.', 'Die Nachfrage steigt und so Preise hoch.', 'Steigende Nachfrage weil Preise erhöhen.'], answer: 0, explain: 'weil + steigt → wegen + steigender Nachfrage。' }
    ]
  },
  {
    id: 'u4-03', tier: 4, code: 'U4.3', title: '复杂论证与逻辑连接', titleZh: 'Argumentation & Diskursverknüpfung',
    goal: '用高阶连接词（infolgedessen, insofern, allerdings 等）构建严密论证。',
    grammarIds: ['g41', 'g38', 'g48'],
    readingId: 'r38', listeningId: 'l38', typingMode: 'sentence',
    quiz: [
      { q: '下列哪个连接副词后主句需要倒装？', options: ['obwohl', 'infolgedessen', 'weil', 'dass'], answer: 1, explain: 'infolgedessen 是连接副词，占第一位后动词第二位。' },
      { q: '“只要/倘若”对应的从属连词是：', options: ['sofern', 'obwohl', 'trotzdem', 'denn'], answer: 0, explain: 'sofern 表条件“只要/倘若”。' }
    ]
  },
  {
    id: 'u4-04', tier: 4, code: 'U4.4', title: '文学、历史与地道语用', titleZh: 'Literatur, Geschichte & Idiomatik',
    goal: '读懂文学与历史评论长文，避开英德假朋友与易混词陷阱。',
    grammarIds: ['g49', 'g47', 'g46'],
    readingId: 'r39', listeningId: 'l39', typingMode: 'sentence',
    quiz: [
      { q: '“我收到了你的礼物。”正确德语是：', options: ['Ich bin dein Geschenk geworden.', 'Ich habe dein Geschenk bekommen.', 'Ich werde dein Geschenk.', 'Ich bin dein Geschenk fast.'], answer: 1, explain: 'bekommen = 收到，勿受英语 become 干扰。' },
      { q: '德语中 „fast“ 的含义是：', options: ['几乎', '快', '不久', '牢固'], answer: 0, explain: 'fast = 几乎；schnell = 快；bald = 不久。' }
    ]
  }
];
