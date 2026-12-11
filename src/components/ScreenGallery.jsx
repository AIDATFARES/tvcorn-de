'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { screens as allScreens, screenSize } from '@/data/content';

const screens = allScreens;

/**
 * Horizontal strip of real player screenshots: slow auto-scroll (duplicated
 * track), pauses on hover/focus or with the pause button, and falls back to
 * a normal swipeable row under reduced motion. Each card opens a lightbox.
 */
export default function ScreenGallery() {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const dialogRef = useRef(null);

  const items = screens;
  const count = items.length;
  const current = items[index] || items[0];

  const go = useCallback((dir) => setIndex((i) => (i + dir + count) % count), [count]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const show = (i) => {
    setIndex(i);
    setOpen(true);
  };

  const card = (sc, i, dup) => {
    const [w, h] = screenSize(sc.image);
    return (
      <li key={`${dup ? 'd' : 'n'}-${sc.id}`} className="strip__item" aria-hidden={dup ? 'true' : undefined}>
        <button type="button" onClick={() => show(i)} tabIndex={dup ? -1 : 0} aria-label={`Screenshot ansehen: ${sc.title}`}>
          <span className="strip__media">
            <Image src={sc.image} alt={dup ? '' : `TVCorn-Player-Screenshot: ${sc.title}`} width={w} height={h} sizes="340px" loading={i < 3 && !dup ? 'eager' : 'lazy'} unoptimized />
            <span className="strip__tag">{sc.tag}</span>
          </span>
          <span className="strip__title">{sc.title}</span>
        </button>
      </li>
    );
  };

  return (
    <div className="strip">
      <div className={`strip__viewport${paused ? ' is-paused' : ''}`}>
        <ul className="strip__track">
          {items.map((sc, i) => card(sc, i, false))}
          {items.map((sc, i) => card(sc, i, true))}
        </ul>
      </div>
      <div className="strip__bar">
        <button type="button" className="chip" onClick={() => setPaused((p) => !p)} aria-pressed={paused}>
          {paused ? 'Scrollen fortsetzen' : 'Scrollen pausieren'}
        </button>
        <span className="strip__hint">Mit der Maus anhalten, auf einen Screenshot klicken zum Vergrößern.</span>
      </div>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={current ? current.title : 'Screenshot-Vorschau'}
        onClose={() => setOpen(false)}
        onClick={(e) => { if (e.target === dialogRef.current) setOpen(false); }}
        onKeyDown={(e) => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); }}
      >
        {open && current && (
          <figure className="lightbox__inner">
            <Image src={current.image} alt={`TVCorn-Player-Screenshot: ${current.title}`} width={screenSize(current.image)[0]} height={screenSize(current.image)[1]} unoptimized />
            <figcaption><strong>{current.title}</strong> — {current.text} <span className="lightbox__count">{index + 1} / {count}</span></figcaption>
            <button type="button" className="lightbox__close" onClick={() => setOpen(false)} aria-label="Vorschau schließen"><Icon name="close" /></button>
            {count > 1 && (
              <>
                <button type="button" className="lightbox__arrow lightbox__arrow--prev" onClick={() => go(-1)} aria-label="Vorheriger Screenshot"><Icon name="arrow" style={{ transform: 'rotate(180deg)' }} /></button>
                <button type="button" className="lightbox__arrow lightbox__arrow--next" onClick={() => go(1)} aria-label="Nächster Screenshot"><Icon name="arrow" /></button>
              </>
            )}
          </figure>
        )}
      </dialog>
    </div>
  );
}
