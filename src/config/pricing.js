/** TVCorn: Preiskonfiguration (alle Preise der Website kommen von hier, in Euro, deutsches Format). */

export const pricingConfig = {
  currency: 'EUR',
  currencySymbol: '€',
  deviceOptions: [1, 2, 3],
  defaultDevices: 1,

  durations: [
    { id: '1-month', months: 1, label: '1 Monat', enabled: false },
    { id: '3-months', months: 3, label: '3 Monate', enabled: true },
    { id: '6-months', months: 6, label: '6 Monate', enabled: true },
    { id: '12-months', months: 12, label: '12 Monate', enabled: true },
    { id: '24-months', months: 24, label: '24 Monate', enabled: false },
  ],

  /** prices[devices][durationId] (Euro, deutsche Preise) */
  prices: {
    1: {
      '1-month': { price: 14.99, compareAtPrice: null },
      '3-months': { price: 24.99, compareAtPrice: null },
      '6-months': { price: 39.99, compareAtPrice: null },
      '12-months': { price: 59.99, compareAtPrice: null },
      '24-months': { price: 99.99, compareAtPrice: null },
    },
    2: {
      '1-month': { price: 26.98, compareAtPrice: null },
      '3-months': { price: 44.98, compareAtPrice: 49.98 }, // 2 × 24,99 = 49,98, minus 10 %
      '6-months': { price: 71.98, compareAtPrice: 79.98 }, // 2 × 39,99 = 79,98, minus 10 %
      '12-months': { price: 107.98, compareAtPrice: 119.98 }, // 2 × 59,99 = 119,98, minus 10 %
      '24-months': { price: 179.98, compareAtPrice: null },
    },
    3: {
      '1-month': { price: 44.97, compareAtPrice: null },
      '3-months': { price: 74.97, compareAtPrice: null },
      '6-months': { price: 119.97, compareAtPrice: null },
      '12-months': { price: 179.97, compareAtPrice: null },
      '24-months': { price: 299.97, compareAtPrice: null },
    },
  },

  /** Visual highlight. Set to a duration id, or null for none. */
  highlightedDuration: '12-months',
  badges: {
    '12-months': 'Beste Wahl',
  },

  /**
   * Features included in every plan. Items with `requires` only show when that
   * fact in config/site.js is confirmed true.
   */
  features: [
    { text: '50.000+ Live-Sender aus aller Welt' },
    { text: '200.000+ Filme und Serien auf Abruf', requires: 'vodCount' },
    { text: 'Streams in 4K Ultra HD und Full HD', requires: 'maxQuality' },
    { text: 'EPG: Programmführer direkt auf dem Bildschirm', requires: 'epgAvailable' },
    { text: 'Anmeldung per Xtream Codes, M3U oder MAG-Portal' },
    { text: 'Fire TV, Smart TV, MAG, Handy, Tablet, PC und Mac' },
    { text: 'Gratis-Test auf Anfrage, vor dem Bezahlen' },
    { text: '5 Tage Erstattung bei ungelösten technischen Fehlern' },
    { text: 'WhatsApp-Support rund um die Uhr', requires: 'supportHours' },
    { text: 'Replay auf ausgewählten Sendern', requires: 'catchUpAvailable' },
  ],
};

export const comparisonRows = [
  { id: 'duration', label: 'Laufzeit', value: (d) => d.label },
  { id: 'connections', label: 'Bildschirme gleichzeitig', value: (_d, devices) => `${devices}` },
  { id: 'quality', label: 'Bildqualität', fact: 'maxQuality' },
  { id: 'epg', label: 'EPG-Programmführer', fact: 'epgAvailable' },
  { id: 'login', label: 'Xtream Codes & M3U', value: () => true },
  { id: 'devices', label: 'Unterstützte Geräte', value: () => 'Smart TV, Fire TV, MAG, Handy, PC & Mac' },
  { id: 'guides', label: 'Anleitungen Schritt für Schritt', value: () => true },
  { id: 'support', label: 'Hilfe per WhatsApp', fact: 'supportHours' },
];

/**
 * Reseller credit packages (owner playbook).
 * 1 credit = 1 month of service for one client connection.
 */
export const resellerConfig = {
  enabled: true,
  creditMeaning: '1 Credit = 1 Monat Dienst für einen Kundenanschluss',
  packages: [
    { credits: 120, price: 349 },
    { credits: 240, price: 699 },
    { credits: 360, price: 1049 },
    { credits: 480, price: 1399 },
    { credits: 600, price: 1749 },
  ],
};
