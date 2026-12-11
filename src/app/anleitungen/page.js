import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups } from '@/data/devices';
import { guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'TVCorn Anleitungen: IPTV einrichten mit Xtream, M3U, MAG';
const description =
  'TVCorn Anleitungen für 10 Geräte: Firestick, Samsung, LG, Apple TV, MAG, Handys und PCs. Das beste IPTV Abo in Minuten einrichten, Hilfe rund um die Uhr.';
const path = '/anleitungen/';

export const metadata = buildMetadata({ title, description, path });

export default function InstallationIndex() {
  const crumbs = [{ name: 'Anleitungen', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Anleitungen"
        title="TVCorn auf Ihrem Gerät einrichten"
        lead="Wählen Sie das Gerät, auf dem Sie schauen, und folgen Sie seiner Anleitung, vom Laden des Players bis zum ersten laufenden Sender. Die meisten Installationen dauern wenige Minuten. Sieht Ihr Bildschirm anders aus als in den Schritten, führt Sie das TVCorn-Team auf WhatsApp zu jeder Stunde durch, und das [Hilfe-Center](/hilfe/) deckt die üblichen Fehler ab."
      />

      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = guides.filter((gd) => gd.device.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((gd, i) => (
                    <Reveal key={gd.slug} delay={(i % 4) * 0.05}>
                      <Link href={`/anleitungen/${gd.slug}/`} className="device-card">
                        <div className="icon-badge"><Icon name={gd.device.icon} /></div>
                        <h3>{gd.device.name}</h3>
                        <p>{gd.steps.length} Schritte · {gd.device.store ? gd.device.store : 'Portal-Anmeldung, keine App nötig'}</p>
                        <span className="text-link">Anleitung lesen <Icon name="arrow" /></span>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="Bevor Sie anfangen" title="Halten Sie diese drei Dinge bereit" />
          <div className="grid grid--3">
            <div className="card">
              <div className="icon-badge"><Icon name="doc" /></div>
              <h3>Ihr Zugang</h3>
              <p>Er kommt, wenn Ihr Abo oder Test beginnt: ein <Link href="/hilfe/erste-schritte/#anmeldearten">Xtream-Codes-Zugang, ein M3U-Link</Link> oder eine MAG-Portal-Adresse.</p>
            </div>
            <div className="card">
              <div className="icon-badge"><Icon name="wifi" /></div>
              <h3>Eine stabile Verbindung</h3>
              <p>
                Rechnen Sie mit etwa 10 Mbit/s je Full-HD-Bildschirm und 25 Mbit/s oder mehr für 4K. Ein Netzwerkkabel schlägt WLAN, wie der <Link href="/blog/iptv-ruckelt-beheben/">Ratgeber gegen Ruckeln</Link> zeigt.
              </p>
            </div>
            <div className="card">
              <div className="icon-badge"><Icon name="play" /></div>
              <h3>Eine Player-App</h3>
              <p>Wenn Sie <Link href="/bestellen/">bestellen</Link> oder einen <Link href="/gratis-test/">Gratis-Test</Link> anfragen, nennen wir einen Player, der zu Ihrer Hardware passt.</p>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Lieber live angeleitet werden?"
        text="Senden Sie Ihr Gerätemodell über die [Kontaktseite](/kontakt/), und ein TVCorn-Teammitglied geht jeden Bildschirm mit Ihnen durch."
        primary={{ href: '/preise/', label: 'Abos ansehen' }}
        whatsappMessage={whatsappMessages.support}
        whatsappLabel="Gemeinsam einrichten"
      />
    </>
  );
}
