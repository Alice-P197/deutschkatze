/* ==========================================================================
   More Graded Listening 2 · 20 篇专业听力 (l41–l60)，每级 4 篇，共 60 篇
   ========================================================================== */
(function () {
  const MORE = [
    /* ---------------- A1 ---------------- */
    {
      id: 'l41', level: 'A1', category: '车站问询', title: 'Fahrkarten am Schalter', titleZh: '售票处买票',
      enTitle: 'Buying Tickets at the Counter',
      transcript: 'Guten Tag! Ich möchte eine Fahrkarte nach Köln, bitte. — Einfach oder hin und zurück? — Hin und zurück, bitte. Ich komme am Sonntag zurück. — Das kostet achtzig Euro. Der Zug fährt um zehn Uhr zwanzig von Gleis fünf. — Wie lange dauert die Fahrt? — Etwa eine Stunde. — Danke schön!',
      zh: '您好！我想买一张去科隆的车票。——单程还是往返？——往返，谢谢，我周日回来。——八十欧元。火车十点二十从 5 号站台出发。——车程多久？——大约一小时。——谢谢！',
      en: 'Good day! I’d like a ticket to Cologne, please. — Single or return? — Return, please. I’m coming back on Sunday. — That costs eighty euros. The train leaves at ten twenty from platform five. — How long does the journey take? — About an hour. — Thank you!',
      vocab: [{ de: 'hin und zurück', zh: '往返' }, { de: 'das Gleis', zh: '站台' }, { de: 'dauern', zh: '持续/需要（时间）' }],
      audio: 'assets/audio/listening/l41.mp3',
      questions: [
        { q: 'Was kauft der Reisende?', options: ['Eine einfache Fahrkarte', 'Eine Fahrkarte hin und zurück', 'Eine Fahrradkarte', 'Ein Flugticket'], answer: 1, explain: 'Hin und zurück, bitte.' },
        { q: 'Von welchem Gleis fährt der Zug?', options: ['Gleis 10', 'Gleis 15', 'Gleis 5', 'Gleis 20'], answer: 2, explain: 'Der Zug fährt um zehn Uhr zwanzig von Gleis fünf.' }
      ]
    },
    {
      id: 'l42', level: 'A1', category: '看医生', title: 'Termin beim Arzt', titleZh: '预约看病',
      enTitle: 'Doctor’s Appointment',
      transcript: 'Praxis Dr. Müller, guten Tag! — Guten Tag, ich möchte einen Termin machen. Ich habe Halsschmerzen und Husten. — Wie lange haben Sie die Beschwerden schon? — Seit drei Tagen. — Können Sie morgen um neun Uhr kommen? — Ja, das passt. — Wie heißen Sie, bitte? — Wang Lei. — Danke, bis morgen!',
      zh: '穆勒医生诊所，您好！——您好，我想预约。我喉咙痛和咳嗽。——症状持续多久了？——三天了。——您明天九点能来吗？——可以。——请问姓名？——王磊。——谢谢，明天见！',
      en: 'Dr. Müller’s practice, good day! — Good day, I’d like an appointment. I have a sore throat and a cough. — How long have you had the symptoms? — For three days. — Can you come tomorrow at nine? — Yes, that works. — Your name, please? — Wang Lei. — Thank you, see you tomorrow!',
      vocab: [{ de: 'die Praxis', zh: '诊所' }, { de: 'die Halsschmerzen', zh: '喉咙痛' }, { de: 'die Beschwerden', zh: '不适/症状' }],
      audio: 'assets/audio/listening/l42.mp3',
      questions: [
        { q: 'Welche Beschwerden hat der Patient?', options: ['Bauchschmerzen', 'Halsschmerzen und Husten', 'Beinschmerzen', 'Zahnschmerzen'], answer: 1, explain: 'Ich habe Halsschmerzen und Husten.' },
        { q: 'Wann ist der Termin?', options: ['Heute um drei', 'Morgen um neun', 'Morgen um drei', 'Am Sonntag'], answer: 1, explain: 'Können Sie morgen um neun Uhr kommen?' }
      ]
    },
    {
      id: 'l43', level: 'A1', category: '朋友邀请', title: 'Einladung zum Abendessen', titleZh: '晚餐邀请',
      enTitle: 'Dinner Invitation',
      transcript: 'Hallo Tom, hast du am Samstagabend Zeit? — Ja, warum? — Ich koche ein Abendessen für meine Freunde. Kommst du auch? — Sehr gern! Was gibt es zu essen? — Es gibt Nudeln mit Gemüse und einen Salat. — Soll ich etwas mitbringen? — Bring bitte ein Getränk mit. Wir essen um sieben Uhr bei mir zu Hause. — Super, bis Samstag!',
      zh: '汤姆你好，周六晚上有空吗？——有，怎么了？——我要给朋友们做晚饭，你也来吗？——非常乐意！吃什么？——蔬菜意面加沙拉。——我要带点什么吗？——带瓶饮料吧。七点在我家吃。——太好了，周六见！',
      en: 'Hi Tom, are you free Saturday evening? — Yes, why? — I’m cooking dinner for my friends. Are you coming too? — With pleasure! What’s for dinner? — Pasta with vegetables and a salad. — Should I bring something? — Please bring a drink. We’re eating at seven at my place. — Great, see you Saturday!',
      vocab: [{ de: 'die Einladung', zh: '邀请' }, { de: 'mitbringen', zh: '带来' }, { de: 'das Getränk', zh: '饮料' }],
      audio: 'assets/audio/listening/l43.mp3',
      questions: [
        { q: 'Was soll Tom mitbringen?', options: ['Einen Kuchen', 'Ein Getränk', 'Nudeln', 'Einen Salat'], answer: 1, explain: 'Bring bitte ein Getränk mit.' },
        { q: 'Wann essen sie?', options: ['Um sechs Uhr', 'Um sieben Uhr', 'Um acht Uhr', 'Um neun Uhr'], answer: 1, explain: 'Wir essen um sieben Uhr bei mir zu Hause.' }
      ]
    },
    {
      id: 'l44', level: 'A1', category: '超市广播', title: 'Durchsage im Supermarkt', titleZh: '超市广播通知',
      enTitle: 'Announcement in the Supermarket',
      transcript: 'Liebe Kundinnen und Kunden, heute haben wir ein Angebot: Äpfel kosten nur ein Euro neunzig pro Kilo. Außerdem gibt es frisches Brot aus der Bäckerei. Unser Supermarkt schließt heute um zwanzig Uhr. Bitte beachten Sie, dass wir sonntags geschlossen haben. Wir wünschen Ihnen einen schönen Einkauf!',
      zh: '亲爱的顾客，今天有特价：苹果每公斤仅 1.90 欧元。此外还有面包房新鲜出炉的面包。本超市今天二十点关门，请注意我们周日不营业。祝您购物愉快！',
      en: 'Dear customers, today we have a special offer: apples cost only one euro ninety per kilo. There is also fresh bread from the bakery. Our supermarket closes today at 8 p.m. Please note that we are closed on Sundays. We wish you a pleasant shopping trip!',
      vocab: [{ de: 'das Angebot', zh: '特价/优惠' }, { de: 'das Kilo', zh: '公斤' }, { de: 'geschlossen', zh: '关闭的' }],
      audio: 'assets/audio/listening/l44.mp3',
      questions: [
        { q: 'Was kostet ein Kilo Äpfel heute?', options: ['1,90 Euro', '9,10 Euro', '19 Euro', '1,09 Euro'], answer: 0, explain: 'ein Euro neunzig pro Kilo = 1,90 Euro.' },
        { q: 'Wann schließt der Supermarkt heute?', options: ['Um 18 Uhr', 'Um 20 Uhr', 'Um 22 Uhr', 'Er ist heute geschlossen'], answer: 1, explain: 'Unser Supermarkt schließt heute um zwanzig Uhr.' }
      ]
    },

    /* ---------------- A2 ---------------- */
    {
      id: 'l45', level: 'A2', category: '租房对话', title: 'Telefonat mit dem Vermieter', titleZh: '与房东通电话',
      enTitle: 'Phone Call with the Landlord',
      transcript: 'Guten Tag, hier ist Frau Chen. Ich rufe wegen der Wohnungsanzeige an. — Guten Tag, Frau Chen. Die Wohnung hat zwei Zimmer, eine Küche und ein Bad. Sie ist 62 Quadratmeter groß. — Wie hoch ist die Miete? — 720 Euro kalt plus 130 Euro Nebenkosten. — Ist das Haus ruhig? — Ja, es liegt in einer ruhigen Straße, aber die U-Bahn ist nur fünf Minuten entfernt. — Wann kann ich sie besichtigen? — Am Donnerstag um 17 Uhr. — Das passt gut. Danke!',
      zh: '您好，我是陈女士，打电话咨询租房广告。——您好陈女士。公寓两室一厨一卫，62 平米。——租金多少？——冷租 720 欧加 130 欧杂费。——安静吗？——安静街道，但离地铁只有五分钟。——何时能看房？——周四 17 点。——合适。谢谢！',
      en: 'Good day, this is Ms. Chen. I’m calling about the apartment ad. — Good day, Ms. Chen. The apartment has two rooms, a kitchen and a bathroom. It is 62 square meters. — How much is the rent? — 720 euros cold plus 130 euros utilities. — Is the building quiet? — Yes, it’s on a quiet street, but the subway is only five minutes away. — When can I view it? — Thursday at 5 p.m. — That works well. Thanks!',
      vocab: [{ de: 'die Anzeige', zh: '广告' }, { de: 'die Nebenkosten', zh: '杂费' }, { de: 'besichtigen', zh: '参观/看房' }],
      audio: 'assets/audio/listening/l45.mp3',
      questions: [
        { q: 'Wie hoch ist die Gesamtmiete?', options: ['720 Euro', '130 Euro', '850 Euro', '620 Euro'], answer: 2, explain: '720 + 130 = 850 Euro.' },
        { q: 'Wann ist der Besichtigungstermin?', options: ['Dienstag um 17 Uhr', 'Donnerstag um 17 Uhr', 'Freitag um 7 Uhr', 'Sonntag morgens'], answer: 1, explain: 'Am Donnerstag um 17 Uhr.' }
      ]
    },
    {
      id: 'l46', level: 'A2', category: '旅游咨询', title: 'Im Reisebüro', titleZh: '旅行社咨询',
      enTitle: 'At the Travel Agency',
      transcript: 'Guten Morgen! Wir möchten im August eine Woche ans Meer fahren. — Möchten Sie in Deutschland bleiben oder ins Ausland? — Am liebsten nach Italien. Wir haben zwei Kinder. — Dann empfehle ich ein Familienhotel in Rimini. Es liegt direkt am Strand und hat einen Pool. — Was kostet das? — Fünf Nächte mit Frühstück kosten 980 Euro. — Ist der Flug inklusive? — Nein, die Zugfahrt ist inklusive. Ein Flug kostet extra. — Gibt es einen Rabatt für Kinder? — Ja, Kinder unter zwölf zahlen die Hälfte.',
      zh: '早上好！我们想八月去海边一周。——国内还是国外？——最好去意大利，我们有两个孩子。——那我推荐里米尼的家庭酒店，紧邻海滩有泳池。——多少钱？——五晚含早餐 980 欧。——含机票吗？——不含，含火车票，机票另计。——孩子有折扣吗？——12 岁以下半价。',
      en: 'Good morning! We’d like to go to the seaside for a week in August. — Would you like to stay in Germany or go abroad? — Ideally to Italy. We have two children. — Then I recommend a family hotel in Rimini. It is right on the beach and has a pool. — How much is it? — Five nights with breakfast cost 980 euros. — Is the flight included? — No, the train journey is included. A flight costs extra. — Is there a discount for children? — Yes, children under twelve pay half.',
      vocab: [{ de: 'das Reisebüro', zh: '旅行社' }, { de: 'inklusive', zh: '包含的' }, { de: 'der Rabatt', zh: '折扣' }],
      audio: 'assets/audio/listening/l46.mp3',
      questions: [
        { q: 'Was ist im Preis von 980 Euro enthalten?', options: ['Flug und Hotel', 'Zugfahrt und Frühstück', 'Nur der Pool', 'Nur der Flug'], answer: 1, explain: 'Fünf Nächte mit Frühstück ... die Zugfahrt ist inklusive.' },
        { q: 'Wie viel zahlen Kinder unter zwölf?', options: ['Nichts', 'Die Hälfte', 'Vollpreis', 'Doppelt'], answer: 1, explain: 'Kinder unter zwölf zahlen die Hälfte.' }
      ]
    },
    {
      id: 'l47', level: 'A2', category: '餐厅投诉', title: 'Beschwerde im Restaurant', titleZh: '餐厅投诉',
      enTitle: 'Complaint at the Restaurant',
      transcript: 'Entschuldigung, ich habe eine Frage. — Ja, bitte? — Meine Suppe ist leider kalt. Und das Brot habe ich vor zwanzig Minuten bestellt, aber es ist noch nicht da. — Das tut mir leid. Ich bringe Ihnen sofort eine neue Suppe. — Danke. Außerdem fehlt ein Glas für meinen Freund. — Natürlich, ich hole gleich eins. — Können wir die Rechnung getrennt bekommen? — Ja, gern. Entschuldigen Sie die Unannehmlichkeiten.',
      zh: '打扰一下，我有个问题。——请讲？——我的汤凉了，而且二十分钟前点的面包还没上。——非常抱歉，我马上给您换新汤。——谢谢。另外我朋友少一只杯子。——当然，我马上去拿。——能分开买单吗？——可以。抱歉给您带来不便。',
      en: 'Excuse me, I have a question. — Yes, please? — Unfortunately my soup is cold. And I ordered the bread twenty minutes ago, but it isn’t here yet. — I’m very sorry. I’ll bring you a new soup right away. — Thank you. Besides, my friend is missing a glass. — Of course, I’ll get one right away. — Can we get the bill separately? — Yes, gladly. Please excuse the inconvenience.',
      vocab: [{ de: 'die Beschwerde', zh: '投诉' }, { de: 'getrennt', zh: '分开的' }, { de: 'die Unannehmlichkeiten', zh: '不便' }],
      audio: 'assets/audio/listening/l47.mp3',
      questions: [
        { q: 'Was ist das Problem mit der Suppe?', options: ['Sie ist zu heiß', 'Sie ist kalt', 'Sie fehlt ganz', 'Sie ist zu salzig'], answer: 1, explain: 'Meine Suppe ist leider kalt.' },
        { q: 'Wie möchten die Gäste bezahlen?', options: ['Zusammen', 'Getrennt', 'Mit Gutschein', 'Kostenlos'], answer: 1, explain: 'Können wir die Rechnung getrennt bekommen?' }
      ]
    },
    {
      id: 'l48', level: 'A2', category: '银行开户', title: 'Kontoeröffnung bei der Bank', titleZh: '银行开户',
      enTitle: 'Opening a Bank Account',
      transcript: 'Guten Tag, ich möchte ein Girokonto eröffnen. — Guten Tag. Haben Sie Ihren Pass und Ihre Anmeldebestätigung dabei? — Ja, hier bitte. — Sie bekommen eine EC-Karte und können mit der App online überweisen. — Gibt es Kontogebühren? — Bei regelmäßigem Geldeingang ist das Konto kostenlos. — Wie lange dauert die Eröffnung? — Etwa fünfzehn Minuten. Wir brauchen noch Ihre Unterschrift und eine Telefonnummer.',
      zh: '您好，我想开一个活期账户。——您好，带护照和落户证明了吗？——带了。——您会得到一张 EC 卡，还能用 App 在线转账。——有账户管理费吗？——有固定工资入账则免费。——开户多久？——约十五分钟，还需要签名和电话。',
      en: 'Good day, I’d like to open a checking account. — Good day. Do you have your passport and registration confirmation? — Yes, here you are. — You will get an EC card and can make transfers online via the app. — Are there account fees? — With regular monthly income the account is free. — How long does opening take? — About fifteen minutes. We still need your signature and a phone number.',
      vocab: [{ de: 'eröffnen', zh: '开立' }, { de: 'überweisen', zh: '转账' }, { de: 'die Kontogebühren', zh: '账户费用' }],
      audio: 'assets/audio/listening/l48.mp3',
      questions: [
        { q: 'Unter welcher Bedingung ist das Konto kostenlos?', options: ['Bei regelmäßigem Geldeingang', 'Wenn man eine Kreditkarte kauft', 'Nur für Studenten', 'Nie'], answer: 0, explain: 'Bei regelmäßigem Geldeingang ist das Konto kostenlos.' },
        { q: 'Was braucht die Bank noch?', options: ['Ein Foto', 'Unterschrift und Telefonnummer', 'Ein Auto', 'Eine Wohnung'], answer: 1, explain: 'Wir brauchen noch Ihre Unterschrift und eine Telefonnummer.' }
      ]
    },

    /* ---------------- B1 ---------------- */
    {
      id: 'l49', level: 'B1', category: '职业培训讲座', title: 'Vortrag: Berufliche Weiterbildung im Betrieb', titleZh: '讲座：企业内职业进修',
      enTitle: 'Lecture: Continuing Education at the Workplace',
      transcript: 'Immer mehr Unternehmen erkennen, dass lebenslanges Lernen zum Wettbewerbsfaktor wird. In unserem Betrieb bieten wir jedes Jahr interne Schulungen zu digitalen Werkzeugen, Kommunikation und Projektmanagement an. Die Teilnahme ist freiwillig, erfolgt aber während der Arbeitszeit. Führungskräfte vereinbaren mit jedem Mitarbeiter einmal jährlich ein Entwicklungsgespräch. Dabei werden Kompetenzen, Ziele und mögliche Weiterbildungen besprochen. Beschäftigte, die sich aktiv beteiligen, können sich intern auf neue Stellen bewerben. Besonders erfolgreich ist das Konzept „Peer-Learning“: Erfahrene Kollegen geben ihr Wissen in kurzen Workshops an jüngere Kollegen weiter.',
      zh: '越来越多企业认识到终身学习成为竞争要素。我们企业每年提供数字化工具、沟通与项目管理内部培训，自愿参加但在工作时间进行。管理层每年与员工进行一次发展面谈，讨论能力、目标和进修可能。积极参与者可内部申请新岗位。“同伴学习”尤为成功：资深同事在简短工作坊中向年轻同事传授知识。',
      en: 'More and more companies recognise that lifelong learning is becoming a competitive factor. At our company we offer annual internal training on digital tools, communication and project management. Participation is voluntary but takes place during working hours. Managers hold an annual development meeting with each employee to discuss skills, goals and possible further training. Employees who participate actively can apply internally for new positions. The “peer learning” concept is especially successful: experienced colleagues pass on their knowledge to younger colleagues in short workshops.',
      vocab: [{ de: 'die Weiterbildung', zh: '继续教育/进修' }, { de: 'die Schulung', zh: '培训' }, { de: 'das Entwicklungsgespräch', zh: '发展面谈' }, { de: 'weitergeben', zh: '传授' }],
      audio: 'assets/audio/listening/l49.mp3',
      questions: [
        { q: 'Was ist das Besondere an den Schulungen im Betrieb?', options: ['Sie sind Pflicht und kosten Geld', 'Sie sind freiwillig und finden während der Arbeitszeit statt', 'Sie finden nur am Wochenende statt', 'Sie sind nur für Führungskräfte'], answer: 1, explain: 'Die Teilnahme ist freiwillig, erfolgt aber während der Arbeitszeit.' },
        { q: 'Was bedeutet „Peer-Learning“?', options: ['Lernen mit dem Computer', 'Erfahrene Kollegen geben Wissen an jüngere Kollegen weiter', 'Lernen im Ausland', 'Prüfungen am Ende des Jahres'], answer: 1, explain: 'Erfahrene Kollegen geben ihr Wissen in kurzen Workshops an jüngere Kollegen weiter.' }
      ]
    },
    {
      id: 'l50', level: 'B1', category: '电台访谈', title: 'Radiointerview: Stadtbäume gegen Hitze', titleZh: '电台访谈：用行道树抗热',
      enTitle: 'Radio Interview: Urban Trees Against Heat',
      transcript: 'Frau Neumann, warum sind Bäume in der Stadt so wichtig? — Bäume kühlen die Luft durch Verdunstung, spenden Schatten und filtern Feinstaub. In dichten Wohnvierteln können sie die Temperaturen im Sommer um mehrere Grad senken. — Viele Straßenbäume leiden aber unter Trockenheit. — Genau. Wir pflanzen deshalb klimaangepasste Arten wie Zerreiche oder Hopfenbuche und verbessern die Bewässerung mit unterirdischen Speichern. — Was können Bürger tun? — Baumpatenschaften übernehmen: den Baum in der Nachbarschaft im Sommer gießen und auf Schäden melden. Das hilft enorm.',
      zh: '诺伊曼女士，为什么城市树木如此重要？——树木通过蒸腾降温、遮阴并过滤细颗粒物，在密集住宅区夏天可降温好几度。——但许多行道树受旱。——正是。因此我们种植适应气候的树种如土耳其栎或啤酒花鹅耳枥，并用地下蓄水改善灌溉。——市民能做什么？——认养树木：夏天给社区树浇水、上报损伤，帮助很大。',
      en: 'Ms. Neumann, why are trees so important in the city? — Trees cool the air through evaporation, provide shade and filter fine dust. In dense residential areas they can lower summer temperatures by several degrees. — But many street trees suffer from drought. — Exactly. So we plant climate-adapted species like Turkish oak or hop hornbeam and improve irrigation with underground reservoirs. — What can citizens do? — Adopt a tree: water the one in your neighbourhood in summer and report damage. That helps enormously.',
      vocab: [{ de: 'die Verdunstung', zh: '蒸发/蒸腾' }, { de: 'der Feinstaub', zh: '细颗粒物' }, { de: 'die Trockenheit', zh: '干旱' }, { de: 'die Patenschaft', zh: '认养/结对' }],
      audio: 'assets/audio/listening/l50.mp3',
      questions: [
        { q: 'Wie senken Bäume die Temperatur in der Stadt?', options: ['Durch Verdunstung, Schatten und Feinstaubfilterung', 'Durch Stromerzeugung', 'Durch Verbrennung von Laub', 'Durch mehr Autos'], answer: 0, explain: 'Bäume kühlen die Luft durch Verdunstung, spenden Schatten und filtern Feinstaub.' },
        { q: 'Was können Bürger konkret tun?', options: ['Bäume fällen', 'Baumpatenschaften übernehmen und im Sommer gießen', 'Nur Beschwerdebriefe schreiben', 'Mehr Parkplätze bauen'], answer: 1, explain: 'Baumpatenschaften übernehmen: den Baum ... im Sommer gießen und auf Schäden melden.' }
      ]
    },

    /* ---------------- B2 ---------------- */
    {
      id: 'l51', level: 'B2', category: '大学讲座', title: 'Vorlesung: Digitalisierung in der Hochschullehre', titleZh: '讲座：高校教学的数字化',
      enTitle: 'Lecture: Digitalization in University Teaching',
      transcript: 'Die Digitalisierung verändert nicht nur die Wirtschaft, sondern auch die Hochschule. Blended-Learning-Konzepte verbinden Präsenzveranstaltungen mit Online-Modulen. Das ermöglicht Studierenden ein flexibleres Tempo, erfordert aber ein hohes Maß an Selbstorganisation. Kritisch diskutiert werden die soziale Isolation und die Qualität automatischer Rückmeldungen. Didaktisch entscheidend ist, digitale Werkzeuge nicht als Ersatz, sondern als Ergänzung zu nutzen: etwa durch kollaborative Dokumente, formative Tests und anonyme Abstimmungen. Die Prüfungsformen müssen dazu passen; reine Wissensabfragen verlieren an Aussagekraft, wenn Informationen überall verfügbar sind.',
      zh: '数字化不仅改变经济，也改变大学。混合式学习把面授与在线模块结合，让学生节奏更灵活，但也要求高度自律。批判讨论集中在社交隔离和自动反馈的质量。教学上关键在于把数字工具当补充而非替代：如协作文档、形成性测验与匿名投票。考试形式也须配套；信息随处可得时，纯知识复述失去区分度。',
      en: 'Digitalization is changing not only the economy but also higher education. Blended-learning concepts combine face-to-face classes with online modules. This allows students a more flexible pace but requires a high degree of self-organization. Social isolation and the quality of automated feedback are critically discussed. Didactically decisive is to use digital tools not as a replacement but as a supplement: collaborative documents, formative tests and anonymous polls. Examination formats must match; pure recall loses validity when information is available everywhere.',
      vocab: [{ de: 'die Präsenzveranstaltung', zh: '面授课程' }, { de: 'die Selbstorganisation', zh: '自我组织' }, { de: 'formativ', zh: '形成性的' }, { de: 'die Aussagekraft', zh: '说服力/区分度' }],
      audio: 'assets/audio/listening/l51.mp3',
      questions: [
        { q: 'Welche Anforderung stellt Blended Learning an Studierende?', options: ['Mehr Präsenzpflicht', 'Ein hohes Maß an Selbstorganisation', 'Verzicht auf digitale Medien', 'Weniger Prüfungen'], answer: 1, explain: 'erfordert aber ein hohes Maß an Selbstorganisation.' },
        { q: 'Wie sollten digitale Werkzeuge laut Vortrag eingesetzt werden?', options: ['Als Ersatz für Präsenzlehre', 'Als Ergänzung zu Präsenz und Didaktik', 'Nur in der Verwaltung', 'Gar nicht'], answer: 1, explain: 'digitale Werkzeuge nicht als Ersatz, sondern als Ergänzung zu nutzen.' }
      ]
    },
    {
      id: 'l52', level: 'B2', category: '新闻评论', title: 'Kommentar: Akzeptanz der Energiewende', titleZh: '评论：能源转型的社会接受度',
      enTitle: 'Commentary: Public Acceptance of the Energy Transition',
      transcript: 'Die Energiewende wird oft auf technische Fragen reduziert: Netze, Speicher, Windräder. Doch sie ist vor allem ein soziales Projekt. Wo neue Stromtrassen geplant werden, entsteht Widerstand, wenn Anwohner nur Belastungen sehen und keinen Nutzen. Gelingt es dagegen, Bürger frühzeitig zu beteiligen – etwa durch finanzielle Beteiligung an Windparks oder lokale Energiegenossenschaften –, steigt die Zustimmung deutlich. Die Politik sollte daher stärker auf Transparenz und faire Lastenverteilung setzen, statt Projekte nur von oben zu verordnen.',
      zh: '能源转型常被简化为技术问题：电网、储能、风车，但它首先是社会工程。规划新输电线路时，若居民只看到负担而无收益就会抵制；反之若让市民早早参与——如入股风电场或本地能源合作社——支持率明显上升。因此政策应更重透明与公平分摊，而非自上而下强行推行。',
      en: 'The energy transition is often reduced to technical issues: grids, storage, wind turbines. But above all it is a social project. Where new power lines are planned, resistance arises when residents see only burdens and no benefits. If citizens are involved early – through financial participation in wind farms or local energy cooperatives – approval rises significantly. Policymakers should therefore rely more on transparency and fair burden-sharing instead of imposing projects from above.',
      vocab: [{ de: 'die Stromtrasse', zh: '输电线路' }, { de: 'der Widerstand', zh: '抵抗/反对' }, { de: 'die Genossenschaft', zh: '合作社' }, { de: 'verordnen', zh: '强行规定' }],
      audio: 'assets/audio/listening/l52.mp3',
      questions: [
        { q: 'Wann entsteht laut Text Widerstand gegen Stromtrassen?', options: ['Wenn Anwohner nur Belastungen sehen und keinen Nutzen', 'Wenn die Netze zu stabil sind', 'Wenn alle Bürger beteiligt sind', 'Wenn Energie zu günstig ist'], answer: 0, explain: 'entsteht Widerstand, wenn Anwohner nur Belastungen sehen und keinen Nutzen.' },
        { q: 'Was erhöht die Zustimmung?', options: ['Geheime Planung', 'Frühzeitige Beteiligung und finanzielle Teilhabe', 'Höhere Strompreise allein', 'Verzicht auf Windräder'], answer: 1, explain: 'Bürger frühzeitig zu beteiligen ... finanzielle Beteiligung an Windparks ... steigt die Zustimmung deutlich.' }
      ]
    },
    {
      id: 'l53', level: 'B2', category: '播客职场', title: 'Podcast: Sinn und Burnout im Beruf', titleZh: '播客：职业意义与倦怠',
      enTitle: 'Podcast: Purpose and Burnout at Work',
      transcript: 'Viele Beschäftigte leiden unter Erschöpfung, obwohl sie ihre Arbeit grundsätzlich mögen. Forscher unterscheiden zwischen Stress, der kurzfristig aktiviert, und chronischer Überlastung, die zu Burnout führt. Besonders gefährdet sind Berufe mit hoher emotionaler Belastung und geringem Handlungsspielraum. Schutzfaktoren sind klare Grenzen zwischen Arbeit und Freizeit, unterstützende Führung und die Möglichkeit, eigene Aufgaben mitzugestalten. Ein sinnstiftendes Element ist außerdem Wertschätzung: Wer merkt, dass die eigene Arbeit gebraucht wird, hält Belastungen besser aus.',
      zh: '许多员工尽管基本喜欢自己的工作却仍感到疲惫。研究者区分短期激发活力的压力与导致倦怠的长期过载。高风险职业是情绪负荷高而自主空间小的工作。保护因素包括清晰的工作与休息界限、支持性的领导和参与设计自身任务的可能。另一个赋予意义的因素是认可：感到自己的工作被需要的人更能承受压力。',
      en: 'Many employees suffer from exhaustion even though they basically like their work. Researchers distinguish between stress that activates in the short term and chronic overload that leads to burnout. Jobs with high emotional strain and little scope for action are especially at risk. Protective factors are clear boundaries between work and leisure, supportive leadership and the chance to help shape one’s own tasks. Recognition is another meaningful element: those who feel their work is needed withstand pressure better.',
      vocab: [{ de: 'die Erschöpfung', zh: '精疲力竭' }, { de: 'der Handlungsspielraum', zh: '自主行动空间' }, { de: 'der Schutzfaktor', zh: '保护因素' }, { de: 'die Wertschätzung', zh: '认可/尊重' }],
      audio: 'assets/audio/listening/l53.mp3',
      questions: [
        { q: 'Welche Berufe sind besonders Burnout-gefährdet?', options: ['Berufe mit hoher emotionaler Belastung und geringem Spielraum', 'Berufe mit viel Freizeit', 'Berufe ohne Kundenkontakt', 'Nur Manager'], answer: 0, explain: 'Besonders gefährdet sind Berufe mit hoher emotionaler Belastung und geringem Handlungsspielraum.' },
        { q: 'Welche Schutzfaktoren werden genannt?', options: ['Nur höhere Gehälter', 'Klare Grenzen, unterstützende Führung, Mitgestaltung und Wertschätzung', 'Mehr Überstunden', 'Ständige Erreichbarkeit'], answer: 1, explain: 'klare Grenzen ... unterstützende Führung ... eigene Aufgaben mitzugestalten ... Wertschätzung.' }
      ]
    },
    {
      id: 'l54', level: 'B2', category: '访谈城市', title: 'Interview: Schwimmende Architektur und Klimaanpassung', titleZh: '访谈：漂浮建筑与气候适应',
      enTitle: 'Interview: Floating Architecture and Climate Adaptation',
      transcript: 'Herr Professor Brandt, was können schwimmende Häuser gegen Hochwasser leisten? — Sie sind keine Lösung für alle, aber für Flussufer und Überschwemmungsgebiete eine sinnvolle Option. Häuser auf Pontons steigen mit dem Wasserstand und bleiben bewohnbar, während feste Bauten überflutet werden. — Was sind die größten Hürden? — Baurecht, Versicherungen und Kosten. Außerdem muss die Infrastruktur – Strom, Wasser, Abwasser – flexibel mitwachsen. — Wie sieht die Zukunft aus? — Wir werden beides brauchen: Schutz durch Deiche und Rückhaltebecken sowie angepasste Bauweisen. Klimaanpassung ist ein Mix aus Technik, Raumplanung und sozialer Vorsorge.',
      zh: '布兰特教授，漂浮房屋能怎样应对洪水？——它不是万能方案，但对河岸和洪泛区是合理选项：浮筒上的房屋随水位上升仍可居住，固定建筑却会被淹。——最大障碍？——建筑法规、保险和成本，基础设施（电、水、污水）也须灵活同步。——未来？——两者都需要：堤坝蓄滞洪区保护加上适应型建造。气候适应是技术、空间规划和社会预防的混合。',
      en: 'Professor Brandt, what can floating houses do against flooding? — They are not a solution for everything, but for riverbanks and floodplains a sensible option. Houses on pontoons rise with the water level and remain habitable while fixed buildings are flooded. — What are the biggest hurdles? — Building law, insurance and costs. Infrastructure – electricity, water, sewage – must also grow flexibly. — What does the future look like? — We will need both: protection through dikes and retention basins as well as adapted construction. Climate adaptation is a mix of technology, spatial planning and social precaution.',
      vocab: [{ de: 'das Hochwasser', zh: '洪水' }, { de: 'der Ponton', zh: '浮筒' }, { de: 'die Hürde', zh: '障碍' }, { de: 'der Deich', zh: '堤坝' }],
      audio: 'assets/audio/listening/l54.mp3',
      questions: [
        { q: 'Wie funktionieren schwimmende Häuser?', options: ['Sie stehen auf Stelzen', 'Sie steigen auf Pontons mit dem Wasserstand', 'Sie werden bei Hochwasser evakuiert', 'Sie sind aus Beton'], answer: 1, explain: 'Häuser auf Pontons steigen mit dem Wasserstand und bleiben bewohnbar.' },
        { q: 'Was nennt der Professor als größte Hürden?', options: ['Baurecht, Versicherungen, Kosten und flexible Infrastruktur', 'Fehlende Materialien', 'Zu wenig Flüsse', 'Mangel an Architekten'], answer: 0, explain: 'Baurecht, Versicherungen und Kosten ... Infrastruktur flexibel mitwachsen.' }
      ]
    },

    /* ---------------- C1 ---------------- */
    {
      id: 'l55', level: 'C1', category: '认知科学讲座', title: 'Vorlesung: Embodied Cognition und Sprachverstehen', titleZh: '讲座：具身认知与语言理解',
      enTitle: 'Lecture: Embodied Cognition and Language Comprehension',
      transcript: 'Die traditionelle Sprachphilosophie behandelt Bedeutung als abstrakte Zuordnung zwischen Zeichen und Welt. Die Embodied-Cognition-Forschung stellt diese Sicht infrage: Sprachverstehen sei untrennbar mit sensomotorischen Simulationen verbunden. Wer den Satz „Er griff nach der Tasse“ liest, aktiviert motorische Areale, die auch bei tatsächlichem Greifen beteiligt sind. Experimente zeigen, dass Satzverständnis schneller erfolgt, wenn die beschriebene Bewegung mit einer eigenen Handlung übereinstimmt. Daraus folgt jedoch nicht, dass Bedeutung einfach mit Körperschema identisch ist; vielmehr wirken sprachliche Konventionen und Kontext als Filter. Für die Sprachdidaktik ergeben sich interessante Konsequenzen: Bewegung, Gestik und konkrete Handlungssituationen können das Behalten neuer Ausdrücke fördern.',
      zh: '传统语言哲学把意义视为符号与世界之间的抽象对应。具身认知研究质疑这一看法：语言理解与感觉运动模拟不可分割。读到“他伸手拿杯子”会激活实际抓握时也参与的脑区；实验显示当描述动作与自身动作一致时理解更快。但这不意味着意义等同于身体图式，语言惯例与语境充当过滤器。对语言教学而言，动作、手势和具体行动情境能促进新表达的保持。',
      en: 'Traditional philosophy of language treats meaning as an abstract mapping between signs and the world. Embodied-cognition research challenges this view: language comprehension is inseparable from sensorimotor simulation. Reading “He reached for the cup” activates motor areas also involved in actual grasping. Experiments show comprehension is faster when a described movement matches one’s own action. However, this does not mean meaning is identical with body schema; linguistic conventions and context act as filters. For language teaching, movement, gesture and concrete action situations can help retain new expressions.',
      vocab: [{ de: 'die Zuordnung', zh: '对应/归属' }, { de: 'infrage stellen', zh: '质疑' }, { de: 'sensomotorisch', zh: '感觉运动的' }, { de: 'das Körperschema', zh: '身体图式' }, { de: 'die Konvention', zh: '惯例' }],
      audio: 'assets/audio/listening/l55.mp3',
      questions: [
        { q: 'Was behauptet die Embodied-Cognition-Forschung?', options: ['Sprache ist rein abstrakt', 'Sprachverstehen ist mit sensomotorischen Simulationen verbunden', 'Nur Kinder verstehen Sprache', 'Bedeutung ist reine Konvention'], answer: 1, explain: 'Sprachverstehen sei untrennbar mit sensomotorischen Simulationen verbunden.' },
        { q: 'Welche Konsequenz für den Sprachunterricht wird angedeutet?', options: ['Nur Vokabellisten lernen', 'Bewegung, Gestik und konkrete Handlungssituationen können das Behalten fördern', 'Verbot von Gestik', 'Nur schriftlicher Unterricht'], answer: 1, explain: 'Bewegung, Gestik und konkrete Handlungssituationen können das Behalten neuer Ausdrücke fördern.' }
      ]
    },
    {
      id: 'l56', level: 'C1', category: '哲学讲座', title: 'Vorlesung: Verantwortung bei autonomen Systemen', titleZh: '讲座：自主系统时代的责任',
      enTitle: 'Lecture: Responsibility for Autonomous Systems',
      transcript: 'Autonome Systeme werfen die Frage auf, wem Fehlverhalten zugerechnet werden kann, wenn Entscheidungen algorithmisch getroffen werden. Die klassische Ethik setzt intentionale Akteure voraus. Bei verteilten Systemen entsteht ein Verantwortungsvakuum: Entwickler, Betreiber und Nutzer verweisen aufeinander. Ansätze wie „Responsible by Design“ versuchen, Risiken bereits in der Entwicklung zu minimieren, etwa durch Protokollierung und Prüfpflichten. Zugleich bleibt demokratische Kontrolle unverzichtbar: Ohne nachvollziehbare Entscheidungswege und unabhängige Institutionen lässt sich Rechenschaft nicht einfordern. Eine Ethik der Technik muss daher individuelles Urteilsvermögen mit strukturellen Vorkehrungen verbinden.',
      zh: '自主系统提出：当决策由算法作出时，错误可归责于谁？经典伦理预设有意向的行为者。在分布式系统中出现责任真空：开发者、运营者与使用者相互推诿。“设计即负责”试图在开发阶段最小化风险，如日志记录与审查义务。同时民主控制不可或缺：没有可理解的决策路径与独立机构，问责就无从谈起。技术伦理须把个体判断力与制度性保障结合。',
      en: 'Autonomous systems raise the question of who can be held accountable for misconduct when decisions are made algorithmically. Classical ethics presupposes intentional actors. In distributed systems a responsibility vacuum arises: developers, operators and users point to one another. Approaches like “Responsible by Design” try to minimise risks already in development, through logging and audit duties. At the same time democratic oversight remains indispensable: without traceable decision paths and independent institutions, accountability cannot be demanded. An ethics of technology must combine individual judgment with structural safeguards.',
      vocab: [{ de: 'zurechnen', zh: '归责于' }, { de: 'das Verantwortungsvakuum', zh: '责任真空' }, { de: 'die Protokollierung', zh: '记录/日志' }, { de: 'die Rechenschaft', zh: '问责' }],
      audio: 'assets/audio/listening/l56.mp3',
      questions: [
        { q: 'Wie entsteht das Verantwortungsvakuum?', options: ['Weil niemand Technik nutzt', 'Weil Entwickler, Betreiber und Nutzer aufeinander verweisen', 'Weil alles gesetzlich geregelt ist', 'Weil Algorithmen immer recht haben'], answer: 1, explain: 'Entwickler, Betreiber und Nutzer verweisen aufeinander.' },
        { q: 'Was verbindet eine Ethik der Technik laut Schluss?', options: ['Nur Verbote', 'Individuelles Urteilsvermögen und strukturelle Vorkehrungen', 'Nur Gewinnmaximierung', 'Reine Selbstregulierung'], answer: 1, explain: 'individuelles Urteilsvermögen mit strukturellen Vorkehrungen verbinden.' }
      ]
    },
    {
      id: 'l57', level: 'C1', category: '经济评论', title: 'Kommentar: Globale Lieferketten und strategische Autonomie', titleZh: '评论：全球供应链与战略自主',
      enTitle: 'Commentary: Global Supply Chains and Strategic Autonomy',
      transcript: 'Die Corona-Pandemie und geopolitische Konflikte haben die Verletzlichkeit globaler Lieferketten offengelegt. Politiker fordern daher „strategische Autonomie“ für kritische Güter. Das ist plausibel, wo Abhängigkeiten einseitig sind. Doch Autarkie ist keine realistische Antwort: Kein Land kann alle Vorprodukte wettbewerbsfähig herstellen. Sinnvoller sind Diversifizierung, Lagerhaltung für Engpässe und internationale Partnerschaften. Protektionismus würde Wohlstandsverluste erzeugen. Entscheidend ist eine Abwägung zwischen Effizienz und Resilienz, die sektorspezifisch erfolgen muss.',
      zh: '疫情与地缘冲突暴露了全球供应链脆弱性，政界因此要求关键物资“战略自主”。在依赖单向的领域这合理，但自给自足并非现实答案：没有国家能竞争性地生产所有中间品。更合理的是多元化、瓶颈库存与国际合作；保护主义会造成福利损失。关键是在效率与韧性间权衡，且必须按行业分别处理。',
      en: 'The pandemic and geopolitical conflicts have exposed the vulnerability of global supply chains. Politicians therefore demand “strategic autonomy” for critical goods. This is plausible where dependencies are one-sided. But autarky is not a realistic answer: no country can produce all inputs competitively. Diversification, buffer stocks and international partnerships are more sensible. Protectionism would generate welfare losses. The key is a sector-specific trade-off between efficiency and resilience.',
      vocab: [{ de: 'die Verletzlichkeit', zh: '脆弱性' }, { de: 'die Autarkie', zh: '自给自足' }, { de: 'der Engpass', zh: '瓶颈' }, { de: 'die Abwägung', zh: '权衡' }],
      audio: 'assets/audio/listening/l57.mp3',
      questions: [
        { q: 'Was hält der Autor von Autarkie?', options: ['Sie ist die beste Lösung', 'Sie ist keine realistische Antwort', 'Sie ist gesetzlich verboten', 'Sie kostet nichts'], answer: 1, explain: 'Doch Autarkie ist keine realistische Antwort.' },
        { q: 'Was schlägt der Autor vor?', options: ['Protektionismus', 'Diversifizierung, Lagerhaltung und Partnerschaften', 'Verzicht auf Handel', 'Nur nationale Produktion'], answer: 1, explain: 'Sinnvoller sind Diversifizierung, Lagerhaltung für Engpässe und internationale Partnerschaften.' }
      ]
    },
    {
      id: 'l58', level: 'C1', category: '文化讲座', title: 'Vorlesung: Erinnerungskultur im Wandel', titleZh: '讲座：变迁中的记忆文化',
      enTitle: 'Lecture: Changing Cultures of Remembrance',
      transcript: 'Mit dem Ende der Zeitzeugenschaft stellt sich die Frage, wie historische Erfahrung weitergegeben werden kann, wenn keine direkten Zeugen mehr sprechen. Digitale Archive, Oral-History-Projekte und literarische Texte gewinnen daher an Bedeutung. Entscheidend ist, Erinnerung nicht als festes Denkmal zu behandeln, sondern als Prozess: Jede Generation stellt neue Fragen an die Vergangenheit. Aufgabe von Bildung ist es, diesem Wandel Raum zu geben und zugleich vor Instrumentalisierung zu schützen.',
      zh: '随着见证者一代逝去，问题在于没有直接见证者时如何传递历史经验。数字档案、口述史项目和文学文本因此愈发重要。关键在于不把记忆当作固定纪念碑，而当作过程：每代人都向过去提出新问题。教育的任务是给这种变迁空间，同时防止被工具化。',
      en: 'With the end of eyewitness testimony, the question arises how historical experience can be passed on when no direct witnesses speak any more. Digital archives, oral-history projects and literary texts are therefore gaining importance. Crucially, remembrance must not be treated as a fixed monument but as a process: each generation asks new questions of the past. The task of education is to give this change room while protecting it from instrumentalization.',
      vocab: [{ de: 'die Zeitzeugenschaft', zh: '见证者身份/亲历见证' }, { de: 'das Oral-History-Projekt', zh: '口述史项目' }, { de: 'die Instrumentalisierung', zh: '工具化' }],
      audio: 'assets/audio/listening/l58.mp3',
      questions: [
        { q: 'Warum gewinnen digitale Archive an Bedeutung?', options: ['Weil es keine Zeitzeugen mehr gibt, die direkt sprechen', 'Weil Bücher verboten sind', 'Weil Geschichte unwichtig wird', 'Weil Museen geschlossen sind'], answer: 0, explain: 'Mit dem Ende der Zeitzeugenschaft ... Digitale Archive ... gewinnen an Bedeutung.' },
        { q: 'Wie sollte Erinnerung laut Vortrag verstanden werden?', options: ['Als festes Denkmal', 'Als Prozess, den jede Generation neu befragt', 'Als reine Unterhaltung', 'Als Privatsache'], answer: 1, explain: 'Erinnerung nicht als festes Denkmal zu behandeln, sondern als Prozess.' }
      ]
    },
    {
      id: 'l59', level: 'C1', category: '语言学讲座', title: 'Vorlesung: Sprachwandel und Standardsprache', titleZh: '讲座：语言演变与标准语',
      enTitle: 'Lecture: Language Change and Standard Language',
      transcript: 'Standardsprache ist kein statisches Gebilde, sondern Ergebnis historischer Konventionen und institutioneller Normierung. Sprachwandel vollzieht sich langsam in Grammatik und Wortschatz, schneller im Stil und in der Umgangssprache. Medien und Schulen stabilisieren die Standardvarietät, während regionale Varietäten und Jugendsprachen Innovationen hervorbringen. Die Klage über „Sprachverfall“ wiederholt sich in jeder Generation und verkennt, dass Wandel nicht gleich Verlust bedeutet. Sprachbewusstsein heißt, Register und Situationen unterscheiden zu können.',
      zh: '标准语并非静态构造，而是历史惯例与制度规范化的产物。语法和词汇演变缓慢，文体和口语更快。媒体与学校稳定标准变体，而地区变体和青年语言带来创新。每代人都重复“语言衰败”的抱怨，却忽视演变不等于损失。语言意识意味着能区分语域与情境。',
      en: 'A standard language is not a static construct but the result of historical conventions and institutional norming. Language change proceeds slowly in grammar and vocabulary, faster in style and colloquial speech. Media and schools stabilise the standard variety, while regional varieties and youth languages produce innovations. Complaints about “language decline” repeat in every generation and misjudge that change is not loss. Language awareness means being able to distinguish registers and situations.',
      vocab: [{ de: 'die Normierung', zh: '规范化' }, { de: 'die Varietät', zh: '变体' }, { de: 'der Sprachverfall', zh: '语言衰败' }, { de: 'das Register', zh: '语域' }],
      audio: 'assets/audio/listening/l59.mp3',
      questions: [
        { q: 'Wo vollzieht sich Sprachwandel laut Vortrag schneller?', options: ['In der Grammatik', 'Im Stil und in der Umgangssprache', 'In Wörterbüchern', 'In Gesetzen'], answer: 1, explain: 'langsam in Grammatik und Wortschatz, schneller im Stil und in der Umgangssprache.' },
        { q: 'Was bedeutet Sprachbewusstsein?', options: ['Alle Fehler zu verbieten', 'Register und Situationen unterscheiden zu können', 'Nur Dialekt zu sprechen', 'Keine Fremdwörter zu nutzen'], answer: 1, explain: 'Sprachbewusstsein heißt, Register und Situationen unterscheiden zu können.' }
      ]
    },
    {
      id: 'l60', level: 'C1', category: '政治评论', title: 'Kommentar: Demokratische Teilhabe in der digitalen Öffentlichkeit', titleZh: '评论：数字公共领域中的民主参与',
      enTitle: 'Commentary: Democratic Participation in the Digital Public Sphere',
      transcript: 'Digitale Plattformen erweitern die Möglichkeit politischer Beteiligung: Petitionen erreichen Millionen, lokale Initiativen organisieren sich online, Bürger können Debatten verfolgen. Zugleich fragmentiert die Öffentlichkeit in Teilöffentlichkeiten, in denen Affekte die Argumente ersetzen. Demokratische Teilhabe braucht daher nicht nur Zugang, sondern auch Qualität: verlässliche Informationen, transparente Verfahren und Räume für Deliberation. Institutionen sollten digitale Beteiligung ernst nehmen und mit Präsenzformaten verbinden. Nur so wird aus Reichweite echte demokratische Substanz.',
      zh: '数字平台拓展了政治参与可能：请愿可触达数百万人，地方倡议在线组织，公民可跟踪辩论。但公共领域同时碎片化为子领域，情绪取代论证。因此民主参与不仅需要入口，更需质量：可靠信息、透明程序与审议空间。机构应认真对待数字参与并与线下形式结合。只有这样，覆盖面才转化为真正的民主实质。',
      en: 'Digital platforms expand possibilities for political participation: petitions reach millions, local initiatives organise online, citizens can follow debates. At the same time the public sphere fragments into sub-publics where affect replaces argument. Democratic participation therefore needs not only access but quality: reliable information, transparent procedures and spaces for deliberation. Institutions should take digital participation seriously and combine it with face-to-face formats. Only then does reach become genuine democratic substance.',
      vocab: [{ de: 'die Petition', zh: '请愿' }, { de: 'fragmentieren', zh: '碎片化' }, { de: 'die Deliberation', zh: '审议' }, { de: 'die Substanz', zh: '实质' }],
      audio: 'assets/audio/listening/l60.mp3',
      questions: [
        { q: 'Welches Problem der digitalen Öffentlichkeit wird genannt?', options: ['Zu wenig Nutzer', 'Fragmentierung und Ersetzen von Argumenten durch Affekte', 'Zu hohe Kosten', 'Verbot von Petitionen'], answer: 1, explain: 'fragmentiert die Öffentlichkeit ... in denen Affekte die Argumente ersetzen.' },
        { q: 'Was braucht demokratische Teilhabe laut Text?', options: ['Nur Zugang', 'Zugang und Qualität: verlässliche Informationen, transparente Verfahren, Deliberationsräume', 'Nur soziale Medien', 'Nur Präsenzformate'], answer: 1, explain: 'Demokratische Teilhabe braucht daher nicht nur Zugang, sondern auch Qualität ...' }
      ]
    }
  ];
  window.DATA_LISTENING = (window.DATA_LISTENING || []).concat(MORE);
})();
