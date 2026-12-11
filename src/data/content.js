/** Marketing-Bausteine. Jede Aussage in dieser Datei muss für TVCorn stimmen. */

/**
 * Inhaltsbereiche (Startseite + /sender/).
 * Keine Senderzahlen pro Bereich: Nur die bestätigten Gesamtzahlen werden genannt.
 */
export const categoryTabs = [
  { id: 'all', label: 'Alles' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Filme & Serien' },
  { id: 'live', label: 'Nachrichten & Sender' },
  { id: 'family', label: 'Familie' },
  { id: 'world', label: 'Weltfernsehen' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Fußball, Liga für Liga', text: 'Bundesliga und 2. Liga, DFB-Pokal, europäische Pokalabende und Länderspielwochen. Die Anstoßzeiten stehen im Programmführer, bevor das Spiel beginnt.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'Handball, Eishockey, Basketball und NFL', text: 'Sportsender und einzelne Spielkanäle, damit ein bestimmtes Spiel an einem Abend mit einem Dutzend Partien leicht zu finden ist.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Motorsport und Kampfabende', text: 'Formel-1-Wochenenden, Boxkämpfe und MMA-Events haben eigene Gruppen und sind leicht zu finden, wenn sie laufen.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'Eine große Filmbibliothek', text: 'Neuheiten, alte Lieblingsfilme und Genre-Regale in einer Videothek mit über 200.000 Titeln, jeweils mit Poster und kurzer Handlung.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Ganze Serien, Staffel für Staffel', text: 'Serie wählen, Staffel wählen, Play drücken. Sie starten bei Folge eins oder machen dort weiter, wo Sie gestern aufgehört haben.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'Ein eigenes 4K-Regal', text: 'Ultra-HD-Sender und -Titel sind zusammengefasst, mit Full-HD-Kopien in der Nähe für langsamere Leitungen oder ältere Fernseher.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'Nachrichten rund um die Uhr', text: 'Nationale und internationale Nachrichtensender, die rund um die Uhr laufen, von der Morgenausgabe bis zur Eilmeldung.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Vollprogramme und Regionalsender', text: 'Große Sender und ihre Regionalprogramme, nach Region sortiert, mit der aktuellen und der nächsten Sendung.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Doku, Kochen und Musik', text: 'Reise-, Koch-, Natur-, Reality- und Musiksender für die Abende ohne großes Spiel.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Kindersender', text: 'Zeichentrick- und Kindersender sind separat gruppiert, und die meisten Player-Apps lassen Sie Erwachsenengruppen ausblenden.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Familienfilmabend', text: 'Animationsfilme und familienfreundliche Filme in der Videothek für einen Sonntagnachmittag auf dem Sofa.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Fernsehen aus der Heimat, wo auch immer sie liegt', text: 'Pakete aus Europa, der Türkei, Osteuropa, dem Nahen Osten, Afrika und Asien, praktisch für Haushalte, die in zwei Sprachen schauen.' },
];

export const steps = [
  { n: 1, title: 'Abo wählen', text: 'Wählen Sie auf der [Preisseite](/preise/) 1, 2 oder 3 Bildschirme und 3, 6 oder 12 Monate. Lieber erst testen? Fragen Sie einen [Gratis-Test](/gratis-test/) an.', href: '/preise/', cta: 'Abos ansehen' },
  { n: 2, title: 'Per WhatsApp schreiben', text: 'Die Schaltfläche öffnet eine fertig geschriebene Nachricht. Sobald die Zahlung geklärt ist, kommt Ihr [Xtream-, M3U- oder MAG-Zugang](/hilfe/erste-schritte/#anmeldearten) im selben Chat an.', href: '/bestellen/', cta: 'Bestellformular nutzen' },
  { n: 3, title: 'Installieren und schauen', text: 'Folgen Sie der [Anleitung für Ihr Gerät](/anleitungen/), tragen Sie den Zugang ein, und die Senderliste lädt. Wenn Sie hängen bleiben, ist das Team online.', href: '/anleitungen/', cta: 'Anleitungen öffnen' },
];

/** Nur echte Kundenbewertungen. Leer lassen, bis es echte, freigegebene Bewertungen gibt. */
export const reviews = [];

/**
 * Echte Player-Screenshots: App-Titelleiste abgeschnitten, auf 1920 px Breite
 * hochskaliert und ohne Neukomprimierung ausgeliefert. Beschreibungen nennen
 * nur, was sichtbar ist; die Sender kommen aus der ganzen Welt.
 */
export const screenFilters = [
  { id: 'all', label: 'Alle' },
  { id: 'sport', label: 'Live-Sport' },
  { id: 'live', label: 'Live-TV & Nachrichten' },
  { id: 'vod', label: '4K-Filme & Serien' },
];

const S = (name) => `/images/player/${name}.webp`;

/** Größe jedes aufbereiteten Screenshots. */
const SIZE = {
  'tc-serien-4k': [1920, 952], 'tc-anime-bibliothek': [1920, 951], 'tc-familienserien': [1920, 951],
  'tc-football-samstag': [1920, 951], 'tc-basketball': [1920, 946],
  'tc-sender-abend': [1920, 947], 'tc-weltnachrichten': [1920, 950], 'tc-sportstudio': [1920, 946],
  'tc-motorsport': [1920, 946], 'tc-fussball-replay': [1920, 952],
  'tc-drama-kanal': [1920, 918], 'tc-eishockey-live': [1920, 968],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

export const screens = [
  { id: 'hockey', cat: 'sport', tag: 'Eishockey', image: S('tc-eishockey-live'), title: 'Live-Eishockey mit dem Programm darunter', text: 'Ein Eishockeyspiel im Fenster, daneben eine Liste von Sportsendern und darunter die Programmleiste des Abends.' },
  { id: 'series-4k', cat: 'vod', tag: '4K-Serien', image: S('tc-serien-4k'), title: 'Ein Regal mit Ultra-HD-Serien', text: 'Poster-Kacheln mit Jahr und Bewertung in einer 4K-Serienkategorie, neben einer langen Spalte weiterer Seriengruppen.' },
  { id: 'gridiron', cat: 'sport', tag: 'Football', image: S('tc-football-samstag'), title: 'College-Football am Samstag', text: 'Ein Live-Spiel auf einem Sportsender, während die Gruppe weitere Begegnungen mit Anstoßzeiten auflistet.' },
  { id: 'anime', cat: 'vod', tag: 'Anime', image: S('tc-anime-bibliothek'), title: 'Eine Anime-Bibliothek als Poster-Raster', text: 'Lang laufende Serien und neue Staffeln nebeneinander, jede Kachel mit Bewertung und Erscheinungsjahr.' },
  { id: 'replay-night', cat: 'sport', tag: 'Fußball', image: S('tc-fussball-replay'), title: 'Europapokal-Wiederholung', text: 'Ein Wiederholungskanal mit Spieluhr und Spielstand in der Bildecke.' },
  { id: 'drama', cat: 'live', tag: 'Premium', image: S('tc-drama-kanal'), title: 'Ein Premium-Dramakanal', text: 'Ein Historiendrama im Vorschaufenster, daneben die übrigen Sender dieser Premium-Gruppe.' },
  { id: 'family-series', cat: 'vod', tag: 'Familie', image: S('tc-familienserien'), title: 'Zeichentrick- und Familienserien', text: 'Eine Familienkategorie, nach Hinzufügedatum sortiert, mit Zeichentrick- und Realserien-Postern im Raster.' },
  { id: 'paddock', cat: 'sport', tag: 'Motorsport', image: S('tc-motorsport'), title: 'Rennwochenende aus dem Fahrerlager', text: 'Eine Motorsport-Gruppe mit Sendern in mehreren Sprachen und einem Interview aus dem Fahrerlager vor dem Rennen.' },
  { id: 'bulletin', cat: 'live', tag: 'Nachrichten', image: S('tc-sender-abend'), title: 'Vollprogramme zur Nachrichtenzeit', text: 'Eine Gruppe von Vollprogrammen, jeweils mit der aktuellen Sendung, während eine Abendausgabe läuft.' },
  { id: 'hoops', cat: 'sport', tag: 'Basketball', image: S('tc-basketball'), title: 'Basketball, ein Spiel pro Kanal', text: 'Eigene Kanäle für jedes Spiel, im Player laufen die Schlussminuten einer Partie.' },
  { id: 'world-news', cat: 'live', tag: 'Weltnachrichten', image: S('tc-weltnachrichten'), title: 'Weltnachrichten rund um die Uhr', text: 'Eine Nachrichtenkategorie, in der jeder Sender neben dem Livebild seine aktuelle Sendung nennt.' },
  { id: 'studio', cat: 'sport', tag: 'Sport-TV', image: S('tc-sportstudio'), title: 'Ein nummeriertes Sportpaket', text: 'Premium-Sportsender einzeln aufgelistet, im Player läuft eine Studio-Analyse.' },
];

/** Kennzahlen (nur bestätigte Fakten, siehe config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50.000+', label: 'Live-Sender' },
  { icon: 'film', value: '200.000+', label: 'Filme & Serien (VOD)' },
  { icon: 'spark', value: '4K & FHD', label: 'Bildqualität' },
  { icon: 'shield', value: '99,9 %', label: 'Server-Verfügbarkeit' },
  { icon: 'epg', value: 'EPG', label: 'Programmführer inklusive' },
  { icon: 'screens', value: '1 bis 3', label: 'Bildschirme pro Abo' },
  { icon: 'chat', value: 'Rund um die Uhr', label: 'WhatsApp-Support' },
  { icon: 'globe', value: 'DE, AT, CH', label: 'Heimatmärkte' },
];

export const features = [
  { icon: 'spark', title: 'Bild bis 4K', text: 'Viele Sender und Titel streamen in 4K Ultra HD, der Rest in Full HD. Das Endergebnis hängt auch von Ihrem Gerät und [Ihrer Internetleitung](/blog/iptv-ruckelt-beheben/) ab.' },
  { icon: 'epg', title: 'Ein richtiger Programmführer', text: 'Der [EPG-Programmführer](/hilfe/erste-schritte/#epg-programmfuehrer) lädt in unterstützten Apps, sodass Sie das Programm des Abends lesen, statt durch die Sender zu zappen.' },
  { icon: 'devices', title: 'Läuft auf Ihren Geräten', text: 'Richten Sie eine Player-App auf einem [Gerät ein, das Sie schon besitzen](/geraete/): Fire TV, Smart TV, Apple TV, MAG-Box, Handy, Tablet oder Computer.' },
  { icon: 'doc', title: 'Drei Arten der Anmeldung', text: 'Xtream Codes, ein M3U-Link oder ein MAG-Portal. Der [Artikel zu den Anmeldearten](/hilfe/erste-schritte/#anmeldearten) sagt, was zu welcher App passt.' },
  { icon: 'grid', title: 'Aufgeräumte Sendergruppen', text: 'Sport, Nachrichten, Filme, Kinder und Weltfernsehen sind nach Art und Land sortiert, sodass sich die [Senderübersicht](/sender/) leicht durchsuchen lässt.' },
  { icon: 'screens', title: '1, 2 oder 3 Bildschirme', text: 'Installieren Sie die App auf so vielen Geräten, wie Sie möchten. Die [Bildschirmzahl Ihres Abos](/preise/) bestimmt, wie viele gleichzeitig laufen.' },
  { icon: 'chat', title: 'Menschen auf WhatsApp', text: 'Schreiben Sie dem [Support-Team](/hilfe/) zu jeder Stunde. Eine echte Person schaut sich Ihre Einrichtung an und antwortet mit einer Lösung.' },
  { icon: 'gift', title: 'Erst testen, dann kaufen', text: 'Fragen Sie einen [Gratis-Test](/gratis-test/) an und sehen Sie zuerst, wie das Bild auf Ihrem Fernseher und Ihrer Leitung aussieht.' },
];

/** Kurze Zusagen neben den Abos. */
export const promises = [
  { icon: 'gift', title: 'Erst gratis testen', text: 'Ein [Gratis-Test](/gratis-test/) lässt Sie TVCorn auf Ihrem eigenen Bildschirm ausprobieren, bevor Sie etwas zahlen.' },
  { icon: 'plans', title: 'Klare Preise', text: '[Jedes Abo](/preise/) nennt seine Laufzeit, seine Bildschirme und die Kosten pro Monat. Keine Bindung, keine versteckten Extras.' },
  { icon: 'shield', title: '5 Tage Erstattung', text: 'Stoppt ein technischer Fehler die Wiedergabe und der Support kann ihn nicht beheben, gelten in den ersten 5 Tagen die [Erstattungsregeln](/erstattung/).' },
  { icon: 'globe', title: 'Gemacht für den DACH-Raum', text: 'Für Zuschauer in Deutschland, Österreich und der Schweiz, mit Sendern aus allen Teilen der Welt.' },
];
