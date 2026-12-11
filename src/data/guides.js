import { devices } from './devices';

/**
 * Einrichtungsanleitungen, eine pro unterstütztem Gerät.
 * Die Schritte bleiben App-neutral: Das TVCorn-Team sagt jedem Kunden, welche
 * Anmeldeart gilt (Xtream Codes, M3U-Playlist oder MAG-Portal) und welcher
 * Player auf seiner Hardware gerade am besten läuft.
 */

const loginStep = {
  title: 'TVCorn-Zugangsdaten eingeben',
  body: 'Nutzen Sie die [Anmeldeart](/hilfe/erste-schritte/#anmeldearten), die wir Ihnen geschickt haben: Xtream Codes (Serveradresse, Benutzername, Passwort) oder einen M3U-Link. Tippen Sie jeden Wert langsam ein. Groß- und Kleinschreibung zählen, und ein Leerzeichen hinter dem Passwort ist der häufigste Grund für die Meldung „Anmeldung fehlgeschlagen“.',
};

const firstLoadStep = {
  title: 'Ersten Abgleich abwarten, dann Favoriten anlegen',
  body: 'Bei der ersten Anmeldung werden Senderliste und Programmführer geladen, das dauert ein bis zwei Minuten. Öffnen Sie danach eine Gruppe, starten Sie einen Sender und markieren Sie die, die Sie am meisten schauen, als Favoriten.',
};

const sharedRequirements = [
  'Ein aktives TVCorn-Abo oder ein Gratis-Test samt Zugang, den das Team per WhatsApp gesendet hat',
  'Eine stabile Internetverbindung (am Fernseher ist ein Netzwerkkabel besser als WLAN)',
  'Etwas freier Speicher für eine Player-App',
];

