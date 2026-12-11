import Link from 'next/link';
import Icon from '@/components/Icon';
import HelpSearch from '@/components/HelpSearch';
import WhatsAppButton from '@/components/WhatsAppButton';
import { JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { helpCategories } from '@/data/help';
import { guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'TVCorn Hilfe-Center: Einrichtung, Ruckeln & Anmeldung';
const description =
  'TVCorn Support für das beste IPTV Abo: Lösungen für Einrichtung, Xtream- und M3U-Zugang, Ruckeln, EPG und Erstattung, WhatsApp-Hilfe rund um die Uhr.';
const path = '/hilfe/';

export const metadata = buildMetadata({ title, description, path });

export default function HelpPage() {
  const crumbs = [{ name: 'Hilfe', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'CollectionPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Hilfe-Center"
        title="TVCorn-Hilfe, wann immer Sie sie brauchen"
        lead="Durchsuchen Sie die TVCorn-Hilfeartikel zu Einrichtung, Anmeldung, Wiedergabe und Abrechnung. Immer noch Probleme? Eine echte Person antwortet rund um die Uhr auf WhatsApp."
      >
        <HelpSearch />
      </PageHero>

      <section className="section" aria-labelledby="topics-title">
        <div className="container">
          <SectionHead eyebrow="Themen" title="Hilfe nach Thema" id="topics-title" />
          <div className="grid grid--3">
            {helpCategories.map((c) => (
              <Link key={c.id} href={`/hilfe/${c.id}/`} className="card card--hover help-cat">
                <div className="icon-badge"><Icon name={c.icon} /></div>
                <h3>{c.title}</h3>
                <p>{c.intro}</p>
                <ul className="help-cat__list">
                  {c.articles.slice(0, 3).map((a) => <li key={a.slug}>{a.title}</li>)}
                </ul>
                <span className="text-link">{c.articles.length} Artikel <Icon name="arrow" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--alt" aria-labelledby="guides-title">
        <div className="container">
          <SectionHead eyebrow="Anleitungen" title="Eine Anleitung für jedes Gerät" id="guides-title">
            Jedes unterstützte Gerät hat eine eigene Schritt-für-Schritt-Anleitung, vom Laden des Players bis zum ersten Sender.
          </SectionHead>
          <ul className="pill-links">
            {guides.map((g) => (
              <li key={g.slug}><Link href={`/anleitungen/${g.slug}/`}><Icon name={g.device.icon} /> {g.device.short}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="more-title">
        <div className="container">
          <div className="help-more">
            <div>
              <h2 id="more-title">Noch Hilfe nötig?</h2>
              <p>
                Schauen Sie in die <Link href="/faq/">FAQ</Link>, lesen Sie die langen <Link href="/blog/">Ratgeber</Link> oder schreiben Sie uns mit Ihrem Gerätemodell und einem Foto des Bildschirms. Mit diesen zwei Angaben bekommen Sie die schnellste Lösung.
              </p>
            </div>
            <div className="btn-row">
              <WhatsAppButton message={whatsappMessages.support}>Support anschreiben</WhatsAppButton>
              <Link href="/kontakt/" className="btn btn--secondary">Kontaktformular</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
