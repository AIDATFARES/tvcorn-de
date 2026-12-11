import { countWords, readingMinutes } from '@/lib/article';
import choosePlan from './posts/iptv-abo-waehlen';
import fixBuffering from './posts/iptv-ruckelt-beheben';

/**
 * Blog-Artikel (genau zwei). Each lives in ./posts/<slug>.js, written in the
 * light Markdown-style format parsed by lib/article.js.
 * If a slug ever changes, add a 301 in ./blog-redirects.mjs.
 */
export const posts = [fixBuffering, choosePlan].map((p) => ({
  ...p,
  wordCount: countWords(p.body),
  readMinutes: readingMinutes(p.body),
}));

export const getPost = (slug) => posts.find((p) => p.slug !== undefined && p.slug === slug);
