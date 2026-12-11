import Link from 'next/link';
import Icon from '@/components/Icon';
import { ContactForm } from '@/components/Forms';
import WhatsAppButton from '@/components/WhatsAppButton';
import { JsonLd, PageHero } from '@/components/ui';
import { facts, site, whatsappMessages } from '@/config/site';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'TVCorn Kontakt: Support per WhatsApp, rund um die Uhr';
const description =
  'TVCorn Kontakt: Schreiben Sie dem Team rund um die Uhr auf WhatsApp zu Gratis-Test, Senderprüfung, Geräteeinrichtung, dem besten IPTV Abo oder Reselling.';
const path = '/kontakt/';

export const metadata = buildMetadata({ title, description, path });

const expect = [
  { icon: 'clock', title: 'Wann wir antworten', text: `Das Team ist online, ${facts.supportHours || 'rund um die Uhr'}, auch an Wochenenden und Feiertagen.` },
  { icon: 'search', title: 'Sofort eine Antwort?', text: 'Viele Lösungen stehen schon im Hilfe-Center und in den FAQ.', href: '/hilfe/', cta: 'Hilfeartikel durchsuchen' },
  { icon: 'doc', title: 'Was Sie mitschicken sollten', text: 'Ihr Gerätemodell, die genutzte Player-App und ein Foto der Fehlermeldung. Mit diesen drei Angaben reicht meist eine Antwort.' },
];

export default function ContactPage() {
  const crumbs = [{ name: 'Kontakt', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'ContactPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Kontakt"
        title="Nehmen Sie Kontakt mit TVCorn auf"
        lead="WhatsApp ist der schnellste Weg zu TVCorn, zu jeder Uhrzeit. Fragen Sie nach [Abos](/preise/), lassen Sie einen Sender prüfen, fordern Sie einen [Gratis-Test](/gratis-test/) an oder holen Sie sich Hilfe bei der [Einrichtung](/anleitungen/)."
      />

      <section className="section">
        <div className="container contact-grid">
          <ContactForm />
          <div className="contact-side">
            <div className="card contact-card contact-card--wa">
              <div className="icon-badge"><Icon name="whatsapp" /></div>
              <h2>Auf WhatsApp schreiben</h2>
              <p>Kein Formular nötig. Starten Sie gleich eine Unterhaltung.</p>
              <WhatsAppButton message={whatsappMessages.general} block>Per WhatsApp schreiben</WhatsAppButton>
            </div>
            {site.contact.email && (
              <div className="card contact-card">
                <div className="icon-badge"><Icon name="mail" /></div>
                <h2>E-Mail</h2>
                <p><a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></p>
              </div>
            )}
            {expect.map((e) => (
              <div key={e.title} className="card card--quiet contact-tip">
                <Icon name={e.icon} />
                <div>
                  <h3>{e.title}</h3>
                  <p>{e.text}</p>
                  {e.href && <Link href={e.href} className="text-link">{e.cta} <Icon name="arrow" /></Link>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
