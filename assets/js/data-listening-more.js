/* ==========================================================================
   More Graded Listening · 18 篇专业听力 (l23–l40)，每级 8 篇、共 40 篇
   A1×4, A2×3, B1×2, B2×4, C1×5
   ========================================================================== */
(function () {
  const MORE = [
    /* ----------------------------- A1 ----------------------------- */
    {
      id: 'l23', level: 'A1', category: '电话预约', title: 'Termin beim Friseur', titleZh: '预约理发',
      enTitle: 'Hairdresser Appointment',
      transcript: 'Friseursalon Sonne, guten Tag! — Guten Tag, ich möchte gern einen Termin machen. — Wann möchten Sie denn kommen? — Am besten am Samstagvormittag. — Am Samstag haben wir um zehn Uhr noch einen Platz. Passt das? — Ja, zehn Uhr ist gut. — Wie ist Ihr Name, bitte? — Li Wei. — Und wie ist Ihre Telefonnummer? — 0176 555 1234. — Vielen Dank. Bis Samstag!',
      zh: '“阳光”理发店，您好！——您好，我想预约一个时间。——您想什么时候来？——最好周六上午。——周六十点还有一个位置，可以吗？——可以，十点很好。——请问您贵姓？——李伟。——电话号码是多少？——0176 555 1234。——谢谢，周六见！',
      en: 'Sunshine Hair Salon, good day! — Good day, I’d like to make an appointment. — When would you like to come? — Preferably Saturday morning. — On Saturday we still have a slot at ten o’clock. Does that suit you? — Yes, ten is good. — Your name, please? — Li Wei. — And your phone number? — 0176 555 1234. — Thank you. See you Saturday!',
      vocab: [
        { de: 'der Termin', zh: '预约' },
        { de: 'der Friseursalon', zh: '理发店' },
        { de: 'der Platz', zh: '位置/名额' }
      ],
      audio: 'assets/audio/listening/l23.mp3',
      questions: [
        { q: 'Wann möchte der Kunde zum Friseur kommen?', options: ['Am Sonntagabend', 'Am Samstagvormittag', 'Am Montagmorgen', 'Am Freitagabend'], answer: 1, explain: '对话中：Am besten am Samstagvormittag，最终约在周六十点。' },
        { q: 'Wie lautet die Telefonnummer des Kunden?', options: ['0176 555 1234', '0176 555 4321', '0155 555 1234', '0176 123 5555'], answer: 0, explain: '原文报号：0176 555 1234。' }
      ]
    },
    {
      id: 'l24', level: 'A1', category: '家庭照片', title: 'Ein Foto von meiner Familie', titleZh: '一张全家福',
      enTitle: 'A Family Photo',
      transcript: 'Schau, das ist ein Foto von meiner Familie. Das ist mein Vater. Er ist Lehrer und arbeitet an einer Schule. Neben ihm steht meine Mutter. Sie ist Ärztin in einem Krankenhaus. Die zwei Kinder vorne sind meine Schwester und ich. Meine Schwester ist zwölf Jahre alt und spielt gern Klavier. Hinten rechts siehst du meinen Hund Max. Er ist schon zehn Jahre alt und sehr freundlich.',
      zh: '看，这是我家的照片。这是我爸爸，他是老师，在一所学校工作。他旁边是我妈妈，她是医院的医生。前面两个孩子是我妹妹和我。妹妹十二岁，喜欢弹钢琴。右后方你看到的是我的狗马克斯，它已经十岁，非常温顺。',
      en: 'Look, this is a photo of my family. That is my father. He is a teacher and works at a school. Next to him stands my mother. She is a doctor at a hospital. The two children in front are my sister and me. My sister is twelve years old and likes playing the piano. In the back on the right you can see my dog Max. He is already ten years old and very friendly.',
      vocab: [
        { de: 'neben', zh: '在…旁边' },
        { de: 'vorne', zh: '在前面' },
        { de: 'hinten', zh: '在后面' },
        { de: 'freundlich', zh: '友好的' }
      ],
      audio: 'assets/audio/listening/l24.mp3',
      questions: [
        { q: 'Was macht die Mutter von Beruf?', options: ['Sie ist Lehrerin.', 'Sie ist Ärztin.', 'Sie ist Studentin.', 'Sie ist Verkäuferin.'], answer: 1, explain: '原文：Sie ist Ärztin in einem Krankenhaus.' },
        { q: 'Wo ist der Hund auf dem Foto?', options: ['Vorne links', 'Neben dem Vater', 'Hinten rechts', 'Vor den Kindern'], answer: 2, explain: '原文：Hinten rechts siehst du meinen Hund Max.' }
      ]
    },
    {
      id: 'l25', level: 'A1', category: '超市结账', title: 'An der Kasse', titleZh: '超市收银台',
      enTitle: 'At the Supermarket Checkout',
      transcript: 'Guten Tag, haben Sie eine Kundenkarte? — Nein, leider nicht. — Dann macht das insgesamt dreiundzwanzig Euro vierzig. — Kann ich mit Karte bezahlen? — Ja, natürlich. Bitte stecken Sie die Karte hier ein. — Möchten Sie eine Tüte? — Nein, danke, ich habe meine Tasche. — Hier ist Ihr Kassenzettel. Schönen Tag noch!',
      zh: '您好，您有会员卡吗？——很遗憾没有。——那一共 23 欧元 40 分。——可以刷卡吗？——当然，请把卡插在这里。——要袋子吗？——不用，谢谢，我带了袋子。——这是您的小票。祝您愉快！',
      en: 'Good day, do you have a loyalty card? — No, unfortunately not. — Then that comes to twenty-three euros forty altogether. — Can I pay by card? — Yes, of course. Please insert the card here. — Would you like a bag? — No, thank you, I have my own bag. — Here is your receipt. Have a nice day!',
      vocab: [
        { de: 'die Kundenkarte', zh: '会员卡' },
        { de: 'insgesamt', zh: '总共' },
        { de: 'der Kassenzettel', zh: '小票/收据' },
        { de: 'einstecken', zh: '插入' }
      ],
      audio: 'assets/audio/listening/l25.mp3',
      questions: [
        { q: 'Wie viel muss der Kunde bezahlen?', options: ['23,40 Euro', '20,40 Euro', '33,40 Euro', '23,14 Euro'], answer: 0, explain: 'insgesamt dreiundzwanzig Euro vierzig = 23,40 Euro.' },
        { q: 'Braucht der Kunde eine Tüte?', options: ['Ja, eine große Tüte', 'Ja, eine kleine Tüte', 'Nein, er hat eine eigene Tasche', 'Nein, er kauft keine Sachen'], answer: 2, explain: 'Nein, danke, ich habe meine Tasche.' }
      ]
    },
    {
      id: 'l26', level: 'A1', category: '天气预报', title: 'Die Wettervorhersage für morgen', titleZh: '明日天气预报',
      enTitle: 'Tomorrow’s Weather Forecast',
      transcript: 'Und nun das Wetter für morgen. Am Morgen ist es noch kühl, etwa zwölf Grad. Im Süden scheint die Sonne, und es bleibt trocken. Im Norden gibt es am Nachmittag Wolken und etwas Regen. Die Temperaturen liegen zwischen zehn und achtzehn Grad. Am Abend wird es wieder klar und kalt. Nehmen Sie also eine Jacke mit!',
      zh: '下面是明日天气。早晨较凉，大约十二度。南部晴朗干燥；北部下午多云有小雨。气温在十到十八度之间。傍晚转晴转冷，所以请带上一件外套！',
      en: 'And now tomorrow’s weather. In the morning it is still cool, around twelve degrees. In the south the sun shines and it stays dry. In the north there are clouds and a little rain in the afternoon. Temperatures range between ten and eighteen degrees. In the evening it becomes clear and cold again. So take a jacket with you!',
      vocab: [
        { de: 'die Vorhersage', zh: '预报' },
        { de: 'kühl', zh: '凉爽的' },
        { de: 'trocken', zh: '干燥的' },
        { de: 'die Wolke', zh: '云' }
      ],
      audio: 'assets/audio/listening/l26.mp3',
      questions: [
        { q: 'Wie ist das Wetter am Morgen?', options: ['Heiß und sonnig', 'Kühl, etwa zwölf Grad', 'Sehr windig und nass', 'Schneereich'], answer: 1, explain: 'Am Morgen ist es noch kühl, etwa zwölf Grad.' },
        { q: 'Wo regnet es am Nachmittag?', options: ['Im Süden', 'Im Westen', 'Im Norden', 'Überall nicht'], answer: 2, explain: 'Im Norden gibt es am Nachmittag Wolken und etwas Regen.' }
      ]
    },

    /* ----------------------------- A2 ----------------------------- */
    {
      id: 'l27', level: 'A2', category: '邮局服务', title: 'Ein Paket in die Schweiz schicken', titleZh: '往瑞士寄包裹',
      enTitle: 'Sending a Parcel to Switzerland',
      transcript: 'Guten Tag, ich möchte dieses Paket in die Schweiz schicken. — Was ist denn drin? — Nur Bücher und ein paar Süßigkeiten. — Das Gewicht ist drei Kilogramm und zweihundert Gramm. Wie schnell soll es ankommen? — In fünf bis sieben Tagen reicht. — Dann nehmen wir das Standard-Paket. Das kostet neunzehn Euro. Bitte füllen Sie diese Zollkarte aus und schreiben Sie die Adresse deutlich. — Muss ich die Versicherung bezahlen? — Nicht unbedingt, aber für Bücher empfehle ich sie. Sie kostet vier Euro extra.',
      zh: '您好，我想把这个包裹寄到瑞士。——里面是什么？——只有书和一点糖果。——重量三公斤二百克。要多快到达？——五到七天就行。——那我们用标准包裹，十九欧元。请填好这张海关单，地址写清楚。——一定要买保险吗？——不一定，但寄书我建议买，加四欧元。',
      en: 'Good day, I’d like to send this parcel to Switzerland. — What’s inside? — Only books and a few sweets. — The weight is three kilograms two hundred grams. How quickly should it arrive? — Five to seven days is enough. — Then we’ll take the standard parcel. That costs nineteen euros. Please fill out this customs form and write the address clearly. — Do I have to pay for insurance? — Not necessarily, but for books I recommend it. It costs four euros extra.',
      vocab: [
        { de: 'das Gewicht', zh: '重量' },
        { de: 'die Zollkarte', zh: '海关申报单' },
        { de: 'deutlich', zh: '清楚/清晰的' },
        { de: 'die Versicherung', zh: '保险' }
      ],
      audio: 'assets/audio/listening/l27.mp3',
      questions: [
        { q: 'Wie schwer ist das Paket?', options: ['3,2 Kilogramm', '2,3 Kilogramm', '3,5 Kilogramm', '19 Kilogramm'], answer: 0, explain: 'drei Kilogramm und zweihundert Gramm = 3,2 kg.' },
        { q: 'Warum empfiehlt der Mitarbeiter die Versicherung?', options: ['Weil sie Pflicht ist.', 'Weil Bücher im Paket sind.', 'Weil das Paket schwer ist.', 'Weil die Schweiz weit weg ist.'], answer: 1, explain: 'Nicht unbedingt, aber für Bücher empfehle ich sie.' }
      ]
    },
    {
      id: 'l28', level: 'A2', category: '租房对话', title: 'Besichtigung einer Altbauwohnung', titleZh: '看一套老式公寓',
      enTitle: 'Viewing an Old Building Apartment',
      transcript: 'Guten Tag, kommen Sie wegen der Wohnungsanzeige? — Ja, genau. Ich bin Frau Chen. — Herzlich willkommen. Die Wohnung liegt im dritten Stock, leider ohne Aufzug. Sie hat hohe Decken und schöne Holzböden. — Wirkt sehr hell. Wie hoch sind die Heizkosten? — Im Winter etwa hundert Euro pro Monat. Die Isolierung ist okay, aber nicht perfekt. — Ist die Küche neu? — Die Elektrogeräte sind vor zwei Jahren erneuert worden. — Gibt es einen Keller? — Ja, ein trockener Kellerraum gehört dazu. — Wann könnte ich einziehen? — Ab dem ersten Juli.',
      zh: '您好，您是为租房广告来的吗？——是的，我是陈女士。——欢迎！公寓在四楼（德语三层），可惜没电梯。层高很高，木地板漂亮。——看起来很亮堂。暖气费多少？——冬天每月约一百欧。保温还行但不完美。——厨房是新的吗？——电器两年前换过。——有地下室吗？——有，带一个干燥的储藏间。——什么时候能入住？——七月一日起。',
      en: 'Good day, are you here about the apartment ad? — Yes, exactly. I’m Ms. Chen. — Welcome. The apartment is on the third floor, unfortunately without an elevator. It has high ceilings and nice wooden floors. — Looks very bright. How much is heating? — In winter about one hundred euros a month. The insulation is okay, but not perfect. — Is the kitchen new? — The appliances were replaced two years ago. — Is there a basement? — Yes, a dry storage cellar is included. — When could I move in? — From July first.',
      vocab: [
        { de: 'der Aufzug', zh: '电梯' },
        { de: 'der Holzboden', zh: '木地板' },
        { de: 'die Heizkosten', zh: '暖气费' },
        { de: 'einziehen', zh: '搬入' }
      ],
      audio: 'assets/audio/listening/l28.mp3',
      questions: [
        { q: 'Welchen Nachteil hat das Gebäude?', options: ['Es hat keinen Keller.', 'Es hat keinen Aufzug.', 'Die Küche fehlt.', 'Es ist zu dunkel.'], answer: 1, explain: 'Die Wohnung liegt im dritten Stock, leider ohne Aufzug.' },
        { q: 'Ab wann kann Frau Chen einziehen?', options: ['Ab dem ersten Juni', 'Ab dem ersten Juli', 'Sofort', 'Ab dem ersten Mai'], answer: 1, explain: 'Ab dem ersten Juli.' }
      ]
    },
    {
      id: 'l29', level: 'A2', category: '图书馆借书', title: 'In der Stadtbibliothek', titleZh: '在市图书馆',
      enTitle: 'At the City Library',
      transcript: 'Guten Tag, ich möchte einen Bibliotheksausweis beantragen. — Haben Sie Ihren Personalausweis oder Pass dabei? — Ja, hier bitte. — Die Anmeldung kostet zwölf Euro im Jahr. Sie können dann alle Bücher, DVDs und E-Books ausleihen. — Wie lange darf ich Bücher behalten? — Vier Wochen. Wenn Sie möchten, können Sie online verlängern. — Kann ich auch zu Hause von der Bibliothek aus auf E-Books zugreifen? — Ja, mit Ihrer Lesernummer und Ihrem Passwort. — Und wo finde ich Deutschlernbücher? — Im zweiten Stock, Abteilung Sprachen. — Danke schön!',
      zh: '您好，我想办一张借书证。——您带身份证或护照了吗？——带了，在这儿。——年费十二欧。之后可以借所有图书、DVD 和电子书。——书能借多久？——四周，需要的话可以在线续借。——在家也能访问图书馆的电子书吗？——可以，用您的读者号和密码。——德语教材在哪？——二楼语言区。——谢谢！',
      en: 'Good day, I’d like to apply for a library card. — Do you have your ID or passport? — Yes, here you go. — Registration costs twelve euros a year. Then you can borrow all books, DVDs and e-books. — How long may I keep books? — Four weeks. If you like, you can renew online. — Can I also access e-books from home? — Yes, with your reader number and password. — And where do I find German textbooks? — On the second floor, languages section. — Thank you!',
      vocab: [
        { de: 'beantragen', zh: '申请' },
        { de: 'ausleihen', zh: '借出' },
        { de: 'verlängern', zh: '续借/延长' },
        { de: 'die Abteilung', zh: '区域/部门' }
      ],
      audio: 'assets/audio/listening/l29.mp3',
      questions: [
        { q: 'Wie viel kostet der Bibliotheksausweis pro Jahr?', options: ['4 Euro', '12 Euro', '20 Euro', 'Kostenlos'], answer: 1, explain: 'Die Anmeldung kostet zwölf Euro im Jahr.' },
        { q: 'Wie lange kann man Bücher normalerweise behalten?', options: ['Zwei Wochen', 'Vier Wochen', 'Drei Monate', 'Ein Jahr'], answer: 1, explain: 'Vier Wochen. Wenn Sie möchten, können Sie online verlängern.' }
      ]
    },

    /* ----------------------------- B1 ----------------------------- */
    {
      id: 'l30', level: 'B1', category: '职场咨询', title: 'Beratungsgespräch: Weiterbildung oder Studium?', titleZh: '咨询：继续培训还是读大学？',
      enTitle: 'Consultation: Further Training or University?',
      transcript: 'Sie haben einen Abschluss in Maschinenbau und arbeiten seit zwei Jahren in einem mittelständischen Betrieb. Nun überlegen Sie, ob Sie berufsbegleitend studieren oder eine spezialisierte Weiterbildung machen möchten. Aus meiner Erfahrung hängt das von Ihrem Ziel ab: Wenn Sie Führungsaufgaben anstreben, ist ein Masterstudium oft die klarere Qualifikation. Wenn Sie schnell neue technische Verfahren beherrschen wollen, ist eine zertifizierte Weiterbildung effizienter. Achtung: Ein berufsbegleitendes Studium verlangt etwa fünfzehn Stunden Lernaufwand pro Woche zusätzlich. Prüfen Sie daher zuerst, ob Ihr Arbeitgeber Sie durch Freistellung oder Kostenbeteiligung unterstützt. Viele Firmen sind dazu bereit, wenn man konkret darlegt, welchen Nutzen die Qualifikation für die Abteilung hat.',
      zh: '您机械工程毕业，在一家中小企业工作两年。现在考虑在职读大学还是做专项进修。依经验取决于目标：若想承担管理职责，硕士往往资格更清晰；若想尽快掌握新技术工艺，认证进修更高效。注意：在职学位每周额外需要约十五小时学习投入。因此先确认雇主是否提供休假或费用分担——若具体说明该资格对部门的价值，许多公司愿意支持。',
      en: 'You have a degree in mechanical engineering and have worked at a medium-sized company for two years. Now you are considering studying part-time or doing specialized further training. From my experience it depends on your goal: if you aim for management tasks, a master’s degree is often the clearer qualification. If you want to master new technical methods quickly, certified training is more efficient. Caution: a part-time degree requires about fifteen extra hours of study per week. So first check whether your employer supports you through leave or cost sharing. Many companies are willing if you clearly explain the benefit of the qualification for the department.',
      vocab: [
        { de: 'berufsbegleitend', zh: '在职的' },
        { de: 'anstreben', zh: '争取/追求' },
        { de: 'der Lernaufwand', zh: '学习投入' },
        { de: 'die Freistellung', zh: '准假/脱产' }
      ],
      audio: 'assets/audio/listening/l30.mp3',
      questions: [
        { q: 'Was empfiehlt der Berater, wenn man Führungsaufgaben anstrebt?', options: ['Eine zertifizierte Kurz-Weiterbildung', 'Ein berufsbegleitendes Masterstudium', 'Eine Pause ohne Ziel', 'Einen Jobwechsel ohne Qualifikation'], answer: 1, explain: 'Wenn Sie Führungsaufgaben anstreben, ist ein Masterstudium oft die klarere Qualifikation.' },
        { q: 'Worauf sollte man vor Beginn des Studiums achten?', options: ['Ob der Arbeitgeber Freistellung oder Kostenbeteiligung anbietet.', 'Ob die Firma einen Aufzug hat.', 'Ob man ein neues Auto braucht.', 'Ob der Kurs am Wochenende stattfindet.'], answer: 0, explain: 'Prüfen Sie daher zuerst, ob Ihr Arbeitgeber Sie durch Freistellung oder Kostenbeteiligung unterstützt.' }
      ]
    },
    {
      id: 'l31', level: 'B1', category: '社区与国家', title: 'Gemeinschaftsprojekt: Bürgerbücherei im Dorf', titleZh: '社区项目：乡村自助图书馆',
      enTitle: 'Community Project: Village Neighborhood Library',
      transcript: 'In dem kleinen Dorf Biberach war die alte Bücherei vor drei Jahren geschlossen worden, weil die Gemeinde sparen musste. Seitdem fuhren viele Familien bis in die nächste Stadt, um Bücher auszuleihen. Schließlich gründete eine Gruppe von Rentnern und Schulkindern eine selbstverwaltete Bürgerbücherei im alten Rathaus. Die Bücher sind vor allem Spenden, die Öffnungszeiten werden von Ehrenamtlichen abgedeckt, und ein Café im Eingangsbereich finanziert Strom und Heizung. Besonders erfolgreich sind Vorlesestunden für Kleinkinder und ein Deutschkurs für Geflüchtete, der zweimal pro Woche stattfindet. Die Gemeinde unterstützt das Projekt inzwischen mit einem jährlichen Zuschuss. Der Bürgermeister sagte, die Initiative zeige, wie viel Engagement vor Ort möglich sei, wenn Bürokratie reduziert werde.',
      zh: '三年前小村比伯拉赫的旧图书馆因财政紧缩关闭，许多家庭不得不进城借书。后来一群退休老人和小学生成立了老市政厅里的自助社区图书馆：书籍主要靠捐赠，开放时间由志愿者轮值，入口咖啡角承担电费暖气费。幼儿朗读会和每周两次的难民德语课尤其受欢迎。市政厅现每年给予补贴，村长说这表明减少官僚程序后当地参与潜力有多大。',
      en: 'In the small village of Biberach, the old library was closed three years ago because the municipality had to save money. Since then many families drove to the next town to borrow books. Finally a group of pensioners and schoolchildren founded a self-managed citizens’ library in the old town hall. The books are mostly donations, opening hours are covered by volunteers, and a café near the entrance finances electricity and heating. Story hours for toddlers and a twice-weekly German course for refugees are especially successful. The municipality now supports the project with an annual grant. The mayor said the initiative shows how much local commitment is possible when bureaucracy is reduced.',
      vocab: [
        { de: 'sparen müssen', zh: '不得不节省' },
        { de: 'selbstverwaltet', zh: '自主管理的' },
        { de: 'der Ehrenamtliche', zh: '志愿者' },
        { de: 'der Zuschuss', zh: '补贴' }
      ],
      audio: 'assets/audio/listening/l31.mp3',
      questions: [
        { q: 'Warum wurde die alte Bücherei geschlossen?', options: ['Weil niemand mehr las.', 'Weil die Gemeinde sparen musste.', 'Weil das Gebäude abgebrannt war.', 'Weil die Rentner umgezogen waren.'], answer: 1, explain: 'weil die Gemeinde sparen musste.' },
        { q: 'Wie finanziert die Bürgerbücherei Strom und Heizung?', options: ['Durch Eintrittskarten für Konzerte', 'Durch ein Café im Eingangsbereich', 'Durch den Verkauf von Büchern', 'Durch den Bürgermeister allein'], answer: 1, explain: 'ein Café im Eingangsbereich finanziert Strom und Heizung.' }
      ]
    },

    /* ----------------------------- B2 ----------------------------- */
    {
      id: 'l32', level: 'B2', category: '经济讲座', title: 'Vortrag: Plattformökonomie und faire Wettbewerbsregeln', titleZh: '讲座：平台经济与公平竞争规则',
      enTitle: 'Lecture: Platform Economy and Fair Competition Rules',
      transcript: 'Digitale Plattformen nehmen in modernen Volkswirtschaften eine Schlüsselstellung ein. Sie verbinden Anbieter und Nachfrager, senken Transaktionskosten und ermöglichen Märkten, die vorher undenkbar waren. Gleichzeitig entstehen Netzwerkeffekte, die zu einer hohen Marktkonzentration führen können. Wer einmal dominiert, zieht weitere Nutzer an und erschwert Neueinsteigern den Zugang. Regulierungsbehörden diskutieren deshalb, ob Plattformen als „Türhüter“ behandelt werden müssen: mit Pflichten zur Interoperabilität, Transparenz bei Rankings und Verboten der Selbstbegünstigung eigener Dienste. Kritisch ist dabei, die wirtschaftliche Bedeutung nicht durch übermäßige Bürokratie zu ersticken. Sinnvoll erscheint ein sektorspezifischer Ansatz, der sich auf wenige gewichtige Fälle konzentriert und kleine Anbieter entlastet.',
      zh: '数字平台在现代经济中居于关键地位：连接供需、降低交易成本并催生前所未有的市场。但网络效应也会导致高度市场集中——一旦领先便吸引更多用户，抬高新进入者门槛。监管机构因此讨论是否应将平台视为“守门人”，施加互操作性义务、排名透明和禁止自营偏袒。关键是不能用过度官僚扼杀经济活力；合理的是行业特定思路，聚焦少数重大案件并减轻小企业负担。',
      en: 'Digital platforms occupy a key position in modern economies. They connect providers and buyers, lower transaction costs and enable markets that were previously unthinkable. At the same time network effects emerge that can lead to high market concentration. Once a platform dominates, it attracts further users and makes market entry harder for newcomers. Competition authorities therefore debate whether platforms should be treated as gatekeepers, with duties of interoperability, transparency in rankings and bans on favouring their own services. The challenge is not to stifle economic dynamism through excessive bureaucracy. A sector-specific approach concentrating on a few major cases and relieving small providers seems sensible.',
      vocab: [
        { de: 'die Netzwerkeffekt', zh: '网络效应' },
        { de: 'der Türhüter', zh: '守门人' },
        { de: 'die Interoperabilität', zh: '互操作性' },
        { de: 'die Selbstbegünstigung', zh: '自我偏袒' },
        { de: 'ersticken', zh: '扼杀/窒息' }
      ],
      audio: 'assets/audio/listening/l32.mp3',
      questions: [
        { q: 'Welche Gefahr entsteht durch Netzwerkeffekte laut Text?', options: ['Zu viele kleine Start-ups', 'Hohe Marktkonzentration und erschwerter Marktzugang', 'Sinkende Preise überall', 'Kein Bedarf an Regeln'], answer: 1, explain: 'Netzwerkeffekte, die zu einer hohen Marktkonzentration führen können ... erschwert Neueinsteigern den Zugang.' },
        { q: 'Welche Pflichten für „Türhüter“ werden genannt?', options: ['Interoperabilität, Ranking-Transparenz und Verbot der Selbstbegünstigung', 'Verpflichtende Fusion mit kleinen Firmen', 'Verbot aller digitalen Werbung', 'Preisbindung durch den Staat'], answer: 0, explain: 'mit Pflichten zur Interoperabilität, Transparenz bei Rankings und Verboten der Selbstbegünstigung eigener Dienste.' }
      ]
    },
    {
      id: 'l33', level: 'B2', category: '文化与城市', title: 'Interview: Denkmalschutz und Wohnungsnot', titleZh: '访谈：文物保护与住房短缺',
      enTitle: 'Interview: Heritage Protection and Housing Shortage',
      transcript: 'Herr Professor Lang, viele Städte stehen zwischen Denkmalschutz und Wohnungsbau unter Druck. Ist das ein echter Widerspruch? — Nur vordergründig. Alte Bauten sind Teil der Identität einer Stadt, und sanierte Altbauten sind oft langlebiger als hastig errichtete Neubauten. Das Problem liegt eher im Verfahren: Wenn Genehmigungen jahrelang dauern, entsteht der Eindruck, Denkmalschutz blockiere alles. — Welche Lösungen gibt es? — Erstens verbindliche Fristen für Behörden. Zweitens typisierte Sanierungskonzepte, die nicht für jedes Haus neu erfunden werden müssen. Drittens Umnutzung: leer stehende Kaufhäuser und Büroetagen lassen sich in Wohnungen verwandeln. Man muss den Bestand klug weiterdenken, statt ihn nur zu konservieren oder abzureißen.',
      zh: '朗教授，许多城市在文物保护与住房建设之间承压，这是真正的矛盾吗？——只是表面矛盾。老建筑是城市身份的一部分，修缮后的老楼往往比仓促建成的新楼更耐用。问题更多在程序：审批拖延多年就造成文保阻碍一切的印象。——有哪些办法？——一是法定审批期限；二是标准化修缮方案，不必每栋楼重新发明；三是功能转化：空置商场和办公楼可改造成住宅。要聪明地延续存量，而不是只保存或拆掉。',
      en: 'Professor Lang, many cities are under pressure between heritage protection and housing construction. Is that a real contradiction? — Only at first glance. Old buildings are part of a city’s identity, and renovated old buildings often last longer than hastily built new ones. The problem lies more in procedures: when permits take years, it gives the impression heritage protection blocks everything. — What solutions exist? — First, binding deadlines for authorities. Second, standardized renovation concepts that don’t have to be reinvented for every building. Third, conversion: vacant department stores and office floors can be turned into apartments. We must think the existing stock forward intelligently instead of only preserving or demolishing it.',
      vocab: [
        { de: 'der Denkmalschutz', zh: '文物保护' },
        { de: 'vordergründig', zh: '表面的' },
        { de: 'sanieren', zh: '修缮/改造' },
        { de: 'die Umnutzung', zh: '功能转换' },
        { de: 'der Bestand', zh: '存量/现有建筑' }
      ],
      audio: 'assets/audio/listening/l33.mp3',
      questions: [
        { q: 'Wo sieht Professor Lang das Hauptproblem?', options: ['Im fehlenden Geld für Abriss', 'In langen Genehmigungsverfahren', 'In zu strengen modernen Bauweisen', 'Im Mangel an alten Baustilen'], answer: 1, explain: 'Das Problem liegt eher im Verfahren: Wenn Genehmigungen jahrelang dauern...' },
        { q: 'Welche dritte Lösung nennt er?', options: ['Alle Altbauten abzureißen', 'Leer stehende Kaufhäuser und Büroetagen in Wohnungen umzunutzen', 'Neue Wohnungen nur am Stadtrand zu bauen', 'Denkmalschutz ganz abzuschaffen'], answer: 1, explain: 'Drittens Umnutzung: leer stehende Kaufhäuser und Büroetagen lassen sich in Wohnungen verwandeln.' }
      ]
    },
    {
      id: 'l34', level: 'B2', category: '新闻评论', title: 'Kommentar: Energiepreise und gezielte Entlastung', titleZh: '评论：能源价格与精准补贴',
      enTitle: 'Commentary: Energy Prices and Targeted Relief',
      transcript: 'Die stark gestiegenen Energiepreise haben Haushalte und Unternehmen unterschiedlich getroffen. Während einkommensstarke Haushalte die Mehrkosten meist verkraften können, geraten Geringverdiener und energieintensive Betriebe rasch unter Druck. Die Politik hat mit Preisbremsen und Pauschalen reagiert. Doch überwiegend pauschale Hilfen sind teuer und begünstigen auch diejenigen, die keine Unterstützung benötigen. Ökonomen plädieren daher für zielgerichtete Transfers, etwa über die Einkommensteuer oder Klimageld. Zugleich sollte der Staat langfristige Investitionen in Netze, Speicher und erneuerbare Erzeugung beschleunigen, um Preisschocks künftig abzumildern. Subventionen allein lösen kein Strukturproblem.',
      zh: '能源价格大涨对家庭和企业影响不同：高收入家庭多能承受额外支出，低收入者和高耗能企业很快承压。政府以价格刹车和普惠补贴应对，但普惠援助昂贵且也补贴了本不需要的人。经济学家因此主张精准转移支付，如通过所得税或气候金；同时国家应加速对电网、储能与可再生能源的长期投资，以缓解未来价格冲击。仅靠补贴解决不了结构性问题。',
      en: 'Sharply rising energy prices have affected households and companies differently. While high-income households can usually cope with extra costs, low earners and energy-intensive businesses quickly come under pressure. Politicians responded with price brakes and lump sums. But largely across-the-board aid is expensive and also benefits those who do not need support. Economists therefore advocate targeted transfers, for example via income tax or a climate payment. At the same time the state should accelerate long-term investment in grids, storage and renewable generation to cushion future price shocks. Subsidies alone do not solve a structural problem.',
      vocab: [
        { de: 'verkraften', zh: '承受/消化' },
        { de: 'die Preisbremse', zh: '价格刹车' },
        { de: 'die Pauschale', zh: '定额补贴/包干' },
        { de: 'zielgerichtet', zh: '精准的' },
        { de: 'der Preisschock', zh: '价格冲击' }
      ],
      audio: 'assets/audio/listening/l34.mp3',
      questions: [
        { q: 'Was kritisiert der Kommentar an pauschalen Hilfen?', options: ['Sie sind zu niedrig.', 'Sie sind teuer und kommen auch bei denen an, die sie nicht brauchen.', 'Sie werden zu selten ausgezahlt.', 'Sie erhöhen die Strompreise sofort.'], answer: 1, explain: 'Doch überwiegend pauschale Hilfen sind teuer und begünstigen auch diejenigen, die keine Unterstützung benötigen.' },
        { q: 'Was schlägt der Autor langfristig vor?', options: ['Nur weitere Pauschalen', 'Investitionen in Netze, Speicher und erneuerbare Erzeugung', 'Abschaffung des Klimageldes', 'Höhere Importe fossilier Energie'], answer: 1, explain: 'langfristige Investitionen in Netze, Speicher und erneuerbare Erzeugung beschleunigen.' }
      ]
    },
    {
      id: 'l35', level: 'B2', category: '学习科学讲座', title: 'Vortrag: Warum Abfragen besser wirkt als Wiederlesen', titleZh: '讲座：为什么主动回忆优于反复重读',
      enTitle: 'Lecture: Why Retrieval Beats Rereading',
      transcript: 'Viele Lernende lesen ihre Notizen immer wieder und halten sich dadurch für gut vorbereitet. Die Lernforschung zeigt jedoch einen gegenteiligen Effekt: Wiederholtes Lesen erzeugt ein Gefühl von Vertrautheit, das mit echtem Wissen verwechselt wird. Deutlich wirksamer ist das aktive Abrufen – also sich selbst zu testen, bevor man die Antwort nachschlägt. Fehler sind dabei kein Zeichen des Scheiterns, sondern Teil des Lernprozesses. Wichtig ist außerdem die Verteilung über die Zeit: Fünf kürzere Einheiten an verschiedenen Tagen bringen mehr als eine lange Sitzung. Wer Beispiele selbst erklärt und Verbindungen zu Vorwissen herstellt, speichert tiefer.',
      zh: '许多学习者一遍遍重读笔记，因此自以为准备充分。但学习研究表明相反：重复阅读产生熟悉感，常被误当成真正掌握。更有效的是主动提取——在看答案前先自测；犯错不是失败标志，而是学习过程的一部分。此外时间分散很重要：分五天短时学习胜过一次性长时间。能自己讲解例子并联系旧知的人记忆更牢。',
      en: 'Many learners reread their notes again and again and thereby feel well prepared. Learning research, however, shows the opposite effect: repeated reading creates a feeling of familiarity that is mistaken for real knowledge. Far more effective is active retrieval – testing yourself before checking the answer. Mistakes are not a sign of failure but part of the learning process. Spacing over time also matters: five shorter sessions on different days achieve more than one long sitting. Those who explain examples themselves and link them to prior knowledge retain more deeply.',
      vocab: [
        { de: 'das Abrufen', zh: '提取/回忆' },
        { de: 'die Vertrautheit', zh: '熟悉感' },
        { de: 'verwechseln mit + D', zh: '与…混淆' },
        { de: 'verteilen', zh: '分散' }
      ],
      audio: 'assets/audio/listening/l35.mp3',
      questions: [
        { q: 'Warum ist wiederholtes Lesen laut Vortrag weniger wirksam?', options: ['Weil es zu langsam ist', 'Weil es Vertrautheit mit echtem Wissen verwechselt', 'Weil Notizen unleserlich sind', 'Weil es nur für Kinder funktioniert'], answer: 1, explain: 'Wiederholtes Lesen erzeugt ein Gefühl von Vertrautheit, das mit echtem Wissen verwechselt wird.' },
        { q: 'Was ist mit „Verteilung über die Zeit“ gemeint?', options: ['Mehrere kürzere Lerneinheiten an verschiedenen Tagen', 'Alles in einer Nacht lernen', 'Nur am Wochenende lernen', 'Notizen alphabetisch sortieren'], answer: 0, explain: 'Fünf kürzere Einheiten an verschiedenen Tagen bringen mehr als eine lange Sitzung.' }
      ]
    },

    /* ----------------------------- C1 ----------------------------- */
    {
      id: 'l36', level: 'C1', category: '政治哲学讲座', title: 'Vorlesung: KI-Regulierung und demokratische Kontrolle', titleZh: '讲座：AI 监管与民主控制',
      enTitle: 'Lecture: AI Regulation and Democratic Oversight',
      transcript: 'Die Regulierung Künstlicher Intelligenz steht vor einem grundlegenden Dilemma: Einerseits drohen durch undurchsichtige Modelle Risiken für Grundrechte, Wettbewerb und öffentliche Sicherheit; andererseits kann übermäßige Regulierung Innovation hemmen und technologische Abhängigkeit verstärken. Ein vielversprechender Ansatz setzt deshalb auf risikobasierte Regeln: Hochriskante Anwendungen – etwa in Medizin, Strafverfolgung oder Personalauswahl – unterliegen strengen Prüf- und Dokumentationspflichten, während niedrigriskante Systeme mit Transparenzauflagen freigestellt bleiben. Entscheidend ist zudem die Frage der Haftung und Kontrolle: Wer überprüft algorithmische Entscheidungen, wenn Betroffene sie nicht nachvollziehen können? Ohne unabhängige Aufsicht, wirksame Beschwerdewege und öffentliche Rechenschaftslegung bleibt Regulierung Symbolpolitik.',
      zh: '人工智能监管面临根本两难：不透明模型可能危及基本权利、竞争与公共安全，但过度监管又会抑制创新并加深技术依赖。有前景的思路是风险分级规则：医疗、执法、招聘等高风险应用须严格审查与记录，低风险系统在透明要求下放行。同样关键的是责任与控制：当受影响者无法理解算法决定时谁来审核？若无独立监督、有效申诉渠道与公共问责，监管就流于象征政治。',
      en: 'AI regulation faces a fundamental dilemma: on the one hand, opaque models threaten fundamental rights, competition and public safety; on the other, excessive regulation can curb innovation and deepen technological dependence. A promising approach therefore relies on risk-based rules: high-risk applications – in medicine, law enforcement or hiring – are subject to strict testing and documentation duties, while low-risk systems remain permitted with transparency requirements. Liability and oversight are equally crucial: who reviews algorithmic decisions when those affected cannot understand them? Without independent supervision, effective complaint channels and public accountability, regulation remains symbolic politics.',
      vocab: [
        { de: 'das Dilemma', zh: '两难困境' },
        { de: 'hemmen', zh: '抑制/阻碍' },
        { de: 'risikobasiert', zh: '基于风险的' },
        { de: 'die Rechenschaftslegung', zh: '问责/交代' },
        { de: 'die Symbolpolitik', zh: '象征政治' }
      ],
      audio: 'assets/audio/listening/l36.mp3',
      questions: [
        { q: 'Welche Regelung schlägt der Sprecher für Hochrisikoanwendungen vor?', options: ['Völliges Verbot', 'Strenge Prüf- und Dokumentationspflichten', 'Freiwillige Selbstkontrolle ohne Aufsicht', 'Nur Werbung ohne Prüfung'], answer: 1, explain: 'Hochriskante Anwendungen ... unterliegen strengen Prüf- und Dokumentationspflichten.' },
        { q: 'Was macht Regulierung laut Schluss zu bloßer Symbolpolitik?', options: ['Zu viele unabhängige Behörden', 'Fehlende unabhängige Aufsicht, Beschwerdewege und öffentliche Rechenschaft', 'Zu hohe Strafen', 'Zu wenige Apps'], answer: 1, explain: 'Ohne unabhängige Aufsicht, wirksame Beschwerdewege und öffentliche Rechenschaftslegung bleibt Regulierung Symbolpolitik.' }
      ]
    },
    {
      id: 'l37', level: 'C1', category: '社会学讲座', title: 'Vortrag: Demografischer Wandel und Generationenvertrag', titleZh: '讲座：人口变迁与代际契约',
      enTitle: 'Lecture: Demographic Change and the Generational Contract',
      transcript: 'Der demografische Wandel stellt die sozialen Sicherungssysteme vor eine historische Bewährungsprobe. Sinkende Geburtenraten und eine steigende Lebenserwartung verschieben das Verhältnis zwischen Beitragszahlern und Leistungsempfängern. Das Umlageverfahren, bei dem die Erwerbstätigen unmittelbar die Renten der Älteren finanzieren, gerät dadurch unter Druck. Reformen setzen an mehreren Hebeln an: einer längeren Lebensarbeitszeit, einer stärkeren Erwerbsbeteiligung von Frauen, kontrollierter Zuwanderung sowie kapitalgedeckten Ergänzungssäulen. Politisch heikel ist jede dieser Maßnahmen, weil sie Interessenkonflikte zwischen Generationen berührt. Eine faire Lösung muss daher nicht nur finanzmathematisch tragfähig sein, sondern auch die Legitimität des Generationenvertrags erhalten.',
      zh: '人口变迁使社会保障制度面临历史性考验：出生率下降与寿命延长改变缴费者与领取者的比例，使现收现付制（在职者直接供养退休者）承受压力。改革从多个杠杆入手：延长工作年限、提高女性劳动参与、受控移民以及基金积累型补充支柱。每项措施政治上都敏感，因触及代际利益冲突。公正方案不仅要在精算上可持续，更须维护代际契约的合法性。',
      en: 'Demographic change puts social security systems to a historic test. Falling birth rates and rising life expectancy shift the ratio between contributors and beneficiaries. The pay-as-you-go system, in which workers directly finance pensions for older people, comes under pressure. Reforms target several levers: longer working lives, higher female labour participation, controlled immigration and funded supplementary pillars. Every one of these measures is politically delicate because it touches conflicts of interest between generations. A fair solution must therefore not only be actuarially sustainable but also preserve the legitimacy of the generational contract.',
      vocab: [
        { de: 'der demografische Wandel', zh: '人口变迁' },
        { de: 'die Bewährungsprobe', zh: '考验' },
        { de: 'das Umlageverfahren', zh: '现收现付制' },
        { de: 'heikel', zh: '棘手的/敏感的' },
        { de: 'tragfähig', zh: '可持续的/站得住脚的' }
      ],
      audio: 'assets/audio/listening/l37.mp3',
      questions: [
        { q: 'Warum gerät das Umlageverfahren unter Druck?', options: ['Weil Rentner zu wenig sparen.', 'Weil das Verhältnis von Beitragszahlern zu Leistungsempfängern sich verschiebt.', 'Weil alle privat versichert sind.', 'Weil die Zinsen steigen.'], answer: 1, explain: 'Sinkende Geburtenraten und eine steigende Lebenserwartung verschieben das Verhältnis zwischen Beitragszahlern und Leistungsempfängern.' },
        { q: 'Was muss eine faire Lösung laut Text berücksichtigen?', options: ['Nur die finanzmathematische Tragfähigkeit', 'Sowohl finanzielle Tragfähigkeit als auch die Legitimität des Generationenvertrags', 'Nur die Interessen der Rentner', 'Nur die Interessen der Unternehmen'], answer: 1, explain: 'Eine faire Lösung muss daher nicht nur finanzmathematisch tragfähig sein, sondern auch die Legitimität des Generationenvertrags erhalten.' }
      ]
    },
    {
      id: 'l38', level: 'C1', category: '文学评论', title: 'Vorlesung: Franz Kafka und die Bürokratie', titleZh: '讲座：卡夫卡与官僚体制',
      enTitle: 'Lecture: Franz Kafka and Bureaucracy',
      transcript: 'Franz Kafkas Erzählungen gelten als Schlüsseltexte der Moderne. In „Der Prozess“ oder „Das Schloss“ findet sich der Einzelne in einem undurchschaubaren Geflecht von Institutionen wieder, deren Regeln niemand vollständig überblickt. Die Bürokratie erscheint nicht als bloßer Verwaltungsapparat, sondern als anonyme Macht, die Schuld erzeugt, ohne sie zu benennen. Kafkas nüchterne, präzise Prosa verstärkt die Beklemmung: Immer wieder versuchen seine Figuren, das System zu verstehen, und scheitern genau an diesem Versuch. Die Deutungsoffenheit seiner Texte hat dazu geführt, dass sie sowohl psychoanalytisch, religiös, politisch als auch existenzphilosophisch gelesen wurden. Für den Literaturunterricht liegt ihr Wert gerade in dieser Offenheit: Sie zwingt Lesende, eigene Fragen an Macht, Schuld und Verantwortung zu formulieren.',
      zh: '卡夫卡的短篇是现代主义核心文本。《诉讼》《城堡》中的个体置身于无人能完全看透的机构网络，官僚体制不仅是行政机器，更是制造罪责却不指明罪责的匿名权力。他冷静精确的散文强化了压抑：主人公一再试图理解系统，却恰恰败于此。文本的开放性使其被从精神分析、宗教、政治存在哲学等角度反复解读，其教学价值也正在于这种开放：迫使读者向权力、罪责与责任提出自己的问题。',
      en: 'Franz Kafka’s narratives are regarded as key texts of modernity. In The Trial or The Castle, the individual finds himself in an impenetrable web of institutions whose rules nobody fully surveys. Bureaucracy appears not merely as an administrative apparatus but as anonymous power that produces guilt without naming it. Kafka’s sober, precise prose intensifies the unease: again and again his figures try to understand the system and fail precisely in the attempt. The openness of his texts to interpretation has led to psychoanalytic, religious, political and existential readings. In literary teaching their value lies precisely in this openness: it forces readers to formulate their own questions about power, guilt and responsibility.',
      vocab: [
        { de: 'undurchschaubar', zh: '难以看透的' },
        { de: 'das Geflecht', zh: '网络/交织' },
        { de: 'die Beklemmung', zh: '压抑/窒息感' },
        { de: 'die Deutungsoffenheit', zh: '解读开放性' }
      ],
      audio: 'assets/audio/listening/l38.mp3',
      questions: [
        { q: 'Wie erscheint die Bürokratie in Kafkas Werken laut Vortrag?', options: ['Als freundlicher Service', 'Als anonyme Macht, die Schuld erzeugt, ohne sie zu benennen', 'Als moderne Technologie', 'Als demokratische Institution'], answer: 1, explain: 'Die Bürokratie erscheint ... als anonyme Macht, die Schuld erzeugt, ohne sie zu benennen.' },
        { q: 'Worin liegt der besondere Wert für den Literaturunterricht?', options: ['In der einfachen Sprache', 'In der Offenheit für eigene Fragen zu Macht, Schuld und Verantwortung', 'In der historischen Genauigkeit', 'In der lustigen Handlung'], answer: 1, explain: 'Für den Literaturunterricht liegt ihr Wert gerade in dieser Offenheit: Sie zwingt Lesende, eigene Fragen an Macht, Schuld und Verantwortung zu formulieren.' }
      ]
    },
    {
      id: 'l39', level: 'C1', category: '语言学讲座', title: 'Vortrag: Sprachwandel und Anglizismen im Deutschen', titleZh: '讲座：语言演变与德语中的英语借词',
      enTitle: 'Lecture: Language Change and Anglicisms in German',
      transcript: 'Die Sorge vor einem „Verfall“ der deutschen Sprache durch englische Einflüsse ist so alt wie die Sprachkritik selbst. Empirisch zeigt sich jedoch ein differenzierteres Bild: Zwar dringen Anglizismen in Werbung, Technik und Jugendsprache rasch ein, doch werden viele nach kurzer Zeit wieder verdrängt oder in Morphologie und Aussprache eingedeutscht. Entscheidend ist, dass Entlehnung ein normales Phänomen jeder lebenden Sprache darstellt – das Deutsche hat über Jahrhunderte aus dem Lateinischen, Französischen und Italienischen geschöpft. Sprachwandel vollzieht sich nicht chaotisch, sondern folgt systematischen Regeln. Aufgabe von Schule und Medien ist es daher weniger, Fremdwörter zu verbieten, als Sprachbewusstsein zu fördern: Wer Register und Stilebenen unterscheiden kann, nutzt Lehnwörter souverän statt unkritisch.',
      zh: '担忧英语影响导致德语“衰败”的论调与语言批评本身一样古老。实证图景更细致：英语借词确实迅速进入广告、科技与青年语言，但很多很快被淘汰或在形态与发音上德语化。关键在于借词是一切活语言的正常现象——德语数百年来从拉丁语、法语、意大利语汲取养分。语言演变并非混乱，而遵循系统规则。学校与媒体的任务不是禁外来词，而是培养语言意识：能区分语域与文体层级的人才能驾驭而非盲从借词。',
      en: 'The worry about a “decline” of German through English influence is as old as language criticism itself. Empirically, however, a more nuanced picture emerges: although Anglicisms enter advertising, technology and youth language rapidly, many are displaced after a short time or assimilated into German morphology and pronunciation. Crucially, borrowing is a normal phenomenon of every living language – German has drawn on Latin, French and Italian for centuries. Language change does not happen chaotically but follows systematic rules. The task of schools and media is therefore less to ban foreign words than to foster language awareness: those who can distinguish registers and stylistic levels use loanwords confidently rather than uncritically.',
      vocab: [
        { de: 'der Anglizismus', zh: '英语借词' },
        { de: 'verdrängen', zh: '排挤/取代' },
        { de: 'eindeutschen', zh: '德语化' },
        { de: 'die Entlehnung', zh: '借用（借词）' },
        { de: 'das Sprachbewusstsein', zh: '语言意识' }
      ],
      audio: 'assets/audio/listening/l39.mp3',
      questions: [
        { q: 'Was zeigt die Empirie zu Anglizismen laut Vortrag?', options: ['Sie verdrängen die deutsche Sprache vollständig.', 'Viele werden später verdrängt oder morphologisch und lautlich eingedeutscht.', 'Sie kommen nur in Fachtexten vor.', 'Sie sind gesetzlich verboten.'], answer: 1, explain: 'viele werden nach kurzer Zeit wieder verdrängt oder in Morphologie und Aussprache eingedeutscht.' },
        { q: 'Was ist Aufgabe von Schule und Medien?', options: ['Fremdwörter komplett zu verbieten', 'Sprachbewusstsein und Registerkompetenz zu fördern', 'Nur noch Altgermanisch zu lehren', 'Werbung auf Englisch zu verbieten'], answer: 1, explain: 'Aufgabe von Schule und Medien ist es daher weniger, Fremdwörter zu verbieten, als Sprachbewusstsein zu fördern.' }
      ]
    },
    {
      id: 'l40', level: 'C1', category: '经济评论', title: 'Kommentar: Resilienz globaler Lieferketten', titleZh: '评论：全球供应链的韧性',
      enTitle: 'Commentary: Resilience of Global Supply Chains',
      transcript: 'Die Pandemie und geopolitische Spannungen haben schonungslos offengelegt, wie verletzlich hochoptimierte Lieferketten sind. Das Leitprinzip der vergangenen Jahrzehnte – Just-in-time, also minimale Lagerhaltung und maximale Spezialisierung – stößt an seine Grenzen. Unternehmen reagieren mit Diversifizierung der Zulieferer, regionalen Zwischenlagern und „Just-in-case“-Strategien. Doch Resilienz ist nicht kostenlos: Höhere Bestände und mehrere Standorte erhöhen die Produktionskosten und belasten die Preise. Eine kluge Politik sollte deshalb nicht pauschal zur Abschottung aufrufen, sondern den Rahmen für Diversifizierung verbessern – durch Handelsabkommen, transparente Ursprungsnachweise und Investitionen in kritische Infrastruktur. Letztlich geht es um eine Abwägung zwischen Effizienz und Sicherheit, die jede Gesellschaft bewusst aushandeln muss.',
      zh: '疫情与地缘紧张无情暴露了高度优化供应链的脆弱。过去数十年的主导原则“准时制”（最低库存、最大专业化）正触及极限。企业以供应商多元化、区域中转仓与“以防万一”策略应对。但韧性并非免费：更高库存与多地布局推高生产成本与价格。明智政策不应笼统呼吁封闭，而应改善多元化框架——通过贸易协定、透明原产地证明和关键基础设施投资。归根结底是在效率与安全之间权衡，每个社会都必须自觉协商。',
      en: 'The pandemic and geopolitical tensions have ruthlessly exposed how vulnerable highly optimised supply chains are. The guiding principle of past decades – just-in-time, meaning minimal inventory and maximum specialisation – is reaching its limits. Companies respond with diversifying suppliers, regional buffer warehouses and just-in-case strategies. Yet resilience is not free: higher stocks and multiple locations raise production costs and weigh on prices. Wise policy should therefore not call blanketly for isolation but improve the framework for diversification – through trade agreements, transparent proofs of origin and investment in critical infrastructure. Ultimately it is a trade-off between efficiency and security that every society must negotiate consciously.',
      vocab: [
        { de: 'die Lieferkette', zh: '供应链' },
        { de: 'schonungslos', zh: '毫不留情地' },
        { de: 'die Diversifizierung', zh: '多元化' },
        { de: 'die Abschottung', zh: '封闭/隔绝' },
        { de: 'abwägen', zh: '权衡' }
      ],
      audio: 'assets/audio/listening/l40.mp3',
      questions: [
        { q: 'Was ist mit „Just-in-time“ gemeint?', options: ['Minimale Lagerhaltung und maximale Spezialisierung', 'Maximale Lagerbestände', 'Nur regionale Produktion', 'Verzicht auf Zulieferer'], answer: 0, explain: 'Just-in-time, also minimale Lagerhaltung und maximale Spezialisierung.' },
        { q: 'Was betont der Autor am Schluss?', options: ['Effizienz ist unwichtig.', 'Es braucht eine bewusste Abwägung zwischen Effizienz und Sicherheit.', 'Abschottung ist die einzige Lösung.', 'Lieferketten sollten ganz abgeschafft werden.'], answer: 1, explain: 'Letztlich geht es um eine Abwägung zwischen Effizienz und Sicherheit, die jede Gesellschaft bewusst aushandeln muss.' }
      ]
    }
  ];

  window.DATA_LISTENING = (window.DATA_LISTENING || []).concat(MORE);
})();
