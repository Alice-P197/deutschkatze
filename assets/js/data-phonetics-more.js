/* ==========================================================================
   Phonetics Extra 2 · 9 个新增深度专题 (p32–p40)
   ========================================================================== */
(function () {
  const EXTRA = [
    {
      id: 'p32', ipa: '[h]', title: 'h 的发音与 Dehnungs-h 规则',
      subtitle: 'Das h: Hauchlaut & Dehnungs-h',
      explanation: '德语 h 在词首和元音前是轻喉擦音 [h]（像哈气，如 Haus, Hand, helfe）；在元音后、辅音前则完全不发音，只用来表示前面的元音读长音（Dehnungs-h）：gehen, wohnen, Uhr, sehr, mehr, fahren, ihm, ihn。注意复合词边界：behalten（be-halten）h 仍发音，而 gesehen（ge-sehen）中 h 仍拉长 e。',
      examples: [
        { de: 'das Haus', zh: '房子（词首 h 送气）', audio: 'assets/audio/phonetics/coerll/pho_01_09_h.mp3' },
        { de: 'gehen', zh: '走（h 不发音，拉长 e）', audio: 'assets/audio/phonetics/coerll/pho_01_09_h.mp3' },
        { de: 'die Uhr', zh: '钟表（h 拉长 u）', audio: 'assets/audio/phonetics/coerll/pho_01_22_u.mp3' },
        { de: 'mehr', zh: '更多（h 不发音）', audio: 'assets/audio/phonetics/coerll/pho_01_06_e.mp3' }
      ],
      minimalPairs: [
        { a: 'der Hahn [haːn] 公鸡', b: 'das Haus [haʊ̯s] 房子', tip: '词首 h 必须清楚送气' },
        { a: 'sehen [ˈzeːən] 看见', b: 'gehen [ˈɡeːən] 走', tip: 'h 拉长前元音' }
      ],
      coerllAudio: 'assets/audio/phonetics/coerll/pho_01_09_h.mp3'
    },
    {
      id: 'p33', ipa: '[ə] / [ɐ̯]', title: '弱元音 schwa 与词尾 -er',
      subtitle: 'Reduktion: -e, -en, -er',
      explanation: '非重读音节中的 e 弱化为短促含糊的 [ə]（bitte, kommen, Name）；词尾 -er 弱化为元音化 [ɐ̯]（Vater, Lehrer, Wasser, Kinder），不卷舌、不发出清晰的 /r/。这是德语听起来“地道”的关键：重读音节清晰饱满，非重读音节轻而短。',
      examples: [
        { de: 'bitte', zh: '请（词尾 e 读 [ə]）', audio: 'assets/audio/phonetics/coerll/pho_03_04_vandw.mp3' },
        { de: 'kommen', zh: '来（-en 读 [ən]）', audio: 'assets/audio/phonetics/coerll/pho_04_01_das-r.mp3' },
        { de: 'der Vater', zh: '父亲（-er 读 [ɐ̯]）', audio: 'assets/audio/phonetics/coerll/pho_04_01_das-r.mp3' },
        { de: 'die Kinder', zh: '孩子们（-er 弱化）', audio: 'assets/audio/phonetics/coerll/pho_04_02_r-comparisons.mp3' }
      ],
      minimalPairs: [
        { a: 'der Lehrer [ˈleːʁɐ] 老师', b: 'die Lehrerin [ˈleːʁəʁɪn] 女老师', tip: '词尾 -er 与 -erin 区别' },
        { a: 'die Mutter [ˈmʊtɐ] 母亲', b: 'die Butter [ˈbʊtɐ] 黄油', tip: 'm/n 清浊区分' }
      ],
      coerllAudio: 'assets/audio/phonetics/coerll/pho_04_02_r-comparisons.mp3'
    },
    {
      id: 'p34', ipa: '[pf] [ts] [tʃ]', title: '塞擦音 pf / ts / tsch 对比',
      subtitle: 'Affrikaten im Vergleich',
      explanation: '德语三大清塞擦音：pf（Pfeffer, Apfel, Kopf）、ts（z/tz/ts：Zeit, Katze, rechts）、tʃ（tsch：Deutsch, Tschüss, Matschen）。发音要点是“塞+擦”紧密相连、不可拆成两个音，气流有力。',
      examples: [
        { de: 'der Pfeffer', zh: '胡椒（pf）', audio: 'assets/audio/phonetics/coerll/pho_03_09_psandpn.mp3' },
        { de: 'die Zeit', zh: '时间（ts）', audio: 'assets/audio/phonetics/coerll/pho_03_03_das-z.mp3' },
        { de: 'Deutsch', zh: '德语（tsch）', audio: 'assets/audio/phonetics/coerll/pho_01_08_g.mp3' },
        { de: 'der Apfel', zh: '苹果（pf）', audio: 'assets/audio/phonetics/coerll/pho_03_09_psandpn.mp3' }
      ],
      minimalPairs: [
        { a: 'die Zeit [tsaɪ̯t] 时间', b: 'das Seit (seit) [zaɪ̯t] 自从', tip: 'z [ts] vs s [z]' },
        { a: 'der Pfad [pfaːt] 小径', b: 'der Faden [ˈfaːdn̩] 线', tip: 'pf vs f' }
      ],
      coerllAudio: 'assets/audio/phonetics/coerll/pho_03_03_das-z.mp3'
    },
    {
      id: 'p35', ipa: 'ʃ / z / s', title: 's 的三种读音与词首 sp/st 规则',
      subtitle: 's-Laute systematisch',
      explanation: '字母 s 有三个常见读音：词首/元音间浊化 [z]（Sonne, lesen, Rose）；词尾/辅音前/ss/ß 清音 [s]（das, bist, Straße, Schloss）；词首后接 p/t 读 [ʃ]（sprechen, Sport, Straße, Stadt, Stunde）。另外 sch/ch 在外来词中常读 [ʃ]：Chef, Chance, Restaurant。',
      examples: [
        { de: 'die Sonne', zh: '太阳（[z]）', audio: 'assets/audio/phonetics/coerll/pho_03_02_das-s.mp3' },
        { de: 'die Straße', zh: '街道（词首 st→[ʃt]）', audio: 'assets/audio/phonetics/coerll/pho_03_01_strassenbahn.mp3' },
        { de: 'sprechen', zh: '说话（词首 sp→[ʃp]）', audio: 'assets/audio/phonetics/coerll/pho_03_01_strassenbahn.mp3' },
        { de: 'das Schloss', zh: '城堡（ss→[s]）', audio: 'assets/audio/phonetics/coerll/pho_03_02_das-s.mp3' }
      ],
      minimalPairs: [
        { a: 'die Straße [ˈʃtʁaːsə] 街', b: 'die Trasse [ˈtʁasə] 路线', tip: '词首 st 读 [ʃt]' },
        { a: 'die Kasse [ˈkasə] 收银台', b: 'die Kasse?', tip: 'ss 前短元音' }
      ],
      coerllAudio: 'assets/audio/phonetics/coerll/pho_03_02_das-s.mp3'
    },
    {
      id: 'p36', ipa: '[ɔɪ̯] [aɪ̯] [aʊ̯]', title: '三大双元音精练与最小对立',
      subtitle: 'Diphthonge: ei / au / eu',
      explanation: '德语双元音共有 ei/ai [aɪ̯]、au [aʊ̯]、eu/äu [ɔɪ̯] 三个。发音要求前重后轻、迅速滑动，不要拖长成两个音。注意外借词中 eu 有时读 [ɔɪ̯] 或 [juː]（Euro [ˈɔɪ̯ʁo]）。',
      examples: [
        { de: 'die Arbeit', zh: '工作（ei）', audio: 'assets/audio/phonetics/coerll/pho_05_01_dipthongs.mp3' },
        { de: 'das Haus', zh: '房子（au）', audio: 'assets/audio/phonetics/coerll/pho_05_01_dipthongs.mp3' },
        { de: 'die Freunde', zh: '朋友们（eu）', audio: 'assets/audio/phonetics/coerll/pho_05_01_dipthongs.mp3' },
        { de: 'die Häuser', zh: '房子们（äu）', audio: 'assets/audio/phonetics/coerll/pho_05_01_dipthongs.mp3' }
      ],
      minimalPairs: [
        { a: 'neu [nɔɪ̯] 新的', b: 'nun [nuːn] 现在', tip: 'eu vs 长 u' },
        { a: 'die Meile [ˈmaɪ̯lə] 英里', b: 'die Miele [ˈmiːlə] 品牌', tip: 'ei vs ie' }
      ],
      coerllAudio: 'assets/audio/phonetics/coerll/pho_05_01_dipthongs.mp3'
    },
    {
      id: 'p37', ipa: 'b/p d/t g/k', title: '浊清塞音对立与词尾清化',
      subtitle: 'Lenis-Fortis & Auslautverhärtung',
      explanation: '词首与元音间的 b/d/g 是弱浊塞音（声带振动较弱，不送气）；p/t/k 送气清音。在词尾或音节尾，b/d/g 一律清化为 [p]/[t]/[k]：Tag [taːk]、Kind [kɪnt]、lieb [liːp]、Hund [hʊnt]、Berg [bɛʁk]。但变格/变位后浊音恢复：Tage [ˈtaːɡə]、Kinder [ˈkɪndɐ]。',
      examples: [
        { de: 'der Tag', zh: '白天（词尾读 [k]）', audio: 'assets/audio/phonetics/coerll/pho_06_04_dt.mp3' },
        { de: 'das Kind', zh: '孩子（词尾读 [t]）', audio: 'assets/audio/phonetics/coerll/pho_06_05_gk.mp3' },
        { de: 'der Hund', zh: '狗（词尾 d→[t]）', audio: 'assets/audio/phonetics/coerll/pho_06_04_dt.mp3' },
        { de: 'lieb', zh: '亲爱的（词尾 b→[p]）', audio: 'assets/audio/phonetics/coerll/pho_06_03_bp.mp3' }
      ],
      minimalPairs: [
        { a: 'der Tag [taːk] 白天', b: 'der Takt [takt] 节拍', tip: '词尾清化使同音或近音' },
        { a: 'das Rad [ʁaːt] 自行车', b: 'der Rat [ʁaːt] 建议', tip: '词尾 d→[t]' }
      ],
      coerllAudio: 'assets/audio/phonetics/coerll/pho_06_01_voiced-voiceless-stops.mp3'
    },
    {
      id: 'p38', ipa: 'ˈaː.di', title: '数字、日期与外来词发音规律',
      subtitle: 'Zahlen, Daten & Fremdwörter',
      explanation: '德语数字拼写与读音规则独特：21 einundzwanzig（个位+und+十位）、33 dreiunddreißig、100 hundert (einhundert)、1000 tausend。年份 1990 = neunzehnhundertneunzig，2000 = zweitausend，2026 = zweitausendsechsundzwanzig。外来词（-tion, -sion, -ie, -ik, -ismus）重音多在词干或倒数第二音节：Information [ɪnfɔʁmaˈtsjoːn], Universität [univɛʁziˈtɛːt]。',
      examples: [
        { de: 'einundzwanzig', zh: '21（先个位后十位）', audio: 'assets/audio/sentences/g40_1.mp3' },
        { de: 'die Universität', zh: '大学（重音在 -tät）', audio: 'assets/audio/sentences/g29_4.mp3' },
        { de: 'die Information', zh: '信息（重音在 -tion 前）', audio: 'assets/audio/sentences/g27_3.mp3' },
        { de: 'im Jahr zweitausendsechsundzwanzig', zh: '2026 年', audio: 'assets/audio/sentences/g40_2.mp3' }
      ],
      minimalPairs: [
        { a: 'siebzehn 17', b: 'siebzig 70', tip: '17 去 en，70 加 -zig' },
        { a: 'sechzehn 16', b: 'sechzig 60', tip: '16 去 s' }
      ],
      coerllAudio: 'assets/audio/phonetics/coerll/pho_05_04_dark-er-clusters.mp3'
    },
    {
      id: 'p39', ipa: '[q] [kv]', title: '特殊辅音组合：qu, pf, ps, kn, -chs-',
      subtitle: 'Konsonantencluster',
      explanation: '德语一些辅音丛容易读错：qu 读 [kv]（Quelle, bequem, Qualität）；pf 读 [pf]（Pflanze, Kopf, Pfanne）；ps 在词首读 [ps]（Psychologie, Psychologe）；kn 在词首读 [kn]（Knie, Knopf, knapp）；chs 读 [ks]（sechs, wachsen, Fuchs）。此外 -ig 在词尾读 [ɪç]（wichtig, König, zwanzig），但在变格后恢复 [ɪɡ]（wichtige [ˈvɪçtɪɡə]）。',
      examples: [
        { de: 'die Quelle', zh: '来源（qu→[kv]）', audio: 'assets/audio/phonetics/coerll/pho_01_18_q.mp3' },
        { de: 'das Knie', zh: '膝盖（词首 kn）', audio: 'assets/audio/phonetics/coerll/pho_03_08_das-kn.mp3' },
        { de: 'sechs', zh: '六（chs→[ks]）', audio: 'assets/audio/phonetics/coerll/pho_03_02_das-s.mp3' },
        { de: 'wichtig', zh: '重要的（-ig 读 [ɪç]）', audio: 'assets/audio/phonetics/coerll/pho_04_05_das-ch.mp3' }
      ],
      minimalPairs: [
        { a: 'sechs [zɛks] 六', b: 'Sex [sɛks] 性', tip: 'chs 与 x 同音' },
        { a: 'das Knie [kniː] 膝', b: 'die Knie?', tip: '词首 kn 两个辅音都发' }
      ],
      coerllAudio: 'assets/audio/phonetics/coerll/pho_03_08_das-kn.mp3'
    },
    {
      id: 'p40', ipa: '↗↘', title: '问候、告别与日常会话语调实战',
      subtitle: 'Alltagsintonation',
      explanation: '日常会话中语调决定礼貌与自然度：问候 Guten Morgen/Tag/Abend 一般平稳下降；告别 Auf Wiedersehen / Tschüss / Bis bald 尾音舒缓；感谢 Vielen Dank 先重后轻；疑问句尤其重要——是非问句句尾上扬（Kannst du mir helfen? ↗），W 疑问句下降（Wie geht es dir? ↘）。练习时先模仿音频的整体旋律，再抠单词发音。',
      examples: [
        { de: 'Guten Morgen!', zh: '早上好（平稳下降）', audio: 'assets/audio/daily/d1.mp3' },
        { de: 'Auf Wiedersehen!', zh: '再见（舒缓下降）', audio: 'assets/audio/daily/d2.mp3' },
        { de: 'Kannst du mir bitte helfen?', zh: '你能帮我吗（升调）', audio: 'assets/audio/sentences/g11_1.mp3' },
        { de: 'Wie geht es Ihnen?', zh: '您好吗（W 问句降调）', audio: 'assets/audio/sentences/g08_1.mp3' }
      ],
      minimalPairs: [
        { a: 'Du kommst. ↘', b: 'Du kommst? ↗', tip: '陈述降调 / 疑问升调' },
        { a: 'Bitte! → 给你', b: 'Bitte? ↗ 什么/请重复', tip: '同一词靠语调表达不同功能' }
      ],
      coerllAudio: 'assets/audio/phonetics/coerll/pho_06_09_himmelpoem.mp3'
    }
  ];
  window.DATA_PHONETICS = (window.DATA_PHONETICS || []).concat(EXTRA);
})();
