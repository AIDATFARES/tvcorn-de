import Link from 'next/link';
import { JsonLd, PageHero, RichText } from './ui';
import { formatDate } from './Sections';
import { legalPages, legalUpdated } from '@/data/legal';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

export function legalMetadata(key) {
  const p = legalPages[key];
  return buildMetadata({ title: p.seoTitle, description: p.metaDescription, path: p.path });
}

/** Shared layout for the four legal pages. */
export default function LegalPage({ pageKey }) {
  const p = legalPages[pageKey];
  const crumbs = [{ name: p.title, path: p.path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path: p.path, name: p.seoTitle, description: p.metaDescription }), breadcrumbLd(crumbs))} />
      <PageHero breadcrumbs={crumbs} eyebrow="Rechtliches" title={p.title} lead={`${p.description} Verständlich formuliert von TVCorn.`}>
        <p className="legal-meta">Zuletzt aktualisiert: <time dateTime={legalUpdated}>{formatDate(legalUpdated)}</time></p>
      </PageHero>
      <section className="section">
        <div className="container legal-layout">
          <nav className="legal-nav" aria-label="Rechtliche Seiten">
            {Object.values(legalPages).map((lp) => (
              <Link key={lp.path} href={lp.path} className={`chip${lp.path === p.path ? ' chip--active' : ''}`} aria-current={lp.path === p.path ? 'page' : undefined}>
                {lp.title}
              </Link>
            ))}
          </nav>
          <div className="prose">
            {p.sections.map((s) => (
              <section key={s.h}>
                <h2>{s.h}</h2>
                {s.p.map((t) => (
                  <p key={t}><RichText text={t} selfPath={p.path} /></p>
                ))}
                {s.list && (
                  <ul>
                    {s.list.map((li) => <li key={li}>{li}</li>)}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
