/* ==========================================================================
   Phonetics Data · 德语语音与发音体系 (A1–C1 Foundation)
   65 COERLL original phonetics MP3s + curated minimal pairs
   ========================================================================== */
window.DATA_PHONETICS = [
  {
    id: 'p01',
    ipa: '[aː] / [a]',
    title: '长元音 a 与短元音 a',
    subtitle: 'Langvokal a · Kurzvokal a',
    explanation: '德语元音最核心的规律是“长短对立”：长音 a 舌位低平、嘴角略微舒展、时长约是短音的两倍；短音 a 短促有力、下颌略张开。通常元音后接单个辅音或词尾 /h/ 发长音，后接双辅音或两个不同辅音发短音。',
    examples: [
      { de: 'der Vater', zh: '父亲（长音）', audio: 'assets/audio/phonetics/p01_1.mp3' },
      { de: 'das Bad', zh: '浴室（长音）', audio: 'assets/audio/phonetics/p01_2.mp3' },
      { de: 'die Stadt', zh: '城市（短音）', audio: 'assets/audio/phonetics/p01_3.mp3' },
      { de: 'der Apfel', zh: '苹果（短音）', audio: 'assets/audio/phonetics/p01_4.mp3' }
    ],
    minimalPairs: [
      { a: 'Staat [ʃtaːt] 国家', b: 'Stadt [ʃtat] 城市', tip: '注意 a 的长度区别决定词义' },
      { a: 'kam [kaːm] 来了', b: 'Kamm [kam] 梳子', tip: '短音后紧跟双辅音' }
    ],
    coerllAudio: 'assets/audio/phonetics/coerll/pho_01_02_a.mp3'
  },
  {
    id: 'p02',
    ipa: '[eː] / [ɛ]',
    title: '闭口长 e 与开口短 e',
    subtitle: 'Langvokal e · Kurzvokal e (ä)',
    explanation: '长 e [eː] 嘴角向两边拉紧呈微笑状、舌位居中偏高；短 e [ɛ] 张口更大、舌位较低，与变元音 ä 的读音相同。发好 [eː] 与 [ɛ] 是消除“中式英语味”的第一步。',
    examples: [
      { de: 'der See', zh: '湖（长音）', audio: 'assets/audio/phonetics/p02_1.mp3' },
      { de: 'lesen', zh: '阅读（长音）', audio: 'assets/audio/phonetics/p02_2.mp3' },
      { de: 'der Berg', zh: '山（短音 [ɛ]）', audio: 'assets/audio/phonetics/p02_3.mp3' },
      { de: 'besser', zh: '更好（短音 [ɛ]）', audio: 'assets/audio/phonetics/p02_4.mp3' }
    ],
    minimalPairs: [
      { a: 'beten [ˈbeːtn̩] 祈祷', b: 'Betten [ˈbɛtn̩] 床铺（复数）', tip: '长短音辨析经典对' },
      { a: 'den [deːn] 定冠词四格', b: 'denn [dɛn] 究竟/因为', tip: '功能词也要读准长短' }
    ],
    coerllAudio: 'assets/audio/phonetics/coerll/pho_01_06_e.mp3'
  },
  {
    id: 'p03',
    ipa: '[iː] / [ɪ]',
    title: '长元音 i 与短元音 i',
    subtitle: 'Langvokal i · Kurzvokal i',
    explanation: '长 i [iː] 嘴唇向两侧扁平拉开、舌位高；短 i [ɪ] 嘴唇放松微张、舌位略低，非常接近英语 bit 中的 i。拼写上长音常写作 ie、ih、i+单辅音，短音常见于双辅音或辅音丛前。',
    examples: [
      { de: 'lieben', zh: '爱（长音 ie）', audio: 'assets/audio/phonetics/p03_1.mp3' },
      { de: 'der Tiger', zh: '老虎（长音 i）', audio: 'assets/audio/phonetics/p03_2.mp3' },
      { de: 'mit', zh: '和/与（短音）', audio: 'assets/audio/phonetics/p03_3.mp3' },
      { de: 'die Mitte', zh: '中间（短音）', audio: 'assets/audio/phonetics/p03_4.mp3' }
    ],
    minimalPairs: [
      { a: 'ihn [iːn] 他(四格)', b: 'in [ɪn] 在…里面', tip: '一长一短，切勿混同' },
      { a: 'die bieten [ˈbiːtn̩] 提供', b: 'die Bitten [ˈbɪtn̩] 请求', tip: 'ie 必为长音' }
    ],
    coerllAudio: 'assets/audio/phonetics/coerll/pho_01_10_i.mp3'
  },
  {
    id: 'p04',
    ipa: '[oː] / [ɔ]',
    title: '长元音 o 与短元音 o',
    subtitle: 'Langvokal o · Kurzvokal o',
    explanation: '长 o [oː] 双唇收圆并向前突出，舌位高；短 o [ɔ] 嘴唇更开、舌位更低。德语圆唇音一定要主动抿圆嘴唇，否则会发成不圆唇音。',
    examples: [
      { de: 'der Sohn', zh: '儿子（长音）', audio: 'assets/audio/phonetics/p04_1.mp3' },
      { de: 'wohnen', zh: '居住（长音）', audio: 'assets/audio/phonetics/p04_2.mp3' },
      { de: 'offen', zh: '开着的（短音）', audio: 'assets/audio/phonetics/p04_3.mp3' },
      { de: 'der Koffer', zh: '行李箱（短音）', audio: 'assets/audio/phonetics/p04_4.mp3' }
    ],
    minimalPairs: [
      { a: 'der Ofen [ˈoːfn̩] 烤炉', b: 'offen [ˈɔfn̩] 打开的', tip: '简单词长音，双写辅音前短音' },
      { a: 'Moor [moːɐ̯] 沼泽', b: 'Mord [mɔʁt] 谋杀', tip: '长短音影响词义' }
    ],
    coerllAudio: 'assets/audio/phonetics/coerll/pho_01_16_o.mp3'
  },
  {
    id: 'p05',
    ipa: '[uː] / [ʊ]',
    title: '长元音 u 与短元音 u',
    subtitle: 'Langvokal u · Kurzvokal u',
    explanation: '长 u [uː] 双唇用力向前突出收紧，舌位高；短 u [ʊ] 唇部明显放松、开口稍大。拼写 uh 或 u+单辅音常为长音，双辅音（mm, nn, ck）前必为短音。',
    examples: [
      { de: 'die Uhr', zh: '钟表/时间（长音）', audio: 'assets/audio/phonetics/p05_1.mp3' },
      { de: 'der Bruder', zh: '兄弟（长音）', audio: 'assets/audio/phonetics/p05_2.mp3' },
      { de: 'und', zh: '和（短音）', audio: 'assets/audio/phonetics/p05_3.mp3' },
      { de: 'der Mund', zh: '嘴巴（短音）', audio: 'assets/audio/phonetics/p05_4.mp3' }
    ],
    minimalPairs: [
      { a: 'die Muse [ˈmuːzə] 缪斯', b: 'muss [mʊs] 必须', tip: 'u 长音 vs 短音' },
      { a: 'Spuk [ʃpuːk] 鬼魅', b: 'spuck [ʃpʊk] 吐(命令式)', tip: '短而干脆的 [ʊ]' }
    ],
    coerllAudio: 'assets/audio/phonetics/coerll/pho_01_22_u.mp3'
  },
  {
    id: 'p06',
    ipa: '[ɛː]',
    title: '变元音 ä (长音)',
    subtitle: 'Der Umlaut ä',
    explanation: 'ä 源自 a 的变音：先把嘴唇/舌位准备发 [eː]，再将下颌略微张大，介于长 e 与开口 e 之间。常见于名词复数（Bücher 等）、形容词比较级及 a→ä 派生词（Stadt → Städte）。',
    examples: [
      { de: 'der Käse', zh: '奶酪', audio: 'assets/audio/phonetics/p06_1.mp3' },
      { de: 'die Mädchen', zh: '女孩（复数）', audio: 'assets/audio/phonetics/p06_2.mp3' },
      { de: 'spät', zh: '晚的（长ä）', audio: 'assets/audio/phonetics/p06_3.mp3' },
      { de: 'die Städte', zh: '城市（复数）', audio: 'assets/audio/phonetics/p06_4.mp3' }
    ],
    minimalPairs: [
      { a: 'der Käse [ˈkɛːzə] 奶酪', b: 'lesen [ˈleːzn̩] 读', tip: 'ä 比长 e 更张口' },
      { a: 'spät [ʃpɛːt] 晚', b: 'Speer [ʃpeːɐ̯] 长矛', tip: '对比 è 与 e' }
    ],
    coerllAudio: 'assets/audio/phonetics/coerll/pho_02_01_awoeue.mp3'
  },
  {
    id: 'p07',
    ipa: '[øː] / [œ]',
    title: '变元音 ö（长音与短音）',
    subtitle: 'Der Umlaut ö',
    explanation: 'ö 是 e 的圆唇化：先发 [eː] / [ɛ]，保持舌位不变，再将双唇收圆成发 o 的形状。练习口诀：先发“诶”，嘴角不动、嘴唇变“喔”。这是中文母语者最需要刻意练习的圆唇前元音。',
    examples: [
      { de: 'schön', zh: '美丽的（长音）', audio: 'assets/audio/phonetics/p07_1.mp3' },
      { de: 'das Öl', zh: '油（长音）', audio: 'assets/audio/phonetics/p07_2.mp3' },
      { de: 'können', zh: '能够（短音）', audio: 'assets/audio/phonetics/p07_3.mp3' },
      { de: 'die Wörter', zh: '单词（复数，短音）', audio: 'assets/audio/phonetics/p07_4.mp3' }
    ],
    minimalPairs: [
      { a: 'schön [ʃøːn] 美丽', b: 'schon [ʃoːn] 已经', tip: '前圆唇 ö vs 后圆唇 o' },
      { a: 'können [ˈkœnən] 能够', b: 'kennen [ˈkɛnən] 认识', tip: 'ō/ö 圆唇 vs e 不圆唇' }
    ],
    coerllAudio: 'assets/audio/phonetics/coerll/pho_02_01_awoeue.mp3'
  },
  {
    id: 'p08',
    ipa: '[yː] / [ʏ]',
    title: '变元音 ü（长音与短音）',
    subtitle: 'Der Umlaut ü',
    explanation: 'ü 是 i 的圆唇化：先发 [iː] 拉紧嘴角、舌位高前，保持舌位不变，把嘴唇撮成发 u 的小圆孔。切忌用英语 /u/ 或中文“鱼”替代，舌尖要抵下齿背。',
    examples: [
      { de: 'über', zh: '在…上方/关于（长音）', audio: 'assets/audio/phonetics/p08_1.mp3' },
      { de: 'die Tür', zh: '门（长音）', audio: 'assets/audio/phonetics/p08_2.mp3' },
      { de: 'fünf', zh: '五（短音）', audio: 'assets/audio/phonetics/p08_3.mp3' },
      { de: 'müssen', zh: '必须（短音）', audio: 'assets/audio/phonetics/p08_4.mp3' }
    ],
    minimalPairs: [
      { a: 'die Tür [tyːɐ̯] 门', b: 'das Tier [tiːɐ̯] 动物', tip: '圆唇 ü vs 不圆唇长 i' },
      { a: 'fühlen [ˈfyːlən] 感觉', b: 'vielen [ˈfiːlən] 许多', tip: 'ü 与 ie 常混淆' }
    ],
    coerllAudio: 'assets/audio/phonetics/coerll/pho_02_01_awoeue.mp3'
  },
  {
    id: 'p09',
    ipa: '[aɪ̯]',
    title: '双元音 ei / ai',
    subtitle: 'Der Diphthong ei / ai',
    explanation: 'ei / ai 读作 [aɪ̯]，从开口 a 滑向短 i，类似英语 "eye" 但不带长尾。注意德语中 ei 听起来像“爱”，而 ie 读长 [iː]，顺序不能颠倒！',
    examples: [
      { de: 'ein', zh: '一/一个', audio: 'assets/audio/phonetics/p09_1.mp3' },
      { de: 'die Arbeit', zh: '工作', audio: 'assets/audio/phonetics/p09_2.mp3' },
      { de: 'heißen', zh: '叫做', audio: 'assets/audio/phonetics/p09_3.mp3' },
      { de: 'der Mai', zh: '五月', audio: 'assets/audio/phonetics/p09_4.mp3' }
    ],
    minimalPairs: [
      { a: 'das Eis [aɪ̯s] 冰', b: 'der Reis [ʁaɪ̯s] 大米', tip: '德语 ei 必定读 [aɪ̯]' },
      { a: 'die Meile [ˈmaɪ̯lə] 英里', b: 'die Miele [ˈmiːlə] 品牌', tip: 'ei vs ie 拼写陷阱' }
    ],
    coerllAudio: 'assets/audio/phonetics/coerll/pho_05_01_dipthongs.mp3'
  },
  {
    id: 'p10',
    ipa: '[aʊ̯]',
    title: '双元音 au',
    subtitle: 'Der Diphthong au',
    explanation: 'au 读作 [aʊ̯]，从大开口 a 迅速滑向短圆唇 u，与汉语“奥”相似但更短促、舌位更前。拼写常见 au 和少数 auh。',
    examples: [
      { de: 'die Frau', zh: '女士/妻子', audio: 'assets/audio/phonetics/p10_1.mp3' },
      { de: 'das Haus', zh: '房子', audio: 'assets/audio/phonetics/p10_2.mp3' },
      { de: 'kaufen', zh: '购买', audio: 'assets/audio/phonetics/p10_3.mp3' },
      { de: 'der Baum', zh: '树', audio: 'assets/audio/phonetics/p10_4.mp3' }
    ],
    minimalPairs: [
      { a: 'die Haut [haʊ̯t] 皮肤', b: 'das Haar [haːɐ̯] 头发', tip: 'au 双元音 vs 长 a' },
      { a: 'laufen [ˈlaʊ̯fn̩] 跑', b: 'Löwen [ˈløːvn̩] 狮子', tip: '区分 au 与 ö' }
    ],
    coerllAudio: 'assets/audio/phonetics/coerll/pho_05_01_dipthongs.mp3'
  },
  {
    id: 'p11',
    ipa: '[ɔɪ̯]',
    title: '双元音 eu / äu',
    subtitle: 'Der Diphthong eu / äu',
    explanation: 'eu 与 äu 读作 [ɔɪ̯]，先发圆唇短 o，再滑向短 i，类似汉语“奥一”的合读。它是常见双元音，如 neu、Haus→Häuser、Freund。',
    examples: [
      { de: 'neu', zh: '新的', audio: 'assets/audio/phonetics/p11_1.mp3' },
      { de: 'die Freunde', zh: '朋友们', audio: 'assets/audio/phonetics/p11_2.mp3' },
      { de: 'die Häuser', zh: '房子（复数）', audio: 'assets/audio/phonetics/p11_3.mp3' },
      { de: 'das Feuer', zh: '火', audio: 'assets/audio/phonetics/p11_4.mp3' }
    ],
    minimalPairs: [
      { a: 'Leute [ˈlɔɪ̯tə] 人们', b: 'Läute [ˈlɔɪ̯tə] (同音例)', tip: 'eu 与 äu 发音完全相同' },
      { a: 'neun [nɔɪ̯n] 九', b: 'nun [nuːn] 现在', tip: '双元音 vs 长 u' }
    ],
    coerllAudio: 'assets/audio/phonetics/coerll/pho_05_01_dipthongs.mp3'
  },
  {
    id: 'p12',
    ipa: '[iː]',
    title: '双字母组合 ie',
    subtitle: 'Der Langvokal ie',
    explanation: 'ie 是德语最常见的长元音 i [iː]，绝不是双元音！看到 lieben 或 die 时的“Leute 里的 eu”要分清：ie = 长[iː]，ei = [aɪ̯]。',
    examples: [
      { de: 'die', zh: '阴性定冠词', audio: 'assets/audio/phonetics/p12_1.mp3' },
      { de: 'sie', zh: '她/他们', audio: 'assets/audio/phonetics/p12_2.mp3' },
      { de: 'wie', zh: '怎样/如何', audio: 'assets/audio/phonetics/p12_3.mp3' },
      { de: 'das Bier', zh: '啤酒', audio: 'assets/audio/phonetics/p12_4.mp3' }
    ],
    minimalPairs: [
      { a: 'wie [viː] 怎样', b: 'weit [vaɪ̯t] 远', tip: 'ie [iː] vs ei [aɪ̯]' },
      { a: 'die [diː] 冠词', b: 'dein [daɪ̯n] 你的', tip: '牢记顺序决定音值' }
    ],
    coerllAudio: 'assets/audio/phonetics/coerll/pho_05_02_ie-vs-ei.mp3'
  },
  {
    id: 'p13',
    ipa: '[ʁ]',
    title: 'R 音：小舌擦音与元音化',
    subtitle: 'Das deutsche R',
    explanation: '德语标准音 R 有两种主要实现：(1) 元音前（如 rot, Raum）发小舌颤/擦音 [ʁ]；(2) 元音后或词尾（如 Vater, hier, Uhr）弱化为弱元音 [ɐ̯]（类似“啊”的含糊尾音）。英语专业学生切勿用卷舌 /r/ 替代！',
    examples: [
      { de: 'rot', zh: '红色的（小舌R）', audio: 'assets/audio/phonetics/p13_1.mp3' },
      { de: 'die Reise', zh: '旅行（小舌R）', audio: 'assets/audio/phonetics/p13_2.mp3' },
      { de: 'der Vater', zh: '父亲（词尾元音化 [ɐ̯]）', audio: 'assets/audio/phonetics/p13_3.mp3' },
      { de: 'hier', zh: '这里（词尾元音化）', audio: 'assets/audio/phonetics/p13_4.mp3' }
    ],
    minimalPairs: [
      { a: 'die Rast [ʁast] 休息', b: 'die Last [last] 负担', tip: '小舌摩擦感区分 R/L' },
      { a: 'der Herr [hɛɐ̯] 先生', b: 'der Weg [veːk] 路', tip: '词尾 -er 读 [ɐ̯]' }
    ],
    coerllAudio: 'assets/audio/phonetics/coerll/pho_04_01_das-r.mp3'
  },
  {
    id: 'p14',
    ipa: '[ç] / [x]',
    title: 'ch 的两种读音',
    subtitle: 'Das ch: ich-Laut & ach-Laut',
    explanation: 'ch 有两种关键变体：(1) 前元音 e/i/ä/ö/ü 和辅音后读软腭前音“ich-Laut”[ç]，嘴角微拉、舌尖抵下齿；(2) 后元音 a/o/u/au 后读喉擦音“ach-Laut”[x]，舌根靠近软腭像是轻声哈气。词头 ch 多读 [k] 或 [ç]（Chemie）。',
    examples: [
      { de: 'ich', zh: '我（ich-Laut [ç]）', audio: 'assets/audio/phonetics/p14_1.mp3' },
      { de: 'die Milch', zh: '牛奶（[ç]）', audio: 'assets/audio/phonetics/p14_2.mp3' },
      { de: 'das Buch', zh: '书（ach-Laut [x]）', audio: 'assets/audio/phonetics/p14_3.mp3' },
      { de: 'das Fach', zh: '专业/科目（[x]）', audio: 'assets/audio/phonetics/p14_4.mp3' }
    ],
    minimalPairs: [
      { a: 'ich [ɪç] 我', b: 'ach [ax] 啊', tip: '前元音软，后元音喉' },
      { a: 'das Licht [lɪçt] 光', b: 'die Nacht [naxt] 夜晚', tip: '注意辅音相似但舌位不同' }
    ],
    coerllAudio: 'assets/audio/phonetics/coerll/pho_04_05_das-ch.mp3'
  },
  {
    id: 'p15',
    ipa: '[ʃ]',
    title: 'sch 与词首 sp-/st-',
    subtitle: 'Das sch / sp / st',
    explanation: 'sch 固定读 [ʃ]（如 Schule）。特别规则：词首的 sp 和 st 同样读 [ʃp] 和 [ʃt]（如 sprechen, Straße），但词中或词尾保持 [sp]/[st]（如 Wespe, Küste）。',
    examples: [
      { de: 'die Schule', zh: '学校 [ʃ]', audio: 'assets/audio/phonetics/p15_1.mp3' },
      { de: 'sprechen', zh: '说/讲 [ʃp]', audio: 'assets/audio/phonetics/p15_2.mp3' },
      { de: 'die Straße', zh: '街道 [ʃt]', audio: 'assets/audio/phonetics/p15_3.mp3' },
      { de: 'der Fisch', zh: '鱼 [ʃ]', audio: 'assets/audio/phonetics/p15_4.mp3' }
    ],
    minimalPairs: [
      { a: 'die Straße [ˈʃtʁaːsə] 街', b: 'die Trasse [ˈtʁasə] 路线', tip: '词首 st 必读 [ʃt]' },
      { a: 'der Stein [ʃtaɪ̯n] 石头', b: 'die Stunde [ˈʃtʊndə] 小时', tip: '词首规律' }
    ],
    coerllAudio: 'assets/audio/phonetics/coerll/pho_03_01_strassenbahn.mp3'
  },
  {
    id: 'p16',
    ipa: '[ts]',
    title: 'z 与 tz / ts',
    subtitle: 'Das z [ts]',
    explanation: '德语 z 永远读清塞擦音 [ts]，绝不读英语 /z/！比如 Zeit 听起来像“蔡特”，Zoo 也读 [tsoː]。tz 与词尾 ts 同样读 [ts]。',
    examples: [
      { de: 'die Zeit', zh: '时间 [ts]', audio: 'assets/audio/phonetics/p16_1.mp3' },
      { de: 'zehn', zh: '十 [ts]', audio: 'assets/audio/phonetics/p16_2.mp3' },
      { de: 'der Zoo', zh: '动物园 [ts]', audio: 'assets/audio/phonetics/p16_3.mp3' },
      { de: 'die Katze', zh: '猫 [ts]', audio: 'assets/audio/phonetics/p16_4.mp3' }
    ],
    minimalPairs: [
      { a: 'seit [zaɪ̯t] 自从', b: 'die Saite [ˈzaɪ̯tə] 琴弦', tip: '区分 z [ts] 与 s [z]' },
      { a: 'das Herz [hɛʁts] 心', b: 'der Schmerz [ʃmɛʁts] 痛', tip: '词尾 z 必清音' }
    ],
    coerllAudio: 'assets/audio/phonetics/coerll/pho_03_03_das-z.mp3'
  },
  {
    id: 'p17',
    ipa: '[v] / [f]',
    title: 'v 与 w 的辨析',
    subtitle: 'V und W',
    explanation: '德语 w 读唇齿浊擦音 [v]（像英语 v），不是英语的 /w/！而 v 多数在德语词中读 [f]（如 viel, von, Vater），在外来词中常读 [v]（如 Vase, Video）。',
    examples: [
      { de: 'der Wein', zh: '葡萄酒 [v]', audio: 'assets/audio/phonetics/p17_1.mp3' },
      { de: 'was', zh: '什么 [v]', audio: 'assets/audio/phonetics/p17_2.mp3' },
      { de: 'viel', zh: '许多 [f]', audio: 'assets/audio/phonetics/p17_3.mp3' },
      { de: 'die Vase', zh: '花瓶 [v]', audio: 'assets/audio/phonetics/p17_4.mp3' }
    ],
    minimalPairs: [
      { a: 'der Wein [vaɪ̯n] 葡萄酒', b: 'fein [faɪ̯n] 精细', tip: 'w=[v] vs f=[f]' },
      { a: 'der Wagen [ˈvaːɡn̩] 车', b: 'die Frage [ˈfʁaːɡə] 问题', tip: '清浊对立' }
    ],
    coerllAudio: 'assets/audio/phonetics/coerll/pho_03_04_vandw.mp3'
  },
  {
    id: 'p18',
    ipa: '[pf]',
    title: '塞擦音 pf',
    subtitle: 'Die Affrikate pf',
    explanation: 'pf 是德语特色清塞擦音：双唇先完全闭合憋气发 [p]，随即放气通过唇齿缝隙发 [f]，几乎同时完成。常见于 Kopf, Apfel, Pfanne。',
    examples: [
      { de: 'der Kopf', zh: '头 [pf]', audio: 'assets/audio/phonetics/p18_1.mp3' },
      { de: 'der Apfel', zh: '苹果 [pf]', audio: 'assets/audio/phonetics/p18_2.mp3' },
      { de: 'die Pfanne', zh: '平底锅 [pf]', audio: 'assets/audio/phonetics/p18_3.mp3' },
      { de: 'pfeifen', zh: '吹口哨 [pf]', audio: 'assets/audio/phonetics/p18_4.mp3' }
    ],
    minimalPairs: [
      { a: 'der Pfad [pfaːt] 小径', b: 'der Faden [ˈfaːdn̩] 线', tip: 'pf 与 f 的区别在双唇爆破' },
      { a: 'das Paar [paːɐ̯] 一对', b: 'die Pfanne [ˈpfanə] 锅', tip: '练习唇部先闭后擦' }
    ],
    coerllAudio: 'assets/audio/phonetics/coerll/pho_03_09_psandpn.mp3'
  },
  {
    id: 'p19',
    ipa: '[j] / [h]',
    title: 'j 与 h 的发音',
    subtitle: 'Das j und das h',
    explanation: '德语 j 读硬腭近音 [j]（像汉语“耶”的声母），如 ja, Jahr；h 在元音前是轻喉擦音 [h]，在元音后仅用来拉长元音而不发音（如 Uhr, gehen, wohnen）。',
    examples: [
      { de: 'ja', zh: '是的 [j]', audio: 'assets/audio/phonetics/p19_1.mp3' },
      { de: 'das Jahr', zh: '年 [j]', audio: 'assets/audio/phonetics/p19_2.mp3' },
      { de: 'der Hund', zh: '狗 [h]', audio: 'assets/audio/phonetics/p19_3.mp3' },
      { de: 'gehen', zh: '走（h 不发音，拉长 e）', audio: 'assets/audio/phonetics/p19_4.mp3' }
    ],
    minimalPairs: [
      { a: 'ja [jaː] 是', b: 'ha [haː] 哈', tip: 'j 与 h' },
      { a: 'der Jäger [ˈjɛːɡɐ] 猎人', b: 'die Arbeit [ˈaʁbaɪ̯t] 工作', tip: 'j 在词首清晰' }
    ],
    coerllAudio: 'assets/audio/phonetics/coerll/pho_03_07_das-j.mp3'
  },
  {
    id: 'p20',
    ipa: '[ʔ]',
    title: '声门塞音 Knacklaut',
    subtitle: 'Der Knacklaut (Glottisschlag)',
    explanation: '德语词首元音前通常有一个轻不可闻的声门爆破：[ʔ]（如 über, ein, Apfel, Abend）。在复合词或前缀后（如 be|achten）也保留，使两个元音干净分开，听觉上非常利落。',
    examples: [
      { de: 'der Apfel', zh: '苹果（词首轻爆破）', audio: 'assets/audio/phonetics/p20_1.mp3' },
      { de: 'die Arbeit', zh: '工作（词首轻爆破）', audio: 'assets/audio/phonetics/p20_2.mp3' },
      { de: 'ein', zh: '一个（词首轻爆破）', audio: 'assets/audio/phonetics/p20_3.mp3' },
      { de: 'üben', zh: '练习', audio: 'assets/audio/phonetics/p20_4.mp3' }
    ],
    minimalPairs: [
      { a: 'vereisen [fɛɐ̯ˈʔaɪ̯zn̩] 结冰', b: 'verreisen [fɛɐ̯ˈʁaɪ̯zn̩] 出游', tip: '声门塞音让前缀边界清晰' },
      { a: 'beachten [bəˈʔaxtn̩] 注意', b: 'backen [ˈbakn̩] 烘烤', tip: '避免元音相连滑音' }
    ],
    coerllAudio: 'assets/audio/phonetics/coerll/pho_03_08_das-kn.mp3'
  },
  {
    id: 'p21',
    ipa: '[p t k]',
    title: '词尾清化 Auslautverhärtung',
    subtitle: 'Auslautverhärtung',
    explanation: '浊辅音 b, d, g, v, s 出现在音节尾或词尾时一律清化为 [p], [t], [k], [f], [s]。例如 Tag 读 [taːk]，Kind 读 [kɪnt]，动词变化时词尾恢复浊音但词干首完全不变。',
    examples: [
      { de: 'der Tag', zh: '白天/天 [taːk]', audio: 'assets/audio/phonetics/p21_1.mp3' },
      { de: 'das Kind', zh: '孩子 [kɪnt]', audio: 'assets/audio/phonetics/p21_2.mp3' },
      { de: 'die Hand', zh: '手 [hant]', audio: 'assets/audio/phonetics/p21_3.mp3' },
      { de: 'lieb', zh: '亲爱的 [liːp]', audio: 'assets/audio/phonetics/p21_4.mp3' }
    ],
    minimalPairs: [
      { a: 'der Tag [taːk] 白天', b: 'der Takt [takt] 节拍', tip: '词尾清化' },
      { a: 'die Hand [hant] 手', b: 'die Wand [vant] 墙', tip: 'd 词尾读 [t]' }
    ],
    coerllAudio: 'assets/audio/phonetics/coerll/pho_06_01_voiced-voiceless-stops.mp3'
  },
  {
    id: 'p22',
    ipa: 'ˈ / ˌ',
    title: '词重音与句调',
    subtitle: 'Wort- und Satzakzent',
    explanation: '德语重音通常落在词根首音节（ˈarbeiten, ˈKaffee 例外有次重音）；可分动词前缀重读（ˈaufstehen），不可分前缀 be-, ge-, ver-, er-, ent-, zer- 不重读（beˈginnen, verˈstehen）。陈述句调先升后降，是非疑问句句尾上扬。',
    examples: [
      { de: 'verstehen', zh: '理解：不可分前缀 ver- 不重读，重读在词根', audio: 'assets/audio/phonetics/p22_1.mp3' },
      { de: 'aufstehen', zh: '起床：可分前缀 auf- 重读', audio: 'assets/audio/phonetics/p22_2.mp3' },
      { de: 'die Universität', zh: '大学：重音在 -tät', audio: 'assets/audio/phonetics/p22_3.mp3' },
      { de: 'Guten Morgen!', zh: '早安！柔和降调', audio: 'assets/audio/phonetics/p22_4.mp3' }
    ],
    minimalPairs: [
      { a: 'ˈumfahren 撞倒', b: 'umˈfahren 绕开', tip: '用重音区分可分/不可分同形动词' },
      { a: 'ˈübersetzen 摆渡', b: 'überˈsetzen 翻译', tip: '重音改变词义' }
    ],
    coerllAudio: 'assets/audio/phonetics/coerll/pho_03_01_strassenbahn.mp3'
  }
];
