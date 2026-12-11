import { blogRedirects } from './src/data/blog-redirects.mjs';

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true,
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // WebP only (AVIF softens the small text in player screenshots); one high quality level for every image.
    formats: ['image/webp'],
    qualities: [90],
  },
  async redirects() {
    // trailingSlash is on, so /blog/old-slug first gets Next's built-in 308 to /blog/old-slug/,
    // which this rule then sends to the new slug with a 301.
    return [
      // Häufige Vermutungen für die Preisseite: auf die eine kanonische URL leiten.
      { source: '/plans/', destination: '/preise/', statusCode: 301 },
      { source: '/pricing/', destination: '/preise/', statusCode: 301 },
      { source: '/abos/', destination: '/preise/', statusCode: 301 },
      ...blogRedirects.map(({ from, to }) => ({
        source: `/blog/${from}/`,
        destination: `/blog/${to}/`,
        statusCode: 301,
      })),
    ];
  },
};

export default nextConfig;
