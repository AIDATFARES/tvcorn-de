import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import ScreenGallery from '@/components/ScreenGallery';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { categories, categoryTabs } from '@/data/content';
import { serviceStats } from '@/lib/stats';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'TVCorn Sender: 50.000+ Live-TV-Sender & 200.000+ VOD';
const description =
  'TVCorn Sender: 50.000+ Live-Sender und 200.000+ VOD-Filme und Serien in 4K und Full HD. Das beste IPTV Abo für Sport, Nachrichten, Kinder und Weltfernsehen.';
const path = '/sender/';

export const metadata = buildMetadata({ title, description, path });

export default function ChannelsPage() {
  const crumbs = [{ name: 'Sender', path }];
  const groups = categoryTabs.filter((t) => t.id !== 'all').map((t) => ({ ...t, items: categories.filter((c) => c.tab === t.id) }));
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Sender & Videothek"
        title="50.000+ Live-Sender und 200.000+ VOD-Titel"
        lead="Das TVCorn-Angebot ist nach Art und Land sortiert, sodass Live-Sport, Nachrichten, Kinderfernsehen und Weltpakete nah beieinander liegen. Jedes [Abo](/preise/) enthält alles, in 4K oder Full HD, mit Programmführer."
      />

      <section className="section section--tight" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Echte Player-Oberfläche & 4K-Streams" title="So zeigt der Player das Angebot" id="gallery-title">
            Jede Aufnahme stammt aus einer Player-App, die beim Dienst angemeldet ist: Live-Spiele neben dem Programm, Vollprogramme, Premium-Drama und die Videothek. Klicken Sie auf einen Screenshot, um ihn groß zu öffnen.
          </SectionHead>
          <ul className="stat-tiles">
            {serviceStats().map((s) => (
              <li key={s.label}><strong>{s.value}</strong> <span>{s.label}</span></li>
            ))}
          </ul>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Diese Sender auf Ihrem eigenen Bildschirm?</p>
              <p>Wählen Sie ein <Link href="/preise/">Abo</Link> oder prüfen Sie zuerst Ihr <Link href="/geraete/">Gerät</Link>.</p>
            </div>
            <div className="btn-row">
              <Link href="/preise/" className="btn btn--primary">Abos ansehen <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Zu einem Sender fragen</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="groups-title">
        <div className="container">
          <SectionHead eyebrow="So ist es geordnet" title="Fünf Bereiche, ein TVCorn-Zugang" id="groups-title">
            Sendernamen und Pakete ändern sich mit der Zeit. Statt einer Liste, die bald veraltet, zeigen wir, wie das Angebot geordnet ist. Brauchen Sie einen bestimmten Sender? [Fragen Sie uns](/kontakt/) oder suchen Sie ihn im [Gratis-Test](/gratis-test/).
          </SectionHead>
          <div className="channel-groups">
            {groups.map((g) => (
              <Reveal key={g.id} className="channel-group">
                <h3 className="channel-group__title">{g.label}</h3>
                <ul>
                  {g.items.map((c) => (
                    <li key={c.id} className={`bento__card bento__card--${c.tone} bento__card--static`}>
                      <div className="bento__head">
                        <span className="bento__icon"><Icon name={c.icon} /></span>
                        <h4 className="bento__title">{c.title}</h4>
                      </div>
                      <p>{c.text}</p>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="quality-title">
        <div className="container split">
          <Reveal className="split__media">
            <div className="media-frame">
              <Image src="/images/player/tc-weltnachrichten.webp" alt="TVCorn-Player mit einem Weltnachrichten-Sender, dessen aktuelle Sendung neben dem Livebild steht" width={1920} height={950} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
            </div>
          </Reveal>
          <div>
            <SectionHead eyebrow="Bild & Programmführer" title="Was Sie auf dem Bildschirm sehen" id="quality-title" />
            <ul className="check-list check-list--big">
              <li><Icon name="check" /> <span><strong>4K und Full HD.</strong> Viele Sender und Titel laufen in 4K, der Rest in Full HD. Leitung und Gerät setzen die Grenze, wie der <Link href="/blog/iptv-ruckelt-beheben/">Ratgeber gegen Ruckeln</Link> zeigt.</span></li>
              <li><Icon name="check" /> <span><strong>Ein gefüllter Programmführer.</strong> Jetzt und Nächstes für jeden Sender in Apps mit EPG-Unterstützung. Lesen Sie, <Link href="/hilfe/erste-schritte/#epg-programmfuehrer">wie der EPG funktioniert</Link>.</span></li>
              <li><Icon name="check" /> <span><strong>99,9 % Server-Verfügbarkeit.</strong> Macht ein Sender Probleme, nennt die Seite <Link href="/hilfe/stoerungen/">Störungen beheben</Link>, was Sie probieren können.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <CtaBand
        title="Prüfen Sie zuerst Ihren Lieblingssender"
        text="Fragen Sie uns vor dem Kauf oder suchen Sie ihn selbst in einem [Gratis-Test](/gratis-test/)."
        primary={{ href: '/preise/', label: 'TVCorn-Abos ansehen' }}
        whatsappMessage={whatsappMessages.channels}
        whatsappLabel="Zu einem Sender fragen"
      />
    </>
  );
}
