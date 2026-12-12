const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');

esbuild.buildSync({
  entryPoints: {
    siteRegistry: 'src/data/siteRegistry.ts',
    blogMeta: 'src/data/blogMeta.ts',
  },
  bundle: true,
  outdir: 'temp_sitemap_build',
  format: 'cjs',
  outExtension: { '.js': '.cjs' },
});

const { CANONICAL_TOOL_IDS, PUBLIC_INFO_ROUTES } = require('./temp_sitemap_build/siteRegistry.cjs');
const { blogArticlesMeta } = require('./temp_sitemap_build/blogMeta.cjs');

const DOMAIN = 'https://www.zezelab.xyz';
const LANGUAGES = ['en', 'ko', 'ja'];
const LASTMOD = new Date().toISOString().slice(0, 10);

const toolRoutes = [...CANONICAL_TOOL_IDS];
const infoRoutes = [...PUBLIC_INFO_ROUTES];
const blogIds = blogArticlesMeta.map((item) => item.id);

const baseRoutes = [
  '',
  ...toolRoutes,
  ...infoRoutes,
  ...blogIds.map((id) => `blog/${id}`),
];

function buildCanonicalUrl(lang, route) {
  const cleanRoute = String(route || '').replace(/^\/+|\/+$/g, '');
  const langPrefix = lang === 'en' ? '' : `/${lang}`;
  const routeSegment = cleanRoute ? `/${cleanRoute}` : '';
  return `${DOMAIN}${langPrefix}${routeSegment}/`;
}

function getRouteMeta(route) {
  if (route === '') return { changefreq: 'weekly', priority: '1.0' };
  if (toolRoutes.includes(route)) return { changefreq: 'weekly', priority: '0.9' };
  if (route === 'blog' || route.startsWith('blog/')) return { changefreq: 'monthly', priority: '0.8' };
  return { changefreq: 'monthly', priority: '0.5' };
}

function generateSitemap() {
  let xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
`;

  baseRoutes.forEach((route) => {
    const { changefreq, priority } = getRouteMeta(route);
    LANGUAGES.forEach((lang) => {
      const currentUrl = buildCanonicalUrl(lang, route);

      xml += `  <url>
    <loc>${currentUrl}</loc>
    <lastmod>${LASTMOD}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
`;
      LANGUAGES.forEach((altLang) => {
        const altUrl = buildCanonicalUrl(altLang, route);
        xml += `    <xhtml:link rel="alternate" hreflang="${altLang}" href="${altUrl}"/>
`;
      });
      const defaultUrl = buildCanonicalUrl('en', route);
      xml += `    <xhtml:link rel="alternate" hreflang="x-default" href="${defaultUrl}"/>
  </url>
`;
    });
  });

  xml += `</urlset>\n`;
  return xml;
}

const sitemapContent = generateSitemap();
const publicSitemapPath = path.join(__dirname, 'public', 'sitemap.xml');
fs.writeFileSync(publicSitemapPath, sitemapContent);
fs.rmSync(path.join(__dirname, 'temp_sitemap_build'), { recursive: true, force: true });
console.log(`Successfully generated sitemap.xml (${baseRoutes.length * LANGUAGES.length} URLs across ${toolRoutes.length} tools and ${blogIds.length} blog posts, all trailing-slash canonical) in public folder.`);
