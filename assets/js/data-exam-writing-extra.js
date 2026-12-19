/* ==========================================================================
   Extra Writing Prompts · 每级补充 2 篇写作任务（共 4 篇/级，供 4 套试卷使用）
   ========================================================================== */
(function () {
  if (!window.EXAM_BANK || !window.EXAM_BANK.writing) return;
  const MORE = {
    A1: [
      {
        title: 'A1 · 介绍你的爱好',
        prompt: 'Schreibe einen kurzen Text über dein Hobby (约 30–50 词): Was machst du gern? Wann? Mit wem? Warum?',
        minWords: 30,
        model: 'Mein Hobby ist Fotografieren. Ich fotografiere gern am Wochenende, wenn das Wetter schön ist. Oft gehe ich mit meinem Freund in den Park oder an den Fluss. Ich mache viele Fotos von Blumen und Tieren. Fotografieren macht mir Spaß und ich lerne viele neue Orte kennen.',
        criteria: ['说明爱好是什么', '交代时间、同伴与原因', '使用现在时动词变位', '句子简单完整']
      },
      {
        title: 'A1 · 为聚会购物清单',
        prompt: 'Du machst am Samstag eine kleine Party. Schreibe eine Einkaufsliste und einen kurzen Satz zu jedem Produkt (约 30–50 词).',
        minWords: 30,
        model: 'Am Samstag mache ich eine Party mit fünf Freunden. Ich kaufe im Supermarkt Brot, Käse, Tomaten und Obst. Ich brauche auch zwei Flaschen Wasser und einen Kuchen. Der Kuchen kostet acht Euro. Meine Freundin kauft Getränke und bringt Musik mit.',
        criteria: ['列举至少 4 样商品', '说明数量与价格', '使用正确冠词与第四格', '语句通顺']
      }
    ],
    A2: [
      {
        title: 'A2 · 写给房东的维修邮件',
        prompt: 'In deiner Wohnung ist die Heizung kaputt. Schreibe eine E-Mail an den Vermieter: Beschreibe das Problem, erkläre, was du schon probiert hast, und bitte um schnelle Hilfe (约 50–70 词).',
        minWords: 50,
        model: 'Sehr geehrter Herr Schmidt,\n\nseit gestern funktioniert die Heizung in meiner Wohnung leider nicht mehr. Das Wohnzimmer ist sehr kalt. Ich habe schon die Einstellungen geprüft und die Fenster geschlossen, aber es wird nicht wärmer.\n\nKönnten Sie bitte so schnell wie möglich einen Handwerker schicken? Ich bin tagsüber ab 17 Uhr zu Hause.\n\nMit freundlichen Grüßen\nLiu Jie',
        criteria: ['描述问题与影响', '说明已尝试的措施', '提出明确请求与时间', '格式完整，语气礼貌']
      },
      {
        title: 'A2 · 对比两个城市或两种交通方式',
        prompt: 'Vergleiche zwei Städte oder zwei Verkehrsmittel (z. B. Fahrrad und Auto) in 50–70 Wörtern. Nenne mindestens zwei Unterschiede.',
        minWords: 50,
        model: 'In meiner Stadt fahren viele Menschen mit dem Fahrrad, aber in meiner Heimat fahren die meisten mit dem Auto. Das Fahrrad ist billig und gesund, aber bei Regen und Kälte ist es unbequem. Das Auto ist schneller und bequemer, aber es kostet viel Geld und macht die Luft schmutzig. Ich fahre lieber Fahrrad, weil es besser für die Umwelt ist.',
        criteria: ['至少比较两个方面', '使用比较级与 aber/weil', '使用正确表达观点（Ich fahre lieber...）', '结构清晰']
      }
    ],
    B1: [
      {
        title: 'B1 · 关于智能手机在课堂中的讨论',
        prompt: 'Darf das Smartphone im Unterricht benutzt werden? Schreibe deine Meinung (约 80–100 词) mit Argumenten dafür und dagegen sowie einem Fazit.',
        minWords: 80,
        model: 'Smartphones sind aus dem Alltag nicht mehr wegzudenken, und auch in der Schule wird über ihren Nutzen diskutiert. Einerseits können moderne Geräte den Unterricht bereichern: Schüler können Wörter nachschlagen, Lernvideos ansehen und schnell Informationen recherchieren. Andererseits lenken Spiele und soziale Medien viele Jugendliche ab, sodass sie dem Lehrer nicht mehr folgen können.\n\nMeiner Meinung nach sollte das Smartphone nicht komplett verboten werden. Sinnvoller wäre eine klare Regel: Nur für Unterrichtszwecke erlaubt und in Pausen zur Seite gelegt. So nutzen wir die Vorteile, ohne die Konzentration zu verlieren.',
        criteria: ['正反论证清晰', '使用 mehrteilige Konnektoren（einerseits/andererseits, sodass）', '包含一个关系从句或 zu 不定式', '给出明确结论']
      },
      {
        title: 'B1 · 给新来中国的德语交换生建议',
        prompt: 'Ein deutscher Austauschstudent kommt zum ersten Mal nach China. Schreibe eine E-Mail (80–100 词) mit praktischen Tipps zu Essen, Verkehr und Alltag.',
        minWords: 80,
        model: 'Liebe Lena,\n\nich freue mich sehr, dass du bald nach Hangzhou kommst! Hier sind ein paar Tipps für den Anfang. Beim Essen probier ruhig lokale Gerichte, aber frage vorher, ob sie scharf sind. Für Ausflüge empfehle ich die U-Bahn oder Leihfahrräder; ein Taxi ist oft teurer. Außerdem solltest du Dir eine App für mobile Bezahlung einrichten, denn viele Geschäfte nehmen kein Bargeld mehr an.\n\nWenn du Fragen hast, schreib mir einfach. Ich hole dich am Flughafen ab!\n\nLiebe Grüße\nLiu Jie',
        criteria: ['书信格式与称呼结尾', '给出至少三条具体建议', '使用祈使句或 sollte/empfehlen', '语气友好自然']
      }
    ],
    B2: [
      {
        title: 'B2 · 远程办公与办公室工作的权衡',
        prompt: 'Viele Unternehmen erlauben ihren Mitarbeitern, teilweise im Homeoffice zu arbeiten. Erörtern Sie Vor- und Nachteile und nehmen Sie begründet Stellung (约 120–160 词).',
        minWords: 120,
        model: 'Seit der Pandemie hat sich die Arbeitswelt grundlegend verändert: In zahlreichen Unternehmen ist das Homeoffice zum festen Bestandteil geworden. Auf der einen Seite bietet diese Entwicklung flexible Arbeitszeiten und erspart den Beschäftigten den täglichen Arbeitsweg. Familien können Beruf und Kinderbetreuung besser miteinander vereinbaren. Zudem arbeiten viele Menschen zu Hause konzentrierter, weil sie weniger durch spontane Unterbrechungen gestört werden.\n\nAuf der anderen Seite darf nicht übersehen werden, dass der informelle Austausch mit Kollegen leidet. Wer nie im Büro ist, wird seltener in Entscheidungsprozesse eingebunden und fühlt sich langfristig möglicherweise isoliert. Hinzu kommt die Gefahr, dass Beruf und Freizeit ineinander übergehen.\n\nAus diesen Gründen halte ich hybride Modelle für die beste Lösung: Zwei bis drei gemeinsame Bürotage stärken den Teamgeist, während die übrigen Tage Flexibilität und Konzentration ermöglichen.',
        criteria: ['完整的四段议论文结构', '论证兼顾利弊并有例证', '使用进阶句法（关系从句、被动替代、zu 不定式）', '立场明确且用词书面化']
      },
      {
        title: 'B2 · 图书馆的数字化转型',
        prompt: 'Immer mehr Bibliotheken kaufen digitale E-Books, während gedruckte Bücher an Bedeutung verlieren. Diskutieren Sie Vorteile, Nachteile und eine mögliche Zukunft der Bibliotheken (约 120–160 词).',
        minWords: 120,
        model: 'Bibliotheken stehen heute vor einem tiefgreifenden Wandel. Während früher gedruckte Bücher im Mittelpunkt standen, bieten viele Einrichtungen inzwischen E-Books, Datenbanken und Lernräume an.\n\nDie Digitalisierung bringt zweifellos Erleichterungen mit sich. Wissenschaftler können von überall auf Fachliteratur zugreifen, und ein einziger Bildschirm ersetzt ganze Regale. Für Studierende sind Suchfunktionen und digitale Notizen ein erheblicher Zeitgewinn.\n\nDennoch wäre es voreilig, das gedruckte Buch abzuschreiben. Zahlreiche Leser schätzen die Haptik und die Ablenkungsfreiheit eines Papierbandes. Zudem sind gedruckte Werke nicht von Strom, Lizenzen und technischen Formaten abhängig.\n\nEine zukunftsorientierte Bibliothek sollte daher beides verbinden: Sie muss digitale Angebote ausbauen und gleichzeitig als ruhiger Ort des Lesens und Begegnens erhalten bleiben. Nicht die Medienform entscheidet über ihren Wert, sondern der freie Zugang zu Wissen.',
        criteria: ['辩证论证（既肯定数字优势也维护纸本价值）', '使用复杂连接（Während / Zudem / Daher）', '包含功能动词或名词化表达', '结尾升华主题']
      }
    ],
    C1: [
      {
        title: 'C1 · 学术评论：人工智能与学术诚信',
        prompt: 'Verfassen Sie einen argumentativen Essay (约 180–250 词) über den Einsatz generativer KI an Hochschulen. Erörtern Sie Chancen, Risiken und institutionelle Regeln.',
        minWords: 180,
        model: 'Der Einzug generativer KI-Systeme in die Hochschullehre hat eine kontroverse Debatte über akademische Redlichkeit ausgelöst. Befürworter betonen das Potenzial als Lernwerkzeug: Studierende können komplexe Sachverhalte erläutern lassen, Formulierungen überprüfen und Recherchefragen schärfen. Gerade für Lernende mit Sprachbarrieren eröffnen sich neue Zugänge zum wissenschaftlichen Diskurs.\n\nZugleich droht eine Aushöhlung eigenständiger Denkleistungen. Wenn Hausarbeiten vollständig von Maschinen generiert werden, verliert die Prüfung ihre Aussagekraft; zudem tauchen in Texten erfundene Quellen und plausible, aber falsche Behauptungen auf. Besonders problematisch ist die Intransparenz: Leser erkennen maschinell erzeugte Passagen nicht ohne Weiteres.\n\nEine angemessene Antwort liegt daher weder in pauschalem Verbot noch in uneingeschränkter Freigabe. Hochschulen sollten klare Kennzeichnungspflichten einführen, mündliche Verteidigungen stärken und Prozessdokumentationen verlangen. Entscheidend bleibt die Unterscheidung zwischen unterstützender Nutzung und eigenständiger Argumentation. Wer KI als Werkzeug transparent einsetzt, handelt nicht weniger wissenschaftlich – vorausgesetzt, die Verantwortung für Inhalt und Nachprüfbarkeit bleibt beim Menschen.',
        criteria: ['严谨的学术文章结构（引言—支持—批评—方案—结论）', '高阶词汇与名词化（Aushöhlung, Redlichkeit, Nachprüfbarkeit）', '复杂句法与让步转折', '字数 ≥180 且逻辑严密']
      },
      {
        title: 'C1 · 跨文化沟通中的误解与化解',
        prompt: 'Schreiben Sie einen Essay (约 180–250 词) darüber, warum interkulturelle Missverständnisse entstehen und wie Institutionen sowie Individuen sie entschärfen können.',
        minWords: 180,
        model: 'Interkulturelle Missverständnisse entstehen selten aus Böswilligkeit; sie resultieren meist aus unterschiedlichen Erwartungen an Zeit, Höflichkeit und Kommunikationsstil. Während in manchen Kulturen direkte Kritik als Effizienz gilt, wird dieselbe Äußerung andernorts als Gesichtsverlust wahrgenommen. Hinzu kommen unterschiedliche Konventionen bei Terminen, Hierarchien und der Rolle nonverbaler Signale.\n\nAuf individueller Ebene hilft vor allem Perspektivwechsel: Wer Abweichungen zunächst als kulturell bedingt einordnet, statt sie moralisch zu bewerten, reagiert gelassener. Nachfragen – etwa „Wie meinen Sie das genau?“ – wirken deeskalierend und vermeiden voreilige Zuschreibungen. Zudem ist es hilfreich, die eigene Kommunikation expliziter zu gestalten und Missverständnisse offen anzusprechen, solange sie noch klein sind.\n\nInstitutionen tragen eine strukturelle Verantwortung. Schulen und Unternehmen sollten interkulturelle Trainings nicht als einmalige Pflichtveranstaltung behandeln, sondern in Alltagsroutinen verankern: klare Leitlinien für Feedback, gemischte Teams und Ansprechpersonen für Konflikte. Eine Organisation, die Fehler als Lernchance begreift, senkt die Schwelle, kulturelle Differenzen anzusprechen.\n\nZusammenfassend lässt sich festhalten, dass interkulturelle Kompetenz kein angeborenes Talent ist, sondern erlernbar bleibt – durch Neugier, Reflexion und institutionelle Rahmenbedingungen.',
        criteria: ['分析成因—个体策略—制度策略—总结', '使用高级连接与学术动词（resultieren aus, deeskalierend, verankern）', '包含虚拟/让步或关系从句等复杂句法', '论证有深度且表达自然']
      }
    ]
  };
  Object.keys(MORE).forEach(lv => {
    window.EXAM_BANK.writing[lv] = (window.EXAM_BANK.writing[lv] || []).concat(MORE[lv]);
  });
})();
