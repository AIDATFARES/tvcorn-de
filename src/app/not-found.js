import Link from 'next/link';
import Icon from '@/components/Icon';

export const metadata = {
  title: { absolute: 'TVCorn | Seite nicht gefunden (404)' },
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className="container not-found">
      <p className="not-found__code" aria-hidden="true">4<span><Icon name="tv" /></span>4</p>
      <h1>Diese Seite haben wir nicht gefunden</h1>
      <p className="lead">Der Link ist vielleicht veraltet oder falsch geschrieben. Machen Sie einfach auf einer dieser Seiten weiter.</p>
      <div className="btn-row btn-row--center" style={{ marginTop: 28 }}>
        <Link href="/" className="btn btn--primary">Zur Startseite <Icon name="arrow" /></Link>
        <Link href="/preise/" className="btn btn--secondary">Preise</Link>
        <Link href="/hilfe/" className="btn btn--ghost">Hilfe-Center</Link>
      </div>
    </section>
  );
}
