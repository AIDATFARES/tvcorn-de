import Link from 'next/link';
import Logo from './Logo';
import WhatsAppButton from './WhatsAppButton';
import { footerNav } from '@/data/navigation';
import { whatsappMessages } from '@/config/site';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="footer-strip" aria-hidden="true" />
      <div className="container">
        <div className="footer-top">
          <div>
            <p className="footer-top__title">Welches Abo passt zu Ihren Bildschirmen?</p>
            <p>Nennen Sie uns Ihr Gerät und die Sender, die Sie schauen. Ein Teammitglied antwortet Ihnen auf WhatsApp zu jeder Tageszeit.</p>
          </div>
          <WhatsAppButton message={whatsappMessages.footer}>Per WhatsApp schreiben</WhatsAppButton>
        </div>
        <div className="footer-main">
          <div className="footer-brand">
            <Logo />
            <p>
              <Link href="/">TVCorn</Link> (auch TV Corn) ist ein IPTV-Dienst mit <Link href="/sender/">50.000+ Live-Sendern</Link> und 200.000+ Filmen und Serien für den Fernseher, Stick, das Handy oder den Rechner, die Sie schon haben. <Link href="/preise/">Abos ab 24,99 €</Link>, und das <Link href="/hilfe/">Support-Team</Link> antwortet Tag und Nacht.
            </p>
            <ul className="footer-region" aria-label="Versorgte Regionen">
              <li>Deutschland</li>
              <li>Österreich</li>
              <li>Schweiz</li>
            </ul>
          </div>
          {footerNav.map((col) => (
            <nav key={col.title} className="footer-col" aria-label={`${col.title}: Links`}>
              <p className="footer-col__title">{col.title}</p>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer-bottom">
          <p>© {year} TVCorn. Alle Rechte vorbehalten.</p>
          <p>Geräte-, App- und Sendernamen gehören ihren jeweiligen Inhabern und werden nur zur Beschreibung der Kompatibilität genannt.</p>
        </div>
      </div>
    </footer>
  );
}
