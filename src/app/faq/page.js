import Link from 'next/link';
import FaqAccordion from '@/components/FaqAccordion';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { allFaq, faqCategories } from '@/data/faq';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'TVCorn FAQ: Gratis-Test, Bildschirme, Geräte, Erstattung';
const description =
  'TVCorn FAQ: So funktioniert das beste IPTV Abo mit 50.000+ Sendern, 200.000+ VOD-Titeln, Gratis-Test, 1 bis 3 Bildschirmen, Geräten und 5 Tagen Erstattung.';
const path = '/faq/';

export const metadata = buildMetadata({ title, description, path });

export default function FaqPage() {
  const crumbs = [{ name: 'FAQ', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'FAQPage' }), breadcrumbLd(crumbs), faqLd(allFaq))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="FAQ"
        title="Fragen zu TVCorn, beantwortet"
        lead="Was TVCorn-Kunden vor und nach dem Abschluss fragen, nach Thema sortiert. Für ausführliche Lösungen öffnen Sie das [Hilfe-Center](/hilfe/)."
      >
        <nav aria-label="FAQ-Themen" className="chip-row">
          {faqCategories.map((c) => (
            <a key={c.id} href={`#${c.id}`} className="chip">{c.title}</a>
          ))}
        </nav>
      </PageHero>

      <section className="section">
        <div className="container faq-layout">
          {faqCategories.map((c, i) => (
            <div key={c.id} id={c.id} className="faq-group">
              <h2><span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span> {c.title}</h2>
              <FaqAccordion items={c.items} defaultOpen={-1} />
            </div>
          ))}
          <p className="muted">
            Suchen Sie Einrichtungsschritte? Jedes Gerät hat eine eigene <Link href="/anleitungen/">Anleitung</Link>.
          </p>
        </div>
      </section>

      <CtaBand
        title="Ihre Frage fehlt?"
        text="Jemand antwortet auf WhatsApp zu jeder Stunde, oder Sie nutzen das [Kontaktformular](/kontakt/)."
        primary={{ href: '/gratis-test/', label: 'Gratis-Test anfordern' }}
        whatsappMessage={whatsappMessages.general}
      />
    </>
  );
}
