import OrderForm from '@/components/OrderForm';
import { JsonLd, PageHero } from '@/components/ui';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'TVCorn bestellen: das beste IPTV Abo online kaufen';
const description =
  'TVCorn bestellen: 3, 6 oder 12 Monate, 1 bis 3 Bildschirme und Ihr Gerät wählen, dann per WhatsApp bestätigen. 50.000+ Sender, 4K, EPG, Support rund um die Uhr.';
const path = '/bestellen/';

export const metadata = buildMetadata({ title, description, path });

export default function OrderPage() {
  const crumbs = [
    { name: 'Preise', path: '/preise/' },
    { name: 'Bestellen', path },
  ];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Bestellen"
        title="Bestellen Sie Ihr TVCorn-Abo"
        lead="Wählen Sie ein Abo, die Zahl der Bildschirme und Ihr Gerät, und TVCorn schreibt die WhatsApp-Nachricht für Sie. Ein Teammitglied bestätigt dann im Chat Gesamtpreis, Zahlung und Freischaltung. Erst vergleichen? Sehen Sie [alle Preise](/preise/) oder die [Erstattungsregeln](/erstattung/)."
      />
      <section className="section">
        <div className="container">
          <OrderForm />
        </div>
      </section>
    </>
  );
}
