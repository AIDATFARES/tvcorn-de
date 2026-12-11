import Link from 'next/link';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';
import WhatsAppButton from '@/components/WhatsAppButton';
import { PackPicker, ProfitCalculator } from '@/components/ResellerTools';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { resellerConfig } from '@/config/pricing';
import { whatsappMessages } from '@/config/site';
import { resellerFaq } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'TVCorn Reseller-Programm: IPTV-Panel ab 349 €';
const description =
  'TVCorn Reseller-Programm: Credit-Pakete ab 349 €, persönliches Panel und eigene Preise. Verkaufen Sie das beste IPTV Abo weiter, mit 50.000+ Sendern in 4K.';
const path = '/reseller/';

export const metadata = buildMetadata({ title, description, path });

const panelFeatures = [
  { icon: 'users', title: 'Kundenzugänge anlegen', text: 'Legen Sie einen Kunden mit wenigen Klicks an, wählen Sie Laufzeit und Bildschirme und senden Sie den Zugang.' },
  { icon: 'clock', title: 'Rechtzeitig verlängern', text: 'Verlängern Sie laufende Zugänge vor dem Ablauf, damit Ihre Kunden keinen Sender verlieren.' },
  { icon: 'doc', title: 'Alle Anmeldearten', text: 'Stellen Sie Xtream Codes, eine M3U-Playlist oder ein MAG-Portal aus, je nach Gerät Ihres Kunden.' },
  { icon: 'coins', title: 'Guthaben im Blick', text: 'Sehen Sie, wie viele Credits übrig sind und was ein neuer Zugang kostet, bevor Sie ihn anlegen.' },
  { icon: 'gift', title: 'Testzugänge', text: 'Lassen Sie Interessenten den Dienst kurz ausprobieren, bevor sie zahlen, so wie TVCorn es bei eigenen Kunden macht.' },
  { icon: 'chat', title: 'Ein Team hinter Ihnen', text: 'Erreichen Sie das TVCorn-Team rund um die Uhr auf WhatsApp bei allem, was das Panel nicht beantwortet.' },
];

const creditTable = [
  { months: 3, label: '3 Monate' },
  { months: 6, label: '6 Monate' },
  { months: 12, label: '12 Monate' },
];

const startSteps = [
  { title: 'Vorführung anfragen', text: 'Sehen Sie das Panel in Aktion und stellen Sie Ihre Fragen, bevor Sie etwas ausgeben.' },
  { title: 'Credit-Paket wählen', text: 'Wählen Sie unten ein Paket und senden Sie die Anfrage per WhatsApp.' },
  { title: 'Zugang erhalten', text: 'Wir bestätigen die Zahlung und senden Ihren Reseller-Zugang.' },
  { title: 'Den ersten Zugang anlegen', text: 'Legen Sie einen Kundenzugang an, teilen Sie die Daten und verweisen Sie Ihren Kunden auf die kostenlosen Anleitungen.' },
];

export default function ResellerPage() {
  const crumbs = [{ name: 'Reseller-Programm', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs), faqLd(resellerFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Reseller-Programm"
        title="TVCorn unter eigenem Namen weiterverkaufen"
        lead="Ein TVCorn-Reseller erhält ein persönliches Panel und ein Credit-Guthaben. Sie legen Kundenzugänge an, verlängern sie und bestimmen Ihre Preise selbst. Ihre Kunden bekommen dieselben 50.000+ Sender, 4K-Streams und [Anleitungen](/anleitungen/) wie unsere Direktkunden."
      >
        <div className="btn-row">
          <a href="#packs" className="btn btn--primary">Credit-Pakete ansehen <Icon name="arrow" /></a>
          <WhatsAppButton message={whatsappMessages.resellerDemo} variant="outline">Panel-Vorführung anfragen</WhatsAppButton>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHead eyebrow="So funktioniert es" title="Von Credits zu Kundenzugängen" id="how-title">
            {resellerConfig.creditMeaning}. Credits verlassen Ihr Guthaben, wenn Sie einen Zugang anlegen oder verlängern, daher kennen Sie Ihre Kosten vor jedem Verkauf.
          </SectionHead>
          <div className="table-wrap" tabIndex={0} role="region" aria-label="Verbrauchte Credits pro Kundenzugang">
            <table className="compare-table">
              <caption>Verbrauchte Credits pro Kundenzugang</caption>
              <thead>
                <tr>
                  <th scope="col">Laufzeit</th>
                  <th scope="col">1 Bildschirm</th>
                  <th scope="col">2 Bildschirme</th>
                  <th scope="col">3 Bildschirme</th>
                </tr>
              </thead>
              <tbody>
                {creditTable.map((r) => (
                  <tr key={r.months}>
                    <th scope="row">{r.label}</th>
                    {[1, 2, 3].map((n) => <td key={n}>{r.months * n} Credits</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section section--alt" id="packs" aria-labelledby="packs-title">
        <div className="container">
          <SectionHead eyebrow="Credit-Pakete" title="Wählen Sie Ihr Startguthaben" id="packs-title">
            Jedes Paket wird im WhatsApp-Chat bestätigt und bezahlt. Je größer das Paket, desto länger reicht Ihr Guthaben.
          </SectionHead>
          <PackPicker />
        </div>
      </section>

      <section className="section" id="rechner" aria-labelledby="calc-title">
        <div className="container">
          <SectionHead eyebrow="Gewinnrechner" title="Schätzen Sie Ihre Marge" id="calc-title">
            Geben Sie ein, wie viele Kunden mit einem Bildschirm Sie erwarten und welchen Monatspreis Sie verlangen möchten. Die Zahlen ändern sich beim Tippen.
          </SectionHead>
          <ProfitCalculator />
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="panel-title">
        <div className="container">
          <SectionHead eyebrow="Ihr Panel" title="Was das Reseller-Panel kann" id="panel-title" />
          <div className="grid grid--3">
            {panelFeatures.map((f, i) => (
              <Reveal key={f.title} delay={(i % 3) * 0.05}>
                <div className="card card--hover">
                  <div className="icon-badge"><Icon name={f.icon} /></div>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="start-title">
        <div className="container">
          <SectionHead eyebrow="Erste Schritte" title="Vier Schritte von der Vorführung zum ersten Kunden" id="start-title" />
          <ol className="mini-steps mini-steps--row">
            {startSteps.map((s, i) => (
              <li key={s.title}>
                <span className="mini-steps__n" aria-hidden="true">{i + 1}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="muted" style={{ marginTop: 28 }}>
            Ihre Kunden können die öffentlichen <Link href="/anleitungen/">Anleitungen</Link> und das <Link href="/hilfe/">Hilfe-Center</Link> kostenlos nutzen. Kaufen Sie nur für Ihr eigenes Zuhause? Dann passen die <Link href="/preise/">normalen Abos</Link> besser.
          </p>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="rfaq-title">
        <div className="container" style={{ maxWidth: 880 }}>
          <SectionHead eyebrow="Reseller-FAQ" title="Was Reseller uns fragen" id="rfaq-title" />
          <FaqAccordion items={resellerFaq} />
        </div>
      </section>

      <CtaBand
        title="Werden Sie TVCorn-Reseller"
        text="Fragen Sie auf WhatsApp nach einer Vorführung oder kaufen Sie Ihr erstes Credit-Paket. Wir antworten Tag und Nacht."
        primary={{ href: '#packs', label: 'Credit-Paket wählen' }}
        whatsappMessage={whatsappMessages.reseller()}
        whatsappLabel="Mit dem Reseller-Team sprechen"
      />
    </>
  );
}
