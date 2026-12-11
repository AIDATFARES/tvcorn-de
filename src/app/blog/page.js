import BlogList from '@/components/BlogList';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { posts } from '@/data/blog';
import { buildMetadata, absoluteUrl } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'TVCorn Ratgeber: IPTV Abo wählen und Ruckeln beheben';
const description =
  'TVCorn Ratgeber zum besten IPTV Abo: ein langer Leitfaden zur Wahl eines Abos mit 50.000+ Sendern und eine praktische Anleitung gegen IPTV-Ruckeln zu Hause.';
const path = '/blog/';

export const metadata = buildMetadata({ title, description, path });

export default function BlogIndex() {
  const crumbs = [{ name: 'Ratgeber', path }];
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const slim = sorted.map(({ slug, title: t, description: d, category, date, readMinutes, image }) => ({ slug, title: t, description: d, category, date, readMinutes, image }));
  return (
    <>
      <JsonLd
        data={graph(
          { ...webPageLd({ path, name: title, description, type: 'CollectionPage' }), hasPart: sorted.map((p) => ({ '@id': `${absoluteUrl(`/blog/${p.slug}/`)}#article` })) },
          breadcrumbLd(crumbs),
        )}
      />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Ratgeber"
        title="Der TVCorn-Ratgeber für IPTV"
        lead="Zwei lange, praktische Artikel vom TVCorn-Team: wie Sie das richtige IPTV-Abo auswählen und wie Sie das Ruckeln loswerden. Kurze Antworten finden Sie im [Hilfe-Center](/hilfe/)."
      />
      <section className="section">
        <div className="container">
          <BlogList posts={slim} />
        </div>
      </section>
      <CtaBand title="Sie wünschen sich ein Thema?" text="Sagen Sie dem TVCorn-Team auf der [Kontaktseite](/kontakt/), worüber Sie gern lesen würden." whatsappMessage={whatsappMessages.general} />
    </>
  );
}