const sharedFixes = [
  {
    q: 'Die App meldet, meine Anmeldung sei falsch',
    a: 'Tippen Sie die Daten ein, statt sie einzufügen. Achten Sie auf Großbuchstaben und auf eine Null, die mit dem Buchstaben O verwechselt wurde, und prüfen Sie, ob die Serveradresse mit „http://“ beginnt und mit dem Port endet. Klappt es weiterhin nicht? Schicken Sie einen Screenshot über die [Kontaktseite](/kontakt/).',
  },
  {
    q: 'Sender ruckeln oder pausieren',
    a: 'Starten Sie Gerät und Router neu, nutzen Sie wenn möglich ein Kabel und stoppen Sie große Downloads im selben Netz. Prüfen Sie auch, ob Sie innerhalb der Bildschirmzahl [Ihres Abos](/preise/) liegen. Der [Ratgeber gegen Ruckeln](/blog/iptv-ruckelt-beheben/) führt durch alle Schritte.',
  },
  {
    q: 'Der Programmführer zeigt nichts an',
    a: 'Programmdaten können einige Minuten nach der ersten Anmeldung eintreffen. Bleibt er leer, suchen Sie in den App-Einstellungen „EPG aktualisieren“ oder lesen Sie die [Seite zur Störungsbehebung](/hilfe/stoerungen/#epg-leer).',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'Ein Fire TV Stick macht fast jeden Fernseher mit HDMI-Anschluss zum TVCorn-Bildschirm. Sie laden einen Player aus dem Amazon Appstore, geben Ihre [Zugangsdaten](/hilfe/erste-schritte/#anmeldearten) einmal ein, und die Senderliste ist bei jedem Einschalten da.',
    requirements: ['Ein Fire TV Stick, Fire TV Cube oder Fire TV Edition Fernseher, angemeldet mit einem Amazon-Konto'],
    steps: [
      { title: 'Suche öffnen', body: 'Markieren Sie auf dem Fire-TV-Startbildschirm „Suchen“ und wählen Sie die Suche. Sie können auch die Mikrofontaste der Fernbedienung gedrückt halten und den Namen des Players sagen.' },
      { title: 'Player herunterladen', body: 'Öffnen Sie die App-Seite, drücken Sie „Herunterladen“ und warten Sie, bis die Schaltfläche zu „Öffnen“ wechselt. Unsicher, welcher Player passt? [Fragen Sie uns](/kontakt/), bevor Sie etwas installieren.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Der Player ruckelt oder schließt sich von selbst', a: 'Gehen Sie zu Einstellungen → Anwendungen → Installierte Anwendungen verwalten, wählen Sie den Player und dann „Cache leeren“ und „Beenden erzwingen“. Starten Sie den Stick unter Einstellungen → Mein Fire TV → Neu starten. Ein fast voller Stick ist die übliche Ursache, löschen Sie also Apps, die Sie nicht brauchen.' },
    ],
  },
  'android-tv': {
    intro:
      'Android-TV- und Google-TV-Geräte, Chromecast mit Google TV und NVIDIA Shield holen ihre Player direkt aus Google Play. Nach der Anmeldung fühlt sich TVCorn an wie eine eingebaute Fernseh-App, und dieselben Zugangsdaten laufen auch auf [Android-Handys](/anleitungen/android/).',
    requirements: ['Ein Android-TV- oder Google-TV-Gerät, angemeldet mit einem Google-Konto'],
    steps: [
      { title: 'Google Play öffnen', body: 'Auf Google TV gehen Sie zum Reiter „Apps“ und wählen „Apps suchen“. Bei älteren Android-TV-Modellen starten Sie den Google Play Store aus der App-Zeile.' },
      { title: 'Player installieren', body: 'Suchen Sie den Player, den unser Team empfohlen hat (siehe [Erste Schritte](/hilfe/erste-schritte/#player-auswahl)), drücken Sie „Installieren“ und dann „Öffnen“.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Die App hängt auf dem Startbildschirm', a: 'Öffnen Sie Einstellungen → Apps, wählen Sie den Player und leeren Sie Cache und Daten. Starten Sie über Einstellungen → System → Neu starten neu und melden Sie sich erneut an.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung-Smart-TVs laufen mit Tizen und haben einen Store mit vielen IPTV-Playern. Manche Apps lassen Sie die TVCorn-Zugangsdaten direkt am Fernseher eintippen, andere zeigen einen Gerätecode, den Sie auf der Website des Players freischalten. [LG-Besitzer](/anleitungen/lg-tv/) gehen fast genauso vor.',
    requirements: ['Ein Samsung Smart TV (Tizen), online und mit einem Samsung-Konto angemeldet'],
    steps: [
      { title: 'Apps im Smart Hub öffnen', body: 'Drücken Sie die Home-Taste, gehen Sie zu „Apps“ und suchen Sie über die Lupe den Player, den unser Team genannt hat.' },
      { title: 'Installieren und öffnen', body: 'Wählen Sie „Installieren“ und dann „Öffnen“. Zeigt die App statt eines Anmeldeformulars eine Geräte-ID oder MAC-Adresse, notieren Sie sie für den nächsten Schritt.' },
      { title: 'Fernseher aktivieren oder anmelden', body: 'Bei Apps mit Gerätecode öffnen Sie die Website des Players auf Handy oder Rechner, geben den Code ein und tragen Ihren TVCorn-M3U-Link oder die Xtream-Daten ein. Andere Apps erlauben die Anmeldung direkt am Fernseher. Den Code können Sie auch dem [TVCorn-Team](/kontakt/) senden, wir prüfen ihn.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Ich finde den Player im Store nicht', a: 'Store-Angebote unterscheiden sich je nach Land und Modelljahr. Fragen Sie uns nach einer anderen App für Ihr Gerät oder stecken Sie als einfache Lösung einen [Firestick](/anleitungen/firestick/) in einen HDMI-Anschluss.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG-Fernseher laufen mit webOS und nutzen den LG Content Store. Installieren Sie dort einen Player, und TVCorn streamt ohne zusätzliche Box auf dem Fernseher. Die Schritte ähneln denen für [Samsung-TVs](/anleitungen/samsung-tv/).',
    requirements: ['Ein LG Smart TV (webOS) mit Internetverbindung'],
    steps: [
      { title: 'LG Content Store öffnen', body: 'Drücken Sie die Home-Taste der Magic Remote und öffnen Sie den LG Content Store, den manche Modelle schlicht „Apps“ nennen.' },
      { title: 'Player installieren', body: 'Suchen Sie den empfohlenen Player, wählen Sie „Installieren“ und starten Sie ihn danach aus der Startleiste.' },
      { title: 'Fernseher registrieren oder anmelden', body: 'Zeigt die App eine MAC-Adresse oder einen Geräteschlüssel, registrieren Sie ihn auf der Website des Players zusammen mit Ihrer TVCorn-Playlist. Sonst tippen Sie die Zugangsdaten am Fernseher ein.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Sport sieht ruckelig aus', a: 'Schalten Sie TruMotion (Bewegungsglättung) in den Bildeinstellungen aus und nutzen Sie wenn möglich ein Netzwerkkabel. Der [Ratgeber gegen Ruckeln](/blog/iptv-ruckelt-beheben/) erklärt, warum Kabel stabiler sind.' },
    ],
  },
  'apple-tv': {
    intro: 'Auf dem Apple TV läuft TVCorn in einem Player aus dem App Store, bedient mit der Siri Remote, ein sehr aufgeräumtes Wohnzimmer-Setup. Anleitungen für andere Geräte finden Sie im [Anleitungs-Überblick](/anleitungen/).',
    requirements: ['Ein Apple TV HD oder Apple TV 4K mit aktuellem tvOS'],
    steps: [
      { title: 'App Store öffnen', body: 'Öffnen Sie auf dem Startbildschirm den App Store und wählen Sie „Suchen“.' },
      { title: 'Player laden', body: 'Suchen Sie den vorgeschlagenen Player, wählen Sie „Laden“ und öffnen Sie ihn nach dem Download.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Die App öffnet sich nach einem tvOS-Update nicht mehr', a: 'Halten Sie die TV-Taste gedrückt und wählen Sie „Neustart“ oder gehen Sie zu Einstellungen → System → Neustart. Hilft das nicht, löschen Sie die App und installieren sie neu und [sagen Sie uns Bescheid](/kontakt/), wenn es wieder passiert.' },
    ],
  },
  mag: {
    intro:
      'MAG-Boxen brauchen keine App. Sie laden TVCorn über ein Portal, das die Box an ihrer MAC-Adresse erkennt. Wir verknüpfen die Box mit Ihrem Abo und senden Ihnen eine [Portal-Adresse](/hilfe/erste-schritte/#anmeldearten), die Sie in den Einstellungen eintragen.',
    requirements: ['Eine MAG-Box, verbunden mit Fernseher und Internet', 'Die MAC-Adresse auf dem Aufkleber unter der Box (sie beginnt meist mit 00:1A:79)'],
    steps: [
      { title: 'MAC-Adresse senden', body: 'Schicken Sie die MAC-Adresse vom Aufkleber an TVCorn [per WhatsApp](/kontakt/). Wir ordnen sie Ihrem Abo zu und antworten mit Ihrer Portal-URL.' },
      { title: 'Portal-Einstellungen öffnen', body: 'Gehen Sie an der Box zu Einstellungen → Systemeinstellungen → Server → Portale.' },
      { title: 'Portal hinzufügen', body: 'Nennen Sie Portal 1 „TVCorn“, tragen Sie die Portal-URL genau so ein, wie sie gesendet wurde, und speichern Sie mit OK.' },
      { title: 'Box neu starten', body: 'Wählen Sie „Portal neu starten“ oder ziehen Sie den Stecker zehn Sekunden lang. Die TVCorn-Senderliste lädt beim Start.' },
    ],
    troubleshooting: [
      { q: 'Beim Start erscheint „Authentifizierung fehlgeschlagen“', a: 'Vergleichen Sie die gesendete MAC-Adresse Zeichen für Zeichen mit dem Aufkleber, prüfen Sie die Portal-URL auf Tippfehler und starten Sie neu. Der [Artikel zu den Anmeldearten](/hilfe/erste-schritte/#anmeldearten) erklärt Portal-Zugänge.' },
    ],
  },
  iphone: {
    intro: 'Mit einem Player aus dem App Store reist TVCorn auf iPhone und iPad mit: in die Küche, in den Garten oder ins Hotel im Ausland. Zu Hause passt es gut zum [Apple TV](/anleitungen/apple-tv/).',
    requirements: ['Ein iPhone oder iPad mit aktuellem iOS oder iPadOS'],
    steps: [
      { title: 'Player installieren', body: 'Öffnen Sie den App Store, suchen Sie den vorgeschlagenen Player und tippen Sie auf „Laden“.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: auf den Fernseher spiegeln', body: 'Die meisten Player unterstützen AirPlay. Tippen Sie in der App auf das AirPlay-Symbol oder öffnen Sie das Kontrollzentrum und wählen „Bildschirmsynchronisierung“.' },
    ],
    troubleshooting: [
      { q: 'Das Video stoppt mit mobilen Daten', a: 'Öffnen Sie Einstellungen → Mobiles Netz und erlauben Sie dem Player die Datennutzung. Live-TV verbraucht viel Datenvolumen, und der [Ratgeber gegen Ruckeln](/blog/iptv-ruckelt-beheben/) hat Tipps, um den Verbrauch zu senken.' },
    ],
  },
  android: {
    intro: 'Google Play bietet viele IPTV-Player für Android-Handys und -Tablets, daher begleitet TVCorn Sie überall dort, wo Sie eine [stabile Verbindung](/blog/iptv-ruckelt-beheben/) haben.',
    requirements: ['Ein Android-Handy oder -Tablet mit Google Play'],
    steps: [
      { title: 'Player herunterladen', body: 'Öffnen Sie Google Play, suchen Sie den empfohlenen Player und tippen Sie auf „Installieren“.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: auf den Fernseher übertragen', body: 'Unterstützt der Player Chromecast, tippen Sie bei laufendem Sender auf das Cast-Symbol, um ihn an Ihren Fernseher zu senden.' },
    ],
    troubleshooting: [
      { q: 'Die Wiedergabe stoppt, wenn der Bildschirm ausgeht', a: 'Öffnen Sie Einstellungen → Apps → Ihr Player → Akku und erlauben Sie uneingeschränkte Hintergrundaktivität.' },
    ],
  },
  windows: {
    intro: 'Auf einem Windows-PC nutzen Sie entweder einen eigenen IPTV-Player aus dem Microsoft Store oder laden die Playlist in einen Mediaplayer wie VLC. Die [Anleitung für den Mac](/anleitungen/mac/) verläuft fast gleich.',
    requirements: ['Ein PC mit Windows 10 oder Windows 11'],
    steps: [
      { title: 'Player wählen', body: 'Installieren Sie den vorgeschlagenen IPTV-Player aus dem Microsoft Store oder laden Sie VLC von der offiziellen Website herunter.' },
      { title: 'Playlist laden', body: 'In einem IPTV-Player melden Sie sich wie im nächsten Schritt beschrieben an. In VLC wählen Sie Medien → Netzwerkstream öffnen, fügen Ihren [M3U-Link](/hilfe/erste-schritte/#anmeldearten) ein und drücken „Wiedergabe“.' },
      loginStep,
      { title: 'Sender durchsuchen', body: 'In VLC zeigt Strg + L die ganze Playlist. Ein eigener IPTV-Player bietet zusätzlich Gruppen, Favoriten und den Programmführer.' },
    ],
    troubleshooting: [
      { q: 'VLC spielt nur einen Sender', a: 'Öffnen Sie Ansicht → Wiedergabeliste (Strg + L), um alle Sender zu sehen und zwischen ihnen zu wechseln.' },
    ],
  },
  mac: {
    intro: 'Auf dem Mac schauen Sie TVCorn in einem nativen Player aus dem Mac App Store oder öffnen die Playlist in VLC, genau wie auf einem [Windows-PC](/anleitungen/windows/).',
    requirements: ['Ein Mac mit aktuellem macOS'],
    steps: [
      { title: 'Player wählen', body: 'Installieren Sie den empfohlenen Player aus dem Mac App Store oder laden Sie VLC von der offiziellen Website herunter.' },
      { title: 'Playlist laden', body: 'In einem IPTV-Player geben Sie Ihre TVCorn-Zugangsdaten ein. In VLC wählen Sie Ablage → Netzwerk öffnen, fügen Ihren [M3U-Link](/hilfe/erste-schritte/#anmeldearten) ein und klicken auf „Öffnen“.' },
      loginStep,
      { title: 'Sender durchsuchen', body: 'In VLC zeigt Fenster → Wiedergabeliste jeden Sender. Eigene Player bieten Gruppen, Favoriten und den Programmführer.' },
    ],
    troubleshooting: [
      { q: 'macOS blockiert die App', a: 'Apps von außerhalb des App Stores brauchen unter Systemeinstellungen → Datenschutz & Sicherheit womöglich eine Freigabe. Laden Sie nur aus dem App Store oder von der Seite des Entwicklers und [fragen Sie uns](/kontakt/), wenn Sie unsicher sind.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `IPTV einrichten auf ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Welcher Player ist auf ${d.short} der beste?`,
          a: 'Apps ändern sich oft, deshalb nennt Ihnen das [TVCorn-Team](/kontakt/) eine, die heute auf Ihrem genauen Modell gut läuft. Fragen Sie jederzeit auf WhatsApp nach.',
        },
        {
          q: `Gilt ein Abo für ${d.short} und meine anderen Geräte?`,
          a: 'Ja. Richten Sie den Player auf allen Geräten ein, die Sie besitzen. Wie viele gleichzeitig streamen dürfen, hängt von den [Bildschirmen in Ihrem Abo](/preise/) ab.',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
