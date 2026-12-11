import { facts } from '@/config/site';

const plus = (n) => `${n.toLocaleString('de-DE')}+`;

/** Headline service stats — only confirmed facts from config/site.js; a stat is hidden while its value is null. */
export function serviceStats() {
  return [
    facts.maxQuality && { value: '4K & FHD', label: 'Ultra-HD-Streams' },
    facts.channelCount && { value: plus(facts.channelCount), label: 'Live-Sender' },
    facts.vodCount && { value: plus(facts.vodCount), label: 'Filme & Serien (VOD)' },
    facts.serverUptime && { value: facts.serverUptime, label: 'Server-Verfügbarkeit' },
  ].filter(Boolean);
}
