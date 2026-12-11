import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { getGuide, guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, howToLd, plainText, webPageLd } from '@/lib/jsonld';

/** Per-device meta descriptions (unique per guide). */
const guideMeta = {
  firestick: 'TVCorn auf Firestick und Fire TV: Player aus dem Amazon Appstore laden, anmelden und 50.000+ Sender in bis zu 4K schauen. Kurze Schritte, WhatsApp-Hilfe.',
  'android-tv': 'TVCorn auf Android TV und Google TV: Player aus Google Play installieren, Zugang eingeben und Live-TV plus 200.000+ VOD-Titel auf dem großen Bild streamen.',
  'samsung-tv': 'TVCorn auf dem Samsung Smart TV, ganz ohne Extra-Box: Player in Samsung Apps wählen, Playlist verknüpfen und 4K-Sender mit EPG-Programmführer genießen.',
  'lg-tv': 'TVCorn auf dem LG-webOS-Fernseher: Player installieren, Playlist verbinden und Live-Sport, Nachrichten und Filme ohne Zusatzgerät streamen, mit Lösungen.',
  'apple-tv': 'TVCorn auf dem Apple TV: Player aus dem App Store laden, mit der Siri Remote anmelden und Live-Sender und 4K-Filme unter tvOS schauen.',
  mag: 'TVCorn auf der MAG-Box: MAC-Adresse senden, Portal-URL eintragen, neu starten, und die Senderliste lädt samt EPG-Programmführer. Fehlerlösungen inklusive.',
  iphone: 'TVCorn auf iPhone und iPad: Player installieren, anmelden und Live-TV und Serien mitnehmen, zu Hause per AirPlay auf den Fernseher. Schnelle Einrichtung.',
  android: 'TVCorn auf Android-Handys und -Tablets: Player aus Google Play installieren, anmelden und Live-TV und Filme überall schauen oder auf den Fernseher übertragen.',
  windows: 'TVCorn auf dem Windows-PC: Player aus dem Microsoft Store oder VLC mit Ihrem M3U-Link nutzen, um Live-TV und 4K-Filme zu schauen. Schritte und Fehlerlösungen.',
  mac: 'TVCorn auf dem Mac: MacBook oder iMac mit einem nativen Player oder VLC zum Fernseher machen, mit 50.000+ Live-Sendern und einer Videothek mit 200.000+ Titeln.',
};

const guideTitle = (name) => {
  const long = `TVCorn | IPTV einrichten auf ${name}`;
  return long.length <= 60 ? long : `TVCorn | IPTV auf ${name}`;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ device: g.slug }));
}

export async function generateMetadata({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) return {};
  return buildMetadata({
    title: guideTitle(g.device.seoName || g.device.name),
    description: guideMeta[g.device.slug] || `TVCorn Anleitung für ${g.device.seoName || g.device.name}: Player hinzufügen, Zugang eingeben und losschauen, mit WhatsApp-Hilfe rund um die Uhr.`,
    path: `/anleitungen/${g.slug}/`,
  });
}

export default async function GuidePage({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) notFound();
  const path = `/anleitungen/${g.slug}/`;
  const crumbs = [
    { name: 'Anleitungen', path: '/anleitungen/' },
    { name: g.device.name, path },
  ];
  const related = g.related.map(getGuide).filter(Boolean);

  return (
    <>
      <JsonLd
        data={graph(
          webPageLd({ path, name: g.title, description: plainText(g.intro) }),
          breadcrumbLd(crumbs),
          howToLd(g),
          faqLd(g.faq),
        )}
      />
      <PageHero breadcrumbs={crumbs} eyebrow="Anleitung" title={g.title} lead={g.intro}>
        <div className="btn-row">
          <a href="#steps" className="btn btn--primary">Zu den Schritten</a>
          <WhatsAppButton message={whatsappMessages.installation(g.device.name)} variant="outline">
            Live-Hilfe per WhatsApp
          </WhatsAppButton>
        </div>
      </PageHero>

      <section className="section">
        <div className="container guide-layout">
          <div>
            <div className="guide-section">
              <h2>Was Sie zuerst brauchen</h2>
              <ul className="req-list">
                {g.requirements.map((r) => (
                  <li key={r}><Icon name="check" /> {r}</li>
                ))}
              </ul>
            </div>

            <div className="guide-section" id="steps">
              <h2>TVCorn auf {g.device.short} einrichten</h2>
              <ol className="step-list">
                {g.steps.map((s) => (
                  <li key={s.title}>
                    <h3>{s.title}</h3>
                    <p><RichText text={s.body} /></p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="guide-section">
              <h2>{g.device.short}: Probleme und Lösungen</h2>
              <div className="grid" style={{ gap: 14 }}>
                {g.troubleshooting.map((t) => (
                  <div key={t.q} className="card" style={{ padding: 22 }}>
                    <h3 style={{ fontSize: '1.02rem' }}>{t.q}</h3>
                    <p><RichText text={t.a} /></p>
                  </div>
                ))}
              </div>
            </div>

            <div className="guide-section">
              <h2>{g.device.short}: Häufige Fragen</h2>
              <FaqAccordion items={g.faq} defaultOpen={-1} />
            </div>
          </div>

          <aside className="guide-aside" aria-label="Anleitungs-Navigation">
            <div className="card">
              <p className="heading-style guide-aside__title">Brauchen Sie Hilfe?</p>
              <p style={{ marginBottom: 16 }}>Senden Sie Ihr Gerätemodell und ein Foto des Bildschirms oder durchsuchen Sie das <Link href="/hilfe/">Hilfe-Center</Link>.</p>
              <WhatsAppButton message={whatsappMessages.installation(g.device.name)} block size="sm">
                Per WhatsApp schreiben
              </WhatsAppButton>
            </div>
            {related.length > 0 && (
              <div className="card">
                <p className="heading-style guide-aside__title">Ähnliche Geräte</p>
                <ul>
                  {related.map((r) => (
                    <li key={r.slug}><Link href={`/anleitungen/${r.slug}/`}>{r.device.name}</Link></li>
                  ))}
                </ul>
              </div>
            )}
            <div className="card">
              <p className="heading-style guide-aside__title">Weiterlesen</p>
              <ul>
                <li><Link href="/geraete/">Unterstützte Geräte</Link></li>
                <li><Link href="/preise/">Preise</Link></li>
                <li><Link href="/faq/">FAQ</Link></li>
                <li><Link href="/hilfe/erste-schritte/#anmeldearten">Xtream-, M3U- und MAG-Zugang</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title={`Bereit zum Schauen auf ${g.device.short}?`}
        text="Wählen Sie ein [TVCorn-Abo](/preise/) oder [fordern Sie einen Gratis-Test an](/gratis-test/). Ihr Zugang erreicht Sie auf WhatsApp, sobald er aktiv ist."
        whatsappMessage={whatsappMessages.installation(g.device.name)}
        whatsappLabel="TVCorn schreiben"
      />
    </>
  );
}
