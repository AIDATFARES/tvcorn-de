import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import { TrialForm } from '@/components/Forms';
import { JsonLd, PageHero } from '@/components/ui';
import { trialFaq } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'TVCorn Gratis-Test: das beste IPTV Abo erst ausprobieren';
const description =
  'TVCorn Gratis-Test: Prüfen Sie 50.000+ Sender, 200.000+ VOD-Titel und das Bild des besten IPTV Abos in 4K zuerst auf Ihrem eigenen Fernseher. Keine Karte nötig.';
const path = '/gratis-test/';

export const metadata = buildMetadata({ title, description, path });

const how = [
  { icon: 'doc', title: 'Vier kurze Felder ausfüllen', text: 'Ihr Gerät, Ihre Player-App und die Sender, die Sie prüfen möchten. Etwa eine Minute.' },
  { icon: 'whatsapp', title: 'Per WhatsApp senden', text: 'Das Formular öffnet WhatsApp mit Ihren fertig getippten Angaben. Sie drücken nur auf Senden.' },
  { icon: 'play', title: 'Schauen und entscheiden', text: 'Wir antworten mit dem Testzugang. Sehen Sie selbst, wie das Bild auf Ihrem Fernseher und Ihrer Leitung aussieht.' },
];

export default function FreeTrialPage() {
  const crumbs = [{ name: 'Gratis-Test', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(trialFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Gratis-Test"
        title="Starten Sie Ihren kostenlosen TVCorn-Test"
        lead="Der einzige Test, der zählt, findet in Ihrem eigenen Wohnzimmer statt: Ihr Fernseher, Ihr Internet und die Sender, die Sie wirklich schauen. TVCorn bietet auf Anfrage einen Gratis-Test, ohne Karte und ohne Verpflichtung. Wählen Sie danach nur ein [Abo](/preise/), wenn Ihnen gefällt, was Sie sehen."
      />
      <section className="section">
        <div className="container trial-layout">
          <TrialForm />
          <aside className="trial-aside" aria-label="So funktioniert der Gratis-Test">
            <h2 className="heading-style trial-aside__title">So läuft der Test ab</h2>
            <ol className="mini-steps">
              {how.map((h, i) => (
                <li key={h.title}>
                  <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{h.title}</h3>
                    <p>{h.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="card card--quiet">
              <p><Icon name="info" width="18" height="18" style={{ display: 'inline', verticalAlign: '-3px' }} /> Bereiten Sie den Test vor und lesen Sie den <Link href="/blog/iptv-abo-waehlen/">Ratgeber zur Abo-Wahl</Link> und die <Link href="/anleitungen/">Anleitung</Link> für Ihr Gerät.</p>
            </div>
          </aside>
        </div>
      </section>
      <section className="section section--alt" aria-labelledby="tfaq-title">
        <div className="container faq-split">
          <div className="section-head">
            <span className="eyebrow">Details zum Test</span>
            <h2 id="tfaq-title">Fragen zum Gratis-Test</h2>
            <p>Noch etwas? <Link href="/kontakt/">Sprechen Sie mit dem Team</Link>, wann immer Sie möchten.</p>
          </div>
          <FaqAccordion items={trialFaq} />
        </div>
      </section>
    </>
  );
}
