/**
 * Navigation. Ein Eintrag mit `children` wird am Desktop zum Dropdown
 * (und im mobilen Menü zu einer einfachen Linkliste).
 */
export const mainNav = [
  { href: '/', label: 'Start' },
  { href: '/preise/', label: 'Preise' },
  { href: '/funktionen/', label: 'Funktionen' },
  { href: '/sender/', label: 'Sender' },
  { href: '/anleitungen/', label: 'Anleitungen' },
  { href: '/reseller/', label: 'Reseller' },
  {
    label: 'Hilfe',
    href: '/hilfe/',
    children: [
      { href: '/hilfe/', label: 'Hilfe-Center', text: 'Anmeldung, Wiedergabe und Einrichtung' },
      { href: '/faq/', label: 'FAQ', text: 'Schnelle Antworten vor der Bestellung' },
      { href: '/geraete/', label: 'Geräte', text: 'Alle Bildschirme, auf denen TVCorn läuft' },
      { href: '/blog/', label: 'Ratgeber', text: 'Ausführliche IPTV-Artikel' },
      { href: '/kontakt/', label: 'Kontakt', text: 'Das Team jederzeit anschreiben' },
    ],
  },
];

/** Zusätzliche Links nur im mobilen Menü. */
export const mobileExtraNav = [
  { href: '/gratis-test/', label: 'Gratis-Test' },
  { href: '/ueber-uns/', label: 'Über uns' },
];

export const footerNav = [
  {
    title: 'Angebot',
    links: [
      { href: '/preise/', label: 'Abos & Preise' },
      { href: '/gratis-test/', label: 'Gratis-Test' },
      { href: '/funktionen/', label: 'Funktionen' },
      { href: '/sender/', label: 'Sender' },
      { href: '/geraete/', label: 'Geräte' },
      { href: '/bestellen/', label: 'Bestellformular' },
    ],
  },
  {
    title: 'Einrichten',
    links: [
      { href: '/anleitungen/firestick/', label: 'Firestick' },
      { href: '/anleitungen/samsung-tv/', label: 'Samsung TV' },
      { href: '/anleitungen/lg-tv/', label: 'LG TV' },
      { href: '/anleitungen/apple-tv/', label: 'Apple TV' },
      { href: '/anleitungen/mag/', label: 'MAG-Box' },
      { href: '/anleitungen/', label: 'Alle Anleitungen' },
    ],
  },
  {
    title: 'Hilfe',
    links: [
      { href: '/hilfe/', label: 'Hilfe-Center' },
      { href: '/faq/', label: 'FAQ' },
      { href: '/blog/', label: 'Ratgeber' },
      { href: '/kontakt/', label: 'Kontakt' },
      { href: '/reseller/', label: 'Für Reseller' },
      { href: '/ueber-uns/', label: 'Über TVCorn' },
    ],
  },
  {
    title: 'Rechtliches',
    links: [
      { href: '/agb/', label: 'AGB' },
      { href: '/datenschutz/', label: 'Datenschutz' },
      { href: '/erstattung/', label: 'Erstattung' },
      { href: '/urheberrecht/', label: 'Urheberrecht' },
    ],
  },
];
