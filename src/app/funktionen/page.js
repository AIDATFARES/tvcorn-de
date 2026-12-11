import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'TVCorn Funktionen: 4K, EPG, 50.000+ Sender, 3 Bildschirme';
const description =
  'TVCorn Funktionen des besten IPTV Abos: 50.000+ Sender, 200.000+ VOD, 4K und Full HD, EPG, Xtream-, M3U- und MAG-Zugang, WhatsApp-Support rund um die Uhr.';
const path = '/funktionen/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live-TV',
    title: 'Live-TV mit einem Programmführer, den man wirklich lesen kann',
    text: 'Sender sind nach Art und Land gruppiert, jeweils mit Logo und laufender Sendung. Springen Sie mit der Fernbedienung zwischen Sport, Nachrichten und Unterhaltung und legen Sie Ihre Favoriten nach oben.',
    points: ['50.000+ Live-Sender', 'Jetzt und Nächstes im EPG', 'Favoriten und zuletzt gesehene Sender in den meisten Apps'],
    image: '/images/player/tc-sender-abend.webp',
    alt: 'TVCorn-Player mit einer Gruppe von Vollprogrammen, die jeweils ihre aktuelle Sendung zeigen, während eine Abendausgabe läuft',
    w: 1920,
    h: 947,
  },
  {
    eyebrow: 'Auf Abruf',
    title: '200.000+ VOD-Titel für die Zeit, in der Live-TV warten kann',
    text: 'Filme und Serien haben eigene Bereiche mit Postern und Bewertungen. Folgen sind nach Staffel geordnet, und die meisten Player setzen an der Minute fort, an der Sie aufgehört haben.',
    points: ['Filme und komplette Serien', 'Poster, Bewertungen und Kurzbeschreibungen', 'In den meisten Apps dort weiterschauen, wo Sie aufgehört haben'],
    image: '/images/player/tc-serien-4k.webp',
    alt: 'TVCorn-Kategorie mit 4K-Serien: Reihen von Postern mit Jahr und Bewertung',
    w: 1920,
    h: 952,
  },
  {
    eyebrow: 'Live-Sport',
    title: 'Spieltag, jeden Tag',
    text: 'Fußball, Handball, Eishockey, Basketball und Motorsport haben eigene Gruppen, und viele Spiele bekommen einen eigenen Kanal, sodass Sie das gewünschte schnell finden.',
    points: ['Sportsender und Kanäle für einzelne Spiele', 'Anstoßzeiten im Programmführer', 'Bis zu 3 Bildschirme, damit zwei Personen unterschiedliche Spiele schauen können'],
    image: '/images/player/tc-basketball.webp',
    alt: 'TVCorn-Player mit einem Basketballspiel auf eigenem Kanal neben der Liste der Sportsender',
    w: 1920,
    h: 946,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Funktionen', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Funktionen"
        title="Was TVCorn Ihnen bietet"
        lead="Ein TVCorn-Abo vereint Live-TV, eine Videothek, einen Programmführer und die Wahl zwischen Anmeldearten. Diese Seite erklärt, was das im Alltag bedeutet, damit Sie wissen, was enthalten ist, bevor Sie die [Abos](/preise/) vergleichen."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Überblick" title="Acht Funktionen in jedem TVCorn-Abo" id="all-features-title">
            Alle gehören zu jedem [Abo](/preise/), egal welche Laufzeit und wie viele Bildschirme.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Anmeldearten" title="Drei Wege zur Anmeldung" id="login-title">
            Wir senden die Anmeldung, die zu Ihrem Gerät passt. Der [Hilfeartikel zu den Anmeldearten](/hilfe/erste-schritte/#anmeldearten) geht alle drei durch.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>Eine Serveradresse, ein Benutzername und ein Passwort. Damit laden Gruppen, EPG und Videothek zusammen, weshalb die meisten aktuellen Player diese Variante bevorzugen.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U-Playlist</h3><p>Ein Weblink, den nahezu jeder Player versteht, auch <Link href="/anleitungen/windows/">VLC am Computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG-Portal</h3><p>Gemacht für MAG-Set-Top-Boxen und mit deren MAC-Adresse verknüpft. Die <Link href="/anleitungen/mag/">MAG-Anleitung</Link> zeigt, wo Sie es eintippen.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Testen Sie jede Funktion auf Ihrem eigenen Fernseher"
        text="Fordern Sie einen [Gratis-Test](/gratis-test/) an oder gehen Sie direkt zu den Abos."
        primary={{ href: '/preise/', label: 'Mein Abo wählen' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Gratis-Test anfordern"
      />
    </>
  );
}
