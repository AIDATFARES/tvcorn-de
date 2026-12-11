import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { highlights } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'TVCorn Über uns: das IPTV-Team hinter TV Corn';
const description =
  'TVCorn, auch TV Corn oder TVCorn IPTV geschrieben: wer wir sind und wie der IPTV-Dienst mit 50.000+ Sendern und 200.000+ VOD-Titeln funktioniert.';
const path = '/ueber-uns/';

export const metadata = buildMetadata({ title, description, path, absoluteTitle: true });

const values = [
  { icon: 'doc', title: 'Offene Informationen', text: 'Preise, Anleitungen und [Bedingungen](/agb/) sind öffentlich, damit Sie mit allen Fakten vor Augen entscheiden.' },
  { icon: 'devices', title: 'Ihre eigene Hardware', text: 'TVCorn läuft auf [Geräten, die Sie schon haben](/geraete/), vom Fire TV Stick bis zum MacBook.' },
  { icon: 'guide', title: 'Eine Anleitung pro Gerät', text: 'Jede [Anleitung](/anleitungen/) behandelt nur ein Gerät, sodass Sie nur die Schritte lesen, die für Sie gelten.' },
  { icon: 'chat', title: 'Antworten von Menschen', text: 'Ihre Nachricht erreicht ein Teammitglied, das sich Ihre echte Einrichtung ansieht. Starten Sie auf der [Kontaktseite](/kontakt/).' },
];

export default function AboutPage() {
  const crumbs = [{ name: 'Über uns', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'AboutPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Über uns"
        title="Über TVCorn"
        lead="TVCorn (Sie sehen es vielleicht auch als TV Corn oder TVCorn IPTV geschrieben) ist ein [4K-IPTV-Dienst](/funktionen/) für Menschen, die Live-TV, Sport und Filme nach ihrem eigenen Zeitplan schauen möchten, ohne Kabelvertrag, ohne Schüssel und ohne technisches Vorwissen."
      />

      <section className="section">
        <div className="container split">
          <div className="split__media">
            <div className="media-frame">
              <Image src="/images/player/tc-sportstudio.webp" alt="TVCorn-Player mit einem Sportstudio-Programm, das ist die Art Abend, für die das IPTV Abo gemacht ist" width={1920} height={946} unoptimized sizes="(max-width: 900px) 100vw, 560px" />
            </div>
          </div>
          <div className="prose">
            <h2>Was wir tun</h2>
            <p>
              Wir liefern Live-Sender und eine Videothek über Ihr Heim-Internet, in bis zu 4K. Sie installieren einen Player auf einem <Link href="/geraete/">Gerät, das Sie schon besitzen</Link>, tragen den Zugang ein, den wir senden, und das gesamte Angebot erscheint nach Art und Land sortiert.
            </p>
            <h2>Warum es TVCorn gibt</h2>
            <p>
              Die meisten Haushalte schauen nicht mehr auf einem einzigen Bildschirm. Im Wohnzimmer läuft das Spiel, jemand folgt einer Serie auf dem Tablet, und am Handy laufen die Nachrichten. TVCorn ist darauf zugeschnitten: <Link href="/preise/">Abos, die Sie auf einen Blick verstehen</Link>, ein <Link href="/gratis-test/">Gratis-Test</Link> vor der Entscheidung und Support, der nie voraussetzt, dass Sie wissen, was ein M3U-Link ist.
            </p>
          </div>
        </div>
      </section>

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

      <section className="section section--alt">
        <div className="container">
          <SectionHead eyebrow="So arbeiten wir" title="Vier Regeln, an die wir uns halten" />
          <CardGrid items={values} cols={4} />
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Gemacht für Deutschland, Österreich und die Schweiz</h2>
          <p>
            TVCorn richtet sich an Zuschauer in Deutschland, Österreich und der Schweiz. Das Angebot enthält nationale und regionale Sender aus Europa sowie Pakete aus dem Rest der Welt. Suchen Sie etwas Bestimmtes? Lesen Sie die <Link href="/sender/">Senderseite</Link> oder senden Sie uns Ihre Wunschliste.
          </p>
          <h2>Ein Panel für Reseller</h2>
          <p>
            Unabhängige Händler können TVCorn über das <Link href="/reseller/">Reseller-Programm</Link> ihren eigenen Kunden anbieten, mit persönlichem Panel und Credit-Paketen, deren Preise sie selbst festlegen.
          </p>
          <h2>Respekt vor Rechteinhabern</h2>
          <p>
            Wir veröffentlichen eine <Link href="/urheberrecht/">Urheberrechts-Richtlinie</Link> und handeln bei berechtigten Meldungen von Rechteinhabern.
          </p>
          <div className="btn-row" style={{ marginTop: 32 }}>
            <Link href="/preise/" className="btn btn--primary">Abos ansehen <Icon name="arrow" /></Link>
            <Link href="/faq/" className="btn btn--secondary">FAQ lesen</Link>
          </div>
        </div>
      </section>

      <CtaBand title="Möchten Sie mit dem TVCorn-Team sprechen?" text="Schreiben Sie uns vor dem Kauf auf WhatsApp. Viele Antworten stehen schon in den [FAQ](/faq/)." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
