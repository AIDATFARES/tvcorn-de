import Link from 'next/link';
import Icon from '@/components/Icon';
import Pricing, { PlanFinder } from '@/components/Pricing';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { pricingFaq } from '@/data/faq';
import { promises } from '@/data/content';
import { formatMoney, lowestPlanPrice } from '@/lib/pricing';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, serviceLd, webPageLd } from '@/lib/jsonld';

const title = 'TVCorn Preise: IPTV Abo ab 24,99 € für 1 bis 3 Bildschirme';
const description =
  'TVCorn Preise für das beste IPTV Abo ab 24,99 €: mit 50.000+ Sendern, 200.000+ VOD-Filmen und Serien, 4K, EPG, Gratis-Test und 5 Tagen Erstattungsfenster.';
const path = '/preise/';

export const metadata = buildMetadata({ title, description, path });

export default function PricingPage() {
  const crumbs = [{ name: 'Preise', path }];
  const from = formatMoney(lowestPlanPrice(1));
  const jump = [
    { href: '#all-plans', n: '1', label: 'Abos', sub: `Ab ${from}` },
    { href: '#builder', n: '2', label: 'Abo-Rechner', sub: 'Zwei schnelle Entscheidungen' },
    { href: '#trial', n: '3', label: 'Gratis-Test', sub: 'Nichts zu bezahlen' },
  ];

  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), serviceLd(), faqLd(pricingFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Preise"
        title="TVCorn IPTV-Abo Preise: 3, 6 oder 12 Monate"
        lead="Welches TVCorn-Abo Sie auch wählen, Sie erhalten dieselben 50.000+ [Live-Sender](/sender/), die Videothek mit 200.000+ Titeln, 4K und Full HD, den EPG-Programmführer, [Anleitungen](/anleitungen/) und WhatsApp-Support rund um die Uhr. Gewählt werden nur Laufzeit und Bildschirmzahl, und die längeren Abos kosten pro Monat weniger."
      >
        <nav className="jump jump--three" aria-label="Auf dieser Seite">
          {jump.map((j) => (
            <a key={j.href} href={j.href} className="jump__item">
              <span className="jump__n">{j.n}</span>
              <span className="jump__label">{j.label}</span>
              <span className="jump__sub">{j.sub}</span>
            </a>
          ))}
        </nav>
      </PageHero>

      <section className="section" id="all-plans" aria-labelledby="all-title">
        <div className="container">
          <SectionHead eyebrow="Abos" title="Wählen Sie Ihr TVCorn-Abo" id="all-title">
            Mit dem Schalter sehen Sie die Preise für 1, 2 oder 3 Bildschirme. Zwei Bildschirme kosten 10 % weniger als zwei Einzelabos, und jede Karte zeigt, was enthalten ist.
          </SectionHead>
          <Pricing syncUrl planHeading="h3" />
        </div>
      </section>

      <section className="section section--alt" id="builder" aria-labelledby="builder-title">
        <div className="container">
          <SectionHead eyebrow="Abo-Rechner" title="Lieber Schritt für Schritt zusammenstellen?" id="builder-title">
            Wählen Sie erst die Bildschirme, dann die Monate. Gesamtpreis und Monatskosten ändern sich beim Klicken, und die Schaltfläche sendet das genaue Abo samt Preis per WhatsApp an das Team.
          </SectionHead>
          <PlanFinder headingLevel="h3" />
        </div>
      </section>

      <section className="section" id="trial" aria-labelledby="inc-title">
        <div className="container split split--top">
          <div>
            <SectionHead eyebrow="Vor dem Bezahlen" title="TVCorn erst kostenlos testen" id="inc-title">
              Sagen Sie dem Team, welches Gerät Sie nutzen und welche Sender Sie nicht missen möchten, und der Testzugang kommt per WhatsApp. Keine Karte, keine Verpflichtung.
            </SectionHead>
            <div className="btn-row">
              <Link href="/gratis-test/" className="btn btn--primary">Gratis-Test anfordern <Icon name="arrow" /></Link>
              <WhatsAppButton message={whatsappMessages.freeTrial} variant="outline">Per WhatsApp fragen</WhatsAppButton>
            </div>
          </div>
          <div className="grid promises promises--stack">
            {promises.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="promise">
                <Icon name={p.icon} />
                <div>
                  <h3>{p.title}</h3>
                  <p><RichText text={p.text} selfPath={path} /></p>
                </div>
              </Reveal>
            ))}
            <div className="promise promise--link">
              <Icon name="coins" />
              <div>
                <h3>Weiterverkaufen?</h3>
                <p>Das <Link href="/reseller/">Reseller-Programm</Link> arbeitet mit Credit-Paketen ab {formatMoney(resellerConfig.packages[0].price)}, nicht mit Endkunden-Abos.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="pfaq-title">
        <div className="container faq-split">
          <SectionHead eyebrow="FAQ" title="Fragen zu Abos und Zahlung" id="pfaq-title">
            Etwas anderes? Die [komplette FAQ](/faq/) behandelt auch Geräte, Einrichtung und Support.
          </SectionHead>
          <FaqAccordion items={pricingFaq} />
        </div>
      </section>

      <CtaBand
        title="Zwei Abos wirken passend? Fragen Sie uns."
        text="Sagen Sie uns, wer schaut und auf welchen Geräten, und wir empfehlen das passende Abo. Oder starten Sie mit einem [Gratis-Test](/gratis-test/)."
        primary={{ href: '/bestellen/', label: 'Bestellformular öffnen' }}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}
