import Link from 'next/link';
import { DeviceCard } from '@/components/Sections';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups, supportedDevices } from '@/data/devices';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'TVCorn Geräte: IPTV auf Firestick, Smart TV, MAG & PC';
const description =
  'TVCorn läuft auf Firestick, Samsung- und LG-TVs, Android TV, Apple TV, MAG, iPhone, Android, Windows und Mac. Bestes IPTV Abo mit 50.000+ Sendern in 4K.';
const path = '/geraete/';

export const metadata = buildMetadata({ title, description, path });

export default function DevicesPage() {
  const crumbs = [{ name: 'Geräte', path }];
  const list = supportedDevices();
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Unterstützte Geräte"
        title="Auf welchen Geräten läuft TVCorn?"
        lead="TVCorn streamt über Player-Apps, daher kann es nahezu jeder aktuelle Fernseher, Stick, jede Set-Top-Box, jedes Handy, Tablet und jeder Computer abspielen. Suchen Sie unten Ihr Gerät, sehen Sie, welchen App-Store es nutzt, und öffnen Sie die [Anleitung](/anleitungen/). Ein Abo deckt alle ab, die Bildschirmzahl bestimmt, wie viele gleichzeitig laufen."
      />
      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = list.filter((d) => d.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((d, i) => (
                    <Reveal key={d.slug} delay={(i % 4) * 0.05}>
                      <DeviceCard device={d} />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
          <p className="muted" style={{ marginTop: 40 }}>
            Ihr Gerät fehlt? Alles, was einen Player mit Xtream- oder M3U-Unterstützung ausführt, sollte funktionieren. <Link href="/kontakt/">Fragen Sie das Team</Link> vor der Bestellung oder lesen Sie über die{' '}
            <Link href="/hilfe/erste-schritte/#anmeldearten">IPTV-Anmeldearten</Link>.
          </p>
        </div>
      </section>
      <CtaBand
        title="Unsicher, welches Gerät Sie nutzen sollen?"
        text="Sagen Sie dem [TVCorn-Team](/kontakt/), was an Ihrem Fernseher hängt, und wir nennen Ihnen die reibungsloseste Lösung. Auch der [Artikel zu den Anmeldearten](/hilfe/erste-schritte/#anmeldearten) vergleicht sie."
        primary={{ href: '/anleitungen/', label: 'Anleitungen öffnen' }}
        whatsappMessage={whatsappMessages.support}
      />
    </>
  );
}
