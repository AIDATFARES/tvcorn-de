'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import Icon from './Icon';

const fmt = (iso) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/**
 * Blog listing with category filter (synced to ?category=) and title search.
 * @param {{ posts: {slug,title,description,category,date,readMinutes,image}[] }} props
 */
export default function BlogList({ posts }) {
  const cats = useMemo(() => ['Alle', ...Array.from(new Set(posts.map((p) => p.category)))], [posts]);
  const [cat, setCat] = useState('All');
  const [q, setQ] = useState('');

  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get('category');
    const match = cats.find((x) => x.toLowerCase() === (c || '').toLowerCase());
    if (match) setCat(match);
  }, [cats]);

  const choose = (c) => {
    setCat(c);
    const url = new URL(window.location.href);
    if (c === 'Alle') url.searchParams.delete('category');
    else url.searchParams.set('category', c.toLowerCase());
    window.history.replaceState(null, '', url);
  };

  const shown = posts.filter((p) => (cat === 'Alle' || p.category === cat) && (`${p.title} ${p.description}`.toLowerCase().includes(q.trim().toLowerCase())));
  const [featured, ...rest] = shown;

  return (
    <div className="blog-list">
      <div className="blog-list__bar">
        <div className="chip-row" role="group" aria-label="Artikel nach Kategorie filtern">
          {cats.map((c) => (
            <button key={c} type="button" className={`chip${cat === c ? ' chip--active' : ''}`} aria-pressed={cat === c} onClick={() => choose(c)}>
              {c} <span className="chip__count">{c === 'Alle' ? posts.length : posts.filter((p) => p.category === c).length}</span>
            </button>
          ))}
        </div>
        <div className="blog-list__search">
          <Icon name="search" />
          <label htmlFor="blog-q" className="sr-only">Artikel durchsuchen</label>
          <input id="blog-q" type="search" placeholder="Artikel durchsuchen" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
      </div>
      <p className="sr-only" aria-live="polite">{shown.length} {shown.length === 1 ? 'Artikel' : 'Artikel'} angezeigt</p>

      {!shown.length && <p className="muted">Kein Artikel passt. Versuchen Sie ein anderes Wort oder eine andere Kategorie.</p>}

      {featured && (
        <article className="post-feature">
          <Link href={`/blog/${featured.slug}/`} className="post-feature__media" tabIndex={-1} aria-hidden="true">
            <Image src={featured.image} alt="" width={1200} height={800} sizes="(max-width: 900px) 100vw, 600px" priority />
          </Link>
          <div className="post-feature__body">
            <div className="post-meta">
              <span className="tag tag--warm">Empfohlen</span>
              <span className="tag">{featured.category}</span>
              <time dateTime={featured.date}>{fmt(featured.date)}</time>
              <span aria-hidden="true">·</span>
              <span>{featured.readMinutes} Min. Lesezeit</span>
            </div>
            <h2><Link href={`/blog/${featured.slug}/`}>{featured.title}</Link></h2>
            <p>{featured.description}</p>
            <Link href={`/blog/${featured.slug}/`} className="btn btn--secondary">Artikel lesen <Icon name="arrow" /><span className="sr-only">: {featured.title}</span></Link>
          </div>
        </article>
      )}

      {rest.length > 0 && (
        <div className="post-grid">
          {rest.map((p) => (
            <article key={p.slug} className="post-card">
              <Link href={`/blog/${p.slug}/`} className="post-card__media" tabIndex={-1} aria-hidden="true">
                <Image src={p.image} alt="" width={1200} height={800} sizes="(max-width: 700px) 100vw, 400px" />
              </Link>
              <div className="post-card__body">
                <div className="post-meta">
                  <span className="tag">{p.category}</span>
                  <time dateTime={p.date}>{fmt(p.date)}</time>
                  <span aria-hidden="true">·</span>
                  <span>{p.readMinutes} Min. Lesezeit</span>
                </div>
                <h2 className="post-card__title"><Link href={`/blog/${p.slug}/`}>{p.title}</Link></h2>
                <p>{p.description}</p>
                <Link href={`/blog/${p.slug}/`} className="text-link">Artikel lesen <Icon name="arrow" /><span className="sr-only">: {p.title}</span></Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
