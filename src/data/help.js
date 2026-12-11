/**
 * Hilfe-Center: Themen und kurze Artikel.
 * Jedes Thema hat eine eigene Seite (/hilfe/<id>/); Artikel sind verankerte
 * Abschnitte (#<slug>), damit Suchtreffer direkt dorthin springen.
 * Absätze unterstützen [Text](/pfad/)-Links und **fett**.
 */
export const helpCategories = [
  {
    id: 'erste-schritte',
    icon: 'play',
    title: 'Erste Schritte',
    seoTitle: 'TVCorn Hilfe: Bestellung, Anmeldung & EPG erklärt',
    metaDescription: 'TVCorn Hilfe zum Start: das beste IPTV Abo Schritt für Schritt erklärt, von der Bestellung über Xtream- oder M3U-Zugang bis zum EPG und 50.000+ Sendern.',
    intro: 'Alles für den ersten Tag, von der Abo-Wahl bis zum ersten laufenden Sender.',
    articles: [
      {
        slug: 'bestellung',
        title: 'So läuft die Bestellung ab',
        body: [
          'Wählen Sie Bildschirme und Monate auf der [Preisseite](/preise/) oder füllen Sie das [Bestellformular](/bestellen/) aus. Beide öffnen WhatsApp mit Ihrer Auswahl, die schon formuliert ist. Sie müssen nur noch auf Senden tippen.',
          'Ein Teammitglied antwortet im Chat, bestätigt den Preis und die Zahlungsweise und schaltet danach Ihren Zugang frei. Die Website selbst bucht nie etwas ab.',
        ],
      },
      {
        slug: 'anmeldearten',
        title: 'Xtream Codes, M3U und MAG-Portal',
        body: [
          'Sie erhalten eine von drei Anmeldearten. **Xtream Codes** besteht aus einer Serveradresse mit Benutzername und Passwort. Ein **M3U-Link** ist die Adresse einer Playlist, die die meisten Player verstehen. Ein **MAG-Portal** ist eine Webadresse, die Sie in einer MAG-Box eintragen.',
          'Xtream Codes ist meist die bequemste Wahl, weil die App Senderlisten, Programmführer und die Videothek in einem Rutsch lädt. Der M3U-Link ist die einfache Alternative für Desktop-Player wie VLC.',
        ],
      },
      {
        slug: 'epg-programmfuehrer',
        title: 'So funktioniert der EPG-Programmführer',
        body: [
          'EPG steht für elektronischer Programmführer. Das ist die Tabelle, die zu jedem Sender zeigt, was jetzt und als Nächstes läuft. TVCorn enthält ihn, und er erscheint in jeder App, die Programmdaten lesen kann.',
          'Nach der ersten Anmeldung kann es ein paar Minuten dauern, bis der Programmführer gefüllt ist. Bleibt er leer, nutzen Sie die Aktualisieren-Funktion in den Player-Einstellungen oder lesen Sie die [Lösung bei leerem Programmführer](/hilfe/stoerungen/#epg-leer).',
        ],
      },
      {
        slug: 'player-auswahl',
        title: 'Die passende Player-App wählen',
        body: [
          'TVCorn läuft in Player-Apps von Drittanbietern. Welche am besten passt, hängt von Ihrem Gerät ab, deshalb nennt Ihnen das Team eine App, die auf Ihrem Modell aktuell gut läuft.',
          'Installieren Sie sie und folgen Sie dann der [Anleitung für Ihr Gerät](/anleitungen/). Den Player dürfen Sie auf mehreren Geräten einrichten, Ihr Abo bestimmt nur, wie viele gleichzeitig streamen.',
        ],
      },
      {
        slug: 'erste-anmeldung',
        title: 'Die erste Anmeldung',
        body: [
          'Geben Sie die Zugangsdaten genau so ein, wie sie gesendet wurden. Groß- und Kleinschreibung zählen, und ein Leerzeichen am Ende führt zu einem Fehler. Beim ersten Abgleich werden Senderliste und Programmführer geladen, das dauert ein bis zwei Minuten.',
          'Danach legen Sie die Sender, die Sie am häufigsten schauen, als Favoriten an, damit sie ganz oben stehen.',
        ],
      },
      {
        slug: 'gratis-test-ablauf',
        title: 'So funktioniert der Gratis-Test',
        body: [
          'Füllen Sie das [Formular für den Gratis-Test](/gratis-test/) mit Gerät, Player und einigen Sendern zum Prüfen aus. Es öffnet WhatsApp mit Ihren Angaben.',
          'Das Team schickt Ihnen den Testzugang im Chat. Er kostet nichts, und Sie wählen nur dann ein Abo, wenn Sie zufrieden sind. Was sich zu prüfen lohnt, steht in unserem [Ratgeber zur Abo-Wahl](/blog/iptv-abo-waehlen/).',
        ],
      },
    ],
  },
  {
    id: 'stoerungen',
    icon: 'wifi',
    title: 'Störungen beheben',
    seoTitle: 'TVCorn Hilfe bei Störungen: Ruckeln & Anmeldefehler',
    metaDescription: 'TVCorn bei Störungen: schnelle Lösungen für Ruckeln, abgelehnte Anmeldung, leeren Programmführer, toten Sender oder abstürzende App, Support rund um die Uhr.',
    intro: 'Schnelle Lösungen für die Probleme, von denen wir am häufigsten hören. Hilft nichts davon, ist das Team Tag und Nacht auf WhatsApp erreichbar.',
    articles: [
      {
        slug: 'ruckeln',
        title: 'Sender hängen oder ruckeln',
        body: [
          'Starten Sie Gerät und Router neu und probieren Sie statt WLAN ein Netzwerkkabel. Pausieren Sie große Downloads, Spiele-Updates und andere Streams im Haus.',
          'Prüfen Sie außerdem, ob Sie innerhalb der Bildschirmzahl Ihres Abos bleiben, denn ein Handy oder ein zweiter Fernseher, der noch läuft, zählt mit. Der [Ratgeber gegen Ruckeln](/blog/iptv-ruckelt-beheben/) geht jeden Test durch.',
        ],
      },
      {
        slug: 'anmeldung-abgelehnt',
        title: 'Die App lehnt meine Anmeldung ab',
        body: [
          'Tippen Sie die Daten von Hand neu ein. Achten Sie auf Großbuchstaben, die Ziffer 0 gegenüber dem Buchstaben O und auf ein fehlendes „http://“ oder eine fehlende Portnummer in der Serveradresse.',
          'Bleibt der Fehler, schicken Sie dem [Team](/kontakt/) ein Foto des Bildschirms. Wir prüfen Ihren Zugang und senden die Daten erneut.',
        ],
      },
      {
        slug: 'epg-leer',
        title: 'Der Programmführer ist leer',
        body: [
          'Programmdaten kommen oft einige Minuten nach der ersten Anmeldung. Öffnen Sie die Player-Einstellungen, suchen Sie „EPG aktualisieren“ oder „Programm aktualisieren“ und führen Sie es einmal aus.',
          'Manche Apps laden den Programmführer nur mit einer Xtream-Anmeldung. Nutzen Sie einen M3U-Link, fragen Sie uns, ob ein Wechsel der Anmeldeart hilft.',
        ],
      },
      {
        slug: 'ein-sender-faellt-aus',
        title: 'Nur ein Sender funktioniert nicht',
        body: [
          'Öffnen Sie zwei oder drei andere Sender. Laufen diese, liegt es an dem einen Sender, dann senden Sie uns seinen genauen Namen und die Gruppe.',
          'Läuft gar nichts, starten Sie App und Router neu und folgen den [Schritten gegen Ruckeln](#ruckeln).',
        ],
      },
      {
        slug: 'app-stuerzt-ab',
        title: 'Der Player schließt sich ständig',
        body: [
          'Leeren Sie in den Geräteeinstellungen den App-Cache, starten Sie das Gerät neu und geben Sie Speicher frei. Beim Firestick ist ein voller Stick die häufigste Ursache.',
          'Schließt sich die App weiterhin, installieren Sie den Player neu oder fragen das Team nach einer anderen App, die zu Ihrem Gerät passt.',
        ],
      },
    ],
  },
  {
    id: 'abrechnung',
    icon: 'plans',
    title: 'Abrechnung und Konto',
    seoTitle: 'TVCorn Abrechnung: Verlängern, Bildschirm & Erstattung',
    metaDescription: 'TVCorn Hilfe zur Abrechnung beim besten IPTV Abo: Verlängerung, zusätzlicher Bildschirm und 5 Tage Erstattung. Abos ab 24,99 € ohne automatische Verlängerung.',
    intro: 'Verlängerung, Erweiterung, Erstattung und der sichere Umgang mit Ihren Zugangsdaten.',
    articles: [
      {
        slug: 'verlaengern',
        title: 'Das Abo verlängern',
        body: [
          'Abos verlängern sich nie von selbst, weil diese Website keine Zahlungsdaten speichert. Schreiben Sie dem Team vor Ablauf Ihres Abos und wählen Sie die nächste Laufzeit im Chat oder auf der [Preisseite](/preise/).',
        ],
      },
      {
        slug: 'bildschirm-hinzufuegen',
        title: 'Einen Bildschirm hinzufügen',
        body: [
          'Brauchen Sie einen weiteren Bildschirm, senden Sie Ihr aktuelles Abo an das [Team](/kontakt/). Wir erklären Ihnen, wie er zu Ihrem Zugang hinzukommt.',
        ],
      },
      {
        slug: 'erstattung',
        title: 'Erstattung anfragen',
        body: [
          'Blockiert ein technischer Fehler die Wiedergabe und der Support kann ihn innerhalb von 5 Tagen nach dem Kauf nicht beheben, können Sie eine Erstattung beantragen. Die Bedingungen stehen in den [Erstattungsregeln](/erstattung/).',
        ],
      },
      {
        slug: 'zugang-schuetzen',
        title: 'Zugangsdaten vertraulich halten',
        body: [
          'Ihr Zugang ist für Ihren eigenen Haushalt gedacht. Veröffentlichen Sie ihn nicht und geben Sie ihn nicht weiter: geteilte Zugänge können gesperrt werden, und zusätzliche Zuschauer verbrauchen Ihre Bildschirme.',
        ],
      },
    ],
  },
];

export const getHelpCategory = (id) => helpCategories.find((c) => c.id === id);

/** Flacher Suchindex für die Suche im Hilfe-Center. */
export const helpIndex = helpCategories.flatMap((c) =>
  c.articles.map((a) => ({
    category: c.title,
    categoryId: c.id,
    slug: a.slug,
    title: a.title,
    text: a.body.join(' ').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*/g, ''),
  })),
);
