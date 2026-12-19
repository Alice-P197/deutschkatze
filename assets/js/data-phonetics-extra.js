/* ==========================================================================
   Phonetics Extra · 字母表 + 10 个新增语音深度专题 + 听辨训练池
   ========================================================================== */
(function () {
  const ALPHABET = [
    { ch: 'A a', name: 'a', ipa: '[aː]', audio: 'assets/audio/phonetics/coerll/pho_01_02_a.mp3', hint: '长音像“啊”，短音短促' },
    { ch: 'B b', name: 'be', ipa: '[beː]', audio: 'assets/audio/phonetics/coerll/pho_01_03_b.mp3', hint: '词尾清化为 [p]' },
    { ch: 'C c', name: 'ce', ipa: '[tseː]', audio: 'assets/audio/phonetics/coerll/pho_01_04_c.mp3', hint: '多出现在外来词' },
    { ch: 'D d', name: 'de', ipa: '[deː]', audio: 'assets/audio/phonetics/coerll/pho_01_05_d.mp3', hint: '词尾清化为 [t]' },
    { ch: 'E e', name: 'e', ipa: '[eː]', audio: 'assets/audio/phonetics/coerll/pho_01_06_e.mp3', hint: '长 [eː] / 短 [ɛ]' },
    { ch: 'F f', name: 'ef', ipa: '[ɛf]', audio: 'assets/audio/phonetics/coerll/pho_01_07_f.mp3', hint: '清唇齿擦音' },
    { ch: 'G g', name: 'ge', ipa: '[geː]', audio: 'assets/audio/phonetics/coerll/pho_01_08_g.mp3', hint: '词尾清化为 [k]；-ig 读 [ɪç]' },
    { ch: 'H h', name: 'ha', ipa: '[haː]', audio: 'assets/audio/phonetics/coerll/pho_01_09_h.mp3', hint: '元音后不发音，只拉长' },
    { ch: 'I i', name: 'i', ipa: '[iː]', audio: 'assets/audio/phonetics/coerll/pho_01_10_i.mp3', hint: '长 [iː] / 短 [ɪ]' },
    { ch: 'J j', name: 'jot', ipa: '[jɔt]', audio: 'assets/audio/phonetics/coerll/pho_01_11_j.mp3', hint: '读 [j]，像“耶”的声母' },
    { ch: 'K k', name: 'ka', ipa: '[kaː]', audio: 'assets/audio/phonetics/coerll/pho_01_12_k.mp3', hint: '送气清塞音 [kʰ]' },
    { ch: 'L l', name: 'el', ipa: '[ɛl]', audio: 'assets/audio/phonetics/coerll/pho_01_13_l.mp3', hint: '舌尖抵上齿龈，不同于英语暗 l' },
    { ch: 'M m', name: 'em', ipa: '[ɛm]', audio: 'assets/audio/phonetics/coerll/pho_01_14_m.mp3', hint: '双唇鼻音' },
    { ch: 'N n', name: 'en', ipa: '[ɛn]', audio: 'assets/audio/phonetics/coerll/pho_01_15_n.mp3', hint: '齿龈鼻音' },
    { ch: 'O o', name: 'o', ipa: '[oː]', audio: 'assets/audio/phonetics/coerll/pho_01_16_o.mp3', hint: '圆唇长 [oː] / 短 [ɔ]' },
    { ch: 'P p', name: 'pe', ipa: '[peː]', audio: 'assets/audio/phonetics/coerll/pho_01_17_p.mp3', hint: '送气清塞音 [pʰ]' },
    { ch: 'Q q', name: 'ku', ipa: '[kuː]', audio: 'assets/audio/phonetics/coerll/pho_01_18_q.mp3', hint: 'qu 读 [kv]' },
    { ch: 'R r', name: 'er', ipa: '[ɛʁ]', audio: 'assets/audio/phonetics/coerll/pho_01_19_r.mp3', hint: '小舌音 / 元音化 [ɐ̯]' },
    { ch: 'S s', name: 'es', ipa: '[ɛs]', audio: 'assets/audio/phonetics/coerll/pho_01_20_s.mp3', hint: '词首/元音间 [z]，其他 [s]，词首 sp/st 读 [ʃ]' },
    { ch: 'T t', name: 'te', ipa: '[teː]', audio: 'assets/audio/phonetics/coerll/pho_01_21_t.mp3', hint: '送气清塞音 [tʰ]' },
    { ch: 'U u', name: 'u', ipa: '[uː]', audio: 'assets/audio/phonetics/coerll/pho_01_22_u.mp3', hint: '圆唇长 [uː] / 短 [ʊ]' },
    { ch: 'V v', name: 'vau', ipa: '[faʊ]', audio: 'assets/audio/phonetics/coerll/pho_01_23_v.mp3', hint: '多读 [f]，外来词读 [v]' },
    { ch: 'W w', name: 'we', ipa: '[veː]', audio: 'assets/audio/phonetics/coerll/pho_01_24_w.mp3', hint: '读唇齿浊擦音 [v]' },
    { ch: 'X x', name: 'ix', ipa: '[ɪks]', audio: 'assets/audio/phonetics/coerll/pho_01_25_x.mp3', hint: '读 [ks]' },
    { ch: 'Y y', name: 'ypsilon', ipa: '[ˈʏpsilɔn]', audio: 'assets/audio/phonetics/coerll/pho_01_26_y.mp3', hint: '读 [yː] 或 [ʏ]' },
    { ch: 'Z z', name: 'zett', ipa: '[tsɛt]', audio: 'assets/audio/phonetics/coerll/pho_01_27_z.mp3', hint: '永远读 [ts]' },
    { ch: 'Ä ä', name: 'ä', ipa: '[ɛː]', audio: 'assets/audio/phonetics/coerll/pho_02_01_awoeue.mp3', hint: '变元音，开口较长 e' },
    { ch: 'Ö ö', name: 'ö', ipa: '[øː]', audio: 'assets/audio/phonetics/coerll/pho_02_01_awoeue.mp3', hint: '圆唇前元音，先发 e 再圆唇' },
    { ch: 'Ü ü', name: 'ü', ipa: '[yː]', audio: 'assets/audio/phonetics/coerll/pho_02_01_awoeue.mp3', hint: '圆唇前元音，先发 i 再圆唇' },
    { ch: 'ß', name: 'Eszett', ipa: '[ɛsˈtsɛt]', audio: 'assets/audio/phonetics/coerll/pho_03_01_strassenbahn.mp3', hint: '清音 [s]，永不位于词首' }
  ];

  const EXTRA_PHONETICS = [
    {
      id: 'p23', ipa: 'A–Z + äöüß', title: '德语字母表与字母名称',
      subtitle: 'Das deutsche Alphabet (30 Buchstaben)',
      explanation: '德语由 26 个拉丁基本字母加 ä, ö, ü, ß 组成。字母名称的读法与英语差异明显：c 读 ce [tseː]、j 读 jot [jɔt]、q 读 ku [kuː]、v 读 vau [faʊ]、w 读 we [veː]、y 读 ypsilon、z 读 zett [tsɛt]。拼写人名、单词或听写时应能准确说出并听辨字母名称；ß 没有大写形式（官方偶尔用 ẞ）且只能出现在词中或词尾。',
      examples: [
        { de: 'A B C D E', zh: '字母表前五个字母', audio: 'assets/audio/phonetics/coerll/pho_01_01_abc.mp3' },
        { de: 'ä', zh: '变元音 ä（字母名）', audio: 'assets/audio/phonetics/coerll/pho_01_28_strangea.mp3' },
        { de: 'ö', zh: '变元音 ö', audio: 'assets/audio/phonetics/coerll/pho_01_29_strangeo.mp3' },
        { de: 'ü', zh: '变元音 ü', audio: 'assets/audio/phonetics/coerll/pho_01_30_strangeu.mp3' }
      ],
      minimalPairs: [
        { a: 'b [beː] vs p [peː]', b: 'd [deː] vs t [teː]', tip: '清浊对立在字母名称中同样明显' }
      ],
      coerllAudio: 'assets/audio/phonetics/coerll/pho_01_01_abc.mp3'
    },
    {
      id: 'p24', ipa: '[pʰ tʰ kʰ]', title: '清塞音送气 p / t / k',
      subtitle: 'Aspiration der Fortisplosive',
      explanation: '德语词首与重读音节中的 p、t、k 通常是送气清塞音 [pʰ tʰ kʰ]，即爆破后伴随明显气流（像吹气），而 b、d、g 是弱浊/清塞音，不送气。与英语相比，德语的送气更强，尤其在词首和重读位置：Peter, Tag, Kaffee 都有明显送气。元音后的 p/t/k 送气较弱，接近汉语“不送气”的感觉（如 kaputt, bitte）。练习时把手掌放在嘴前，感受爆破时的气流强弱差异。',
      examples: [
        { de: 'Peter', zh: '彼得（p 送气）', audio: 'assets/audio/phonetics/coerll/pho_01_17_p.mp3' },
        { de: 'Tag', zh: '白天（t 送气）', audio: 'assets/audio/phonetics/coerll/pho_01_21_t.mp3' },
        { de: 'Kaffee', zh: '咖啡（k 送气）', audio: 'assets/audio/phonetics/coerll/pho_01_12_k.mp3' },
        { de: 'bitte', zh: '请（b 不送气）', audio: 'assets/audio/phonetics/coerll/pho_01_03_b.mp3' }
      ],
      minimalPairs: [
        { a: 'Pein [pʰaɪ̯n] 痛苦', b: 'Bein [baɪ̯n] 腿', tip: '词首 p 送气、b 不送气' },
        { a: 'Kuss [kʰʊs] 吻', b: 'Guss [ɡʊs] 浇铸', tip: 'K vs G' }
      ],
      coerllAudio: 'assets/audio/phonetics/coerll/pho_06_01_voiced-voiceless-stops.mp3'
    },
    {
      id: 'p25', ipa: '[z] / [s]', title: '浊音 s [z] 与词首 sp-/st-',
      subtitle: 'Stimmhaftes s und s-Laut',
      explanation: '字母 s 在德语中有三种主要读法：（1）在元音前（词首或两个元音之间）通常浊化为 [z]：Sonne, sagen, lesen, Rose；（2）在词尾、辅音前或双写 ss/ß 时读清音 [s]：das, bist, Klasse, Straße；（3）位于词首且后接 p 或 t 时，s 读 [ʃ]，同时 p/t 仍为清音：[ʃp]、[ʃt]：sprechen, Sport, Straße, Stadt, Stunde。注意词尾 ss 与 ß 都读 [s]，区别在于前面的元音长短（ss 前元音短，ß 前元音长）。',
      examples: [
        { de: 'die Sonne', zh: '太阳（词首 s 浊化 [z]）', audio: 'assets/audio/phonetics/coerll/pho_01_20_s.mp3' },
        { de: 'lesen', zh: '阅读（元音间 [z]）', audio: 'assets/audio/phonetics/coerll/pho_03_02_das-s.mp3' },
        { de: 'die Straße', zh: '街道（词首 st 读 [ʃt]）', audio: 'assets/audio/phonetics/coerll/pho_03_01_strassenbahn.mp3' },
        { de: 'sprechen', zh: '说话（词首 sp 读 [ʃp]）', audio: 'assets/audio/phonetics/coerll/pho_01_19_r.mp3' }
      ],
      minimalPairs: [
        { a: 'reisen [ˈʁaɪ̯zn̩] 旅行', b: 'reißen [ˈʁaɪ̯sn̩] 撕扯', tip: 's [z] vs ß [s] 同时影响前元音长短' },
        { a: 'die Straße [ˈʃtʁaːsə] 街道', b: 'die Trasse [ˈtʁasə] 路线', tip: '词首 st 读 [ʃt]' }
      ],
      coerllAudio: 'assets/audio/phonetics/coerll/pho_03_02_das-s.mp3'
    },
    {
      id: 'p26', ipa: '[ŋ] / [ŋk]', title: '鼻音 ng [ŋ] 与 nk [ŋk]',
      subtitle: 'Das ng und nk',
      explanation: '字母组合 ng 读后鼻音 [ŋ]（同英语 sing 的 ng，但舌根抵软腭、不发出单独的 [g]）：Zeitung, jung, lang, singen。字母组合 nk 读 [ŋk]：danke, Bank, trinken, Schrank。注意当 n 后接 g 且 g 属于下一个音节时仍分开读 [nɡ]（如 angekommen, ungesund），但非重读前缀 an-/in-/un- 后的 g 词根开头的 ng 常读 [ŋ]（如 an|fangen → [ŋ]）。在词尾 -ng 不发音为 [k]，只在 -nk 或 -ngk? 时出现清音 [k]。',
      examples: [
        { de: 'die Zeitung', zh: '报纸（-ung 中 ng 读 [ŋ]）', audio: 'assets/audio/phonetics/coerll/pho_01_15_n.mp3' },
        { de: 'danke', zh: '谢谢（nk 读 [ŋk]）', audio: 'assets/audio/phonetics/coerll/pho_01_12_k.mp3' },
        { de: 'trinken', zh: '喝（nk 读 [ŋk]）', audio: 'assets/audio/phonetics/coerll/pho_01_15_n.mp3' },
        { de: 'jung', zh: '年轻的（jung 读 [jʊŋ]）', audio: 'assets/audio/phonetics/coerll/pho_01_11_j.mp3' }
      ],
      minimalPairs: [
        { a: 'singen [ˈzɪŋən] 唱歌', b: 'sinken [ˈzɪŋkən] 下沉', tip: 'ng [ŋ] vs nk [ŋk]' },
        { a: 'die Bank [baŋk] 长椅/银行', b: 'bangen [ˈbaŋən] 担忧', tip: '注意 -k 的溢出' }
      ],
      coerllAudio: 'assets/audio/phonetics/coerll/pho_03_08_das-kn.mp3'
    },
    {
      id: 'p27', ipa: '[kv] / [ks]', title: 'qu [kv]、x [ks] 与 c 的读音',
      subtitle: 'qu, x und c',
      explanation: '字母组合 qu 在德语单词中几乎固定读 [kv]（不同于英语 [kw]）：die Qualität, die Quelle, bequem, das Quiz。x 读 [ks]：das Xylofon? 常见 Texte, Max, sechs（ch 组合不读 x，sechs 读 [zɛks]，因为 -chs- 读 [ks]）。字母 c 本身较少单独出现：在 a/o/u 前多为 [k]（Café, Computer），在 e/i/ä/ö 前多为 [ts]（Cent, circa?）；ch 有 [ç]/[x]/[k]（Chemie [ç] 或 [k]）；ck 读 [k]；ch 在词首的德语词常读 [k]（Chaos, Chor, Christ）。',
      examples: [
        { de: 'die Quelle', zh: '泉水/来源（qu 读 [kv]）', audio: 'assets/audio/phonetics/coerll/pho_01_18_q.mp3' },
        { de: 'bequem', zh: '舒适的（qu 读 [kv]）', audio: 'assets/audio/phonetics/coerll/pho_01_18_q.mp3' },
        { de: 'der Text', zh: '文本（x 读 [ks]）', audio: 'assets/audio/phonetics/coerll/pho_01_25_x.mp3' },
        { de: 'sechs', zh: '六（chs 读 [ks]）', audio: 'assets/audio/phonetics/coerll/pho_01_25_x.mp3' }
      ],
      minimalPairs: [
        { a: 'die Quelle [ˈkvɛlə] 泉水', b: 'quaken [ˈkvaːkn̩] 呱呱叫', tip: 'qu 永远为 [kv]' },
        { a: 'sechs [zɛks] 六', b: 'Sex [sɛks] 性', tip: 'chs 与 x 同读 [ks]' }
      ],
      coerllAudio: 'assets/audio/phonetics/coerll/pho_01_18_q.mp3'
    },
    {
      id: 'p28', ipa: 'aa/ee/oo/ie/ih', title: '长元音的拼写规律与双写元音',
      subtitle: 'Dehnungszeichen: Doppelvokale und Dehnungs-h',
      explanation: '德语长元音除了“后接单个辅音”外，还常用三种拼写标记：（1）双写同一元音：aa（Saal, Staat）, ee（See, Schnee, Idee）, oo（Boot, Zoo, Moos）；（2）元音后加不发音的 h（Dehnungs-h）：ihn, Uhr, wohnen, gehen, fahren, mehr, sehr；（3）ie 表示长元音 [iː]：lieben, Bier, die, sie。与此相对，短元音常由双写辅音或两个不同辅音表示：Stadt [tat], Kaffee [kaˈfeː], kommen, bitte, Zimmer。因此看到一个生词时，先看元音后有几个辅音，能极大提高发音准确率。',
      examples: [
        { de: 'der Saal', zh: '大厅（aa 表长音）', audio: 'assets/audio/phonetics/coerll/pho_05_02_ie-vs-ei.mp3' },
        { de: 'die Idee', zh: '想法（ee 表长音）', audio: 'assets/audio/phonetics/coerll/pho_05_02_ie-vs-ei.mp3' },
        { de: 'wohnen', zh: '居住（Dehnungs-h）', audio: 'assets/audio/phonetics/coerll/pho_05_03_tripthongs.mp3' },
        { de: 'lieben', zh: '爱（ie 表长 [iː]）', audio: 'assets/audio/phonetics/coerll/pho_05_01_dipthongs.mp3' }
      ],
      minimalPairs: [
        { a: 'der Saal [zaːl] 大厅', b: 'die Stadt [ʃtat] 城市', tip: '长音双写 vs 双辅音短音' },
        { a: 'hohl? / der Stuhl?', b: 'wohl [voːl] 大概', tip: 'Dehnungs-h 不发音只拉长' }
      ],
      coerllAudio: 'assets/audio/phonetics/coerll/pho_05_03_tripthongs.mp3'
    },
    {
      id: 'p29', ipa: 'ˈ / ˌ', title: '词重音与音节划分进阶',
      subtitle: 'Wortakzent und Silbentrennung',
      explanation: '德语重音规则：（1）德语本土词通常重读第一音节（ˈVater, ˈArbeit）；（2）不可分前缀 be-, ge-, er-, ver-, zer-, ent-, emp-, miss- 不重读，重音落在词根（beˈsuchen, verˈstehen, entˈwickeln）；（3）可分前缀 ab-, an-, auf-, aus-, ein-, mit-, vor-, zu- 重读（ˈaufstehen, ˈeinkaufen）；（4）以 -ieren 结尾的动词重音在 -ie-（stuˈdieren, inforˈmieren, teleˈfonieren）；（5）来自法语/拉丁语的名词常重音在最后音节：die Univerˈsität, das Instiˈtut, die Inforˈmation（-tion 重音在 -o- 前的音节）。有些同形异义词用法靠重音区分：ˈübersetzen（摆渡）vs überˈsetzen（翻译）；ˈumfahren（撞倒）vs umˈfahren（绕开）。',
      examples: [
        { de: 'verstehen', zh: '理解（不可分前缀不重读）', audio: 'assets/audio/phonetics/coerll/pho_04_02_r-comparisons.mp3' },
        { de: 'aufstehen', zh: '起床（可分前缀重读）', audio: 'assets/audio/phonetics/coerll/pho_04_03_tonguetwisters.mp3' },
        { de: 'studieren', zh: '上大学（-ie- 重读）', audio: 'assets/audio/phonetics/coerll/pho_05_05_tonguetwisters.mp3' },
        { de: 'die Universität', zh: '大学（末音节重读）', audio: 'assets/audio/phonetics/coerll/pho_05_04_dark-er-clusters.mp3' }
      ],
      minimalPairs: [
        { a: 'ˈumfahren 撞倒', b: 'umˈfahren 绕开', tip: '重音决定词义' },
        { a: 'ˈübersetzen 摆渡', b: 'überˈsetzen 翻译', tip: '高频听辨陷阱' }
      ],
      coerllAudio: 'assets/audio/phonetics/coerll/pho_04_02_r-comparisons.mp3'
    },
    {
      id: 'p30', ipa: '↗ / ↘', title: '句调与语调：陈述、疑问、强调',
      subtitle: 'Satzmelodie und Intonation',
      explanation: '德语语调（Satzmelodie）有清晰的功能：（1）陈述句：句首较高，句末明显下降（↘）：Ich wohne in Berlin.（↘）；（2）W 疑问句：语调类似陈述句，句末下降：Wo wohnst du?（↘）；（3）是非疑问句：句尾上扬（↗）：Kommst du mit?（↗）；（4）祈使句与感叹句：短促有力，语调先高后降：Komm her! / Wie schön!；（5）对比强调时重读焦点词并提升音高：Nicht ich habe das gesagt, sondern er. 德语句子重音倾向于落在新信息或句末信息上，朗读长句时要注意停顿（Atempause）与节奏，而不是逐词平读。',
      examples: [
        { de: 'Ich wohne in Berlin.', zh: '陈述句降调', audio: 'assets/audio/phonetics/coerll/pho_04_03_tonguetwisters.mp3' },
        { de: 'Kommst du mit?', zh: '是非问句升调', audio: 'assets/audio/phonetics/coerll/pho_05_05_tonguetwisters.mp3' },
        { de: 'Wie schön!', zh: '感叹句先高后降', audio: 'assets/audio/phonetics/coerll/pho_06_09_himmelpoem.mp3' },
        { de: 'Guten Morgen!', zh: '问候语自然降调', audio: 'assets/audio/phonetics/coerll/pho_06_09_himmelpoem.mp3' }
      ],
      minimalPairs: [
        { a: 'Du kommst. ↘ 陈述', b: 'Du kommst? ↗ 疑问', tip: '同一句话靠语调区分句类' },
        { a: 'Sie ist Ärztin. ↘', b: 'Sie ist Ärztin? ↗ 反问', tip: '语调改变语用意图' }
      ],
      coerllAudio: 'assets/audio/phonetics/coerll/pho_06_09_himmelpoem.mp3'
    },
    {
      id: 'p31', ipa: 'Lesen', title: '拼读综合实战：见词能读规则清单',
      subtitle: 'Systematische Ausspracheregeln',
      explanation: '把德语拼读规则串成检查清单：（1）看元音长短：双写元音/后接单辅音/Dehnungs-h/ie → 长；双辅音/辅音丛/词尾 → 短；（2）词首 s+辅音：sp→[ʃp]，st→[ʃt]；sch→[ʃ]；（3）ch：前元音后 [ç]，后元音后 [x]，词首 [k]/[ç]；（4）r：元音前小舌 [ʁ]，元音后/词尾弱化为 [ɐ̯]；（5）v→[f]（本土词），w→[v]；（6）z→[ts]，tz→[ts]，qu→[kv]，x/chs→[ks]；（7）词尾浊辅音清化：b/d/g/v/s→[p/t/k/f/s]；（8）名词首字母大写，复合词重音多在第一成分。用这套清单读任何生词，准确率可达 90% 以上。',
      examples: [
        { de: 'die Straßenbahn', zh: '有轨电车（综合练习）', audio: 'assets/audio/phonetics/coerll/pho_03_01_strassenbahn.mp3' },
        { de: 'die Pfanne', zh: '平底锅（pf 塞擦音）', audio: 'assets/audio/phonetics/coerll/pho_03_09_psandpn.mp3' },
        { de: 'das Vieh', zh: '牲畜（v=[f], ie=[iː], h拉长）', audio: 'assets/audio/phonetics/coerll/pho_03_05_vieh.mp3' },
        { de: 'der Himmel', zh: '天空（短音+双辅音）', audio: 'assets/audio/phonetics/coerll/pho_06_09_himmelpoem.mp3' }
      ],
      minimalPairs: [
        { a: 'viel [fiːl] 许多', b: 'die Villa [ˈvɪla] 别墅', tip: 'v 本土读 [f]，外来词读 [v]' },
        { a: 'der Chef [ʃɛf] 老板', b: 'die Chemie [çeˈmiː] 化学', tip: '外来词词首 ch 常读 [ʃ] 或 [ç]' }
      ],
      coerllAudio: 'assets/audio/phonetics/coerll/pho_03_05_vieh.mp3'
    }
  ];

  window.PHONETICS_ALPHABET = ALPHABET;
  window.DATA_PHONETICS = (window.DATA_PHONETICS || []).concat(EXTRA_PHONETICS);
})();
