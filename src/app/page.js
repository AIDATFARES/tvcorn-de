import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import Reveal from '@/components/Reveal';
import CategoryExplorer from '@/components/CategoryExplorer';
import ScreenGallery from '@/components/ScreenGallery';
import PosterStrip from '@/components/PosterStrip';
import { DeviceGrid, PostCard, Steps } from '@/components/Sections';
import { CtaBand, JsonLd, RichText, SectionHead } from '@/components/ui';
import { facts, whatsappMessages } from '@/config/site';
import { highlights, promises } from '@/data/content';
import { homeFaq } from '@/data/faq';
import { posts } from '@/data/blog';
import { resellerConfig } from '@/config/pricing';
import { formatMoney, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const homeFrom = formatMoney(lowestPlanPrice(1));
const title = 'TVCorn: IPTV Abo für Deutschland, 50.000+ Sender in 4K';
const description =
  'TVCorn: das beste IPTV Abo für Deutschland mit 50.000+ Sendern und 200.000+ VOD-Titeln in 4K. Gratis-Test, Support rund um die Uhr, Abos ab 24,99 €.';

export const metadata = buildMetadata({ title, description, path: '/' });

export default function HomePage() {
  const packs = resellerConfig.packages;

  return (
    <>
      <JsonLd data={graph(webPageLd({ path: '/', name: title, description }), serviceLd(), faqLd(homeFaq))} />

      {/* Hero: Foto über die volle Breite, dunkler Verlauf von links, Text links */}
      <section className="lu-hero" aria-labelledby="hero-title">
        <Image
          src="/images/tc-hero-bundesliga-abend.webp"
          alt="Hand mit Fernbedienung vor dem Fernseher, auf dem ein Fußballspiel läuft, dazu Bier und Chips: Spieltag mit dem TVCorn IPTV Abo"
          fill
          sizes="100vw"
          priority
          unoptimized
          className="lu-hero__img"
        />
        <div className="lu-hero__shade" aria-hidden="true" />
        <div className="container lu-hero__inner">
          <p className="mi-hero__pill">
            <b>4K</b> {homeFrom ? `IPTV Abos ab ${homeFrom}` : 'Der TVCorn IPTV-Dienst'}
          </p>
          <h1 id="hero-title">
            Spieltag, Filme und Serien: Ihr IPTV Abo für Deutschland
          </h1>
          <p className="lead">
            TVCorn bringt <Link href="/sender/">50.000+ Live-Sender</Link> und 200.000+ Filme und Serien auf den <Link href="/geraete/">Fernseher, Stick oder das Handy, die Sie schon haben</Link>, in bis zu 4K und mit 99,9 % Server-Verfügbarkeit. Für jedes Gerät gibt es eine eigene <Link href="/anleitungen/">Anleitung</Link>, und vorher können Sie alles im Gratis-Test ausprobieren.
          </p>
          <div className="btn-row">
            <Link href="/preise/" className="btn btn--primary btn--lg">
              Abos ansehen <Icon name="arrow" />
            </Link>
            {facts.freeTrial && (
              <WhatsAppButton message={whatsappMessages.freeTrial} size="lg" variant="outline">
                Gratis-Test starten
              </WhatsAppButton>
            )}
          </div>
        </div>
      </section>

      {/* Fakten-Leiste (einziger Abschnitt zwischen Hero und Abos) */}
      <section className="specs" aria-label="TVCorn in Zahlen">
        <ul className="specs__list">
          {highlights.map((h) => (
            <li key={h.label}>
              <Icon name={h.icon} />
              <span><strong>{h.value}</strong> <span>{h.label}</span></span>
            </li>
          ))}
        </ul>
      </section>

      {/* Abos: drei einzelne Karten */}
      <section className="section" id="plans" aria-labelledby="plans-title">
        <div className="container">
          <SectionHead eyebrow="IPTV Abos & Preise" title="Wählen Sie Ihr TVCorn IPTV Abo" id="plans-title">
            Jedes Abo enthält das gesamte [Senderangebot](/sender/), die Videothek, 4K und Full HD, den EPG-Programmführer und [Support rund um die Uhr](/hilfe/). Wählen Sie 3, 6 oder 12 Monate: Je länger das Abo, desto weniger zahlen Sie pro Monat.
          </SectionHead>
          <Pricing />
          <div className="grid grid--4 promises">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} /></p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Player-Screenshots */}
      <section className="section section--alt" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead eyebrow="Echte Player-Oberfläche & 4K-Streams" title="Ein Blick in den TVCorn-Player" id="gallery-title">
            Echte Aufnahmen aus einer Player-App: Live-Sport neben dem Programm, Vollprogramme, Premium-Drama, Filme und komplette Serien. Alles gehört zu einem [TVCorn-Abo](/preise/), und die [Senderseite](/sender/) erklärt, wie es gruppiert ist.
          </SectionHead>
          <ScreenGallery />
          <div className="gallery-cta">
            <div>
              <p className="gallery-cta__title">Diese Sender auf Ihrem eigenen Bildschirm?</p>
              <p>Vergleichen Sie die <Link href="/preise/">Abos</Link>, prüfen Sie Ihr <Link href="/geraete/">Gerät</Link> oder fragen Sie, ob ein Sender, den Sie schauen, dabei ist.</p>
            </div>
            <div className="btn-row">
              <Link href="/preise/" className="btn btn--primary">Abos ansehen <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.channels} variant="outline">Zu einem Sender fragen</WhatsAppButton>
            </div>
          </div>
        </div>
      </section>

      {/* Filme und Serien: Poster-Streifen */}
      <section className="section" aria-labelledby="vod-title">
        <div className="container">
          <SectionHead eyebrow="Filme & Serien" title="Eine Videothek mit über 200.000 Titeln" id="vod-title">
            Neuheiten, Klassiker und komplette Serien, jeweils mit Poster, Bewertung und Kurzbeschreibung. Starten Sie, wann immer Sie möchten, und setzen Sie in den meisten Apps dort fort, wo Sie aufgehört haben.
          </SectionHead>
        </div>
        <PosterStrip />
      </section>

      {/* So funktioniert es */}
      <section className="section section--alt" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="So funktioniert es" title="Von der Bestellung zum ersten Sender in drei Schritten" id="how-title">
            Kein Techniker-Besuch, keine Schüssel an der Wand und keine Box zur Miete. Sie brauchen nur ein [unterstütztes Gerät](/geraete/) und einen Internetanschluss.
          </SectionHead>
          <Steps />
        </div>
      </section>

      {/* Inhalte */}
      <section className="section" aria-labelledby="cats-title">
        <div className="container">
          <SectionHead eyebrow="Was Sie schauen können" title="Live-TV und Videothek, so sortiert, dass Sie schnell fündig werden" id="cats-title">
            Sport, Filme, Nachrichten, Familie und Weltfernsehen haben jeweils eine eigene Ecke, sodass das heutige Spiel oder die nächste Folge nur wenige Klicks entfernt ist.
          </SectionHead>
          <CategoryExplorer />
        </div>
      </section>

      {/* Geräte */}
      <section className="section section--alt" aria-labelledby="devices-title">
        <div className="container">
          <SectionHead eyebrow="Geräte" title="Läuft auf den Bildschirmen bei Ihnen zu Hause" id="devices-title">
            TVCorn läuft auf [Fire TV Stick](/anleitungen/firestick/), [Samsung-](/anleitungen/samsung-tv/) und [LG-Smart-TVs](/anleitungen/lg-tv/), [Android TV](/anleitungen/android-tv/), Apple TV, MAG-Boxen, Handys, Tablets und Computern. Für jedes gibt es eine Schritt-für-Schritt-Anleitung.
          </SectionHead>
          <DeviceGrid limit={6} />
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/geraete/" className="btn btn--secondary">Alle unterstützten Geräte <Icon name="arrow" /></Link>
            <Link href="/anleitungen/" className="btn btn--ghost">Anleitungen</Link>
          </div>
        </div>
      </section>

      {/* Reseller */}
      <section className="section" aria-labelledby="resell-title">
        <div className="container">
          <div className="resell-teaser">
            <div>
              <span className="eyebrow">Für Reseller</span>
              <h2 id="resell-title">Ein IPTV-Geschäft mit TVCorn aufbauen</h2>
              <p className="lead">
                Kaufen Sie Credits im Paket, legen Sie Kundenzugänge in Ihrem eigenen Panel an und verlangen Sie, was Sie möchten. Ein Credit bezahlt einen Monat einer Verbindung, und die Pakete beginnen bei {packs[0].credits} Credits für {formatMoney(packs[0].price)}.
              </p>
              <div className="btn-row">
                <Link href="/reseller/" className="btn btn--primary">Reseller-Programm ansehen <Icon name="arrow" /></Link>
                <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Panel-Vorführung anfragen</WhatsAppButton>
              </div>
            </div>
            <ul className="resell-teaser__list">
              <li><Icon name="panel" /> <span><strong>Ihr eigenes Panel</strong> zum Anlegen, Verlängern und Verfolgen von Kundenzugängen</span></li>
              <li><Icon name="coins" /> <span><strong>Credit-Pakete</strong> von {packs[0].credits} bis {packs[packs.length - 1].credits} Credits</span></li>
              <li><Icon name="calc" /> <span><strong>Ein Gewinnrechner</strong> auf der <Link href="/reseller/">Reseller-Seite</Link></span></li>
              <li><Icon name="chat" /> <span><strong>Eine WhatsApp-Leitung</strong> direkt zum TVCorn-Team</span></li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section section--alt" aria-labelledby="faq-title">
        <div className="container faq-split">
          <div className="faq-split__aside">
            <SectionHead eyebrow="FAQ" title="Fragen vor dem Abschluss" id="faq-title">
              Kurze Antworten auf die häufigsten Fragen. Die [komplette FAQ](/faq/) und das [Hilfe-Center](/hilfe/) gehen tiefer.
            </SectionHead>
            <div className="faq-foot">
              <p>Noch etwas auf dem Herzen?</p>
              <WhatsAppButton message={whatsappMessages.general} variant="outline">Dem Team schreiben</WhatsAppButton>
            </div>
          </div>
          <FaqAccordion items={homeFaq} />
        </div>
      </section>

      {/* Ratgeber */}
      <section className="section" aria-labelledby="blog-title">
        <div className="container">
          <SectionHead eyebrow="Aus dem Ratgeber" title="Zwei Artikel, die Sie vor dem Kauf lesen sollten" id="blog-title">
            Lange, praktische Artikel vom TVCorn-Team. Alle finden Sie im [Ratgeber](/blog/).
          </SectionHead>
          <div className="post-grid post-grid--two">
            {posts.slice(0, 2).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Ihr nächster Spieltag beginnt hier"
        text="Wählen Sie jetzt ein Abo oder [fragen Sie einen Gratis-Test an](/gratis-test/) und prüfen Sie das Bild zuerst auf Ihrem eigenen Fernseher."
        primary={{ href: '/preise/', label: 'TVCorn-Abos ansehen' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Gratis-Test anfordern"
      />
    </>
  );
}
