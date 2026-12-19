/* ==========================================================================
   Reading & Listening Data · A1–C1 分级阅读与听力训练
   Audio convention: assets/audio/reading/{id}.mp3  /  assets/audio/listening/{id}.mp3
   ========================================================================== */
window.DATA_READING = [
  /* ----------------------------- A1 ----------------------------- */
  {
    id: 'r01', level: 'A1', category: '日常生活', title: 'Mein erster Tag in Berlin', titleZh: '我在柏林的第一天',
    enSubtitle: 'My first day in Berlin', readTime: '2 分钟', source: '分级教学材料（对标 Goethe A1 Lesen）',
    paragraphs: [
      'Ich heiße Lukas und komme aus Hangzhou. Heute ist mein erster Tag in Berlin. Ich wohne in einer kleinen Wohnung im Zentrum. Die Wohnung ist nicht groß, aber sie ist hell und sauber.',
      'Am Morgen gehe ich in ein kleines Café und esse ein Brötchen mit Käse. Ich trinke einen Kaffee und lese den Stadtplan. Dann fahre ich mit der U-Bahn zum Brandenburger Tor. Viele Menschen machen dort Fotos.',
      'Am Abend schreibe ich meiner Familie eine Nachricht: „Berlin ist wunderschön! Ich bin glücklich.“'
    ],
    zhParagraphs: [
      '我叫卢卡斯，来自杭州。今天是我在柏林的第一天。我住在市中心的一间小公寓里。公寓不大，但明亮又干净。',
      '早上我去一家小咖啡馆，吃了一个奶酪面包卷。我喝了一杯咖啡并看城市地图。然后我坐地铁去了勃兰登堡门。很多人在那里拍照。',
      '晚上我给家人写了一条消息：“柏林太美了！我很开心。”'
    ],
    glossary: [
      { de: 'die Wohnung', zh: '公寓', en: 'apartment' },
      { de: 'hell', zh: '明亮的', en: 'bright' },
      { de: 'der Stadtplan', zh: '城市地图', en: 'city map' },
      { de: 'das Brandenburger Tor', zh: '勃兰登堡门', en: 'Brandenburg Gate' },
      { de: 'glücklich', zh: '幸福的/开心的', en: 'happy' }
    ],
    audio: 'assets/audio/reading/r01.mp3',
    questions: [
      { q: 'Wo wohnt Lukas in Berlin?', options: ['In einem Hotel am Flughafen.', 'In einer kleinen Wohnung im Zentrum.', 'In einem großen Haus im Süden.', 'Bei einer Familie im Norden.'], answer: 1, explain: '第一段明确说明：Ich wohne in einer kleinen Wohnung im Zentrum.' },
      { q: 'Was isst Lukas am Morgen?', options: ['Ein Brötchen mit Käse.', 'Einen Apfel und ein Ei.', 'Suppe und Salat.', 'Kuchen und Eis.'], answer: 0, explain: '第二段：esse ein Brötchen mit Käse.' },
      { q: 'Wohin fährt Lukas mit der U-Bahn?', options: ['Zum Museum.', 'Zum Bahnhof.', 'Zum Brandenburger Tor.', 'Zur Universität.'], answer: 2, explain: '第二段：fahr ich mit der U-Bahn zum Brandenburger Tor.' }
    ]
  },
  {
    id: 'r02', level: 'A1', category: '家庭与周末', title: 'Samstag bei Familie Weber', titleZh: '韦伯家的周六',
    enSubtitle: 'Saturday with the Weber family', readTime: '2 分钟', source: '分级教学材料（对标 Goethe A1 Lesen）',
    paragraphs: [
      'Es ist Samstag. Familie Weber steht um acht Uhr auf. Frau Weber frühstückt mit ihren zwei Kindern in der Küche. Herr Weber trinkt Tee und liest die Zeitung.',
      'Am Vormittag geht die Familie auf den Markt. Sie kauft frisches Gemüse, Äpfel und Blumen. Die Kinder möchten auch einen Kuchen. Frau Weber kauft einen Apfelkuchen.',
      'Nachmittags spielen die Kinder im Garten Fußball. Am Abend kommen die Großeltern zu Besuch. Alle essen zusammen und sprechen viel. Um zehn Uhr gehen die Kinder ins Bett.'
    ],
    zhParagraphs: [
      '今天是周六。韦伯一家八点起床。韦伯太太和她的两个孩子在厨房吃早餐。韦伯先生喝茶并读报纸。',
      '上午一家人去集市。他们买了新鲜蔬菜、苹果和鲜花。孩子们还想要一个蛋糕。韦伯太太买了一个苹果蛋糕。',
      '下午孩子们在花园踢足球。晚上祖父母来做客。大家一块吃饭聊了很多。十点钟孩子们上床睡觉。'
    ],
    glossary: [
      { de: 'aufstehen', zh: '起床', en: 'to get up' },
      { de: 'der Markt', zh: '集市', en: 'market' },
      { de: 'das Gemüse', zh: '蔬菜', en: 'vegetables' },
      { de: 'zu Besuch kommen', zh: '来访/做客', en: 'to come for a visit' },
      { de: 'ins Bett gehen', zh: '上床睡觉', en: 'to go to bed' }
    ],
    audio: 'assets/audio/reading/r02.mp3',
    questions: [
      { q: 'Wer liest morgens die Zeitung?', options: ['Frau Weber.', 'Herr Weber.', 'Die Kinder.', 'Die Großeltern.'], answer: 1, explain: '第一段：Herr Weber trinkt Tee und liest die Zeitung.' },
      { q: 'Was kauft Frau Weber auf dem Markt?', options: ['Einen Schokoladenkuchen.', 'Einen Apfelkuchen.', 'Brot und Milch.', 'Einen Fernseher.'], answer: 1, explain: '第二段：Frau Weber kauft einen Apfelkuchen.' }
    ]
  },
  {
    id: 'r03', level: 'A1', category: '城市与交通', title: 'Mit dem Zug nach München', titleZh: '坐火车去慕尼黑',
    enSubtitle: 'By train to Munich', readTime: '2 分钟', source: '分级教学材料（对标 Goethe A1 Lesen）',
    paragraphs: [
      'Anna möchte am Freitag nach München fahren. Sie kauft am Dienstag eine Fahrkarte im Internet. Die Fahrt kostet neunundvierzig Euro und dauert drei Stunden.',
      'Der Zug fährt um neun Uhr fünfzehn von Gleis drei ab. Anna kommt früh zum Bahnhof und kauft noch ein Wasser. Im Zug sitzt sie am Fenster und hört Musik.',
      'In München regnet es leider. Anna nimmt die U-Bahn zum Hotel und besucht am Nachmittag ein berühmtes Museum.'
    ],
    zhParagraphs: [
      '安娜想周五去慕尼黑。她周二在网上买了一张车票。车票 49 欧元，行程需要三小时。',
      '火车九点十五分从 3 号站台出发。安娜早早来到火车站，又买了一瓶水。在火车上她靠窗而坐听音乐。',
      '可惜慕尼黑在下雨。安娜坐地铁去酒店，下午参观了一座著名的博物馆。'
    ],
    glossary: [
      { de: 'die Fahrkarte', zh: '车票', en: 'ticket' },
      { de: 'abfahren', zh: '出发', en: 'to depart' },
      { de: 'das Gleis', zh: '站台/轨道', en: 'platform / track' },
      { de: 'berühmt', zh: '著名的', en: 'famous' }
    ],
    audio: 'assets/audio/reading/r03.mp3',
    questions: [
      { q: 'Wann kauft Anna die Fahrkarte?', options: ['Am Freitag.', 'Am Dienstag.', 'Am Samstag.', 'Am Montag.'], answer: 1, explain: '第一段：Sie kauft am Dienstag eine Fahrkarte im Internet.' },
      { q: 'Wie lange dauert die Fahrt?', options: ['Eine Stunde.', 'Zwei Stunden.', 'Drei Stunden.', 'Neun Stunden.'], answer: 2, explain: '第一段：dauert drei Stunden.' }
    ]
  },

  /* ----------------------------- A2 ----------------------------- */
  {
    id: 'r04', level: 'A2', category: '城市文化', title: 'Fahrradstadt Münster', titleZh: '自行车之城明斯特',
    enSubtitle: 'Bicycle City Münster', readTime: '3 分钟', source: '文化专题分级阅读（对标 Goethe A2 Lesen）',
    paragraphs: [
      'Münster ist eine Universitätsstadt im Nordwesten Deutschlands. Die Stadt ist klein, aber sehr lebendig. Besonders bekannt ist Münster für seine Fahrräder: Hier gibt es mehr Räder als Einwohner.',
      'Viele Studenten fahren jeden Tag mit dem Fahrrad zur Universität. Auch ältere Menschen nutzen das Rad für den Einkauf oder für einen Ausflug in den Park. Rund um die Altstadt gibt es einen beliebten Fahrradring.',
      'Autos sind in der Innenstadt oft langsam, weil die engen Straßen für Fahrräder und Fußgänger reserviert sind. Wer nach Münster kommt, kann sich leicht ein Rad ausleihen und die Stadt auf eigene Faust entdecken.'
    ],
    zhParagraphs: [
      '明斯特是德国西北部的一座大学城。这座城市不大，但非常有活力。明斯特尤其以自行车闻名：这里的自行车比居民还多。',
      '许多学生每天骑自行车去大学。老年人也骑自行车购物或去公园游玩。老城周围有一条很受欢迎的自行车环道。',
      '市中心的汽车通常开得很慢，因为狭窄的街道留给了自行车和行人。来到明斯特的人可以很容易租一辆车，按自己的节奏探索这座城市。'
    ],
    glossary: [
      { de: 'lebendig', zh: '有活力的', en: 'lively' },
      { de: 'der Einwohner', zh: '居民', en: 'inhabitant' },
      { de: 'der Ausflug', zh: '郊游/短途出游', en: 'excursion' },
      { de: 'die Altstadt', zh: '老城区', en: 'old town' },
      { de: 'ausleihen', zh: '借/租借', en: 'to borrow / rent' }
    ],
    audio: 'assets/audio/reading/r04.mp3',
    questions: [
      { q: 'Warum ist Münster besonders für Fahrräder bekannt?', options: ['Weil es dort keine Autos gibt.', 'Weil es mehr Fahrräder als Einwohner gibt.', 'Weil alle Fahrräder kostenlos sind.', 'Weil nur Studenten Fahrrad fahren dürfen.'], answer: 1, explain: '第一段：Hier gibt es mehr Räder als Einwohner.' },
      { q: 'Wie bewegen sich die Menschen in der Innenstadt fort?', options: ['Fast alle fahren mit dem Bus.', 'Viele fahren Fahrrad oder gehen zu Fuß.', 'Die meisten fliegen.', 'Nur Taxis sind erlaubt.'], answer: 1, explain: '第二、三段提到老城环道与街道主要留给自行车和行人。' }
    ]
  },
  {
    id: 'r05', level: 'A2', category: '环境保护', title: 'Pfand auf Flaschen', titleZh: '德国瓶子的押金制度',
    enSubtitle: 'Bottle Deposit System in Germany', readTime: '3 分钟', source: '德国社会文化专题（对标 Goethe A2 / 专四文化题）',
    paragraphs: [
      'In Deutschland bezahlt man beim Kauf vieler Getränkeflaschen ein zusätzliches „Pfand“. Das bedeutet: Wenn man eine Plastikflasche oder eine Glasflasche kauft, zahlt man zum Beispiel 25 Cent zusätzlich.',
      'Wenn die Flasche leer ist, bringt man sie in den Supermarkt zurück. Dort steht ein Automat, der das Pfand erkennt. An der Kasse bekommt man das Geld zurück oder einen Gutschein.',
      'Dieses System funktioniert sehr gut. Fast 98 Prozent der Pfandflaschen werden recycelt. Die Flaschen sind oft aus Mehrwegplastik oder Glas und können viele Male neu befüllt werden. So entsteht weniger Müll und die Umwelt wird geschont.'
    ],
    zhParagraphs: [
      '在德国买很多饮料瓶时，需要额外支付一笔“押金”（Pfand）。意思是：买一个塑料瓶或玻璃瓶时，比如要多付 25 欧分。',
      '瓶子空了以后，把它带回超市。那里有自动回收机可以识别押金。在收银台可以拿回这笔钱或得到抵扣券。',
      '这个制度运转得非常好。近 98% 的押金瓶会被回收。瓶子通常由可重复使用的塑料或玻璃制成，可以多次重新灌装。这样产生的垃圾更少，环境也得到保护。'
    ],
    glossary: [
      { de: 'das Pfand', zh: '押金', en: 'deposit' },
      { de: 'der Automat', zh: '自动机', en: 'automated machine' },
      { de: 'die Kasse', zh: '收银台', en: 'checkout / cash register' },
      { de: 'der Gutschein', zh: '代金券/抵扣券', en: 'voucher' },
      { de: 'die Mehrwegflasche', zh: '可重复使用瓶', en: 'reusable bottle' },
      { de: 'schonen', zh: '保护/节约', en: 'to conserve / spare' }
    ],
    audio: 'assets/audio/reading/r05.mp3',
    questions: [
      { q: 'Was passiert, wenn man eine leere Pfandflasche in den Supermarkt zurückbringt?', options: ['Man muss eine Strafe zahlen.', 'Man bekommt das Geld zurück oder einen Gutschein.', 'Man bekommt eine neue Flasche gratis.', 'Der Supermarkt verkauft die Flasche nicht mehr.'], answer: 1, explain: '第二段：An der Kasse bekommt man das Geld zurück oder einen Gutschein.' },
      { q: 'Warum ist das Pfandsystem gut für die Umwelt?', options: ['Weil die Flaschen nur einmal benutzt werden.', 'Weil fast alle Flaschen recycelt und mehrfach befüllt werden.', 'Weil Getränke dadurch billiger werden.', 'Weil keine Plastikflaschen mehr hergestellt werden.'], answer: 1, explain: '第三段：Fast 98 Prozent ... recycelt ... viele Male neu befüllt ... weniger Müll.' }
    ]
  },
  {
    id: 'r06', level: 'A2', category: '校园学习', title: 'Die duale Ausbildung', titleZh: '德国双元制职业培训',
    enSubtitle: 'The German Dual Vocational Training System', readTime: '3 分钟', source: '德国教育体系专题（对标 TestDaF 入门 / 专四文化）',
    paragraphs: [
      'In Deutschland gibt es nicht nur Universitäten, sondern auch ein sehr bekanntes Berufsbildungssystem: die duale Ausbildung. „Dual“ heißt „aus zwei Teilen“: Die Jugendlichen lernen an zwei Orten gleichzeitig.',
      'Ein Teil der Woche findet in einem Betrieb statt. Dort arbeiten die Auszubildenden praktisch mit und verdienen schon ein kleines Gehalt. An einigen Tagen gehen sie in die Berufsschule und lernen Theorie, Deutsch, Mathematik und Fachkunde.',
      'Die Ausbildung dauert meistens zwei bis dreieinhalb Jahre. Am Ende machen die Jugendlichen eine Prüfung. Viele bleiben danach in ihrer Firma. Dieses System zeigt, warum Deutschland viele gut ausgebildete Fachkräfte hat.'
    ],
    zhParagraphs: [
      '在德国不仅有大学，还有一套非常闻名的职业教育体系：双元制培训。“双元”即“由两部分组成”：年轻人在两个地点同时学习。',
      '一周的一部分时间在企业度过。学徒在那里参与实践工作并已经能赚到一份小薪水。另一些日子他们去职业学校学习理论、德语、数学和专业知识。',
      '培训通常持续两到三年半。结束时年轻人要参加考试。许多人之后留在自己所在的公司。这个体系解释了为什么德国拥有大量训练有素的专业人才。'
    ],
    glossary: [
      { de: 'die duale Ausbildung', zh: '双元制培训', en: 'dual vocational training' },
      { de: 'der Betrieb', zh: '企业/工厂', en: 'company / firm' },
      { de: 'der Auszubildende', zh: '学徒/培训生', en: 'trainee / apprentice' },
      { de: 'die Berufsschule', zh: '职业学校', en: 'vocational school' },
      { de: 'die Fachkraft', zh: '专业人才/熟练工', en: 'skilled worker' }
    ],
    audio: 'assets/audio/reading/r06.mp3',
    questions: [
      { q: 'Was bedeutet „dual“ in der dualen Ausbildung?', options: ['Dass die Ausbildung nur zwei Monate dauert.', 'Dass man an zwei Orten lernt: im Betrieb und in der Berufsschule.', 'Dass man zwei Sprachen lernen muss.', 'Dass es zwei Prüfungen am Ende gibt.'], answer: 1, explain: '第一、二段说明 dual 指企业实践与职业学校理论两个地点并行学习。' },
      { q: 'Verdienen die Jugendlichen während der Ausbildung Geld?', options: ['Nein, sie müssen Schulgeld bezahlen.', 'Ja, sie bekommen ein kleines Gehalt im Betrieb.', 'Nur nach der Prüfung.', 'Nur die Eltern bekommen Geld.'], answer: 1, explain: '第二段：verdienen schon ein kleines Gehalt.' }
    ]
  },

  /* ----------------------------- B1 ----------------------------- */
  {
    id: 'r07', level: 'B1', category: '环保与能源', title: 'Die Energiewende in Deutschland', titleZh: '德国的能源转型',
    enSubtitle: 'Germany’s Energy Transition', readTime: '4 分钟', source: '时事与社会专题（对标 Goethe B1 / TestDaF）',
    paragraphs: [
      'Deutschland hat sich zum Ziel gesetzt, seine Stromversorgung schrittweise auf erneuerbare Energien umzustellen. Diesen Prozess nennt man „Energiewende“. Windräder an der Küste, Solaranlagen auf den Dächern und Biogasanlagen auf dem Land spielen dabei eine zentrale Rolle.',
      'Ein wichtiger Grund für die Energiewende ist der Klimaschutz. Kohle- und Gaskraftwerke setzen große Mengen Kohlendioxid frei, das den Treibhauseffekt verstärkt. Indem man auf Wind- und Sonnenenergie setzt, will man diese Emissionen deutlich senken.',
      'Allerdings bringt die Umstellung auch Herausforderungen mit sich. Strom aus Wind und Sonne schwankt je nach Wetter, deshalb müssen Netze ausgebaut und Speicher entwickelt werden. Zudem empfinden manche Verbraucher die Strompreise als hoch. Trotzdem unterstützt eine Mehrheit der Bevölkerung den Ausbau erneuerbarer Energien.'
    ],
    zhParagraphs: [
      '德国为自己设定了目标：逐步将电力供应转向可再生能源。这一过程被称为“能源转型”。沿海的风力发电机、屋顶上的太阳能设备以及乡村的沼气设施在其中发挥着核心作用。',
      '能源转型的一个重要原因是气候保护。煤电和燃气电厂会排放大量二氧化碳，从而加剧温室效应。通过依靠风能和太阳能，德国希望显著降低这些排放。',
      '不过转型也带来挑战。风电和光伏电随天气波动，因此需要扩建电网并开发储能技术。此外，一些消费者觉得电价偏高。尽管如此，多数民众仍支持扩大可再生能源。'
    ],
    glossary: [
      { de: 'die Energiewende', zh: '能源转型', en: 'energy transition' },
      { de: 'erneuerbar', zh: '可再生的', en: 'renewable' },
      { de: 'das Windrad', zh: '风力发电机', en: 'wind turbine' },
      { de: 'die Emission', zh: '排放', en: 'emission' },
      { de: 'schwanken', zh: '波动', en: 'to fluctuate' },
      { de: 'der Speicher', zh: '储能装置', en: 'storage' }
    ],
    audio: 'assets/audio/reading/r07.mp3',
    questions: [
      { q: 'Was versteht man unter dem Begriff „Energiewende“?', options: ['Den Ausstieg aus allen Kraftwerken.', 'Den schrittweisen Umbau der Stromversorgung auf erneuerbare Energien.', 'Die Erhöhung der Kohleproduktion.', 'Den Bau von mehr Gaskraftwerken.'], answer: 1, explain: '第一段直接定义：seine Stromversorgung schrittweise auf erneuerbare Energien umzustellen.' },
      { q: 'Welche Herausforderung wird im Text genannt?', options: ['Wind und Sonne liefern unterschiedlich viel Strom, daher braucht man Netze und Speicher.', 'Es gibt zu viele Windräder in den Städten.', 'Die Bevölkerung lehnt die Energiewende vollständig ab.', 'Deutschland hat keine Ingenieure.'], answer: 0, explain: '第三段：Strom ... schwankt je nach Wetter, deshalb müssen Netze ausgebaut und Speicher entwickelt werden.' }
    ]
  },
  {
    id: 'r08', level: 'B1', category: '职场与生活', title: 'Arbeiten im Homeoffice', titleZh: '居家办公的利与弊',
    enSubtitle: 'Working from Home: Pros and Cons', readTime: '4 分钟', source: '现代职场专题（对标 Goethe B1 / TestDaF）',
    paragraphs: [
      'Seit der Corona-Pandemie hat sich die Arbeitswelt in vielen deutschen Unternehmen verändert. Während früher fast alle Mitarbeiter täglich ins Büro fuhren, gehört das Homeoffice heute für viele Berufstätige zum Alltag.',
      'Viele Arbeitnehmer schätzen die neue Flexibilität. Sie sparen Zeit und Geld, weil der Arbeitsweg wegfällt, und können ihre Arbeit besser mit dem Familienleben vereinbaren. Außerdem berichten manche, dass sie zu Hause ungestörter arbeiten können als in einem Großraumbüro.',
      'Auf der anderen Seite klagen nicht wenige Beschäftigte über die fehlende Trennung zwischen Beruf und Freizeit. Wer keinen festen Feierabend einhält, arbeitet leicht zu viel. Hinzu kommt, dass der persönliche Kontakt zu Kollegen und der informelle Austausch in der Kaffeeküche verloren gehen. Deshalb setzen viele Firmen inzwischen auf hybride Modelle, bei denen man einige Tage im Büro und andere Tage zu Hause arbeitet.'
    ],
    zhParagraphs: [
      '自新冠疫情以来，许多德国企业的工作方式发生了变化。过去几乎所有员工每天都要开车去办公室，而如今居家办公已成为许多职场人的日常。',
      '不少员工看重这种新的灵活性。因为省去了通勤时间，他们节省了时间和金钱，也能更好地兼顾工作与家庭。此外，一些人表示在家比在开放式大办公室里更少受打扰。',
      '另一方面，也有不少从业者抱怨工作与休闲缺乏界限。如果不给自己设定固定的下班时间，很容易工作过量。此外，与同事面对面的接触以及茶水间里的非正式交流也消失了。因此许多公司现在转向混合办公模式：几天在办公室，几天在家。'
    ],
    glossary: [
      { de: 'der Arbeitsweg', zh: '通勤路程', en: 'commute' },
      { de: 'vereinbaren', zh: '协调/兼顾', en: 'to reconcile / arrange' },
      { de: 'das Großraumbüro', zh: '开放式大办公室', en: 'open-plan office' },
      { de: 'der Feierabend', zh: '下班时间', en: 'end of the workday' },
      { de: 'hybrid', zh: '混合的', en: 'hybrid' }
    ],
    audio: 'assets/audio/reading/r08.mp3',
    questions: [
      { q: 'Welcher Vorteil des Homeoffice wird genannt?', options: ['Man verdient automatisch mehr Geld.', 'Man spart den Arbeitsweg und kann Beruf und Familie besser vereinbaren.', 'Man hat immer weniger Aufgaben.', 'Man muss keine E-Mails mehr schreiben.'], answer: 1, explain: '第二段：sparen Zeit und Geld, weil der Arbeitsweg wegfällt ... besser mit dem Familienleben vereinbaren.' },
      { q: 'Warum führen viele Firmen hybride Arbeitsmodelle ein?', options: ['Weil die Büros sonst leer stehen müssen.', 'Um die Vorteile des Homeoffice mit persönlichem Austausch im Büro zu verbinden.', 'Weil Homeoffice gesetzlich verboten ist.', 'Weil niemand mehr zu Hause arbeiten will.'], answer: 1, explain: '末段指出为弥补居家缺乏同事接触的缺点，结合几天办公室和几天居家的混合模式。' }
    ]
  },
  {
    id: 'r09', level: 'B1', category: '语言学习', title: 'Warum Deutsch für Englischsprecher anders ist', titleZh: '为什么英语母语者学德语仍要跨过新门槛',
    enSubtitle: 'Why German Is Both a Friend and a Challenge for English Majors', readTime: '4 分钟', source: '面向英语专业的德语对比阅读',
    paragraphs: [
      'Wer bereits gut Englisch spricht, hat beim Deutschlernen einen großen Startvorteil. Beide Sprachen gehören zur germanischen Sprachfamilie und teilen viele verwandte Wörter: „house“ und „Haus“, „book“ und „Buch“, „water“ und „Wasser“ sind nur einige Beispiele. Auch die Satzstellung mit dem Verb an zweiter Stelle erinnert an frühere englische Sprachstufen.',
      'Dennoch sollte man sich nicht täuschen lassen. Die deutsche Grammatik verlangt ein Bewusstsein für grammatische Fälle, das im modernen Englisch weitgehend verschwunden ist. Im Englischen hört man nur noch bei Pronomen wie „he“ und „him“, ob ein Wort Subjekt oder Objekt ist; im Deutschen verändert sich fast jede Artikelform.',
      'Besonders tückisch sind „falsche Freunde“: „bekommen“ heißt nicht „become“, sondern „to receive“, und „Gift“ bedeutet auf Deutsch „poison“. Wer diese Unterschiede gezielt lernt, macht schnell große Fortschritte – vor allem, wenn er regelmäßig laut liest und kurze Texte auf Deutsch schreibt.'
    ],
    zhParagraphs: [
      '英语已经很好的人在学德语时有很大先发优势。两种语言同属日耳曼语族，共享许多同源词：house 与 Haus、book 与 Buch、water 与 Wasser 只是其中几个例子。动词居第二位的句法也让人想起早期英语阶段。',
      '然而也不能被迷惑。德语语法要求具备格意识，而这在现代英语中已基本消失。英语只靠 he/him 等代词区分主宾，德语里几乎每个冠词形式都会变化。',
      '尤其有陷阱的是“假朋友”：bekommen 不是 become 而是“收到”，Gift 在德语里是“毒药”。有针对性地掌握这些差异会让人进步飞快——尤其是坚持大声朗读和写简短的德语文章。'
    ],
    glossary: [
      { de: 'der Startvorteil', zh: '先发优势', en: 'head start' },
      { de: 'verwandt', zh: '同源的/相关的', en: 'related / cognate' },
      { de: 'das Bewusstsein', zh: '意识', en: 'awareness' },
      { de: 'tückisch', zh: '棘手/容易上当的', en: 'tricky' },
      { de: 'falsche Freunde', zh: '假朋友（同形异义词）', en: 'false friends' }
    ],
    audio: 'assets/audio/reading/r09.mp3',
    questions: [
      { q: 'Was bedeutet das deutsche Wort „bekommen“?', options: ['to become', 'to receive', 'to begin', 'to come back'], answer: 1, explain: '第三段：„bekommen“ heißt nicht „become“, sondern „to receive“.' },
      { q: 'Welchen Vorteil haben Englischsprecher beim Deutschlernen?', options: ['Sie müssen keine Vokabeln lernen.', 'Viele Wörter sind verwandt und die Satzstellung ist teilweise ähnlich.', 'Die Grammatik ist völlig identisch.', 'Sie können alle deutschen Texte ohne Wörterbuch lesen.'], answer: 1, explain: '第一段指出两语言同属日耳曼语族、共享同源词且动词第二位有相似之处。' }
    ]
  },

  /* ----------------------------- B2 ----------------------------- */
  {
    id: 'r10', level: 'B2', category: '科技与社会', title: 'Künstliche Intelligenz im Alltag', titleZh: '日常生活中的 AI 与数字伦理',
    enSubtitle: 'Artificial Intelligence in Everyday Life', readTime: '5 分钟', source: '科技伦理专题（对标 Goethe B2 / TestDaF）',
    paragraphs: [
      'Künstliche Intelligenz ist längst keine Zukunftsvision mehr, sondern ein fester Bestandteil unseres Alltags. Ob Sprachassistenten auf dem Smartphone, personalisierte Empfehlungen beim Online-Einkauf oder automatische Übersetzungsprogramme – Algorithmen entscheiden mit, welche Informationen wir sehen und wie wir kommunizieren.',
      'Die Vorteile liegen auf der Hand: Routineaufgaben lassen sich effizienter erledigen, medizinische Diagnosen können präziser gestellt und große Datenmengen schneller analysiert werden. Insbesondere in der Forschung eröffnen sich dadurch Möglichkeiten, die noch vor wenigen Jahrzehnten undenkbar waren.',
      'Zugleich wachsen die Bedenken. Wer verantwortet Fehler, wenn ein autonomes Fahrzeug einen Unfall verursacht? Welche Rolle spielen verzerrte Trainingsdaten, die bestehende Vorurteile reproduzieren? Kritiker fordern deshalb verbindliche Transparenzregeln und eine gesellschaftliche Debatte darüber, wo der Einsatz von KI klare Grenzen haben muss. Nur wenn technischer Fortschritt mit ethischer Reflexion einhergeht, kann das Vertrauen der Bevölkerung langfristig erhalten bleiben.'
    ],
    zhParagraphs: [
      '人工智能早已不是未来幻想，而是我们日常生活的固定组成部分。无论是手机上的语音助手、网购中的个性化推荐还是自动翻译程序——算法都在共同决定我们看到哪些信息、如何交流。',
      '优势显而易见：常规任务可以更高效完成，医学诊断可以更精准，海量数据能更快分析。尤其在科研领域，这打开了短短几十年前还难以想象的可能性。',
      '但与此同时，担忧也在增加。如果自动驾驶汽车发生事故，谁来为错误负责？带有偏见的训练数据会复制既有成见，这又扮演什么角色？因此批评者呼吁制定有约束力的透明规则，并展开社会辩论，明确人工智能应用必须划清界限之处。只有当技术进步伴随伦理反思，公众的信任才能长期维持。'
    ],
    glossary: [
      { de: 'auf der Hand liegen', zh: '显而易见', en: 'to be obvious' },
      { de: 'die Routineaufgabe', zh: '常规任务', en: 'routine task' },
      { de: 'die Diagnose', zh: '诊断', en: 'diagnosis' },
      { de: 'verzerrt', zh: '有偏差的/扭曲的', en: 'biased / distorted' },
      { de: 'das Vorurteil', zh: '偏见', en: 'prejudice' },
      { de: 'einhergehen mit', zh: '伴随…而来', en: 'to go hand in hand with' }
    ],
    audio: 'assets/audio/reading/r10.mp3',
    questions: [
      { q: 'Welche Chance von Künstlicher Intelligenz wird im Text erwähnt?', options: ['Sie ersetzt alle Ärzte vollständig.', 'Routineaufgaben werden effizienter und medizinische Diagnosen präziser.', 'Sie macht Übersetzungen komplett überflüssig.', 'Sie verhindert jeden Verkehrsunfall.'], answer: 1, explain: '第二段：Routineaufgaben ... medizinische Diagnosen können präziser gestellt ... analysiert werden.' },
      { q: 'Was fordern Kritiker im Umgang mit KI?', options: ['Ein sofortiges Verbot sämtlicher Sprachassistenten.', 'Verbindliche Transparenzregeln und eine ethische gesellschaftliche Debatte.', 'Mehr Trainingsdaten ohne staatliche Kontrolle.', 'Dass nur Unternehmen über KI entscheiden.'], answer: 1, explain: '第三段：Kritiker fordern deshalb verbindliche Transparenzregeln und eine gesellschaftliche Debatte.' }
    ]
  },
  {
    id: 'r11', level: 'B2', category: '社会与城市', title: 'Bezahlbarer Wohnraum in deutschen Großstädten', titleZh: '德国大城市的可负担住房难题',
    enSubtitle: 'Affordable Housing in Major German Cities', readTime: '5 分钟', source: '社会议题专题（对标 Goethe B2 / 专八）',
    paragraphs: [
      'In Metropolen wie München, Frankfurt oder Berlin ist bezahlbarer Wohnraum knapp geworden. Wer heute eine Wohnung sucht, steht häufig vor langen Wartelisten und überfüllten Besichtigungsterminen. Die Mieten sind in den vergangenen Jahren deutlich schneller gestiegen als die Einkommen vieler Haushalte.',
      'Als Reaktion auf diese Entwicklung haben einige Städte Maßnahmen ergriffen. Dazu zählen Mietpreisbremsen, strengere Vorgaben für Kurzzeitvermietungen sowie der verstärkte Bau von Sozialwohnungen. Befürworter argumentieren, dass der Staat den Markt regulieren muss, um soziale Spaltung zu verhindern.',
      'Ökonomen warnen jedoch vor den Nebenwirkungen. Wenn Mieten künstlich niedrig gehalten werden, sinke die Bereitschaft privater Investoren, neuen Wohnraum zu schaffen; dadurch verschärfe sich die Knappheit langfristig sogar noch. Eine tragfähige Lösung erfordere daher beides: Investitionen in den Neubau sowie eine gezielte Förderung einkommensschwacher Familien.'
    ],
    zhParagraphs: [
      '在慕尼黑、法兰克福或柏林等大都市，可负担住房变得紧俏。如今找房的人常常面临漫长的等候名单和拥挤的看房场次。过去几年房租上涨速度明显快于许多家庭的收入增长。',
      '针对这一发展，一些城市采取了措施，包括房租刹车政策、更严格的短租规定以及加大社会住房建设。支持者认为国家必须调控市场以防止社会撕裂。',
      '但经济学家警告其副作用。如果人为压低租金，私人投资者新建住房的意愿就会下降，从而长期反而进一步加剧住房短缺。因此可持续的解决方案需要双管齐下：既投资新建，也定向扶持低收入家庭。'
    ],
    glossary: [
      { de: 'bezahlbar', zh: '可负担的', en: 'affordable' },
      { de: 'knapp', zh: '紧缺的', en: 'scarce' },
      { de: 'die Mietpreisbremse', zh: '房租刹车（限租令）', en: 'rent price brake' },
      { de: 'die Nebenwirkung', zh: '副作用', en: 'side effect' },
      { de: 'verschärfen', zh: '加剧', en: 'to intensify / worsen' },
      { de: 'tragfähig', zh: '可持续的/站得住脚的', en: 'sustainable / viable' }
    ],
    audio: 'assets/audio/reading/r11.mp3',
    questions: [
      { q: 'Wovor warnen Ökonomen bei staatlichen Mietpreisbremsen?', options: ['Dass die Mieten sofort explodieren.', 'Dass private Investoren weniger neuen Wohnraum bauen und die Knappheit langfristig zunimmt.', 'Dass niemand mehr in Städte zieht.', 'Dass Familien keine Sozialwohnungen mehr bekommen.'], answer: 1, explain: '第三段：sinke die Bereitschaft privater Investoren ... dadurch verschärfe sich die Knappheit langfristig.' }
    ]
  },
  {
    id: 'r12', level: 'B2', category: '文化与文学', title: 'Warum das Lesen von Literatur beim Sprachenlernen hilft', titleZh: '为什么读德语文学能真正打通语言',
    enSubtitle: 'Why Reading Literature Accelerates Language Acquisition', readTime: '5 分钟', source: '面向英语/德语文学方向专题阅读',
    paragraphs: [
      'Sprachkurse trainieren vor allem Alltagssituationen: Bestellungen im Restaurant, Fragen im Zug oder kurze E-Mails. Wer eine Sprache jedoch wirklich beherrschen will – etwa für das Studium oder den Beruf –, kommt an authentischen literarischen Texten kaum vorbei. Romane und Kurzgeschichten enthalten zwar seltene Wörter, zugleich aber verdichten sie Rhythmus, Bildsprache und stilistische Nuancen.',
      'Beim Lesen auf Deutsch lernt man nicht bloß Vokabeln isoliert, sondern beobachtet, wie Wörter im Satz zusammenwirken. Ein Verb mit einer bestimmten Präposition, ein Adjektiv mit ungewöhnlichem Kasus, eine Partizipialkonstruktion – durch das wiederholte Begegnen in sinnvollen Kontexten verankert sich die Struktur im Gedächtnis.',
      'Vor allem aber vermittelt Literatur Einblicke in die kulturelle Prägung. Begriffe wie „Feierabend“, „Vereinsleben“ oder „Gemütlichkeit“ lassen sich zwar übersetzen, ihre Konnotationen erschließen sich erst durch Geschichten. Für Englisch- und Germanistikstudierende ist die vergleichende Lektüre daher doppelt wertvoll.'
    ],
    zhParagraphs: [
      '语言课程主要训练日常情景：餐厅点餐、火车上问路或写短信。但真正想精通一门语言——比如为了学业或职业——几乎绕不开真实原版的文学作品。小说和短篇固然含有生僻词，同时却浓缩了节奏、意象语言和文体细节。',
      '读德语不只是孤立学词汇，而是在观察词在句子里如何配合。一个动词搭配特定介词，一个形容词带不寻常的格，一个分词结构——在有意义的语境中反复相遇后，结构就会印入记忆。',
      '最重要的是，文学传递文化烙印的洞察。“Feierabend”“Vereinsleben”“Gemütlichkeit”这类词虽然能翻译，但它们的言外之意只有通过故事才能体会。对英语和德语文学专业学生而言，比较阅读因此具有双倍价值。'
    ],
    glossary: [
      { de: 'authentisch', zh: '真实的/原汁原味的', en: 'authentic' },
      { de: 'verdichten', zh: '浓缩/凝练', en: 'to condense' },
      { de: 'verankern', zh: '扎根/固定', en: 'to anchor' },
      { de: 'die Prägung', zh: '印记/塑造', en: 'imprint / character' },
      { de: 'die Konnotation', zh: '言外之意/联想意义', en: 'connotation' }
    ],
    audio: 'assets/audio/reading/r12.mp3',
    questions: [
      { q: 'Warum ist das Lesen literarischer Texte laut Text besonders hilfreich?', options: ['Weil Romane nur einfache Wörter enthalten.', 'Weil man Wörter in sinnvollen Kontexten und kulturellen Prägungen erlebt.', 'Weil man dadurch Grammatikregeln auswendig lernt.', 'Weil man kein Wörterbuch mehr braucht.'], answer: 1, explain: '第二、三段强调语境中重复接触结构以及文化内涵理解。' }
    ]
  },

  /* ----------------------------- C1 ----------------------------- */
  {
    id: 'r13', level: 'C1', category: '学术与教育', title: 'Bildung im Zeitalter der Beschleunigung', titleZh: '加速时代的博雅教育',
    enSubtitle: 'Education in an Age of Acceleration', readTime: '6 分钟', source: 'C1 学术议论文（对标 TestDaF / DSH 阅读）',
    paragraphs: [
      'Die gegenwärtige Bildungspolitik steht unter dem Druck, Ausbildungsgänge möglichst effizient auf die Anforderungen des Arbeitsmarktes zuzuschneiden. Studiengänge werden verkürzt, Praxisanteile ausgebaut und Kompetenzen in standardisierten Modulen erfasst. Dieser Trend ist nachvollziehbar, verspricht er doch Planbarkeit und wirtschaftliche Verwertbarkeit.',
      'Doch greift eine rein ökonomische Betrachtung zu kurz. Bildung erschöpft sich nicht darin, kurzfristig verwertbares Wissen zu vermitteln. Wer lernt, komplexe Texte zu lesen, unterschiedliche Perspektiven gegeneinander abzuwägen und Widersprüche auszuhalten, erwirbt genau jene Fähigkeiten, die in einer ungewissen Zukunft unverzichtbar sind.',
      'Hinzu kommt: Sprachen und Geisteswissenschaften schulen nicht nur technisches Können, sondern auch historisches Bewusstsein und empathische Urteilskraft. Angesichts einer zunehmend polarisierten Öffentlichkeit könnte die Fähigkeit, sich in fremde Argumente einzudenken, an gesellschaftlichem Wert gewinnen. Eine vorausschauende Bildungspolitik sollte daher weder auf reine Nützlichkeit noch auf abgehobene Idealbildung setzen, sondern beides miteinander vermitteln.'
    ],
    zhParagraphs: [
      '当前的教育政策面临压力，要尽可能高效地把培养方案裁剪到契合劳动力市场的需求。学制被缩短、实践比重被增加，能力被纳入标准化模块来考核。这一趋势可以理解，因为它承诺了可规划性与经济可用性。',
      '然而纯粹的经济视角未免过于狭隘。教育的意义不止于传授短期可变现的知识。学会阅读复杂文本、权衡不同视角并容忍矛盾的人，恰恰获得了在不确定未来中不可或缺的能力。',
      '此外，语言与人文学科不仅训练技术能力，也培养历史意识与共情判断力。在公共舆论日益极化的背景下，设身处地理解他人论点的能力可能愈发具有社会价值。因此有远见的教育政策既不应只追逐纯功利，也不应固守空中楼阁式的空泛理想，而应将两者贯通。'
    ],
    glossary: [
      { de: 'zuschneiden auf + A', zh: '针对…裁剪/定制', en: 'to tailor to' },
      { de: 'nachvollziehbar', zh: '可以理解的', en: 'comprehensible' },
      { de: 'zu kurz greifen', zh: '过于狭隘/不够深入', en: 'to fall short' },
      { de: 'abwägen', zh: '权衡', en: 'to weigh' },
      { de: 'die Urteilskraft', zh: '判断力', en: 'judgment / discernment' },
      { de: 'vorausschauend', zh: '有远见的', en: 'forward-looking' }
    ],
    audio: 'assets/audio/reading/r13.mp3',
    questions: [
      { q: 'Welche Kritik übt der Autor am aktuellen Bildungstrend?', options: ['Dass zu viele geisteswissenschaftliche Kurse angeboten werden.', 'Dass eine rein ökonomische Betrachtung den eigentlichen Bildungsauftrag verkürzt.', 'Dass Studierende zu langsam lernen.', 'Dass der Arbeitsmarkt zu viel Wert auf Sprachen legt.'], answer: 1, explain: '第二段：Doch greift eine rein ökonomische Betrachtung zu kurz ...' },
      { q: 'Welche Schlussfolgerung zieht der Text?', options: ['Bildungspolitik sollte ausschließlich auf Nützlichkeit achten.', 'Nur reine Idealbildung ist sinnvoll.', 'Bildung sollte wirtschaftliche Verwertbarkeit und humane Urteilskraft miteinander vermitteln.', 'Universitäten sollten keine standardisierten Module mehr haben.'], answer: 2, explain: '末句：weder auf reine Nützlichkeit noch auf abgehobene Idealbildung setzen, sondern beides miteinander vermitteln.' }
    ]
  },
  {
    id: 'r14', level: 'C1', category: '公版文学节选', title: 'Brüder Grimm: Rotkäppchen (Auszug)', titleZh: '格林童话《小红帽》（公版节选）',
    enSubtitle: 'Little Red Riding Hood (Public Domain Excerpt, Project Gutenberg)',
    readTime: '5 分钟', source: 'Kinder- und Hausmärchen (1812/1857), Project Gutenberg #2591 · 公版德语原文',
    paragraphs: [
      'Es war einmal ein kleines Mädchen, das hatten alle Leute lieb, die es nur ansahen, am allerliebsten aber hatte es seine Großmutter; die wußte gar nicht, was sie dem Kinde alles geben sollte. Einmal schenkte sie ihm ein Käppchen von rotem Sammet, und weil ihm das so wohl stand und es nichts anders mehr tragen wollte, hieß es nur das Rotkäppchen.',
      'Da sprach die Mutter: „Komm, Rotkäppchen, da hast du ein Stück Kuchen und eine Flasche Wein, bring das der Großmutter hinaus; sie ist krank und schwach und wird sich daran laben. Mach dich auf, bevor es heiß wird, und wenn du hinauskommst, so geh hübsch sittsam und lauf nicht vom Wege ab, sonst fällst du und zerbrichst das Glas, und die Großmutter hat nichts.“'
    ],
    zhParagraphs: [
      '从前有一个小女孩，所有见过她的人都喜欢她，但最喜欢她的是她的外婆，外婆简直不知道该怎么对她好。有一次外婆送给她一顶红色天鹅绒小帽，因为这帽子太适合她，而且她再也不肯戴别的，大家就叫她“小红帽”。',
      '母亲说：“来，小红帽，这里有一块蛋糕和一瓶葡萄酒，拿去给外婆；她生病又虚弱，吃了会恢复力气。天热之前就出发吧，出了门要规规矩矩走，不要离开大路，否则你会摔倒打碎瓶子，外婆就什么也没有了。”'
    ],
    glossary: [
      { de: 'lieb haben', zh: '喜爱', en: 'to love / hold dear' },
      { de: 'das Käppchen', zh: '小帽（Kappe 的小称）', en: 'little cap' },
      { de: 'der Sammet', zh: '天鹅绒（古拼写，现代 Samt）', en: 'velvet' },
      { de: 'sich laben', zh: '恢复精神/享用', en: 'to refresh oneself' },
      { de: 'sittsam', zh: '规矩地/端庄地', en: 'respectfully / modestly' },
      { de: 'vom Wege ablaufen', zh: '离开道路乱跑', en: 'to stray from the path' }
    ],
    audio: 'assets/audio/reading/r14.mp3',
    questions: [
      { q: 'Warum wird das Mädchen „Rotkäppchen“ genannt?', options: ['Weil es rote Schuhe trägt.', 'Weil ihm das rote Käppchen von der Großmutter so gut steht, dass es nichts anderes mehr tragen will.', 'Weil seine Mutter es so nennt.', 'Weil es immer rote Blumen pflückt.'], answer: 1, explain: '第一段：Einmal schenkte sie ihm ein Käppchen von rotem Sammet, und weil ihm das so wohl stand ... hieß es nur das Rotkäppchen.' }
    ]
  }
];

