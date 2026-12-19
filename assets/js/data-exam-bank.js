/* ==========================================================================
   Exam Bank · 全真模拟题库素材（A1–C1）
   - 阅读短文、听力题元、语法/词汇辨析、改写排序、写作题与评分要点
   ========================================================================== */
window.EXAM_BANK = {
  writing: {
    A1: [
      {
        title: 'A1 · 短信介绍自己',
        prompt: 'Du schreibst deiner neuen Deutschlehrerin eine kurze E-Mail. Stelle dich vor: Name, Herkunft, Wohnort, Beruf/Studium, Hobbys. (约 30–50 词)',
        minWords: 30,
        model: 'Liebe Frau Weber,\n\nich heiße Liu Jie und komme aus China. Ich wohne jetzt in Hangzhou und arbeite als Ingenieur. In meiner Freizeit lese ich gern Bücher und mache Sport. Ich lerne seit zwei Monaten Deutsch.\n\nViele Grüße\nLiu Jie',
        criteria: ['完整交代姓名、来自哪里、住在哪里', '说明职业/专业与爱好', '动词变位正确（ich wohne / ich komme）', '有称呼与结尾问候']
      },
      {
        title: 'A1 · 邀请朋友过周末',
        prompt: 'Schreibe eine kurze Nachricht an deinen Freund Lukas: Lade ihn am Samstag zum Kaffee oder Mittagessen ein. Nenne Uhrzeit und Ort. (约 30–50 词)',
        minWords: 30,
        model: 'Hallo Lukas,\n\nam Samstag habe ich Zeit. Möchtest du mit mir einen Kaffee trinken? Wir treffen uns um 15 Uhr im Café am Bahnhof. Danach können wir im Park spazieren gehen.\n\nBis bald!\nDein Freund',
        criteria: ['提出明确邀请与时间地点', '使用正确的时间介词（am Samstag, um 15 Uhr）', '疑问句语序正确（Möchtest du...?）', '结束语自然']
      }
    ],
    A2: [
      {
        title: 'A2 · 租房咨询邮件',
        prompt: 'Du hast eine Anzeige für eine Wohnung gelesen. Schreibe eine E-Mail an den Vermieter: Stelle dich vor, stelle 2–3 Fragen (Miete, Nebenkosten, Einzugstermin) und bitte um einen Besichtigungstermin. (约 50–70 词)',
        minWords: 50,
        model: 'Sehr geehrter Herr Müller,\n\nich habe Ihre Anzeige für die Zweizimmerwohnung gelesen und interessiere mich sehr dafür. Ich bin 25 Jahre alt und arbeite als Lehrer in Hangzhou. Könnten Sie mir bitte sagen, wie hoch die Miete und die Nebenkosten sind? Ab wann ist die Wohnung frei? Ich würde die Wohnung gern besichtigen. Wäre ein Termin am Samstag möglich?\n\nMit freundlichen Grüßen\nLiu Jie',
        criteria: ['书信格式（称呼、正文、结尾问候）', '提出至少 2 个具体问题', '使用礼貌或委婉表达（Könnten Sie / Wäre ... möglich）', '语法与格变化基本正确']
      },
      {
        title: 'A2 · 上周经历叙述',
        prompt: 'Erzähle in einer E-Mail an einen Freund, was du letztes Wochenende gemacht hast (Perfekt!). Verwende mindestens 5 个现在完成时动词与 2 个时间/地点表达。(约 50–70 词)',
        minWords: 50,
        model: 'Hallo Anna,\n\nletztes Wochenende war ich in Berlin. Am Samstagmorgen habe ich das Brandenburger Tor besucht und viele Fotos gemacht. Mittags habe ich in einem kleinen Restaurant gegessen. Am Nachmittag bin ich mit der U-Bahn zum Museum gefahren. Am Abend habe ich einen Film gesehen. Es war sehr schön!\n\nLiebe Grüße\nLiu Jie',
        criteria: ['恰当使用现在完成时（haben/sein + Partizip II）', '区分位移动词 sein 与普通动词 haben', '包含时间/地点细节', '表达连贯']
      }
    ],
    B1: [
      {
        title: 'B1 · 居家办公观点信',
        prompt: 'In deiner Firma wird über Homeoffice diskutiert. Schreibe eine Stellungnahme (ca. 80–100 Wörter): Nenne Vorteile, Nachteile und deine eigene Meinung.',
        minWords: 80,
        model: 'Sehr geehrte Damen und Herren,\n\nin den letzten Jahren hat sich das Homeoffice in vielen Unternehmen durchgesetzt. Ein wichtiger Vorteil ist, dass Mitarbeiter den Arbeitsweg sparen und Beruf und Familie flexibler verbinden können. Andererseits fehlt der persönliche Austausch mit den Kollegen, und manche Menschen können zu Hause schlechter abschalten.\n\nMeiner Meinung nach ist ein hybrides Modell am besten: Zwei Tage im Büro und drei Tage zu Hause. So bleiben sowohl Effizienz als auch Teamgeist erhalten.\n\nMit freundlichen Grüßen\nLiu Jie',
        criteria: ['结构清晰（引入—正反论证—个人立场）', '使用连接词（Ein Vorteil ist, dass... / Andererseits / Meiner Meinung nach）', '包含至少 1 个 dass 从句或 weil 从句', '词汇与格变位符合 B1 水平']
      },
      {
        title: 'B1 · 环保与出行建议',
        prompt: 'Schreibe einen Forumsbeitrag zum Thema „Umweltschutz im Alltag“ (ca. 80–100 Wörter). Erkläre, was man tun kann und warum das wichtig ist.',
        minWords: 80,
        model: 'Umweltschutz beginnt meiner Ansicht nach im Alltag. Wir können zum Beispiel häufiger öffentliche Verkehrsmittel oder das Fahrrad benutzen, statt mit dem Auto zu fahren. Dadurch werden weniger Abgase produziert und die Luftqualität verbessert sich.\n\nAußerdem sollte man beim Einkaufen auf Mehrwegverpackungen achten und weniger Lebensmittel wegwerfen. Ich finde, dass jeder Einzelne Verantwortung trägt. Wenn viele Menschen kleine Gewohnheiten ändern, entsteht eine große Wirkung.\n\nZusammenfassend lässt sich sagen, dass Umweltbewusstsein kein Verzicht, sondern eine Investition in die Zukunft ist.',
        criteria: ['提出 2–3 个具体行动', '使用目的/方式连接（dadurch / wenn / statt...zu）', '表达因果关系', '结尾有总结或呼吁']
      }
    ],
    B2: [
      {
        title: 'B2 · 数字化生活议论文',
        prompt: 'Schreibe einen Aufsatz zum Thema „Digitalisierung im Alltag – Chance oder Risiko?“ (约 120–160 词). Struktur: Einleitung, Pro, Contra, Schluss mit eigener Position.',
        minWords: 120,
        model: 'Die Digitalisierung hat unseren Alltag in den vergangenen Jahren grundlegend verändert. Ob Online-Banking, Navigation oder Kommunikation in sozialen Netzwerken – viele Tätigkeiten lassen sich heute bequem per Smartphone erledigen.\n\nAuf der einen Seite bringt dieser Wandel erhebliche Erleichterungen mit sich. Arbeitsprozesse werden effizienter, Informationen sind jederzeit abrufbar und neue Geschäftsmodelle entstehen. Besonders älteren oder körperlich eingeschränkten Menschen ermöglicht die digitale Infrastruktur eine größere Teilhabe.\n\nAuf der anderen Seite dürfen die Risiken nicht übersehen werden. Der zunehmende Datenhunger großer Plattformen gefährdet die Privatsphäre, während Desinformation und Algorithmen gesellschaftliche Polarisierung verstärken können. Zudem droht bei einem ständigen Blick aufs Display der persönliche Kontakt zu verkümmern.\n\nZusammenfassend lässt sich festhalten, dass die Digitalisierung weder pauschal zu begrüßen noch zu verdammen ist. Entscheidend ist ein verantwortungsvoller Umgang mit Medien sowie verbindliche Regeln zum Schutz persönlicher Daten.',
        criteria: ['完整四段结构（引言、支持、反对、结论）', '使用学术名词化与功能动词（grundlegend verändert, mit sich bringen, festhalten）', '逻辑连接丰富（Auf der einen Seite / Auf der anderen Seite / Zusammenfassend）', '包含至少 1 个关系从句、1 个被动替代或虚拟式']
      },
      {
        title: 'B2 · 大城市住房问题分析',
        prompt: 'Schreibe einen Text für eine Zeitschrift über die steigenden Mieten in Großstädten (约 120–160 词). Beschreibe die Ursachen, nenne Folgen und schlage Lösungen vor.',
        minWords: 120,
        model: 'In vielen europäischen Metropolen sind die Mietpreise in den letzten Jahren deutlich schneller gestiegen als die Einkommen der Bevölkerung. Eine zentrale Ursache dafür ist die anhaltende Landflucht: Immer mehr junge Menschen ziehen in Städte, in denen Arbeitsplätze und Hochschulen konzentriert sind, sodass die Nachfrage das Angebot bei Weitem übersteigt.\n\nDie Folgen dieser Entwicklung sind spürbar. Familien und einkommensschwache Haushalte werden aus den Innenstädten verdrängt und müssen weite Wege zur Arbeit in Kauf nehmen. Langfristig kann dies zu einer sozialen Spaltung der Stadtgesellschaft führen.\n\nUm das Problem zu entschärfen, bedarf es eines Bündels von Maßnahmen. Neben dem Ausbau des sozialen Wohnungsbaus sind Investitionen in den öffentlichen Nahverkehr erforderlich, um auch das Umland attraktiver zu machen. Darüber hinaus sollten leer stehende Bürogebäude stärker für Wohnzwecke umgenutzt werden. Nur wenn Bund, Länder und Kommunen gemeinsam handeln, lässt sich bezahlbarer Wohnraum langfristig sichern.',
        criteria: ['区分 Ursachen / Folgen / Lösungen 三段逻辑', '使用高级词汇（verdrängen, in Kauf nehmen, entschärfen, umnutzen）', '包含关系从句、被动替代（lässt sich...）或虚拟结构', '论证充分且有说服力']
      }
    ],
    C1: [
      {
        title: 'C1 · 学术议论文：加速时代的博雅教育',
        prompt: 'Verfassen Sie einen argumentativen Text (ca. 180–250 Wörter) zum Thema: „Sollten Universitäten Bildung stärker an wirtschaftlicher Verwertbarkeit ausrichten?“ Nehmen Sie kritisch Stellung und stützen Sie Ihre Argumente auf Beispiele.',
        minWords: 180,
        model: 'Angesichts knapper öffentlicher Budgets und eines wachsenden Fachkräftemangels wird von Hochschulen zunehmend verlangt, ihre Studiengänge effizient auf die Bedürfnisse des Arbeitsmarktes zuzuschneiden. Eine solche utilitaristische Ausrichtung birgt jedoch die Gefahr, den Kern akademischer Bildung zu verfehlen.\n\nZweifellos ist es legitim, dass Absolventen über praxisnahe Qualifikationen verfügen. Wer etwa Informatik oder Medizin studiert, erwartet zu Recht eine fundierte Berufsvorbereitung. Zudem stärkt die wirtschaftliche Verwertbarkeit die Akzeptanz der Hochschulen in der Gesellschaft.\n\nDennoch greift eine rein ökonomische Betrachtung zu kurz. Bildung erschöpft sich nicht darin, kurzfristig abrufbares Wissen zu vermitteln. Gerade die Geistes- und Sprachwissenschaften schulen die Fähigkeit, komplexe Texte zu durchdringen, unterschiedliche Perspektiven gegeneinander abzuwägen und Widersprüche auszuhalten. In einer zunehmend polarisierten Öffentlichkeit gewinnt diese Urteilskraft sogar an gesellschaftlichem Wert.\n\nEine vorausschauende Bildungspolitik sollte daher auf eine Synthese setzen: Sie muss berufsqualifizierende Kompetenzen mit kritischem Denken und kultureller Reflexion verzahnen. Nur so entstehen Persönlichkeiten, die einer ungewissen Zukunft gewachsen sind.',
        criteria: ['严谨的学术议论文四段结构', '使用高阶功能动词与名词化（in Kauf nehmen, es bedarf, zuzuschneiden, Synthese, verzahnen）', '善用让步与转折（Zweifellos... Dennoch... / Gerade...）', '词汇与句法达到 C1 学术表达水平（180+ 词）']
      },
      {
        title: 'C1 · 图表与数据评论：多语能力',
        prompt: 'Schreiben Sie einen analytischen Kommentar (ca. 180–250 Wörter) darüber, wie Mehrsprachigkeit in Schule und Beruf gefördert werden kann. Argumentieren Sie mit Ursachen, Maßnahmen und möglichen Einwänden.',
        minWords: 180,
        model: 'In einer globalisierten Arbeitswelt gilt Mehrsprachigkeit längst als Schlüsselqualifikation. Dennoch wird sie in manchen Bildungssystemen noch immer als zusätzliche Belastung statt als Bereicherung wahrgenommen. Dabei zeigen neurowissenschaftliche Untersuchungen, dass der regelmäßige Wechsel zwischen Sprachen exekutive Kontrollprozesse trainiert und die Perspektivenvielfalt erweitert.\n\nUm Mehrsprachigkeit nachhaltig zu fördern, bedarf es eines frühzeitigen und kontinuierlichen Ansatzes. Schulen sollten nicht nur Fremdsprachen unterrichten, sondern auch Herkunftssprachen wertschätzen und interkulturelle Projekte in den Fachunterricht integrieren. Entscheidend ist zudem, dass Sprachen nicht gegeneinander ausgespielt werden: Wer seine Muttersprache pflegt, entwickelt erfahrungsgemäß auch in der Zweitsprache größere Sicherheit.\n\nKritiker wenden ein, dass zusätzliche Sprachangebote personelle und finanzielle Ressourcen binden. Diesem Einwand lässt sich entgegenhalten, dass Investitionen in sprachliche Bildung langfristig sowohl die Integration als auch die internationale Wettbewerbsfähigkeit stärken.\n\nVor diesem Hintergrund plädiere ich dafür, Mehrsprachigkeit als Querschnittsaufgabe zu verankern – nicht als Luxus einiger weniger, sondern als Grundlage gesellschaftlicher Verständigung.',
        criteria: ['清晰的问题分析—措施—反驳—立场结构', '包含被动态替代（lässt sich entgegenhalten / wahrgenommen）与虚拟式', '使用高级连接与评论句式（Dennoch / Dabei / Kritiker wenden ein / Vor diesem Hintergrund）', '语言准确流畅，达到 C1 写作要求']
      }
    ]
  },

  /* 扩展精选阅读短文（用于多套模拟卷） */
  extraReading: [
    {
      id: 'er-a1-1', level: 'A1', title: 'Im Supermarkt',
      text: 'Heute geht Tom in den Supermarkt. Er braucht Brot, Milch, Eier und Käse. Das Brot kostet zwei Euro, die Milch kostet ein Euro fünfzig. An der Kasse fragt die Verkäuferin: „Möchten Sie eine Tüte?“ Tom sagt: „Nein, danke. Ich habe meine Tasche dabei.“',
      questions: [
        { q: 'Was kauft Tom im Supermarkt?', options: ['Nur Wasser und Obst.', 'Brot, Milch, Eier und Käse.', 'Kleidung und Schuhe.', 'Ein Buch und einen Stift.'], answer: 1, explain: '原文明确列出：Er braucht Brot, Milch, Eier und Käse.' },
        { q: 'Was sagt Tom an der Kasse?', options: ['Er möchte eine Tüte.', 'Er hat keine Tasche.', 'Er braucht keine Tüte.', 'Er bezahlt mit Karte.'], answer: 2, explain: 'Tom 回答 Nein, danke. Ich habe meine Tasche dabei.' }
      ]
    },
    {
      id: 'er-a1-2', level: 'A1', title: 'Ein Brief von Marie',
      text: 'Hallo Nina,\n\nich bin jetzt in München. Die Stadt ist groß und sehr schön. Am Morgen besuche ich einen Deutschkurs. Der Kurs beginnt um neun Uhr und endet um zwölf Uhr. Nachmittags mache ich Sport oder ich gehe in die Bibliothek. Am Wochenende fahren wir in die Berge.\n\nLiebe Grüße\nMarie',
      questions: [
        { q: 'Wann beginnt der Deutschkurs?', options: ['Um zwölf Uhr.', 'Um neun Uhr.', 'Am Nachmittag.', 'Am Wochenende.'], answer: 1, explain: 'Der Kurs beginnt um neun Uhr.' },
        { q: 'Was macht Marie am Wochenende?', options: ['Sie arbeitet im Büro.', 'Sie bleibt zu Hause.', 'Sie fährt in die Berge.', 'Sie besucht einen Kochkurs.'], answer: 2, explain: 'Am Wochenende fahren wir in die Berge.' }
      ]
    },
    {
      id: 'er-a2-1', level: 'A2', title: 'Wochenmarkt',
      text: 'Seit drei Jahren kauft Familie Klein ihre Lebensmittel samstags auf dem Wochenmarkt. Dort verkaufen Bauern aus der Region frisches Obst, Gemüse und Käse. Zwar ist der Markt etwas teurer als der Supermarkt, aber die Produkte schmecken besser und sind umweltfreundlicher, weil sie nicht weit transportiert werden müssen.',
      questions: [
        { q: 'Warum kauft Familie Klein auf dem Wochenmarkt ein?', options: ['Weil der Markt billiger ist als der Supermarkt.', 'Weil die Produkte frisch, regional und umweltfreundlich sind.', 'Weil der Supermarkt samstags geschlossen ist.', 'Weil sie dort Kleidung kaufen kann.'], answer: 1, explain: '原文指出产品来自当地、口感更好且运输距离短更环保。' },
        { q: 'Was bedeutet „etwas teurer“?', options: ['Deutlich günstiger.', 'Ein bisschen teurer.', 'Genau gleich teuer.', 'Kostenlos.'], answer: 1, explain: 'etwas teurer = 稍微贵一点。' }
      ]
    },
    {
      id: 'er-a2-2', level: 'A2', title: 'Fahrrad statt Auto',
      text: 'In Amsterdam fahren fast alle Menschen mit dem Fahrrad. Die Stadt hat viele sichere Radwege und große Parkplätze für Fahrräder. Herr Janssen wohnt zehn Kilometer von seinem Büro entfernt. Früher ist er mit dem Auto gefahren, aber jetzt fährt er jeden Tag Fahrrad. Er sagt: „Ich bin fitter, spare Geld und stehe morgens nicht im Stau.“',
      questions: [
        { q: 'Wie fährt Herr Janssen heute zur Arbeit?', options: ['Mit dem Auto.', 'Mit dem Bus.', 'Mit dem Fahrrad.', 'Mit der U-Bahn.'], answer: 2, explain: 'Jetzt fährt er jeden Tag Fahrrad.' },
        { q: 'Welchen Vorteil nennt Herr Janssen?', options: ['Er schläft länger.', 'Er ist fitter, spart Geld und hat keinen Stau.', 'Er verdient mehr Geld.', 'Er hat einen kürzeren Arbeitsweg.'], answer: 1, explain: '原文列举：fitter, spare Geld, nicht im Stau.' }
      ]
    },
    {
      id: 'er-a2-3', level: 'A2', title: 'Deutsche Feiertage',
      text: 'In Deutschland gibt es viele Feiertage. Der 3. Oktober ist der Tag der Deutschen Einheit und ein gesetzlicher Feiertag. In Bayern und Baden-Württemberg sind auch religiöse Feiertage wie Fronleichnam oder Allerheiligen frei. Viele Familien nutzen die Feiertage für Ausflüge oder besuchen Verwandte.',
      questions: [
        { q: 'Was ist der 3. Oktober?', options: ['Weihnachten.', 'Der Tag der Deutschen Einheit.', 'Der Tag der Arbeit.', 'Silvester.'], answer: 1, explain: 'Der 3. Oktober ist der Tag der Deutschen Einheit.' },
        { q: 'Was machen viele Familien an Feiertagen?', options: ['Sie arbeiten länger im Büro.', 'Sie machen Ausflüge oder besuchen Verwandte.', 'Sie fahren immer ins Ausland.', 'Sie gehen nur in die Kirche.'], answer: 1, explain: 'nutzen die Feiertage für Ausflüge oder besuchen Verwandte.' }
      ]
    },
    {
      id: 'er-b1-1', level: 'B1', title: 'Freiwilligendienst im Ausland',
      text: 'Immer mehr junge Deutsche entscheiden sich nach der Schule für ein Freiwilliges Soziales Jahr im Ausland. Sie arbeiten zum Beispiel in Schulen, Krankenhäusern oder Umweltprojekten. Obwohl sie meist nur ein kleines Taschengeld erhalten, berichten die meisten Teilnehmer, dass sie in diesem Jahr viel über andere Kulturen, Selbstständigkeit und Verantwortung gelernt haben.',
      questions: [
        { q: 'Was machen viele junge Deutsche nach der Schule?', options: ['Sie beginnen sofort ein Studium ohne Pause.', 'Sie leisten ein Freiwilliges Soziales Jahr im Ausland.', 'Sie arbeiten nur in deutschen Fabriken.', 'Sie machen ein Jahr Urlaub.'], answer: 1, explain: '第一句直接说明：entscheiden sich ... für ein Freiwilliges Soziales Jahr im Ausland.' },
        { q: 'Was lernen die Teilnehmer laut Text?', options: ['Vor allem Programmieren.', 'Nur eine neue Fremdsprache.', 'Umgang mit anderen Kulturen, Selbstständigkeit und Verantwortung.', 'Wie man schnell viel Geld verdient.'], answer: 2, explain: '原文：viel über andere Kulturen, Selbstständigkeit und Verantwortung gelernt.' }
      ]
    },
    {
      id: 'er-b1-2', level: 'B1', title: 'Die Bibliothek der Dinge',
      text: 'In vielen Städten entstehen neue Bibliotheken, in denen man nicht nur Bücher, sondern auch Dinge ausleihen kann: Bohrmaschinen, Kameras, Zelte oder Musikinstrumente. Die Idee ist einfach: Nicht jeder muss einen eigenen Rasenmäher kaufen, der nur zweimal im Jahr benutzt wird. Durch das Teilen sparen die Bewohner Geld und Ressourcen werden geschont.',
      questions: [
        { q: 'Was kann man in einer „Bibliothek der Dinge“ ausleihen?', options: ['Nur Romane.', 'Alltagsgegenstände wie Werkzeuge oder Zelte.', 'Nur DVDs und CDs.', 'Nur Kleidung.'], answer: 1, explain: '第二句列出 Bohrmaschinen, Kameras, Zelte oder Musikinstrumente 等实物。' },
        { q: 'Was ist der Hauptvorteil dieser Idee?', options: ['Man bekommt alles kostenlos geschenkt.', 'Geld und Ressourcen werden gespart.', 'Die Stadt verdient mehr Steuern.', 'Man muss keine Bücher mehr lesen.'], answer: 1, explain: '末句：sparen die Bewohner Geld und Ressourcen werden geschont.' }
      ]
    },
    {
      id: 'er-b2-1', level: 'B2', title: 'Das Prinzip des Bedingungslosen Grundeinkommens',
      text: 'Das Bedingungslose Grundeinkommen (BGE) ist ein Modell, bei dem alle Bürger monatlich einen festen Geldbetrag vom Staat erhalten, unabhängig von Einkommen und Arbeitsbereitschaft. Befürworter versprechen sich davon eine größere Freiheit bei der Berufswahl und mehr Zeit für Pflege, Ehrenamt oder Weiterbildung. Kritiker betonen hingegen, dass das Modell enorm teuer wäre und Fehlanreize schaffen könnte.',
      questions: [
        { q: 'Was ist das Hauptmerkmal des BGE?', options: ['Nur Arbeitslose erhalten Geld.', 'Alle Bürger erhalten monatlich einen festen Betrag ohne Bedingungen.', 'Der Staat bezahlt nur Ausbildungen.', 'Nur Familien mit Kindern bekommen Unterstützung.'], answer: 1, explain: '原文定义：alle Bürger monatlich einen festen Geldbetrag ... unabhängig von Einkommen und Arbeitsbereitschaft.' },
        { q: 'Welche Kritik wird genannt?', options: ['Es sei zu günstig für den Staat.', 'Es könnte enorm teuer sein und Fehlanreize schaffen.', 'Es verbietet das Arbeiten.', 'Es ist nur in kleinen Dörfern möglich.'], answer: 1, explain: 'Kritiker betonen, dass das Modell enorm teuer wäre und Fehlanreize schaffen könnte.' }
      ]
    },
    {
      id: 'er-b2-2', level: 'B2', title: 'Schlaf und Leistungsfähigkeit',
      text: 'Chronischer Schlafmangel ist in modernen Gesellschaften weit verbreitet. Wer dauerhaft weniger als sieben Stunden schläft, beeinträchtigt nicht nur die Konzentration, sondern auch das Immunsystem. Besonders problematisch ist die Nutzung von Bildschirmen kurz vor dem Schlafengehen, da das blaue Licht die Produktion des Schlafhormons Melatonin hemmt. Fachleute empfehlen daher eine feste Schlafenszeit und einen möglichst dunklen, kühlen Raum.',
      questions: [
        { q: 'Warum ist der Bildschirm vor dem Schlafengehen problematisch?', options: ['Weil das Geräusch die Nachbarn stört.', 'Weil blaues Licht die Melatonin-Produktion hemmt.', 'Weil es die Augen dauerhaft schädigt.', 'Weil man dadurch länger arbeitet.'], answer: 1, explain: '原文：blaue Licht die Produktion des Schlafhormons Melatonin hemmt.' },
        { q: 'Was empfehlen Fachleute?', options: ['Mehr Kaffee am Abend.', 'Weniger Sport.', 'Feste Schlafenszeit sowie dunkler und kühler Raum.', 'Nur noch fünf Stunden schlafen.'], answer: 2, explain: '末句：feste Schlafenszeit und einen möglichst dunklen, kühlen Raum.' }
      ]
    },
    {
      id: 'er-c1-1', level: 'C1', title: 'Die Ökonomie der Aufmerksamkeit',
      text: 'In der digitalen Ökonomie ist Aufmerksamkeit zur knappen Ressource schlechthin geworden. Plattformen konkurrieren darum, Nutzer möglichst lange in ihren Anwendungen zu halten, um Werbeeinnahmen zu maximieren. Dies geschieht nicht selten durch gezielt verstärkende Reize und endlose Empfehlungsschleifen. Gesellschaftlich wirft dies die Frage auf, ob Selbstbestimmung zum Privatproblem degradiert wird, während die Verantwortung für die Gestaltung aufmerksamkeitsökonomischer Infrastrukturen beim Individuum abgeladen wird.',
      questions: [
        { q: 'Wodurch versuchen Plattformen Nutzer möglichst lange zu binden?', options: ['Durch teure Abonnements.', 'Durch verstärkende Reize und endlose Empfehlungsschleifen.', 'Durch strengere Datenschutzgesetze.', 'Durch staatliche Werbeverbote.'], answer: 1, explain: '原文：durch gezielt verstärkende Reize und endlose Empfehlungsschleifen.' },
        { q: 'Welche gesellschaftliche Frage wird im Text aufgeworfen?', options: ['Ob Werbung ganz abgeschafft werden sollte.', 'Ob Selbstbestimmung zum Privatproblem wird, während die strukturelle Verantwortung abgewälzt wird.', 'Ob Smartphones zu günstig sind.', 'Ob soziale Netzwerke steuerfrei bleiben.'], answer: 1, explain: '末句指出：ob Selbstbestimmung zum Privatproblem degradiert wird, während die Verantwortung ... beim Individuum abgeladen wird.' }
      ]
    }
  ],

  /* 精选语法、词汇辨析、句型改写题库（按等级） */
  grammar: {
    A1: [
      { q: '___ Frau da ist meine Deutschlehrerin.', options: ['Der', 'Die', 'Das', 'Den'], answer: 1, explain: 'Frau 为阴性名词，第一格定冠词 die。' },
      { q: 'Ich habe ___ Bruder und eine Schwester.', options: ['ein', 'einen', 'eine', 'einem'], answer: 1, explain: 'Bruder 为阳性名词，作 haben 的第四格宾语 → einen Bruder。' },
      { q: 'Wie geht es ___? — Danke, gut!', options: ['du', 'dich', 'dir', 'dein'], answer: 2, explain: 'gehen 搭配第三格：Wie geht es dir?' },
      { q: 'Das ist ___ Buch von Anna.', options: ['ein', 'einer', 'eines', 'eine'], answer: 0, explain: 'Buch 为中性名词 das Buch，第一格不定冠词 ein。' },
      { q: 'Am Sonntag ___ wir Fußball.', options: ['spielt', 'spielen', 'spielst', 'spiele'], answer: 1, explain: '主语 wir 对应动词复数词尾 -en：spielen。' },
      { q: '___ wohnst du? — In Hangzhou.', options: ['Wohin', 'Wo', 'Woher', 'Wer'], answer: 1, explain: '询问静态居住地“在哪里”用 Wo。' },
      { q: 'Ich trinke morgens gern einen Tee, ___ ich mag keinen Kaffee.', options: ['und', 'aber', 'oder', 'denn'], answer: 1, explain: '前后语义转折，用并列连词 aber。' },
      { q: 'Das Fahrrad steht ___ Haus. (das Haus, Dativ)', options: ['vor das', 'vor dem', 'vor den', 'vor die'], answer: 1, explain: 'stehen 是静止状态（Wo?），vor + Dativ，中性 das Haus → vor dem Haus。' },
      { q: 'Wie viele ___ hast du?', options: ['Geschwister', 'Geschwisters', 'Geschwistere', 'Geschwisten'], answer: 0, explain: 'Geschwister 复数不加 -s：Wie viele Geschwister hast du?' },
      { q: 'Ich ___ Student an der Universität.', options: ['bin', 'bist', 'ist', 'sind'], answer: 0, explain: 'ich 对应 sein 变位 bin。' },
      { q: 'Hast du ___ Kugelschreiber?', options: ['ein', 'eine', 'einen', 'einem'], answer: 2, explain: 'Kugelschreiber 为阳性名词，第四格不定冠词 einen。' },
      { q: 'Er arbeitet ___ einer Bank.', options: ['in', 'bei', 'zu', 'nach'], answer: 1, explain: '在某机构/公司工作用 bei + Dativ：bei einer Bank。' },
      { q: 'Die Kinder gehen ___ Schule.', options: ['in die', 'in der', 'zu der', 'nach die'], answer: 0, explain: 'gehen 表移动方向（Wohin?），阴性 die Schule 第四格仍为 die：in die Schule。' },
      { q: 'Meine Schwester ist ___ als ich.', options: ['jung', 'jünger', 'am jüngsten', 'mehr jung'], answer: 1, explain: '有 als 表比较，需用比较级 jünger。' },
      { q: '___ ist das? — Das ist mein Freund Tom.', options: ['Was', 'Wer', 'Wo', 'Wann'], answer: 1, explain: '询问人“这是谁”用 Wer。' },
      { q: 'Ich stehe jeden Tag um sieben Uhr ___.', options: ['auf', 'an', 'aus', 'ein'], answer: 0, explain: '可分动词 aufstehen 在陈述句中分离到句尾：stehe ... auf。' },
      { q: 'Trinken Sie ___ Kaffee mit Zucker?', options: ['gern', 'gut', 'viel', 'mehr'], answer: 0, explain: 'gern 表示“乐意/喜欢做某事”。' },
      { q: 'Die Lampe ist ___ dem Tisch.', options: ['auf', 'in', 'an', 'über'], answer: 0, explain: '放在桌面上用 auf + Dativ：auf dem Tisch。' },
      { q: 'Ich habe heute keine ___.', options: ['Zeit', 'Zeiten', 'Zeite', 'Zeits'], answer: 0, explain: 'die Zeit 是不可数抽象名词，无复数，keine Zeit。' },
      { q: '___ beginnt der Deutschkurs? — Um neun Uhr.', options: ['Wo', 'Wann', 'Wie', 'Warum'], answer: 1, explain: '询问时间用 Wann。' },
      { q: 'Das ist nicht mein Handy, das ist ___ Handy.', options: ['dein', 'deine', 'deinen', 'deinem'], answer: 0, explain: 'Handy 为中性名词，第一格物主冠词词尾为零：dein Handy。' },
      { q: 'Wir fahren ___ die Schweiz. (带冠词国家)', options: ['nach', 'in', 'zu', 'bei'], answer: 1, explain: '带定冠词的国家（die Schweiz, die USA）用 in + A：in die Schweiz。' },
      { q: 'Ich möchte ___ Apfel, bitte.', options: ['ein', 'einen', 'eine', 'das'], answer: 1, explain: 'Apfel 为阳性名词，möchten 后接第四格宾语 → einen Apfel。' },
      { q: 'Wie viel kostet ___ Tasse Kaffee?', options: ['ein', 'eine', 'einen', 'einer'], answer: 1, explain: 'Tasse 为阴性名词，第一格 eine Tasse。' }
    ],
    A2: [
      { q: 'Gestern ___ ich im Kino einen tollen Film.', options: ['sehe', 'sah', 'gesehen', 'sieht'], answer: 1, explain: '口语与书面叙事过去时：sehen 的 Präteritum 为 sah。' },
      { q: 'Wir ___ letzten Sommer nach Spanien geflogen.', options: ['haben', 'sind', 'waren', 'wurden'], answer: 1, explain: '位移动词 fliegen 的完成时用 sein（sind geflogen）。' },
      { q: 'Ich ___ mich für deutsche Geschichte.', options: ['interessiere', 'interessiert', 'interesse', 'interessieren'], answer: 0, explain: 'sich interessieren für，ich 变位为 interessiere mich。' },
      { q: 'Kannst du ___ Freund bitte helfen?', options: ['der', 'den', 'dem', 'des'], answer: 2, explain: 'helfen 支配第三格，阳性 Freund → dem Freund。' },
      { q: '___ drei Jahren lerne ich Deutsch.', options: ['Vor', 'Seit', 'Für', 'In'], answer: 1, explain: '从过去持续到现在用 seit + Dativ：Seit drei Jahren。' },
      { q: 'Ich bleibe zu Hause, ___ ich starke Kopfschmerzen habe.', options: ['denn', 'weil', 'deshalb', 'aber'], answer: 1, explain: '从句变位动词 habe 在句尾，需用从属连词 weil。' },
      { q: 'Das ist der Mann, ___ ich gestern getroffen habe.', options: ['der', 'den', 'dem', 'dessen'], answer: 1, explain: '先行词 Mann 阳性，在从句中作 treffen 的第四格宾语 → den。' },
      { q: 'Die Wohnung, in ___ wir wohnen, ist sehr hell.', options: ['die', 'der', 'dem', 'den'], answer: 1, explain: 'in + Dativ 表位置，阴性 die Wohnung 第三格关系代词为 der。' },
      { q: 'Ich freue mich schon ___ die Sommerferien.', options: ['über', 'auf', 'an', 'für'], answer: 1, explain: 'sich freuen auf + A 表示期待未来发生的事。' },
      { q: '___ hängt deine Entscheidung ab?', options: ['Von wem', 'Wovon', 'Woran', 'Womit'], answer: 1, explain: 'abhängen von + D 对事物提问用 Wovon。' },
      { q: 'Mein Bruder ist zwei Jahre ___ als ich.', options: ['groß', 'größer', 'am größten', 'mehr groß'], answer: 1, explain: 'als 前用比较级 größer。' },
      { q: 'Wenn das Wetter morgen schön ___, gehen wir wandern.', options: ['ist', 'wird', 'war', 'sei'], answer: 0, explain: 'wenn 条件从句尾位动词随 es/das Wetter 变位为 ist。' },
      { q: 'Hast du ___ Brötchen schon aufgegessen?', options: ['die', 'das', 'der', 'den'], answer: 1, explain: 'Brötchen 是中性名词 das Brötchen，第四格仍为 das。' },
      { q: 'Ich gebe ___ Kind ein Glas Wasser.', options: ['das', 'dem', 'den', 'des'], answer: 1, explain: '间接宾语用第三格，das Kind → dem Kind。' },
      { q: 'Er arbeitet als Lehrer und kümmert sich ___ seine Schüler.', options: ['um', 'an', 'auf', 'für'], answer: 0, explain: 'sich kümmern um + A（照顾/关心）。' },
      { q: 'Das Museum wird am Montag nicht ___.', options: ['geöffnet', 'öffnen', 'öffnet', 'öffnete'], answer: 0, explain: 'werden + 第二分词构成被动态：wird geöffnet。' },
      { q: 'Ich hätte gern ___ Kaffee, bitte.', options: ['ein', 'einen', 'eine', 'einem'], answer: 1, explain: 'Kaffee 阳性第四格：einen Kaffee。' },
      { q: 'Der Zug fährt um 8 Uhr ___ Gleis 5 ab.', options: ['von', 'aus', 'in', 'bei'], answer: 0, explain: '站台“从几号轨道出发”用 von + Dativ：von Gleis 5。' },
      { q: '___ ich mehr Zeit hätte, würde ich mehr lesen.', options: ['Wenn', 'Weil', 'Obwohl', 'Damit'], answer: 0, explain: '非真实条件句用 Wenn + Konjunktiv II（hätte / würde）。' },
      { q: 'Ich habe meinen Schlüssel verloren, ___ muss ich warten.', options: ['weil', 'denn', 'deshalb', 'obwohl'], answer: 2, explain: '后半句动词 muss 在主语 ich 前（倒装），需用连接副词 deshalb。' },
      { q: 'Die Kinder spielen ___ Garten.', options: ['in der', 'in den', 'im', 'an dem'], answer: 2, explain: 'in + dem 合写为 im Garten。' },
      { q: 'Ich gehe heute ___ Arzt.', options: ['zum', 'zur', 'beim', 'am'], answer: 0, explain: 'zu + dem 合写为 zum Arzt。' },
      { q: 'Worauf wartest du? — Ich warte ___ meine Schwester.', options: ['auf', 'an', 'für', 'über'], answer: 0, explain: 'warten auf + Akkusativ 固定搭配。' },
      { q: 'Sie hat sich ___ die Prüfung gut vorbereitet.', options: ['für', 'auf', 'an', 'von'], answer: 1, explain: 'sich vorbereiten auf + A（为…做准备）。' }
    ],
    B1: [
      { q: 'Mit ___ Wasser wäscht er sich das Gesicht. (kalt)', options: ['kalten', 'kalter', 'kaltem', 'kaltes'], answer: 2, explain: 'mit 支配 Dativ，零冠词阳性第三格形容词词尾为 -em：kaltem Wasser。' },
      { q: 'Das ist die Stadt, ___ ich geboren bin.', options: ['die', 'der', 'in der', 'in die'], answer: 2, explain: 'in + Dativ 表出生地，先行词 die Stadt 阴性 → in der。' },
      { q: 'Das Museum ___ 1830 eröffnet.', options: ['wird', 'wurde', 'hat', 'ist'], answer: 1, explain: '过去时过程被动态：wurde + Partizip II。' },
      { q: 'Die Hausaufgaben müssen bis Freitag ___ werden.', options: ['gemacht', 'machen', 'macht', 'machte'], answer: 0, explain: '情态动词被动结构：müssen + Partizip II + werden。' },
      { q: '___ Sie mir bitte helfen?', options: ['Können', 'Könnten', 'Konnten', 'Könne'], answer: 1, explain: 'Könnten Sie... 使用第二虚拟式表示礼貌请求。' },
      { q: 'Wenn ich reich ___, würde ich eine Schule bauen.', options: ['bin', 'wäre', 'war', 'sei'], answer: 1, explain: '非真实条件句用第二虚拟式 wäre。' },
      { q: 'Ich lerne Deutsch, ___ in Deutschland zu studieren.', options: ['um', 'damit', 'dass', 'weil'], answer: 0, explain: '同主语目的用 um ... zu + Infinitiv。' },
      { q: 'Ich spreche langsam, ___ alle mich verstehen.', options: ['um', 'damit', 'dass', 'ohne'], answer: 1, explain: '不同主语目的从句用 damit + 尾位动词。' },
      { q: '___ ich mehr übe, desto besser spreche ich.', options: ['Wenn', 'Je', 'Obwohl', 'Damit'], answer: 1, explain: 'je + 比较级 + 从句, desto + 比较级 + 倒装主句。' },
      { q: 'Er kam zu spät, ___ er den Bus verpasst hatte.', options: ['weil', 'denn', 'deshalb', 'obwohl'], answer: 0, explain: '从句尾位动词 hatte，需用从属连词 weil。' },
      { q: '___ des schlechten Wetters bleiben wir zu Hause.', options: ['Wegen', 'Trotz', 'Dank', 'Während'], answer: 0, explain: 'wegen + Genitiv 表“因为/由于”。' },
      { q: '___ der Kälte schwimmen sie im See.', options: ['Wegen', 'Trotz', 'Dank', 'Aus'], answer: 1, explain: 'trotz + Genitiv 表“尽管”。' },
      { q: 'Das Buch, ___ ich dir empfohlen habe, ist spannend.', options: ['der', 'die', 'das', 'dem'], answer: 2, explain: '先行词 das Buch 中性，作第四格宾语 → das。' },
      { q: 'Die Leute, mit ___ ich gesprochen habe, waren freundlich.', options: ['die', 'denen', 'der', 'das'], answer: 1, explain: '复数第三格关系代词为 denen。' },
      { q: 'Das Geschenk gefällt ___ Mutter sehr.', options: ['meine', 'meiner', 'meinem', 'meinen'], answer: 1, explain: 'gefallen 支配 Dativ，阴性 Mutter 第三格为 meiner。' },
      { q: 'Ich trinke keinen Tee, ___ einen Kaffee.', options: ['aber', 'sondern', 'oder', 'denn'], answer: 1, explain: 'nicht...sondern... 固定搭配“不是…而是…”。' },
      { q: 'Er hat mir das Fahrrad ___, das er nicht mehr brauchte.', options: ['gegeben', 'verkauft', 'gekauft', 'gemietet'], answer: 1, explain: '语境“不再需要” → verkauft（卖给我）。' },
      { q: 'Die Rechnung ___ sofort bezahlt werden.', options: ['muss', 'darf', 'sollte', 'will'], answer: 0, explain: 'muss + Partizip II + werden 表示“必须被支付”。' },
      { q: '___ der Arbeit ruht er sich immer aus.', options: ['Nach', 'Vor', 'Seit', 'Bis'], answer: 0, explain: 'nach + Dativ 表“在…之后”。' },
      { q: 'Ich interessiere mich ___ Geschichte und Politik.', options: ['für', 'auf', 'an', 'über'], answer: 0, explain: 'sich interessieren für + Akkusativ。' },
      { q: 'Ob wir wandern gehen, hängt ___ Wetter ab.', options: ['von dem', 'an dem', 'auf das', 'für das'], answer: 0, explain: 'abhängen von + Dativ：vom (von dem) Wetter。' },
      { q: 'Die neuen Studenten wohnen in ___ Gebäude.', options: ['ein modernes', 'einem modernen', 'einer modernen', 'einen modernen'], answer: 1, explain: 'in + Dativ，中性 das Gebäude → einem modernen Gebäude。' },
      { q: 'Man fördert kritisches Denken, ___ man offene Fragen stellt.', options: ['damit', 'indem', 'obwohl', 'bevor'], answer: 1, explain: 'indem 表示“通过…方式”。' },
      { q: 'Sie freut sich ___ das Geschenk, das sie bekommen hat.', options: ['auf', 'über', 'an', 'vor'], answer: 1, explain: '对已经收到的礼物高兴用 sich freuen über + A。' },
      { q: 'Das Kind fürchtet sich ___ dem großen Hund.', options: ['vor', 'für', 'von', 'über'], answer: 0, explain: 'sich fürchten vor + Dativ（害怕…）。' },
      { q: 'Ich habe ihn seit einem Jahr nicht ___.', options: ['gesehen', 'sehen', 'sehe', 'sieht'], answer: 0, explain: '现在完成时句尾用第二分词 gesehen。' },
      { q: 'Trotz ___ Regens gingen wir spazieren.', options: ['starken', 'starker', 'starkem', 'starke'], answer: 0, explain: 'trotz 支配 Genitiv；阳性/中性零冠词第二格名词带 -s/-es，形容词词尾为 -en：trotz starken Regens。' },
      { q: 'Mein Vater arbeitet ___ einer großen Firma.', options: ['in', 'bei', 'zu', 'auf'], answer: 1, explain: '在某公司工作用 bei + Dativ。' },
      { q: 'Ich wäre Ihnen sehr dankbar, wenn Sie mir ___ helfen könnten.', options: ['bitte', 'gern', 'dabei', 'davon'], answer: 2, explain: 'dabei helfen = 在这件事上帮忙。' },
      { q: 'Die Schüler sollen den Text ___ lesen.', options: ['laut', 'lauter', 'am lautesten', 'lauten'], answer: 0, explain: 'laut lesen = 大声朗读（laut 作副词）。' }
    ],
    B2: [
      { q: '„die ständig steigenden Lebenshaltungskosten“ 含义是：', options: ['已经下降的生活成本', '持续上涨的生活成本', '被固定住的生活成本', '将要下降的生活成本'], answer: 1, explain: '第一分词 steigend 表主动持续进行：不断上升的。' },
      { q: '以下哪句等价于 „Man kann den Text leicht verstehen.“？', options: ['Der Text ist leicht zu verstehen.', 'Der Text wird leicht versteht.', 'Der Text hat leicht verstanden.', 'Den Text lässt leicht verstehen.'], answer: 0, explain: 'sein + zu + Infinitiv 是被动态替代形式。' },
      { q: 'Das Problem ___ sich leicht lösen.', options: ['ist', 'lässt', 'wird', 'hat'], answer: 1, explain: 'sich lassen + Infinitiv 表“可以被…”。' },
      { q: '间接引语：Der Experte betont, die Digitalisierung ___ eine Chance.', options: ['ist', 'sei', 'wäre gewesen', 'wird'], answer: 1, explain: 'Konjunktiv I 第三人称单数 sein → sei。' },
      { q: 'Das Formular ist vollständig ___.', options: ['ausfüllen', 'auszufüllen', 'ausgefüllt', 'ausfüllte'], answer: 1, explain: 'sein + zu + Infinitiv 需用 zu 扩不定式：auszufüllen。' },
      { q: '___ man offene Fragen stellt, fördert man kritisches Denken.', options: ['Damit', 'Indem', 'Obwohl', 'Bevor'], answer: 1, explain: 'indem 引导方式从句“通过…”。' },
      { q: 'Je intensiver man eine Sprache nutzt, ___ schneller vergisst man sie.', options: ['umso', 'desto', 'als', 'wie'], answer: 1, explain: 'je ... desto ... 固定比较结构。' },
      { q: 'Er hat das Angebot angenommen, ___ er die Bedingungen nicht kannte.', options: ['trotzdem', 'obwohl', 'deshalb', 'denn'], answer: 1, explain: 'obwohl + 尾位动词引导让步从句。' },
      { q: 'Die Entscheidung ___ von der Regierung getroffen.', options: ['wurde', 'ist worden', 'hat', 'wird sein'], answer: 0, explain: '过去时过程被动态：wurde + Partizip II（getroffen）。' },
      { q: 'Die Maßnahmen müssen noch ___ werden.', options: ['ergriffen', 'ergreifen', 'ergriff', 'ergreift'], answer: 0, explain: '情态动词被动：müssen + Partizip II + werden（ergriffen）。' },
      { q: 'Ohne deine Hilfe ___ ich das Projekt nicht abgeschlossen.', options: ['habe', 'hätte', 'hatte', 'würde'], answer: 1, explain: '对过去事实的反事实假设：hätte + Partizip II。' },
      { q: 'Wenn wir früher losgefahren ___, hätten wir den Zug erreicht.', options: ['wären', 'hätten', 'waren', 'sind'], answer: 0, explain: 'losfahren 表位移，过去虚拟式用 wären + Partizip II。' },
      { q: 'Die Regierung plant eine ___ der Gesetze.', options: ['Änderung', 'Änderungen', 'ändern', 'ändernde'], answer: 0, explain: '动词 ändern 名词化为阴性 die Änderung。' },
      { q: 'die Möglichkeit 对应的形容词是：', options: ['möglich', 'mögliche', 'möglichkeit', 'möglicherweise'], answer: 0, explain: 'möglich → die Möglichkeit（-keit 名词化）。' },
      { q: 'Die ___ der Daten dauert mehrere Stunden.', options: ['Analyse', 'analysieren', 'analytisch', 'analysiert'], answer: 0, explain: '动词 analysieren 的名词化为 die Analyse。' },
      { q: 'Der Text lässt sich ___ verstehen.', options: ['leicht', 'leichte', 'leichtem', 'leichtes'], answer: 0, explain: 'sich lassen + Inf 中间用副词 leicht 修饰。' },
      { q: '___ der steigenden Kosten bleibt das Projekt rentabel.', options: ['Trotz', 'Wegen', 'Dank', 'Während'], answer: 0, explain: 'trotz + Genitiv 表“尽管成本上升”。' },
      { q: 'Er betonte, dass er mit dem Ergebnis ___ sei.', options: ['zufrieden', 'zufriedene', 'zufriedenem', 'zufriedenes'], answer: 0, explain: 'sei + 形容词表语（无词尾）：zufrieden。' },
      { q: 'Man sollte die interkulturelle Kompetenz stärker ___.', options: ['berücksichtigen', 'berücksichtigt', 'berücksichtigung', 'berücksichtige'], answer: 0, explain: '情态动词 sollte 后接实义动词原形。' },
      { q: 'Die Zahl der Studierenden ist im Vergleich zum Vorjahr deutlich ___.', options: ['gestiegen', 'steigen', 'steigt', 'stieg sein'], answer: 0, explain: 'sein + Partizip II（gestiegen）构成完成时。' },
      { q: 'Das ist ein Thema, ___ sich viele Forscher beschäftigen.', options: ['mit dem', 'an dem', 'mit denen', 'für das'], answer: 0, explain: 'sich beschäftigen mit + Dativ，先行词 das Thema 中性第三格 → mit dem。' },
      { q: 'Sein Erfolg beruht ___ harter Arbeit und Disziplin.', options: ['auf', 'an', 'von', 'über'], answer: 0, explain: 'beruhen auf + Dativ（建立在…之上）。' },
      { q: 'Die neue Regelung tritt nächsten Monat in ___ .', options: ['Kraft', 'Macht', 'Wirkung', 'Gültigkeit'], answer: 0, explain: '功能动词固定搭配：in Kraft treten（生效）。' },
      { q: 'Wir müssen alle Faktoren in ___ ziehen.', options: ['Betracht', 'Achtung', 'Frage', 'Anspruch'], answer: 0, explain: 'in Betracht ziehen（予以考虑）。' },
      { q: 'Die Hochschule stellt den Studenten moderne Labore zur ___ .', options: ['Verfügung', 'Anwendung', 'Verwendung', 'Erfüllung'], answer: 0, explain: 'zur Verfügung stellen（提供）。' },
      { q: 'Die Ergebnisse der Studie sind kaum ___.', options: ['verallgemeinerbar', 'verallgemeinern', 'verallgemeinert', 'verallgemeinerung'], answer: 0, explain: '-bar 形容词表“可以被…的”：verallgemeinerbar。' },
      { q: '___ die Nachfrage steigt, erhöhen sich auch die Preise.', options: ['Weil', 'Trotz', 'Wegen', 'Dass'], answer: 0, explain: 'weil 引导原因从句，尾位动词 steigt。' },
      { q: 'Er arbeitet seit Jahren ___ dem Projekt.', options: ['an', 'in', 'auf', 'über'], answer: 0, explain: 'an einem Projekt arbeiten（从事某项目）。' },
      { q: 'Die Industrie muss ___ nachhaltige Lösungen investieren.', options: ['in', 'auf', 'für', 'an'], answer: 0, explain: 'investieren in + Akkusativ。' },
      { q: 'Die Kritik richtet sich ___ die neue Verordnung.', options: ['gegen', 'auf', 'an', 'über'], answer: 0, explain: 'sich richten gegen + A（针对…提出批评）。' }
    ],
    C1: [
      { q: 'Streng ___, erfüllt der Entwurf nicht alle Kriterien.', options: ['genommen', 'nehmen', 'nehmend', 'genommene'], answer: 0, explain: '固定分词短语：streng genommen（严格来说）。' },
      { q: 'Gemessen ___ den Vorjahren stiegen die Umsätze deutlich.', options: ['an', 'in', 'zu', 'auf'], answer: 0, explain: '固定表达：gemessen an + Dativ（与…相比）。' },
      { q: 'Wenn ich das früher gewusst ___, wäre ich nicht gekommen.', options: ['habe', 'hatte', 'hätte', 'würde'], answer: 2, explain: '过去反事实假设用 hätte + Partizip II。' },
      { q: 'Ohne deine Unterstützung ___ ich das Projekt nicht abgeschlossen.', options: ['hätte', 'habe', 'würde', 'wäre'], answer: 0, explain: '没有你的支持，我本不可能完成 → hätte ... abgeschlossen können。' },
      { q: 'Die Ergebnisse lassen sich nicht verallgemeinern, ___ sie auf einer kleinen Stichprobe beruhen.', options: ['weil', 'denn', 'deshalb', 'sodass'], answer: 0, explain: 'weil 引导原因从句，尾位动词 beruhen。' },
      { q: '___ der Kritik unbeirrt, setzte sie ihre Arbeit fort.', options: ['Von', 'Trotz', 'Mit', 'Aus'], answer: 0, explain: '分词结构：Von der Kritik unbeirrt（不为批评所动）。' },
      { q: 'Bei der Planung sind ökologische Faktoren in ___ zu ziehen.', options: ['Betracht', 'Frage', 'Kraft', 'Anspruch'], answer: 0, explain: 'in Betracht ziehen 的被动替代形式：sind in Betracht zu ziehen。' },
      { q: 'Der Bericht kritisiert, die Behörde habe zu spät ___.', options: ['reagiert', 'reagieren', 'reagierte', 'reagieren würde'], answer: 0, explain: '第一虚拟式完成时：habe + Partizip II（reagiert）。' },
      { q: '___ man die Daten genauer analysiert, zeigen sich deutliche Unterschiede.', options: ['Sobald', 'Wenn', 'Obwohl', 'Damit'], answer: 1, explain: 'wenn 条件从句引导“如果仔细分析数据”。' },
      { q: 'Das Unternehmen sieht sich ___ wachsender Konkurrenz konfrontiert.', options: ['mit', 'von', 'auf', 'in'], answer: 0, explain: 'sich konfrontiert sehen mit + Dativ（面临…）。' },
      { q: 'Die Maßnahme erweist sich ___ wenig wirksam.', options: ['als', 'wie', 'zu', 'für'], answer: 0, explain: 'sich erweisen als（证明是…）。' },
      { q: 'Die Zahl der Anträge ist um fast ein Drittel ___.', options: ['zurückgegangen', 'zurückgehen', 'zurückgeht', 'zurück'], answer: 0, explain: 'sein + Partizip II（zurückgegangen）表已完成下降。' },
      { q: '___ die wirtschaftliche Lage stabilisiert sich allmählich.', options: ['Zwar', 'Trotzdem', 'Deshalb', 'Obwohl'], answer: 0, explain: 'zwar ... aber/doch 让步句式：Zwar stabilisiert sich ..., doch ...。' },
      { q: 'Es besteht Handlungsbedarf, ___ die Situation zu entschärfen.', options: ['um', 'damit', 'dass', 'ohne'], answer: 0, explain: '同主语目的：um ... zu + Infinitiv。' },
      { q: 'Der Autor setzt sich kritisch ___ dem Fortschrittsbegriff auseinander.', options: ['mit', 'an', 'auf', 'über'], answer: 0, explain: 'sich auseinandersetzen mit + Dativ（深入探讨/批判分析）。' },
      { q: 'Die Studie kommt zu dem ___, dass frühzeitige Förderung entscheidend ist.', options: ['Ergebnis', 'Schluss', 'Fazit', 'Befund'], answer: 0, explain: '固定搭配：zu dem Ergebnis kommen, dass...（得出结论）。' },
      { q: 'Vor diesem Hintergrund ___ sich die Frage nach der Verantwortung.', options: ['stellt', 'steht', 'legt', 'setzt'], answer: 0, explain: 'sich stellen（提出问题）：stellt sich die Frage。' },
      { q: 'Die neuen Regelungen treten mit sofortiger Wirkung außer ___.', options: ['Kraft', 'Betrieb', 'Kurs', 'Geltung'], answer: 0, explain: 'außer Kraft treten/setzen = 失效/废止。' },
      { q: 'Kritiker stellen die bisherige Annahme in ___.', options: ['Frage', 'Zweifel', 'Betracht', 'Rede'], answer: 0, explain: 'in Frage stellen = 质疑。' },
      { q: 'Die Argumentation ist logisch nachvollziehbar, ___ sie empirisch belegt wäre.', options: ['sofern', 'obwohl', 'trotzdem', 'denn'], answer: 0, explain: 'sofern = 只要/倘若（条件连词，尾位动词）。' },
      { q: 'Nicht nur die Kosten, ___ auch der Zeitaufwand sind gestiegen.', options: ['aber', 'sondern', 'sondern auch', 'sowie'], answer: 1, explain: 'nicht nur ... sondern auch ...（不仅…而且…）。' },
      { q: 'Die Verfasserin differenziert ___ Ursache und Wirkung.', options: ['zwischen', 'von', 'unter', 'aus'], answer: 0, explain: 'differenzieren zwischen + Dativ（区分…与…）。' },
      { q: 'Der Roman spiegelt die gesellschaftlichen Umbrüche ___.', options: ['wider', 'zurück', 'ab', 'aus'], answer: 0, explain: '可分动词 widerspiegeln：spiegelt ... wider。' },
      { q: 'Die Entscheidung basiert auf einer ___ Analyse der Daten.', options: ['gründlichen', 'gründliche', 'gründlichem', 'gründliches'], answer: 0, explain: 'auf + Dativ，阴性 die Analyse → einer gründlichen Analyse。' },
      { q: '___ die hohen Kosten, ist die Investition langfristig sinnvoll.', options: ['Trotz', 'Wegen', 'Dank', 'Mangels'], answer: 0, explain: 'trotz + Genitiv（尽管）。“Trotz der hohen Kosten” 省略冠词为 Trotz hoher Kosten。' },
      { q: 'Das Projekt ist gescheitert, ___ mangelnder Finanzierung.', options: ['aufgrund', 'trotz', 'dank', 'angesichts'], answer: 0, explain: 'aufgrund + Genitiv（由于缺乏资金）。' },
      { q: 'Es lässt sich festhalten, ___ lebenslanges Lernen an Bedeutung gewinnt.', options: ['dass', 'weil', 'obwohl', 'damit'], answer: 0, explain: 'Es lässt sich festhalten, dass... 固定学术总结句型。' },
      { q: 'Die Resultate weichen erheblich ___ den Erwartungen ab.', options: ['von', 'aus', 'zu', 'mit'], answer: 0, explain: 'abweichen von + Dativ（偏离/不同于）。' },
      { q: 'Je nach Perspektive fällt die Bewertung ___ unterschiedlich aus.', options: ['sehr', 'viel', 'mehr', 'höchst'], answer: 0, explain: 'unterschiedlich ausfallen = 结果不同。' },
      { q: 'Die Autoren plädieren ___ eine stärkere Vernetzung der Disziplinen.', options: ['für', 'auf', 'an', 'um'], answer: 0, explain: 'plädieren für + Akkusativ（呼吁支持…）。' }
    ]
  }
};
