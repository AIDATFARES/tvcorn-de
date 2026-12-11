/**
 * TVCorn (Deutschland) — zentrale Geschäftskonfiguration.
 *
 * Jede Aussage der Website über das Angebot kommt aus dieser Datei
 * (oder ./pricing.js). `null` heißt "nicht bestätigt": die Oberfläche
 * blendet den Wert aus, statt zu raten. Nur belegbare Fakten eintragen.
 */

export const site = {
  name: 'TVCorn',
  shortName: 'TVCorn',
  /** Weitere Schreibweisen, unter denen Menschen suchen (strukturierte Daten). */
  alternateNames: ['TV Corn', 'Tvcorn', 'TVCORN', 'TVCorn IPTV', 'TV Corn IPTV', 'TVCorn Deutschland', 'tvcorn.de'],
  /** Datum der letzten inhaltlichen Änderung (lastmod der Sitemap). */
  contentUpdated: '2026-12-11',
  verification: { google: null, bing: null, yandex: null },
  legalName: null,
  /** www ist der kanonische Host. Niemals mit der Domain ohne www mischen. */
  url: 'https://www.tvcorn.de',
  locale: 'de',
  ogLocale: 'de_DE',
  tagline: 'IPTV Abo für Deutschland mit Bundesliga, Filmen und Serien in bis zu 4K.',
  description:
    'TVCorn (auch TV Corn): IPTV Abo für Deutschland mit 50.000+ Live-Sendern, 200.000+ Filmen und Serien auf Abruf, EPG, 1 bis 3 Bildschirmen und WhatsApp-Support rund um die Uhr.',
  ogImage: '/og/tvcorn-share.png',
  themeColor: '#121212',

  contact: {
    whatsappE164: '+447882781998',
    whatsappDigits: '447882781998',
    email: null,
  },

  social: [],
};

/** Bestätigte Fakten. `null` = unbestätigt → wird nicht angezeigt. */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99,9 %',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: 'rund um die Uhr',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true, // per WhatsApp auf Anfrage
  jurisdiction: null,
  servingRegions: ['Deutschland', 'Österreich', 'Schweiz', 'Europa'],
};

/** Vorausgefüllte WhatsApp-Nachrichten je Kontext. */
export const whatsappMessages = {
  general: 'Hallo TVCorn, ich hätte gern ein paar Infos zu Ihren IPTV-Abos.',
  header: 'Hallo TVCorn, ich habe eine Frage vor der Bestellung.',
  support: 'Hallo TVCorn, ich brauche Hilfe bei der Einrichtung.',
  help: (topic) => `Hallo TVCorn, ich habe den Hilfeartikel „${topic}“ gelesen und brauche weiterhin Unterstützung.`,
  installation: (device) => `Hallo TVCorn, bitte helfen Sie mir bei der Einrichtung auf meinem Gerät: ${device}.`,
  plan: (planLabel, devices) =>
    `Hallo TVCorn, ich möchte das Abo ${planLabel} mit ${devices} ${devices > 1 ? 'Bildschirmen' : 'Bildschirm'}. Wie geht es weiter?`,
  planPrice: (planLabel, devices, price) =>
    `Hallo TVCorn, ich möchte das Abo ${planLabel} mit ${devices} ${devices > 1 ? 'Bildschirmen' : 'Bildschirm'} für ${price}. Wie geht es weiter?`,
  channels: 'Hallo TVCorn, können Sie prüfen, ob bestimmte Sender, die ich schaue, im Angebot sind?',
  category: (name) => `Hallo TVCorn, ich möchte mehr zum Bereich „${name}“ wissen.`,
  freeTrial: 'Hallo TVCorn, ich möchte den Dienst gern mit einem Gratis-Test ausprobieren.',
  reseller: (credits, price) =>
    credits
      ? `Hallo TVCorn, ich interessiere mich für das Reseller-Paket mit ${credits} Credits (${price}).`
      : 'Hallo TVCorn, ich möchte Informationen zum Reseller-Programm.',
  resellerDemo: 'Hallo TVCorn, kann ich vor dem Kauf von Credits eine Vorführung des Reseller-Panels bekommen?',
  footer: 'Hallo TVCorn, ich habe eine Frage an Ihr Team.',
};
