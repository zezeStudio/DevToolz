const fs = require('fs');
const path = require('path');

const DOMAIN = 'https://www.zezelab.xyz';
const LANGUAGES = ['en', 'ko', 'ja'];
const LASTMOD = new Date().toISOString().slice(0, 10);

const toolRoutes = [
  'json-formatter',
  'password-generator',
  'text-analyzer',
  'base64-converter',
  'url-encoder',
  'jwt-decoder',
  'color-converter',
  'markdown-editor',
  'uuid-generator',
  'hash-generator',
  'unix-timestamp',
  'qr-code',
  'regex-tester',
  'diff-checker',
  'image-compressor',
  'json-to-ts',
  'json-schema-generator',
  'function-calling-builder',
  'token-counter',
  'llm-optimizer',
  'prompt-wrapper',
  'chunking-simulator',
  'prompt-variable-injector',
  'prompt-token-splitter',
  'llm-parameter-playground',
  'xml-guardrail-generator',
  'few-shot-builder',
  'system-prompt'
];

const infoRoutes = [
  'blog',
  'privacy',
  'terms',
  'contact',
  'about'
];

const blogIds = [
  'why-typescript-interfaces-matter',
  'regex-mastery-for-developers',
  'secure-password-generation',
  'jwt-security-principles',
  'understanding-base64',
  'webassembly-and-local-processing',
  'json-parsing-strategies',
  'prompt-engineering-best-practices',
  'uuid-version-differences',
  'diff-algorithms-explained',
  'optimizing-web-apps',
  'regex-performance-backtracking',
  'understanding-unix-epoch',
  'the-math-behind-qr-codes'
];

const baseRoutes = [
  '',
  ...toolRoutes,
  ...infoRoutes,
  ...blogIds.map(id => `blog/${id}`)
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

  baseRoutes.forEach(route => {
    const { changefreq, priority } = getRouteMeta(route);
    LANGUAGES.forEach(lang => {
      const currentUrl = buildCanonicalUrl(lang, route);

      xml += `  <url>
    <loc>${currentUrl}</loc>
    <lastmod>${LASTMOD}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
`;
      LANGUAGES.forEach(altLang => {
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
console.log(`Successfully generated sitemap.xml (${baseRoutes.length * LANGUAGES.length} URLs, all trailing-slash canonical) in public folder.`);
