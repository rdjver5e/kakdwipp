/**
 * Run after `npx expo export --platform web`:  npx tsx scripts/postexport.ts
 * Writes dist/sitemap.xml and dist/_redirects (Netlify / Cloudflare Pages format).
 * Reads data/redirects.json: [{ "source": "/old-blogger-path.html", "destination": "/kakdwip/new-slug", "permanent": true }]
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { getAllStories, getArchive, getAuthors, getTags } from '../lib/content';
import { PLACES, SECTIONS } from '../lib/sections';
import { SITE_URL, SHOW_SAMPLE, storyPath } from '../lib/config';

const OUT = 'dist';
mkdirSync(OUT, { recursive: true });

const urls: { path: string; lastmod?: string }[] = [
  { path: '/' },
  ...['/about', '/contact', '/editorial-policy', '/corrections', '/privacy', '/terms', '/advertise', '/archive', '/places', '/sections'].map((path) => ({ path })),
  ...getTags().map((t) => ({ path: `/tag/${t.slug}` })),
  ...getAuthors().map((a) => ({ path: `/author/${a.slug}` })),
  ...getArchive().map((m) => ({ path: `/archive/${m.year}/${m.month}` })),
  ...SECTIONS.map((s) => ({ path: `/${s.slug}` })),
  ...PLACES.map((p) => ({ path: `/place/${p.slug}` })),
  ...getAllStories().map((s) => ({ path: storyPath(s), lastmod: s.updatedAt ?? s.publishedAt })),
];
const xml =
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map((u) => `  <url><loc>${SITE_URL}${u.path}</loc>${u.lastmod ? `<lastmod>${u.lastmod.slice(0, 10)}</lastmod>` : ''}</url>`).join('\n') +
  '\n</urlset>\n';
writeFileSync(`${OUT}/sitemap.xml`, xml);

const redirects: { source: string; destination: string; permanent?: boolean }[] = JSON.parse(readFileSync('data/redirects.json', 'utf8'));
writeFileSync(`${OUT}/_redirects`, redirects.map((r) => `${r.source} ${r.destination} ${r.permanent === false ? 302 : 301}`).join('\n') + (redirects.length ? '\n' : ''));

console.log(`sitemap.xml: ${urls.length} URLs${SHOW_SAMPLE ? ' (sample content)' : ''}; _redirects: ${redirects.length} rules`);
