import { posts } from '@/data/blog';
import { guides } from '@/data/guides';
import { helpCategories } from '@/data/help';
import { legalPages, legalUpdated } from '@/data/legal';
import { absoluteUrl } from '@/lib/seo';
import { site } from '@/config/site';

/** Only canonical, indexable URLs (all with trailing slash, all on www). */
export default function sitemap() {
  const now = new Date(site.contentUpdated);
  const staticPages = [
    ['/', 1.0, 'weekly'],
    ['/preise/', 0.9, 'weekly'],
    ['/gratis-test/', 0.8, 'monthly'],
    ['/sender/', 0.8, 'weekly'],
    ['/funktionen/', 0.8, 'monthly'],
    ['/geraete/', 0.8, 'monthly'],
    ['/anleitungen/', 0.8, 'monthly'],
    ['/reseller/', 0.8, 'monthly'],
    ['/hilfe/', 0.7, 'monthly'],
    ['/bestellen/', 0.7, 'monthly'],
    ['/faq/', 0.7, 'monthly'],
    ['/ueber-uns/', 0.6, 'monthly'],
    ['/kontakt/', 0.6, 'monthly'],
    ['/blog/', 0.6, 'weekly'],
  ].map(([path, priority, changeFrequency]) => ({ url: absoluteUrl(path), lastModified: now, changeFrequency, priority }));

  return [
    ...staticPages,
    ...helpCategories.map((c) => ({ url: absoluteUrl(`/hilfe/${c.id}/`), lastModified: now, changeFrequency: 'monthly', priority: 0.6 })),
    ...guides.map((g) => ({ url: absoluteUrl(`/anleitungen/${g.slug}/`), lastModified: now, changeFrequency: 'monthly', priority: 0.7 })),
    ...posts.map((p) => ({ url: absoluteUrl(`/blog/${p.slug}/`), lastModified: new Date(p.updated || p.date), changeFrequency: 'yearly', priority: 0.5 })),
    ...Object.values(legalPages).map((l) => ({ url: absoluteUrl(l.path), lastModified: new Date(legalUpdated), changeFrequency: 'yearly', priority: 0.3 })),
  ];
}
