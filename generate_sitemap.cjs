const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');

esbuild.buildSync({
  entryPoints: {
    siteRegistry: 'src/data/siteRegistry.ts',
    blogMeta: 'src/data/blogMeta.ts',
    toolGovernance: 'src/data/toolsContent/toolGovernance.ts',
    toolMaintenance: 'src/data/toolMaintenance.ts',
    toolMethodology: 'src/data/toolMethodology.ts',
    sitePolicies: 'src/data/sitePolicies.ts',
  },
  bundle: true,
  outdir: 'temp_sitemap_build',
  format: 'cjs',
  outExtension: { '.js': '.cjs' },
});

const { CANONICAL_TOOL_IDS, PUBLIC_INFO_ROUTES } = require('./temp_sitemap_build/siteRegistry.cjs');
const { blogArticlesMeta, blogArticlesMetaMap } = require('./temp_sitemap_build/blogMeta.cjs');
const { toolGovernanceMap } = require('./temp_sitemap_build/toolGovernance.cjs');
const { MAINTENANCE_LATEST_DATE } = require('./temp_sitemap_build/toolMaintenance.cjs');
const { METHODOLOGY_AUDIT_DATE } = require('./temp_sitemap_build/toolMethodology.cjs');
const { sitePolicies, SITE_OPERATOR } = require('./temp_sitemap_build/sitePolicies.cjs');

const DOMAIN = 'https://www.zezelab.xyz';
const LANGUAGES = ['en', 'ko', 'ja'];
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const toolRoutes = [...CANONICAL_TOOL_IDS];
const infoRoutes = [...PUBLIC_INFO_ROUTES];
const blogIds = blogArticlesMeta.map((item) => item.id);

const latestBlogReviewDate = blogArticlesMeta.reduce(
  (max, item) => (item.lastReviewed > max ? item.lastReviewed : max),
  '2026-04-12'
);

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

function getRouteLastMod(route) {
  let resolved;

  if (route === '') {
    resolved = MAINTENANCE_LATEST_DATE;
  } else if (toolGovernanceMap[route]) {
    resolved = toolGovernanceMap[route].lastModified;
  } else if (route === 'blog') {
    resolved = latestBlogReviewDate;
  } else if (route.startsWith('blog/')) {
    const id = route.split('/')[1];
    resolved = blogArticlesMetaMap[id]?.lastReviewed;
  } else if (route === 'privacy') {
    resolved = sitePolicies.en.privacy.lastUpdatedDate;
  } else if (route === 'terms') {
    resolved = sitePolicies.en.terms.lastUpdatedDate;
  } else if (route === 'editorial-policy') {
    resolved = sitePolicies.en.editorialPolicy.lastUpdatedDate;
  } else if (route === 'methodology') {
    resolved = METHODOLOGY_AUDIT_DATE;
  } else if (route === 'changelog') {
    resolved = MAINTENANCE_LATEST_DATE;
  } else if (route === 'about' || route === 'contact') {
    resolved = SITE_OPERATOR.lastUpdated;
  }

  if (!resolved || !ISO_DATE_RE.test(resolved)) {
    throw new Error(`Sitemap route "${route}" is missing a valid YYYY-MM-DD lastmod date (got: ${resolved}).`);
  }

  return resolved;
}

function getRouteMeta(route) {
  if (route === '') return { changefreq: 'weekly', priority: '1.0' };
  if (toolRoutes.includes(route)) return { changefreq: 'weekly', priority: '0.9' };
  if (route === 'blog' || route.startsWith('blog/')) return { changefreq: 'monthly', priority: '0.8' };
  if (route === 'methodology' || route === 'editorial-policy' || route === 'changelog') {
    return { changefreq: 'monthly', priority: '0.6' };
  }
  return { changefreq: 'monthly', priority: '0.5' };
}

function generateSitemap() {
  const distinctLastMods = new Set();
  let xml = `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
`;

  baseRoutes.forEach((route) => {
    const { changefreq, priority } = getRouteMeta(route);
    const lastmod = getRouteLastMod(route);
    distinctLastMods.add(lastmod);
    LANGUAGES.forEach((lang) => {
      const currentUrl = buildCanonicalUrl(lang, route);

      xml += `  <url>
    <loc>${currentUrl}</loc>
    <lastmod>${lastmod}</lastmod>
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

  if (distinctLastMods.size < 2) {
    throw new Error(`Expected distinct per-page lastmod dates across sitemap routes, found only: [${[...distinctLastMods].join(', ')}]`);
  }

  xml += `</urlset>\n`;
  return { xml, distinctLastMods };
}

const { xml: sitemapContent, distinctLastMods } = generateSitemap();
const publicSitemapPath = path.join(__dirname, 'public', 'sitemap.xml');
fs.writeFileSync(publicSitemapPath, sitemapContent);
fs.rmSync(path.join(__dirname, 'temp_sitemap_build'), { recursive: true, force: true });
console.log(`Successfully generated sitemap.xml (${baseRoutes.length * LANGUAGES.length} URLs across ${toolRoutes.length} tools and ${blogIds.length} blog posts; distinct per-route lastmod dates: ${[...distinctLastMods].sort().join(', ')}) in public folder.`);