/* ==========================================================================
   Listening Data · A1–C1（12 篇分级听力，配本地预合成 MP3）
   ========================================================================== */
window.DATA_LISTENING = [
  {
    id: 'l01', level: 'A1', category: '咖啡馆点餐', title: 'Im Café bestellen', titleZh: '在咖啡馆点餐',
    enTitle: 'Ordering at a Café',
    transcript: 'Guten Tag! Was möchten Sie bestellen? — Ich möchte gern einen Kaffee und ein Stück Apfelkuchen, bitte. — Mit Milch und Zucker? — Nur mit Milch, ohne Zucker. — Sehr gern. Das macht sechs Euro fünfzig. — Kann ich mit Karte bezahlen? — Ja, natürlich. Bitte schön!',
    zh: '您好！您想点什么？——我想要一杯咖啡和一块苹果蛋糕，谢谢。——要加牛奶和糖吗？——只要牛奶，不要糖。——好的。一共六点五欧元。——可以刷卡吗？——当然可以。请慢用！',
    en: 'Good day! What would you like to order? — I’d like a coffee and a piece of apple cake, please. — With milk and sugar? — Milk only, no sugar. — Certainly. That comes to six euros fifty. — Can I pay by card? — Yes, of course. Here you are!',
    vocab: [
      { de: 'bestellen', zh: '点餐/订购' },
      { de: 'das Stück', zh: '一块/一件' },
      { de: 'mit Karte bezahlen', zh: '刷卡支付' }
    ],
    audio: 'assets/audio/listening/l01.mp3',
    questions: [
      { q: 'Was trinkt die Kundin oder der Kunde?', options: ['Tee mit Zucker.', 'Kaffee mit Milch, ohne Zucker.', 'Kakao mit Sahne.', 'Wasser ohne Kohlensäure.'], answer: 1, explain: '对话中明确说：einen Kaffee ... Nur mit Milch, ohne Zucker.' },
      { q: 'Wie viel kostet die Bestellung?', options: ['6,50 Euro', '5,60 Euro', '7,50 Euro', '16,00 Euro'], answer: 0, explain: 'Das macht sechs Euro fünfzig = 6,50 Euro.' }
    ]
  },
  {
    id: 'l02', level: 'A1', category: '问路交通', title: 'Den Weg zum Bahnhof finden', titleZh: '去火车站的路线',
    enTitle: 'Finding the Way to the Train Station',
    transcript: 'Entschuldigung, wo ist der Bahnhof? — Gehen Sie hier geradeaus bis zur Ampel. Dann biegen Sie links ab. Der Bahnhof ist auf der rechten Seite, direkt neben dem Hotel. — Ist es weit? — Nein, nur fünf Minuten zu Fuß. — Vielen Dank! — Gern geschehen.',
    zh: '打扰一下，火车站在哪里？——从这里直走直到红绿灯。然后左转。火车站在右侧，紧挨着酒店。——远吗？——不远，步行只要五分钟。——非常感谢！——不客气。',
    en: 'Excuse me, where is the train station? — Walk straight ahead here until the traffic light. Then turn left. The station is on the right side, right next to the hotel. — Is it far? — No, only five minutes on foot. — Thank you very much! — You’re welcome.',
    vocab: [
      { de: 'geradeaus', zh: '直走' },
      { de: 'die Ampel', zh: '红绿灯' },
      { de: 'abbiegen', zh: '转弯' }
    ],
    audio: 'assets/audio/listening/l02.mp3',
    questions: [
      { q: 'Wohin muss man an der Ampel gehen?', options: ['Geradeaus weiter.', 'Nach links.', 'Nach rechts.', 'Zurück.'], answer: 1, explain: 'Dann biegen Sie links ab. 在红绿灯处左转。' },
      { q: 'Wo liegt der Bahnhof?', options: ['Links neben der Schule.', 'Auf der rechten Seite neben dem Hotel.', 'Hinter der Ampel am Fluss.', 'Gegenüber der Bank.'], answer: 1, explain: 'Der Bahnhof ist auf der rechten Seite, direkt neben dem Hotel.' }
    ]
  },
  {
    id: 'l03', level: 'A1', category: '日常作息', title: 'Mein Arbeitstag', titleZh: '我的一天',
    enTitle: 'My Workday',
    transcript: 'Ich heiße Mia und arbeite in einer Buchhandlung. Ich stehe jeden Tag um sechs Uhr dreißig auf. Zuerst frühstücke ich und trinke einen Tee. Um acht Uhr fahre ich mit dem Bus zur Arbeit. Die Buchhandlung öffnet um neun Uhr. Mittags esse ich mit meinen Kollegen in einem kleinen Restaurant. Um achtzehn Uhr bin ich wieder zu Hause.',
    zh: '我叫米娅，在一家书店工作。我每天六点半起床。先吃早饭再喝一杯茶。八点坐公交车去上班。书店九点开门。中午我和同事在一家小餐馆吃饭。十八点我又回到家了。',
    en: 'My name is Mia and I work in a bookshop. Every day I get up at half past six. First I have breakfast and drink a tea. At eight o’clock I take the bus to work. The bookshop opens at nine. At noon I eat with my colleagues in a small restaurant. At six p.m. I am back home.',
    vocab: [
      { de: 'die Buchhandlung', zh: '书店' },
      { de: 'aufstehen', zh: '起床' },
      { de: 'öffnen', zh: '开门/打开' }
    ],
    audio: 'assets/audio/listening/l03.mp3',
    questions: [
      { q: 'Wo arbeitet Mia?', options: ['In einer Bäckerei.', 'In einer Buchhandlung.', 'In einem Krankenhaus.', 'In einer Schule.'], answer: 1, explain: '开头说她在一家书店工作：arbeite in einer Buchhandlung.' },
      { q: 'Wann öffnet die Buchhandlung?', options: ['Um 6:30 Uhr.', 'Um 8:00 Uhr.', 'Um 9:00 Uhr.', 'Um 18:00 Uhr.'], answer: 2, explain: 'Die Buchhandlung öffnet um neun Uhr.' }
    ]
  },
  {
    id: 'l04', level: 'A2', category: '租房看房', title: 'Ein Gespräch bei der Wohnungsbesichtigung', titleZh: '看房对话',
    enTitle: 'A Conversation at an Apartment Viewing',
    transcript: 'Guten Tag, ich interessiere mich für die Zweizimmerwohnung. — Herzlich willkommen! Die Wohnung ist 58 Quadratmeter groß und liegt im zweiten Stock. Sie hat einen Balkon und eine Einbauküche. — Wie hoch ist die Miete? — Die Kaltmiete beträgt 650 Euro, dazu kommen 120 Euro Nebenkosten. — Ist die Wohnung ab dem ersten Mai frei? — Ja, genau. Die Kaution beträgt zwei Monatsmieten.',
    zh: '您好，我对这套两居室公寓很感兴趣。——欢迎！这套公寓 58 平米，位于三楼（德语第二层）。带阳台和整体厨房。——租金多少？——冷租 650 欧，另加 120 欧附加费。——五月一日起可以入住吗？——对。押金是两个月的房租。',
    en: 'Hello, I am interested in the two-room apartment. — Welcome! The apartment is 58 square meters and on the second floor. It has a balcony and a fitted kitchen. — How much is the rent? — The base rent is 650 euros, plus 120 euros utility costs. — Is the apartment available from May 1st? — Yes, exactly. The deposit is two months’ rent.',
    vocab: [
      { de: 'die Besichtigung', zh: '参观/看房' },
      { de: 'die Kaltmiete', zh: '冷租（不含杂费）' },
      { de: 'die Nebenkosten', zh: '附加杂费' },
      { de: 'die Kaution', zh: '押金' }
    ],
    audio: 'assets/audio/listening/l04.mp3',
    questions: [
      { q: 'Wie viel zahlt man insgesamt pro Monat (Kaltmiete + Nebenkosten)?', options: ['650 Euro', '120 Euro', '770 Euro', '1.300 Euro'], answer: 2, explain: '650 + 120 = 770 Euro monatlich.' },
      { q: 'Was gehört zur Wohnung?', options: ['Ein Garten und eine Garage.', 'Ein Balkon und eine Einbauküche.', 'Ein Aufzug und ein Keller.', 'Zwei Badezimmer.'], answer: 1, explain: 'Sie hat einen Balkon und eine Einbauküche.' }
    ]
  },
  {
    id: 'l05', level: 'A2', category: '医生问诊', title: 'Beim Hausarzt', titleZh: '看家庭医生',
    enTitle: 'At the Family Doctor',
    transcript: 'Was führt Sie heute zu mir? — Ich fühle mich seit drei Tagen nicht gut. Ich habe Halsschmerzen, Husten und leichte Kopfschmerzen. — Haben Sie auch Fieber gemessen? — Ja, heute Morgen hatte ich 38,2 Grad. — Bitte öffnen Sie den Mund. Ihr Hals ist stark gerötet. Sie haben eine Erkältung. Bleiben Sie drei Tage im Bett und trinken Sie viel Wasser. Ich verschreibe Ihnen ein Medikament gegen die Schmerzen.',
    zh: '您今天哪里不舒服？——我三天来感觉不舒服。我喉咙痛、咳嗽、还有点头疼。——量过体温吗？——量了，今天早上 38.2 度。——请张嘴。您的喉咙明显红肿。您感冒了。卧床休息三天，多喝水。我给您开一点止痛药。',
    en: 'What brings you here today? — I haven’t felt well for three days. I have a sore throat, a cough, and a slight headache. — Did you take your temperature? — Yes, this morning I had 38.2 degrees. — Please open your mouth. Your throat is very red. You have a cold. Stay in bed for three days and drink plenty of water. I’ll prescribe you medication for the pain.',
    vocab: [
      { de: 'Halsschmerzen', zh: '喉咙痛' },
      { de: 'Husten', zh: '咳嗽' },
      { de: 'das Fieber', zh: '发烧' },
      { de: 'verschreiben', zh: '开处方' }
    ],
    audio: 'assets/audio/listening/l05.mp3',
    questions: [
      { q: 'Welche Symptome hat der Patient?', options: ['Bauchschmerzen und Zahnschmerzen.', 'Halsschmerzen, Husten und Kopfschmerzen.', 'Nur Rückenschmerzen.', 'Kurzatmigkeit und Schwindel.'], answer: 1, explain: '直接列举：Halsschmerzen, Husten und leichte Kopfschmerzen.' },
      { q: 'Was empfiehlt der Arzt?', options: ['Sofort ins Krankenhaus zu gehen.', 'Drei Tage im Bett zu bleiben und viel Wasser zu trinken.', 'Täglich Sport zu machen.', 'Nichts zu essen.'], answer: 1, explain: 'Bleiben Sie drei Tage im Bett und trinken Sie viel Wasser.' }
    ]
  },
  {
    id: 'l06', level: 'A2', category: '旅行计划', title: 'Wochenendtrip an die Ostsee', titleZh: '波罗的海周末游',
    enTitle: 'Weekend Trip to the Baltic Sea',
    transcript: 'Hast du schon Pläne für das lange Wochenende? — Ja, wir fahren mit dem Zug nach Lübeck und weiter an die Ostsee. — Wie schön! Wo wollt ihr übernachten? — In einer kleinen Pension direkt am Strand. Wir wollen Fahrräder ausleihen und jeden Tag am Meer spazieren gehen. — Glaubst du, das Wetter wird gut? — Die Vorhersage sagt Sonne und zwanzig Grad. Nur am Sonntagabend soll es regnen.',
    zh: '你长周末有安排了吗？——有，我们坐火车去吕贝克，然后去波罗的海。——真好！你们住哪儿？——海滩边的一家小民宿。我们打算租自行车，每天在海边散步。——你觉得天气会好吗？——预报说晴天、二十度。只有周日晚上可能下雨。',
    en: 'Do you have plans for the long weekend yet? — Yes, we’re taking the train to Lübeck and on to the Baltic Sea. — How nice! Where are you staying? — In a small guesthouse right by the beach. We want to rent bikes and go for walks by the sea every day. — Do you think the weather will be good? — The forecast says sun and 20 degrees. Only Sunday evening it might rain.',
    vocab: [
      { de: 'übernachten', zh: '过夜/住宿' },
      { de: 'die Pension', zh: '民宿/家庭旅馆' },
      { de: 'die Vorhersage', zh: '预报' }
    ],
    audio: 'assets/audio/listening/l06.mp3',
    questions: [
      { q: 'Wo wollen die beiden übernachten?', options: ['In einem großen Hotel am Bahnhof.', 'In einer kleinen Pension direkt am Strand.', 'Bei Freunden in Lübeck.', 'Auf einem Campingplatz im Wald.'], answer: 1, explain: 'In einer kleinen Pension direkt am Strand.' },
      { q: 'Wie ist die Wettervorhersage?', options: ['Die ganze Zeit Regen.', 'Sonne und 20 Grad, nur am Sonntagabend vielleicht Regen.', 'Schnee und Frost.', 'Sturm die ganze Woche.'], answer: 1, explain: 'Die Vorhersage sagt Sonne und zwanzig Grad. Nur am Sonntagabend soll es regnen.' }
    ]
  },
  {
    id: 'l07', level: 'B1', category: '职场面试', title: 'Ein Vorstellungsgespräch', titleZh: '一场求职面试',
    enTitle: 'A Job Interview',
    transcript: 'Frau Chen, vielen Dank, dass Sie zu uns gekommen sind. Können Sie uns kurz etwas über Ihren Werdegang erzählen? — Sehr gern. Ich habe in China Germanistik studiert und anschließend zwei Jahre als Übersetzerin bei einem Technologieunternehmen gearbeitet. Jetzt möchte ich mein Wissen im internationalen Projektmanagement einsetzen. — Was ist für Sie die größte Herausforderung bei dieser Stelle? — Ich denke, die unterschiedlichen Erwartungen der Kunden zu koordinieren und gleichzeitig die Termine einzuhalten. — Und warum sollten wir uns für Sie entscheiden? — Weil ich nicht nur sprachlich sicher bin, sondern auch strukturiert arbeite und unter Druck ruhig bleibe.',
    zh: '陈女士，感谢您来到我们公司。能请您简单介绍一下您的履历吗？——当然。我在中国读了日耳曼语言文学专业，之后在一家科技公司做了两年翻译。现在我想把我的知识运用到国际项目管理中。——对您而言这个岗位最大的挑战是什么？——我认为是在协调客户不同期望的同时保证按时完成。——那我们为什么要选择您？——因为我不仅语言过硬，而且工作有条理，压力下也能保持冷静。',
    en: 'Ms. Chen, thank you for coming to us. Could you briefly tell us about your background? — Certainly. I studied German studies in China and then worked as a translator at a technology company for two years. Now I would like to apply my knowledge in international project management. — What is the greatest challenge for you in this position? — I think coordinating different client expectations while meeting deadlines at the same time. — And why should we choose you? — Because I am not only linguistically confident, but also work in a structured way and stay calm under pressure.',
    vocab: [
      { de: 'der Werdegang', zh: '履历/职业经历' },
      { de: 'einsetzen', zh: '运用/投入' },
      { de: 'koordinieren', zh: '协调' },
      { de: 'einhalten', zh: '遵守（期限等）' }
    ],
    audio: 'assets/audio/listening/l07.mp3',
    questions: [
      { q: 'Welche Erfahrung bringt Frau Chen mit?', options: ['Sie hat fünf Jahre als Ärztin gearbeitet.', 'Sie hat Germanistik studiert und zwei Jahre als Übersetzerin gearbeitet.', 'Sie hat noch nie gearbeitet.', 'Sie war Lehrerin an einer Grundschule.'], answer: 1, explain: '第一轮回答提到 Germanistik 与两年翻译工作经历。' },
      { q: 'Worin sieht Frau Chen die größte Herausforderung?', options: ['Deutsch zu sprechen.', 'Kundenerwartungen zu koordinieren und Fristen einzuhalten.', 'Zu Hause zu arbeiten.', 'Neue Software zu programmieren.'], answer: 1, explain: 'unterschiedliche Erwartungen der Kunden zu koordinieren und gleichzeitig die Termine einzuhalten.' }
    ]
  },
  {
    id: 'l08', level: 'B1', category: '公共交通', title: 'Pünktlichkeit und Bahnreisen', titleZh: '准点与德国铁路',
    enTitle: 'Punctuality and Train Travel',
    transcript: 'Achtung, eine Information für alle Reisenden: Der ICE 572 nach Frankfurt am Main hat leider zwanzig Minuten Verspätung. Grund dafür ist eine technische Störung im Bereich Fulda. Reisende mit Anschlusszügen wenden sich bitte an den Servicepunkt auf Gleis sieben. Außerdem bitten wir Sie zu beachten, dass der Wagen zwölf heute außer Betrieb ist. Wir entschuldigen uns für die Unannehmlichkeiten.',
    zh: '请注意，各位旅客通知：开往美因河畔法兰克福的 ICE 572 次列车遗憾晚点二十分钟。原因是富尔达区段的技術故障。需要换乘的旅客请前往 7 号站台的服务点。此外请注意，12 号车厢今天停用。对给您带来的不便我们深表歉意。',
    en: 'Attention, an announcement for all travelers: The ICE 572 to Frankfurt am Main is unfortunately delayed by 20 minutes. The reason is a technical fault in the Fulda area. Travelers with connecting trains please contact the service desk on platform 7. Please also note that carriage 12 is out of service today. We apologize for the inconvenience.',
    vocab: [
      { de: 'die Verspätung', zh: '晚点/延误' },
      { de: 'die Störung', zh: '故障/干扰' },
      { de: 'der Anschlusszug', zh: '接续列车' },
      { de: 'außer Betrieb', zh: '停运/不开放' }
    ],
    audio: 'assets/audio/listening/l08.mp3',
    questions: [
      { q: 'Warum hat der Zug Verspätung?', options: ['Wegen eines Unwetters.', 'Wegen einer technischen Störung im Bereich Fulda.', 'Wegen zu vieler Fahrgäste.', 'Wegen eines Streiks.'], answer: 1, explain: 'Grund dafür ist eine technische Störung im Bereich Fulda.' },
      { q: 'Wo befindet sich der Servicepunkt?', options: ['Auf Gleis 12.', 'Auf Gleis 7.', 'Im Wagen 20.', 'In Frankfurt.'], answer: 1, explain: '... wenden sich bitte an den Servicepunkt auf Gleis sieben.' }
    ]
  },
  {
    id: 'l09', level: 'B1', category: '德国文化与节庆', title: 'Weihnachtsmärkte in Deutschland', titleZh: '德国的圣诞市场',
    enTitle: 'Christmas Markets in Germany',
    transcript: 'Kaum ist der November vorbei, öffnen in fast jeder deutschen Stadt die Weihnachtsmärkte. Überall riecht es nach gebrannten Mandeln, Zimtsternen und Glühwein. Die Stände mit handgefertigtem Holzschmuck und Lebkuchen ziehen jedes Jahr Millionen Besucher an. Ursprünglich entstanden diese Märkte im Mittelalter, um den Bürgern vor Weihnachten Waren für den Winter zu verkaufen. Heute stehen jedoch weniger Einkäufe, sondern das gemeinschaftliche Beisammensein und die festliche Atmosphäre im Mittelpunkt.',
    zh: '十一月刚过，几乎每座德国城市都会开放圣诞市场。到处弥漫着焦糖杏仁、肉桂星和热红酒的香气。售卖手工木饰和姜饼的摊位每年吸引数百万游客。这些集市最初起源于中世纪，是为了在圣诞节前向市民出售过冬物资。而今天，重点已不再是购物，而是团聚与节日氛围。',
    en: 'As soon as November is over, Christmas markets open in almost every German city. Everywhere smells of roasted almonds, cinnamon stars, and mulled wine. The stalls with handmade wooden ornaments and gingerbread attract millions of visitors every year. These markets originally emerged in the Middle Ages to sell goods to citizens for the winter before Christmas. Today, however, the focus is less on shopping and more on communal gathering and festive atmosphere.',
    vocab: [
      { de: 'gebrannte Mandeln', zh: '焦糖烤杏仁' },
      { de: 'der Glühwein', zh: '热红酒' },
      { de: 'handgefertigt', zh: '手工制作的' },
      { de: 'das Beisammensein', zh: '团聚/相聚' }
    ],
    audio: 'assets/audio/listening/l09.mp3',
    questions: [
      { q: 'Was steht heute bei den Weihnachtsmärkten im Mittelpunkt?', options: ['Nur der Verkauf von Winterkleidung.', 'Das gemeinschaftliche Beisammensein und die festliche Atmosphäre.', 'Politische Reden.', 'Sportwettkämpfe.'], answer: 1, explain: '末句：weniger Einkäufe, sondern das gemeinschaftliche Beisammensein und die festliche Atmosphäre.' }
    ]
  },
  {
    id: 'l10', level: 'B2', category: '可持续城市', title: 'Die autofreie Innenstadt', titleZh: '无车市中心之争',
    enTitle: 'The Car-Free City Center Debate',
    transcript: 'Immer mehr europäische Städte diskutieren darüber, ihre Innenstädte weitgehend vom Autoverkehr zu befreien. Befürworter verweisen auf eine bessere Luftqualität, mehr Platz für Fußgänger und eine höhere Aufenthaltsqualität in den Einkaufsstraßen. Händler äußern hingegen Sorge, dass Kunden aus dem Umland wegbleiben könnten, wenn sie nicht direkt vor dem Geschäft parken dürfen. Studien aus mehreren Städten deuten allerdings darauf hin, dass Fußgängerzonen langfristig sogar den Umsatz steigern, weil Passanten häufiger spontan einkaufen.',
    zh: '越来越多欧洲城市正在讨论让市中心基本摆脱汽车交通。支持者指出空气质量更好、行人空间更多以及商业街逗留体验更佳。商家则担心，如果顾客不能直接停在店门口，郊区的客人可能不再光顾。不过多座城市的研究表明，步行街从长期看反而能提升营业额，因为行人更常即兴购物。',
    en: 'More and more European cities are discussing largely freeing their city centers from car traffic. Supporters point to better air quality, more space for pedestrians, and a higher quality of stay in shopping streets. Retailers, on the other hand, express concern that customers from surrounding areas might stay away if they cannot park directly in front of the shop. However, studies from several cities suggest that pedestrian zones even increase revenue in the long run because passersby shop more often on impulse.',
    vocab: [
      { de: 'befreien von + D', zh: '使摆脱…' },
      { de: 'die Aufenthaltsqualität', zh: '逗留品质' },
      { de: 'der Umsatz', zh: '营业额' },
      { de: 'spontan', zh: '自发的/即兴的' }
    ],
    audio: 'assets/audio/listening/l10.mp3',
    questions: [
      { q: 'Wovor haben Händler Angst?', options: ['Vor zu vielen Fußgängern.', 'Dass Kunden aus dem Umland wegen fehlender Parkplätze wegbleiben.', 'Dass die Mieten sinken.', 'Dass die Luftqualität zu gut wird.'], answer: 1, explain: 'Händler äußern Sorge, dass Kunden aus dem Umland wegbleiben könnten ...' },
      { q: 'Was zeigen Studien zu Fußgängerzonen?', options: ['Sie senken den Umsatz immer.', 'Sie können den Umsatz langfristig sogar steigern.', 'Sie haben keinen Einfluss auf das Einkaufsverhalten.', 'Nur Touristen kaufen dort.'], answer: 1, explain: '... Fußgängerzonen langfristig sogar den Umsatz steigern.' }
    ]
  },
  {
    id: 'l11', level: 'B2', category: '媒体素养', title: 'Desinformation im digitalen Zeitalter', titleZh: '数字时代的信息甄别',
    enTitle: 'Disinformation in the Digital Age',
    transcript: 'Soziale Netzwerke ermöglichen es heute jedem Einzelnen, Nachrichten in Sekundenschnelle zu verbreiten. Diese Demokratisierung der Kommunikation hat zweifellos Vorteile, erleichtert jedoch zugleich die Verbreitung gezielter Falschinformationen. Besonders problematisch ist, dass Algorithmen emotionale Inhalte bevorzugen, weil sie mehr Klicks und Reaktionen erzeugen. Medienpädagogen empfehlen daher, Quellen konsequent zu prüfen, Bilder zurückzusuchen und bei scheinbar eindeutigen Schlagzeilen zunächst innezuhalten, bevor man sie teilt.',
    zh: '如今社交网络让每个人都能在几秒内传播消息。传播的民主化无疑有优势，但同时也让蓄意虚假信息的扩散更容易。特别成问题的是，算法偏爱情绪化内容，因为这类内容带来更多点击和互动。因此媒体教育者建议始终核查信源、反向搜索图片，并在转发看似板上钉钉的标题前先停一停。',
    en: 'Social networks now enable every individual to spread news within seconds. This democratization of communication undoubtedly has advantages, yet it simultaneously facilitates the spread of targeted disinformation. Particularly problematic is that algorithms favor emotional content because it generates more clicks and reactions. Media educators therefore recommend consistently verifying sources, reverse-searching images, and pausing before sharing seemingly clear-cut headlines.',
    vocab: [
      { de: 'verbreiten', zh: '传播' },
      { de: 'erleichtern', zh: '使容易/便利' },
      { de: 'bevorzugen', zh: '偏爱/优先' },
      { de: 'innehalten', zh: '停顿/停一停' }
    ],
    audio: 'assets/audio/listening/l11.mp3',
    questions: [
      { q: 'Warum bevorzugen Algorithmen emotionale Inhalte?', options: ['Weil sie sachlicher sind.', 'Weil sie mehr Klicks und Reaktionen erzeugen.', 'Weil sie kürzer sind.', 'Weil sie von Journalisten geschrieben werden.'], answer: 1, explain: '... emotionale Inhalte bevorzugen, weil sie mehr Klicks und Reaktionen erzeugen.' }
    ]
  },
  {
    id: 'l12', level: 'C1', category: '语言哲学与学术演讲', title: 'Mehrsprachigkeit als kognitive Ressource', titleZh: '多语能力作为认知资源',
    enTitle: 'Multilingualism as a Cognitive Resource',
    transcript: 'Lange Zeit galt Mehrsprachigkeit in manchen Bildungssystemen eher als Hindernis denn als Bereicherung. Neuere neurowissenschaftliche Untersuchungen zeichnen jedoch ein anderes Bild: Wer regelmäßig zwischen mehreren Sprachen wechselt, trainiert ständig exekutive Kontrollprozesse wie Aufmerksamkeitssteuerung und Inhibition. Zudem erweitert jede weitere Sprache nicht nur den Wortschatz, sondern auch das Repertoire an Perspektiven. Entscheidend ist allerdings, dass Sprachen nicht gegeneinander ausgespielt werden; nachhaltige Mehrsprachigkeit entsteht durch Wertschätzung und kontinuierliche Nutzung.',
    zh: '很长一段时间里，在某些教育体系中多语能力更多被视为障碍而非财富。然而较新的神经科学研究呈现出另一幅图景：经常在多种语言间切换的人，会持续训练注意力调控与抑制等执行控制过程。此外，每多学一门语言不仅扩展词汇量，也拓展视角的储备。但关键在于，不应让不同语言相互对立；可持续的多语能力源于尊重与持续使用。',
    en: 'For a long time, multilingualism was regarded in some education systems as an obstacle rather than an enrichment. Recent neuroscientific studies, however, paint a different picture: those who regularly switch between several languages constantly train executive control processes such as attention control and inhibition. Moreover, every additional language expands not only vocabulary but also the repertoire of perspectives. Crucially, however, languages must not be played off against one another; sustainable multilingualism arises through appreciation and continuous use.',
    vocab: [
      { de: 'als Bereicherung', zh: '作为丰富/财富' },
      { de: 'die Inhibition', zh: '抑制（认知控制）' },
      { de: 'ausspielen gegen', zh: '使相互对立/挑拨' },
      { de: 'die Wertschätzung', zh: '尊重/珍视' }
    ],
    audio: 'assets/audio/listening/l12.mp3',
    questions: [
      { q: 'Welches Bild zeichnen neuere neurowissenschaftliche Studien?', options: ['Mehrsprachigkeit schadet der Konzentration.', 'Mehrsprachige trainieren kontinuierlich exekutive Kontrollprozesse.', 'Nur Kinder können mehrere Sprachen lernen.', 'Wortschatz ist unwichtiger als Grammatik.'], answer: 1, explain: '... ständig exekutive Kontrollprozesse wie Aufmerksamkeitssteuerung und Inhibition trainieren.' },
      { q: 'Was ist laut Schluss des Textes entscheidend für nachhaltige Mehrsprachigkeit?', options: ['Sprachen streng zu trennen und nie zu mischen.', 'Sprachen nicht gegeneinander auszuspielen, sondern wertzuschätzen und kontinuierlich zu nutzen.', 'Nur noch auf Deutsch zu schreiben.', 'Sprachen nur im Unterricht zu verwenden.'], answer: 1, explain: 'Entscheidend ist ... nicht gegeneinander ausgespielt werden; ... durch Wertschätzung und kontinuierliche Nutzung.' }
    ]
  }
];
