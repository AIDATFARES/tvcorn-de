import Image from 'next/image';

const posters = Array.from({ length: 40 }, (_, i) => i + 1)
  .map((n) => String(n).padStart(2, '0'))
  .filter((n) => ![12, 13, 14, 15, 17, 35, 38, 39, 40].includes(Number(n)));

/**
 * Horizontal, endlos laufender Streifen mit kleinen Film- und Serienpostern
 * (zwei Reihen in entgegengesetzter Richtung). Pausiert bei Hover und Fokus,
 * bleibt bei reduzierter Bewegung als normal scrollbare Reihe stehen.
 */
export default function PosterStrip() {
  const rowA = posters.slice(0, 15);
  const rowB = posters.slice(15);
  const row = (list, cls, dup) =>
    list.map((n) => (
      <li key={`${dup ? 'd' : 'n'}-${n}`} className="posters__item" aria-hidden={dup ? 'true' : undefined}>
        <Image src={`/images/posters/tc-poster-${n}.webp`} alt={dup ? '' : 'Filmposter aus der TVCorn-Videothek'} width={420} height={630} sizes="150px" loading="lazy" unoptimized />
      </li>
    ));
  return (
    <div className="posters" role="group" aria-label="Poster aus der Videothek">
      {[rowA, rowB].map((list, idx) => (
        <div key={idx} className={`posters__row${idx ? ' posters__row--rev' : ''}`}>
          <ul className="posters__track">
            {row(list, '', false)}
            {row(list, '', true)}
          </ul>
        </div>
      ))}
    </div>
  );
}
