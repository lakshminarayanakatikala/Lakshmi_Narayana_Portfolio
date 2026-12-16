// Generates public/sitemap.xml and public/robots.txt from src/app/data/site.json.
// Runs automatically before `npm start` and `npm run build`.
import { readFileSync, writeFileSync } from 'node:fs';

const { siteUrl } = JSON.parse(readFileSync('src/app/data/site.json', 'utf8'));
const base = (process.env.SITE_URL || siteUrl).replace(/\/$/, '');
const slugs = ['zestbot-delivery-partner', 'mft-onboarding-system', 'freshbasket'];
const today = new Date().toISOString().slice(0, 10);

const urls = ['', ...slugs.map((s) => `/projects/${s}`)];
const xml =
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  urls
    .map((u) => `  <url><loc>${base}${u || '/'}</loc><lastmod>${today}</lastmod></url>`)
    .join('\n') +
  `\n</urlset>\n`;

writeFileSync('public/sitemap.xml', xml);
writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${base}/sitemap.xml\n`);
console.log(`SEO files generated for ${base}`);
