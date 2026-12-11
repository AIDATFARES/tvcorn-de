'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

/** Goldene Kachel mit dunklem T und rotem Play-Dreieck (gleiche Zeichnung wie public/brand/tvcorn-mark.svg). */
export function LogoMark({ size = 42 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="mi-logo__mark">
      <rect width="64" height="64" rx="10" fill="#ffce00" />
      <path d="M13 15h38v9H37.5v26h-11V24H13z" fill="#121212" />
      <path d="M40 33l10 6-10 6z" fill="#dd0000" />
    </svg>
  );
}

/** TVCorn-Logo → Startseite (auf der Startseite scrollt es nach oben). */
export default function Logo({ onNavigate }) {
  const pathname = usePathname();
  const onClick = (e) => {
    onNavigate?.();
    if (pathname === '/') {
      e.preventDefault();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    }
  };
  return (
    <Link href="/" className="mi-logo" aria-label="TVCorn – Startseite" onClick={onClick}>
      <LogoMark />
      <span className="mi-logo__text">
        <span className="mi-logo__name">TV</span>
        <span className="mi-logo__sub">Corn</span>
      </span>
    </Link>
  );
}
