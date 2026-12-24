const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');

console.log('Compiling blog data and tools content for static rendering...');
esbuild.buildSync({
  entryPoints: {
    blogData: 'src/pages/blogData.tsx',
    blogDataKo: 'src/pages/blogDataKo.tsx',
    blogDataJa: 'src/pages/blogDataJa.tsx',
    blogMeta: 'src/data/blogMeta.ts',
    toolsContent: 'src/data/toolsContent/index.ts',
    homeKnowledge: 'src/data/homeKnowledge.ts',
    siteRegistry: 'src/data/siteRegistry.ts',
    sitePolicies: 'src/data/sitePolicies.ts',
    toolMaintenance: 'src/data/toolMaintenance.ts',
    toolMethodology: 'src/data/toolMethodology.ts',
    toolSeoMeta: 'src/data/toolSeoMeta.ts',
    coreEn: 'src/lib/locales/core-en.ts',
    coreKo: 'src/lib/locales/core-ko.ts',
    coreJa: 'src/lib/locales/core-ja.ts',
    extraEn: 'src/lib/locales/extra-en.ts',
    extraKo: 'src/lib/locales/extra-ko.ts',
    extraJa: 'src/lib/locales/extra-ja.ts'
  },
  bundle: true,
  outdir: 'temp_build',
  format: 'cjs',
  jsx: 'automatic',
  external: ['react', 'react-dom', 'react-router-dom', 'lucide-react'],
  outExtension: { '.js': '.cjs' }
});

const React = require('react');
const ReactDOMServer = require('react-dom/server');

const { blogArticles } = require('./temp_build/blogData.cjs');
const { blogArticlesKo } = require('./temp_build/blogDataKo.cjs');
const { blogArticlesJa } = require('./temp_build/blogDataJa.cjs');
const { BLOG_CATEGORIES, BLOG_CATEGORY_MAP, blogArticlesMeta, blogArticlesMetaMap } = require('./temp_build/blogMeta.cjs');
const { toolsContentMap, toolProfileMap } = require('./temp_build/toolsContent.cjs');
const { homeKnowledge } = require('./temp_build/homeKnowledge.cjs');
const {
  CANONICAL_TOOL_IDS,
  CANONICAL_TOOL_ID_SET,
  CANONICAL_TOOL_CATEGORY_MAP,
  PUBLIC_INFO_ROUTES,
  NOINDEX_ROUTES
} = require('./temp_build/siteRegistry.cjs');
const { sitePolicies, SITE_OPERATOR } = require('./temp_build/sitePolicies.cjs');
const { toolMaintenanceRecords, toolMaintenanceMap, siteReleaseHistory, knownIssuesLedger, MAINTENANCE_LATEST_DATE } = require('./temp_build/toolMaintenance.cjs');
const { verificationLayers, categoryProtocols, toolVerificationDossiers, toolVerificationMap, methodologyPageCopy, METHODOLOGY_AUDIT_DATE } = require('./temp_build/toolMethodology.cjs');
const { TOOL_APPLICATION_CATEGORIES, toolSeoMetaMap } = require('./temp_build/toolSeoMeta.cjs');
const CORE_LOCALES = {
  en: require('./temp_build/coreEn.cjs').default,
  ko: require('./temp_build/coreKo.cjs').default,
  ja: require('./temp_build/coreJa.cjs').default
};
const EXTRA_LOCALES = {
  en: require('./temp_build/extraEn.cjs').default,
  ko: require('./temp_build/extraKo.cjs').default,
  ja: require('./temp_build/extraJa.cjs').default
};

const DOMAIN = 'https://www.zezelab.xyz';
const LANGUAGES = ['en', 'ko', 'ja'];
const OG_LOCALES = {
  en: 'en_US',
  ko: 'ko_KR',
  ja: 'ja_JP'
};

// Always use replacer callbacks so code snippets containing "$&", "$`", or "$'" never corrupt HTML.
function safeReplace(str, pattern, replacement) {
  return str.replace(pattern, () => replacement);
}

const TOOL_TITLE_KEYS = {
  'json-formatter': 'nav.json',
  'password-generator': 'nav.password',
  'text-analyzer': 'nav.text',
  'base64-converter': 'nav.base64',
  'url-encoder': 'nav.url',
  'jwt-decoder': 'nav.jwt',
  'color-converter': 'nav.color',
  'markdown-editor': 'nav.markdown',
  'uuid-generator': 'nav.uuid',
  'hash-generator': 'nav.hash',
  'unix-timestamp': 'nav.unix',
  'qr-code': 'nav.qr',
  'regex-tester': 'nav.regex',
  'diff-checker': 'nav.diff',
  'image-compressor': 'nav.imageCompressor',
  'json-to-ts': 'nav.jsonTs',
  'json-schema-generator': 'nav.jsonSchema',
  'function-calling-builder': 'nav.functionBuilder',
  'token-counter': 'nav.tokenCounter',
  'llm-optimizer': 'nav.llmOptimizer',
  'prompt-wrapper': 'nav.promptWrapper',
  'chunking-simulator': 'nav.chunkingSimulator',
  'system-prompt': 'nav.systemPrompt',
  'prompt-variable-injector': 'nav.promptInjector',
  'prompt-token-splitter': 'nav.promptSplitter',
  'llm-parameter-playground': 'nav.llmPlayground',
  'xml-guardrail-generator': 'nav.xmlGuardrail',
  'few-shot-builder': 'nav.fewShotBuilder'
};

const STATIC_PAGE_KEYS = {
  about: 'footer.about',
  privacy: 'footer.privacy',
  terms: 'footer.terms',
  contact: 'footer.contact',
  blog: 'footer.blog'
};

const GOVERNANCE_LABELS = {
  changelog: {
    en: 'Changelog & Verification',
    ko: '검수·업데이트 이력',
    ja: '検証・更新履歴'
  },
  'editorial-policy': {
    en: 'Editorial Policy',
    ko: '편집·검수 정책',
    ja: '編集・査読ポリシー'
  },
  methodology: {
    en: 'Verification Methodology',
    ko: '도구별 기술 검증 방법',
    ja: '技術検証手法'
  }
};

function buildBreadcrumbList(langKey, route, headlineTitle) {
  const loc = CORE_LOCALES[langKey] || CORE_LOCALES.en;
  const homeUrl = buildCanonicalUrl(langKey, '');
  const currentUrl = buildCanonicalUrl(langKey, route);
  const homeName = loc['nav.home'] || 'Home';

  const itemListElement = [
    { "@type": "ListItem", "position": 1, "name": homeName, "item": homeUrl }
  ];

  if (route.startsWith('blog/')) {
    itemListElement.push({
      "@type": "ListItem",
      "position": 2,
      "name": loc['footer.blog'] || 'Blog',
      "item": buildCanonicalUrl(langKey, 'blog')
    });
    itemListElement.push({
      "@type": "ListItem",
      "position": 3,
      "name": headlineTitle,
      "item": currentUrl
    });
  } else if (CANONICAL_TOOL_ID_SET.has(route)) {
    const categoryId = CANONICAL_TOOL_CATEGORY_MAP[route];
    const catLabel = loc[`home.category.${categoryId}`];
    if (catLabel) {
      itemListElement.push({
        "@type": "ListItem",
        "position": 2,
        "name": catLabel,
        "item": `${homeUrl}#${categoryId}`
      });
    }
    const navKey = TOOL_TITLE_KEYS[route];
    const toolLabel = (navKey && loc[navKey]) || headlineTitle;
    itemListElement.push({
      "@type": "ListItem",
      "position": itemListElement.length + 1,
      "name": toolLabel,
      "item": currentUrl
    });
  } else if (GOVERNANCE_LABELS[route]) {
    itemListElement.push({
      "@type": "ListItem",
      "position": 2,
      "name": GOVERNANCE_LABELS[route][langKey] || headlineTitle,
      "item": currentUrl
    });
  } else if (STATIC_PAGE_KEYS[route]) {
    itemListElement.push({
      "@type": "ListItem",
      "position": 2,
      "name": loc[STATIC_PAGE_KEYS[route]] || headlineTitle,
      "item": currentUrl
    });
  } else {
    return null;
  }

  return {
    "@type": "BreadcrumbList",
    "itemListElement": itemListElement
  };
}

function runRegistryConsistencyAudit() {
  const contentIds = Object.keys(toolsContentMap);
  const missingFromContent = CANONICAL_TOOL_IDS.filter(id => !contentIds.includes(id));
  const extraInContent = contentIds.filter(id => !CANONICAL_TOOL_ID_SET.has(id));
  if (missingFromContent.length || extraInContent.length) {
    throw new Error(`Registry/toolsContent mismatch! Missing: [${missingFromContent.join(', ')}], Extra: [${extraInContent.join(', ')}]`);
  }

  const appSrc = fs.readFileSync(path.join(__dirname, 'src', 'App.tsx'), 'utf8');
  const homeSrc = fs.readFileSync(path.join(__dirname, 'src', 'pages', 'Home.tsx'), 'utf8');
  const layoutSrc = fs.readFileSync(path.join(__dirname, 'src', 'components', 'Layout.tsx'), 'utf8');

  for (const govRoute of ['changelog', 'editorial-policy', 'methodology']) {
    if (!appSrc.includes(`path="${govRoute}"`)) {
      throw new Error(`Route "${govRoute}" is missing from src/App.tsx`);
    }
    if (!layoutSrc.includes(`/${govRoute}/`)) {
      throw new Error(`Footer link "/${govRoute}/" is missing from src/components/Layout.tsx`);
    }
  }

  const blogIdSet = new Set(blogArticlesMeta.map(item => item.id));
  const headingKeys = [
    'capabilitiesTitle',
    'capabilitiesSub',
    'howToUseTitle',
    'exampleTitle',
    'inputLabel',
    'outputLabel',
    'troubleshootingTitle',
    'troubleshootingSub',
    'principlesTitle',
    'principlesSub',
    'securityTitle',
    'securitySub',
    'faqTitle',
    'resourcesTitle'
  ];

  if (!appSrc.includes('CANONICAL_TOOLS.map')) {
    throw new Error('src/App.tsx must iterate CANONICAL_TOOLS.map to keep routes synchronized with siteRegistry.');
  }

  for (const id of CANONICAL_TOOL_IDS) {
    if (!appSrc.includes(`'${id}':`)) {
      throw new Error(`Tool component mapping "'${id}':" is missing from TOOL_COMPONENTS in src/App.tsx`);
    }
    if (!homeSrc.includes(`/${id}/`)) {
      throw new Error(`Tool card "${id}" is missing from src/pages/Home.tsx`);
    }
    if (!layoutSrc.includes(`/${id}/`)) {
      throw new Error(`Tool link "${id}" is missing from src/components/Layout.tsx`);
    }

    const tool = toolsContentMap[id];
    if (!tool.technicalGuide || !tool.technicalGuide.en || !tool.technicalGuide.ko || !tool.technicalGuide.ja) {
      throw new Error(`Tool "${id}" is missing localized technicalGuide content.`);
    }
    const isoDateRe = /^\d{4}-\d{2}-\d{2}$/;
    const gov = tool.governance;
    if (
      !gov ||
      !isoDateRe.test(gov.createdAt || '') ||
      !isoDateRe.test(gov.lastModified || '') ||
      !isoDateRe.test(gov.lastReviewed || '') ||
      !gov.testedVersion ||
      !['verified', 'fixed', 'limitation'].includes(gov.reviewStatus) ||
      !Array.isArray(gov.references) ||
      gov.references.length === 0 ||
      gov.references.some(r => !r.code || !r.title || !/^https?:\/\//.test(r.url || '')) ||
      !Array.isArray(gov.knownIssues) ||
      !Array.isArray(gov.revisionHistory) ||
      gov.revisionHistory.length === 0 ||
      gov.revisionHistory.some(rev => !isoDateRe.test(rev.date || '') || !rev.summary?.en || !rev.summary?.ko || !rev.summary?.ja)
    ) {
      throw new Error(`Tool "${id}" is missing complete governance metadata (createdAt, lastModified, lastReviewed, testedVersion, reviewStatus, references, knownIssues, revisionHistory).`);
    }
    for (const rel of (tool.relatedTools || [])) {
      if (!CANONICAL_TOOL_ID_SET.has(rel.id)) {
        throw new Error(`Tool "${id}" has unknown relatedTool "${rel.id}"`);
      }
    }

    const profile = toolProfileMap && toolProfileMap[id];
    if (!profile) {
      throw new Error(`Tool "${id}" is missing a specialized profile in toolProfileMap.`);
    }
    if (!Array.isArray(profile.relatedArticleIds) || profile.relatedArticleIds.length === 0) {
      throw new Error(`Tool "${id}" profile must define at least one relatedArticleId.`);
    }
    for (const articleId of profile.relatedArticleIds) {
      if (!blogIdSet.has(articleId)) {
        throw new Error(`Tool "${id}" profile references unknown blog article "${articleId}".`);
      }
    }
    for (const langKey of LANGUAGES) {
      const loc = profile.locale && profile.locale[langKey];
      if (!loc || !loc.engineBadge || !Array.isArray(loc.capabilities) || loc.capabilities.length !== 3) {
        throw new Error(`Tool "${id}" profile.${langKey} must include engineBadge and exactly 3 capabilities.`);
      }
      if (loc.capabilities.some(cap => !cap.title || !cap.desc)) {
        throw new Error(`Tool "${id}" profile.${langKey}.capabilities contains an empty title or desc.`);
      }
      for (const hKey of headingKeys) {
        if (!loc.headings || !loc.headings[hKey] || !String(loc.headings[hKey]).trim()) {
          throw new Error(`Tool "${id}" profile.${langKey}.headings.${hKey} is missing or empty.`);
        }
      }
    }

    const maintenance = toolMaintenanceMap[id];
    if (
      !maintenance ||
      !maintenance.lastFunctionalCheck ||
      !maintenance.lastDocReview ||
      !maintenance.verificationScope?.en ||
      !maintenance.verificationScope?.ko ||
      !maintenance.verificationScope?.ja ||
      !maintenance.recentChange?.en ||
      !maintenance.recentChange?.ko ||
      !maintenance.recentChange?.ja ||
      !maintenance.issueSummary?.en ||
      !maintenance.issueSummary?.ko ||
      !maintenance.issueSummary?.ja
    ) {
      throw new Error(`Tool "${id}" is missing complete EN/KO/JA record in src/data/toolMaintenance.ts`);
    }

    const dossier = toolVerificationMap[id];
    if (
      !dossier ||
      !dossier.standardSpec ||
      !dossier.testVector ||
      !dossier.lastVerified ||
      !dossier.verificationMethod?.en ||
      !dossier.verificationMethod?.ko ||
      !dossier.verificationMethod?.ja ||
      !dossier.networkBoundary?.en ||
      !dossier.networkBoundary?.ko ||
      !dossier.networkBoundary?.ja
    ) {
      throw new Error(`Tool "${id}" is missing complete EN/KO/JA dossier in src/data/toolMethodology.ts`);
    }
  }

  for (const post of blogArticlesMeta) {
    if (!BLOG_CATEGORY_MAP[post.categoryId]) {
      throw new Error(`Blog post "${post.id}" has unknown categoryId "${post.categoryId}".`);
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(post.date || '') || !/^\d{4}-\d{2}-\d{2}$/.test(post.lastReviewed || '')) {
      throw new Error(`Blog post "${post.id}" must define valid YYYY-MM-DD date and lastReviewed.`);
    }
    if (!post.standards?.length || post.standards.some(s => !s.code || !s.title || !/^https?:\/\//.test(s.url || '')) || !post.revisionHistory?.length || !post.relatedTools?.length) {
      throw new Error(`Blog post "${post.id}" must define valid standards URLs, revisionHistory, and relatedTools.`);
    }
    for (const langKey of LANGUAGES) {
      if (!post.title?.[langKey] || !post.excerpt?.[langKey] || !post.purpose?.[langKey] || !post.author?.[langKey] || !post.reviewer?.[langKey]) {
        throw new Error(`Blog post "${post.id}" is missing localized metadata (${langKey}).`);
      }
      const articleMap = langKey === 'ko' ? blogArticlesKo : langKey === 'ja' ? blogArticlesJa : blogArticles;
      if (!articleMap[post.id]) {
        throw new Error(`Blog post "${post.id}" is missing rendered body in ${langKey}.`);
      }
      const rendered = ReactDOMServer.renderToString(articleMap[post.id]);
      if (!rendered || rendered.length < 200) {
        throw new Error(`Blog post "${post.id}" body in ${langKey} rendered empty or too short (${rendered.length} bytes).`);
      }
    }
    for (const rel of (post.relatedTools || [])) {
      if (!CANONICAL_TOOL_ID_SET.has(rel.id)) {
        throw new Error(`Blog post "${post.id}" references unknown tool "${rel.id}"`);
      }
    }
  }

  for (const langKey of LANGUAGES) {
    const hk = homeKnowledge[langKey];
    for (const featuredId of hk.featuredToolIds) {
      if (!CANONICAL_TOOL_ID_SET.has(featuredId)) {
        throw new Error(`homeKnowledge.${langKey}.featuredToolIds references unknown tool "${featuredId}"`);
      }
    }
    for (const guide of hk.guides) {
      if (!CANONICAL_TOOL_ID_SET.has(guide.toolId)) {
        throw new Error(`homeKnowledge.${langKey}.guides references unknown tool "${guide.toolId}"`);
      }
      if (!blogIdSet.has(guide.blogSlug)) {
        throw new Error(`homeKnowledge.${langKey}.guides references unknown blog "${guide.blogSlug}"`);
      }
    }
    for (const uc of hk.cases) {
      if (!CANONICAL_TOOL_ID_SET.has(uc.toolId)) {
        throw new Error(`homeKnowledge.${langKey}.cases references unknown tool "${uc.toolId}"`);
      }
      if (!blogIdSet.has(uc.blogSlug)) {
        throw new Error(`homeKnowledge.${langKey}.cases references unknown blog "${uc.blogSlug}"`);
      }
    }
    const pol = sitePolicies[langKey];
    if (!pol?.editorialPolicy?.rules?.length || !pol?.editorialPolicy?.citations?.length || !methodologyPageCopy[langKey]?.heading) {
      throw new Error(`Governance content (editorialPolicy/methodology) missing for language "${langKey}".`);
    }
  }

  for (const id of CANONICAL_TOOL_IDS) {
    const seoRec = toolSeoMetaMap[id];
    const toolRec = toolsContentMap[id];
    if (!seoRec) {
      throw new Error(`Tool "${id}" is missing from src/data/toolSeoMeta.ts`);
    }
    for (const langKey of LANGUAGES) {
      if (seoRec.title[langKey] !== toolRec.meta.title[langKey] || seoRec.description[langKey] !== toolRec.meta.description[langKey]) {
        throw new Error(`toolSeoMetaMap mismatch for "${id}" (${langKey}) vs toolsContent.`);
      }
      if (!Array.isArray(seoRec.featureList?.[langKey]) || seoRec.featureList[langKey].length === 0) {
        throw new Error(`toolSeoMetaMap missing featureList for "${id}" (${langKey}).`);
      }
    }
  }

  const llmsPath = path.join(__dirname, 'public', 'llms.txt');
  if (!fs.existsSync(llmsPath)) {
    throw new Error('public/llms.txt is missing.');
  }
  const llmsTxt = fs.readFileSync(llmsPath, 'utf8');
  for (const id of CANONICAL_TOOL_IDS) {
    if (!llmsTxt.includes(`/${id}/`)) {
      throw new Error(`public/llms.txt is missing canonical tool "/${id}/".`);
    }
  }
  for (const post of blogArticlesMeta) {
    if (!llmsTxt.includes(`/blog/${post.id}/`)) {
      throw new Error(`public/llms.txt is missing blog article "/blog/${post.id}/".`);
    }
  }
  for (const infoRoute of PUBLIC_INFO_ROUTES) {
    if (!llmsTxt.includes(`/${infoRoute}/`)) {
      throw new Error(`public/llms.txt is missing info route "/${infoRoute}/".`);
    }
  }

  // Verify governance/maintenance/methodology/seo date parity, known issues parity, and release affectedTools routes
  const govKnownIssueIds = new Set();
  const ledgerIssueIds = new Set(knownIssuesLedger.map(item => item.id));
  for (const id of CANONICAL_TOOL_IDS) {
    const gov = toolsContentMap[id].governance;
    const maint = toolMaintenanceMap[id];
    const meth = toolVerificationMap[id];
    const seoRec = toolSeoMetaMap[id];
    const maintMax = maint.lastFunctionalCheck > maint.lastDocReview ? maint.lastFunctionalCheck : maint.lastDocReview;
    if (gov.lastModified !== maintMax) {
      throw new Error(`Date mismatch for "${id}": governance.lastModified (${gov.lastModified}) !== max(toolMaintenance) (${maintMax})`);
    }
    if (gov.lastModified !== seoRec.lastVerified) {
      throw new Error(`Date mismatch for "${id}": governance.lastModified (${gov.lastModified}) !== toolSeoMeta.lastVerified (${seoRec.lastVerified})`);
    }
    if (gov.lastReviewed !== meth.lastVerified) {
      throw new Error(`Date mismatch for "${id}": governance.lastReviewed (${gov.lastReviewed}) !== toolMethodology.lastVerified (${meth.lastVerified})`);
    }
    for (const ki of gov.knownIssues) {
      govKnownIssueIds.add(ki.id);
      if (!ledgerIssueIds.has(ki.id)) {
        throw new Error(`Known issue "${ki.id}" on tool "${id}" is missing from knownIssuesLedger in src/data/toolMaintenance.ts`);
      }
    }
  }
  for (const ledgerId of ledgerIssueIds) {
    if (!govKnownIssueIds.has(ledgerId)) {
      throw new Error(`Known issue "${ledgerId}" in knownIssuesLedger is missing from toolGovernance.ts`);
    }
  }
  const validAffectedRoutes = new Set([...CANONICAL_TOOL_IDS, ...PUBLIC_INFO_ROUTES, 'home']);
  for (const rel of siteReleaseHistory) {
    for (const affected of (rel.affectedTools || [])) {
      if (!validAffectedRoutes.has(affected)) {
        throw new Error(`Release "${rel.date}" references invalid affectedTool route "${affected}"`);
      }
    }
  }

  console.log(`Consistency audit passed: ${CANONICAL_TOOL_IDS.length} tools and ${blogArticlesMeta.length} blog posts verified 1:1 across registry, router, navigation, toolSeoMeta, llms.txt, methodology, knownIssues, dates, and content.`);
}

runRegistryConsistencyAudit();

const blogIds = blogArticlesMeta.map(item => item.id);
const baseRoutes = [
  '',
  ...CANONICAL_TOOL_IDS,
  ...PUBLIC_INFO_ROUTES,
  ...NOINDEX_ROUTES,
  ...blogIds.map(id => `blog/${id}`)
];

const indexHtmlPath = path.join(__dirname, 'dist', 'index.html');
const baseHtml = fs.readFileSync(indexHtmlPath, 'utf8');

function buildRelativePath(lang, route) {
  const cleanRoute = String(route || '').replace(/^\/+|\/+$/g, '');
  const langPrefix = lang === 'en' ? '' : `/${lang}`;
  const routeSegment = cleanRoute ? `/${cleanRoute}` : '';
  return `${langPrefix}${routeSegment}/`;
}

function buildCanonicalUrl(lang, route) {
  return `${DOMAIN}${buildRelativePath(lang, route)}`;
}

function escapeAttr(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function createStaticPage(route, lang) {
  const langPrefix = lang === 'en' ? '' : `/${lang}`;
  const fullDirRoute = `${langPrefix}${route ? `/${route}` : ''}`;
  const dir = path.join(__dirname, 'dist', fullDirRoute);
  fs.mkdirSync(dir, { recursive: true });

  const langKey = ['en', 'ko', 'ja'].includes(lang) ? lang : 'en';
  const homeUrl = buildCanonicalUrl(langKey, '');
  const currentUrl = buildCanonicalUrl(langKey, route);

  let pageTitle = 'DevToolz - Essential Developer Tools & AI Utilities';
  let pageDesc = 'Free, fast, and privacy-focused online developer tools and AI prompt utilities running 100% locally in your browser without server transmission.';
  let staticHtml = '';
  let isNoindex = route === 'donate';
  let ogType = 'website';
  let articleMetaTags = '';

  const organizationNode = {
    "@type": "Organization",
    "@id": `${DOMAIN}/#organization`,
    "name": "DevToolz",
    "description": "Browser-based developer utilities, AI prompt engineering tools, and technically reviewed engineering guides operated by ZezeLab.",
    "url": `${DOMAIN}/`,
    "logo": {
      "@type": "ImageObject",
      "url": `${DOMAIN}/icon-512.png`,
      "width": 512,
      "height": 512
    },
    "email": "support@zezelab.xyz",
    "parentOrganization": {
      "@type": "Organization",
      "name": "ZezeLab"
    },
    "publishingPrinciples": `${homeUrl}editorial-policy/`,
    "correctionsPolicy": `${homeUrl}contact/`,
    "knowsAbout": [
      "JSON",
      "Web Crypto API",
      "JWT",
      "Regular Expressions",
      "TypeScript",
      "LLM Prompt Engineering",
      "RAG Chunking",
      "Tokenization"
    ],
    "contactPoint": {
      "@type": "ContactPoint",
      "email": "support@zezelab.xyz",
      "contactType": "technical support",
      "availableLanguage": ["en", "ko", "ja"]
    }
  };

  let pageGraph = [
    organizationNode,
    {
      "@type": "WebSite",
      "@id": `${DOMAIN}/#website`,
      "name": "DevToolz",
      "url": `${DOMAIN}/`,
      "inLanguage": langKey,
      "description": "Free online developer utilities and AI prompt engineering tools processing tool inputs locally in your browser.",
      "publisher": { "@id": `${DOMAIN}/#organization` },
      "potentialAction": {
        "@type": "SearchAction",
        "target": `${homeUrl}?q={search_term_string}`,
        "query-input": "required name=search_term_string"
      }
    }
  ];

  const toolData = toolsContentMap[route];

  if (route.startsWith('blog/')) {
    const id = route.split('/')[1];
    let articleData = blogArticles[id];
    if (langKey === 'ko' && blogArticlesKo[id]) articleData = blogArticlesKo[id];
    if (langKey === 'ja' && blogArticlesJa[id]) articleData = blogArticlesJa[id];

    const articleMeta = blogArticlesMetaMap[id];
    const headlineTitle = articleMeta ? (articleMeta.title[langKey] || articleMeta.title.en) : id;
    pageTitle = `${headlineTitle} | DevToolz`;
    pageDesc = articleMeta
      ? (articleMeta.excerpt[langKey] || articleMeta.excerpt.en)
      : `In-depth technical insights on ${id} for modern software engineers.`;

    const labels = {
      en: {
        author: 'Author',
        reviewer: 'Technical Reviewer',
        purpose: 'Article Purpose & Scope',
        published: 'Published',
        reviewed: 'Last Reviewed',
        standards: 'Official Standards & Technical References',
        changelog: 'Review & Revision History',
        related: 'Related Developer Tools',
        back: 'Back to Engineering Blog'
      },
      ko: {
        author: '작성자',
        reviewer: '기술 검수자',
        purpose: '작성 목적',
        published: '최초 작성일',
        reviewed: '최종 검토일',
        standards: '공식 참고 자료 및 표준 규격',
        changelog: '검수 및 변경 이력',
        related: '관련 브라우저 도구',
        back: '기술 블로그 목록으로 돌아가기'
      },
      ja: {
        author: '執筆者',
        reviewer: '技術査読者',
        purpose: '執筆目的と適用範囲',
        published: '初版公開日',
        reviewed: '最終確認日',
        standards: '公式リファレンスおよび技術標準',
        changelog: 'レビューおよび改訂履歴',
        related: '記事に関連するブラウザツール',
        back: '技術ブログ一覧に戻る'
      }
    }[langKey];

    let renderedArticle = '';
    if (articleData) {
      try {
        renderedArticle = ReactDOMServer.renderToString(articleData);
      } catch (e) {
        console.error(`Error rendering blog post ${id} in ${lang}:`, e);
      }
    }

    const categoryLineHtml = articleMeta
      ? `<p><strong>${escapeHtml(articleMeta.category[langKey] || articleMeta.category.en)}</strong></p>`
      : '';

    const metaLineHtml = articleMeta
      ? `<p><small>${escapeHtml(labels.author)}: ${escapeHtml(articleMeta.author[langKey] || articleMeta.author.en)} · ${escapeHtml(labels.reviewer)}: ${escapeHtml(articleMeta.reviewer[langKey] || articleMeta.reviewer.en)} · ${escapeHtml(labels.published)}: ${escapeHtml(articleMeta.date)} · ${escapeHtml(labels.reviewed)}: ${escapeHtml(articleMeta.lastReviewed)} · ${escapeHtml(articleMeta.readTime[langKey] || articleMeta.readTime.en)}</small></p>`
      : '';

    const purposeHtml = articleMeta?.purpose?.[langKey]
      ? `<section><h2>${escapeHtml(labels.purpose)}</h2><p>${escapeHtml(articleMeta.purpose[langKey])}</p></section>`
      : '';

    const standardsHtml = articleMeta?.standards?.length
      ? `
        <section>
          <h2>${escapeHtml(labels.standards)}</h2>
          <ul>
            ${articleMeta.standards.map(ref => `<li><a href="${escapeAttr(ref.url)}" target="_blank" rel="noopener noreferrer"><strong>${escapeHtml(ref.code)}</strong> — ${escapeHtml(ref.title)}</a></li>`).join('\n')}
          </ul>
        </section>
      `
      : '';

    const changelogHtml = articleMeta?.revisionHistory?.length
      ? `
        <section>
          <h2>${escapeHtml(labels.changelog)}</h2>
          <ul>
            ${articleMeta.revisionHistory.map(entry => `<li><strong>${escapeHtml(entry.date)}</strong>: ${escapeHtml(entry.summary[langKey] || entry.summary.en)}</li>`).join('\n')}
          </ul>
        </section>
      `
      : '';

    const relatedToolsHtml = articleMeta?.relatedTools?.length
      ? `
        <section>
          <h2>${escapeHtml(labels.related)}</h2>
          <ul>
            ${articleMeta.relatedTools.map(tool => `<li><a href="${buildRelativePath(langKey, tool.id)}">${escapeHtml(tool.name[langKey] || tool.name.en)}</a></li>`).join('\n')}
          </ul>
        </section>
      `
      : '';

    staticHtml = `
      <article>
        ${categoryLineHtml}
        <h1>${escapeHtml(headlineTitle)}</h1>
        ${metaLineHtml}
        ${purposeHtml}
        <div class="article-body">
          ${renderedArticle}
        </div>
        ${standardsHtml}
        ${changelogHtml}
        ${relatedToolsHtml}
        <p><a href="${buildRelativePath(langKey, 'blog')}">← ${escapeHtml(labels.back)}</a></p>
      </article>
    `;

    ogType = 'article';
    const articleSection = articleMeta ? (articleMeta.category[langKey] || articleMeta.category.en) : undefined;
    const articlePub = articleMeta?.date;
    const articleMod = articleMeta?.lastReviewed || articlePub;
    const articleTagLines = [];
    if (articlePub) articleTagLines.push(`<meta property="article:published_time" content="${escapeAttr(articlePub)}" data-static-seo="true" />`);
    if (articleMod) articleTagLines.push(`<meta property="article:modified_time" content="${escapeAttr(articleMod)}" data-static-seo="true" />`);
    if (articleSection) articleTagLines.push(`<meta property="article:section" content="${escapeAttr(articleSection)}" data-static-seo="true" />`);
    articleMetaTags = articleTagLines.length ? `\n    ${articleTagLines.join('\n    ')}` : '';

    const citations = articleMeta?.standards?.length
      ? articleMeta.standards.map(ref => ({
          "@type": "CreativeWork",
          "name": `${ref.code} — ${ref.title}`,
          "url": ref.url
        }))
      : undefined;

    pageGraph.push({
      "@type": "Article",
      "headline": headlineTitle,
      "description": pageDesc,
      "url": currentUrl,
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": currentUrl
      },
      "inLanguage": langKey,
      ...(articleSection ? { "articleSection": articleSection } : {}),
      ...(articleMeta?.date ? { "datePublished": articleMeta.date, "dateModified": articleMeta.lastReviewed || articleMeta.date } : {}),
      "image": `${DOMAIN}/og-image.jpg`,
      "author": {
        "@type": "Person",
        "name": articleMeta?.author?.[langKey] || "DevToolz Engineering"
      },
      ...(articleMeta?.reviewer?.[langKey] ? { "reviewedBy": { "@type": "Person", "name": articleMeta.reviewer[langKey] } } : {}),
      ...(citations ? { "citation": citations } : {}),
      "publisher": { "@id": `${DOMAIN}/#organization` }
    });

    const blogPostBreadcrumb = buildBreadcrumbList(langKey, route, headlineTitle);
    if (blogPostBreadcrumb) pageGraph.push(blogPostBreadcrumb);

  } else if (route === 'blog') {
    const titles = {
      en: 'Engineering Blog & Technical Guides | DevToolz',
      ko: '엔지니어링 블로그 & 기술 가이드 | DevToolz',
      ja: '技術ブログ & エンジニアリングガイド | DevToolz'
    };
    const descs = {
      en: '18 technical guides across 5 tracks: Data & JSON, Web Security & Crypto, Programming, AI Engineering, and Production Troubleshooting.',
      ko: '데이터 처리 및 JSON, 웹 보안 및 암호학, 프로그래밍 및 개발, AI 엔지니어링, 실무 문제 해결 5대 카테고리로 구성된 18편의 심층 기술 아티클.',
      ja: 'データ処理とJSON、Webセキュリティと暗号技術、プログラミング・開発、AIエンジニアリング、実務トラブルシューティングの5領域・全18本の技術記事。'
    };
    pageTitle = titles[langKey];
    pageDesc = descs[langKey];

    const categorySectionsHtml = BLOG_CATEGORIES.map(cat => {
      const catPosts = blogArticlesMeta.filter(p => p.categoryId === cat.id);
      const items = catPosts.map(meta => {
        const itemTitle = meta.title[langKey] || meta.title.en;
        const itemDesc = meta.excerpt[langKey] || meta.excerpt.en;
        return `
          <li>
            <a href="${buildRelativePath(langKey, `blog/${meta.id}`)}"><strong>${escapeHtml(itemTitle)}</strong></a>
            <small> (${escapeHtml(meta.date)} · ${escapeHtml(meta.lastReviewed)})</small>
            <p>${escapeHtml(itemDesc)}</p>
          </li>
        `;
      }).join('\n');

      return `
        <section>
          <h2>${escapeHtml(cat.title[langKey] || cat.title.en)}</h2>
          <p><small>${escapeHtml(cat.topics[langKey] || cat.topics.en)}</small></p>
          <p>${escapeHtml(cat.description[langKey] || cat.description.en)}</p>
          <ul>${items}</ul>
        </section>
      `;
    }).join('\n');

    staticHtml = `
      <article>
        <h1>${escapeHtml(pageTitle)}</h1>
        <p>${escapeHtml(pageDesc)}</p>
        ${categorySectionsHtml}
      </article>
    `;

    pageGraph.push({
      "@type": "CollectionPage",
      "name": pageTitle,
      "description": pageDesc,
      "url": currentUrl,
      "inLanguage": langKey,
      "isPartOf": { "@id": `${DOMAIN}/#website` }
    });
    pageGraph.push({
      "@type": "ItemList",
      "itemListElement": blogArticlesMeta.map((post, idx) => ({
        "@type": "ListItem",
        "position": idx + 1,
        "name": post.title[langKey] || post.title.en,
        "url": buildCanonicalUrl(langKey, `blog/${post.id}`)
      }))
    });
    const blogIndexBreadcrumb = buildBreadcrumbList(langKey, 'blog', pageTitle);
    if (blogIndexBreadcrumb) pageGraph.push(blogIndexBreadcrumb);

  } else if (toolData) {
    pageTitle = toolData.meta.title[langKey] || toolData.meta.title.en;
    pageDesc = toolData.meta.description[langKey] || toolData.meta.description.en;

    const toolProfile = toolProfileMap && toolProfileMap[route];
    const localizedProfile = toolProfile && (toolProfile.locale[langKey] || toolProfile.locale.en);

    const labels = {
      en: {
        whenToUse: 'Key Scenarios',
        comparison: 'Invalid vs. Valid Comparison',
        notes: 'Critical Operational Checklist',
        guidesTitle: 'Related Technical Articles',
        toolsTitle: 'Companion Developer Tools',
        createdAt: 'Created',
        lastModified: 'Last Updated',
        lastReviewed: 'Technical Review',
        testedVersion: 'Verified Runtime / Baseline',
        reviewStatusLabel: 'Audit Status',
        referencesTitle: 'Standards & Technical References',
        knownIssuesLogTitle: 'Known Issues & Resolution Log',
        noKnownIssues: 'No active defects reported under current verification baseline.',
        revisionHistoryTitle: 'Revision History',
        lastFunctionalCheck: 'Last Functional Check',
        lastDocReview: 'Last Doc Review',
        recentChange: 'Latest Audit Change',
        knownIssue: 'Runtime Audit Status',
        statusLabels: { fixed: 'Fixed', limitation: 'Known Boundary', verified: 'Verified' },
        reportBug: 'Report Issue or Request',
        viewChangelog: 'Full Changelog'
      },
      ko: {
        whenToUse: '대표 활용 상황',
        comparison: '잘못된 예 vs 올바른 예 비교',
        notes: '실무 적용 시 핵심 체크리스트',
        guidesTitle: '연계 기술 심층 가이드',
        toolsTitle: '함께 활용하면 좋은 개발 도구',
        createdAt: '최초 작성일',
        lastModified: '최종 수정일',
        lastReviewed: '최종 기술 검수일',
        testedVersion: '테스트 버전 · 검증 기준',
        reviewStatusLabel: '검수 상태',
        referencesTitle: '공식 기술 참고자료',
        knownIssuesLogTitle: '알려진 오류 및 해결 기록',
        noKnownIssues: '현재 검증 기준에서 미해결 기능 결함이 확인되지 않았습니다.',
        revisionHistoryTitle: '변경 이력',
        lastFunctionalCheck: '기능 최종 검수일',
        lastDocReview: '기술 문서 검토일',
        recentChange: '최근 개선 내역',
        knownIssue: '기능 검수 및 알려진 한계',
        statusLabels: { fixed: '수정 완료', limitation: '알려진 한계', verified: '정상 검증' },
        reportBug: '오류 제보·피드백',
        viewChangelog: '전체 검수·변경 이력'
      },
      ja: {
        whenToUse: '代表的な活用シーン',
        comparison: '誤った例 vs 正しい例の比較',
        notes: '運用上の重要チェックリスト',
        guidesTitle: '関連技術深掘りガイド',
        toolsTitle: 'あわせて使える関連ツール',
        createdAt: '初回公開日',
        lastModified: '最終更新日',
        lastReviewed: '最終技術検証日',
        testedVersion: '検証環境・バージョン基準',
        reviewStatusLabel: '検証ステータス',
        referencesTitle: '公式技術リファレンス・準拠規格',
        knownIssuesLogTitle: '既知の課題・修正履歴',
        noKnownIssues: '現在の検証基準において未解決の不具合は報告されていません。',
        revisionHistoryTitle: '変更・更新履歴',
        lastFunctionalCheck: '機能最終確認日',
        lastDocReview: '技術文書確認日',
        recentChange: '最近の更新内容',
        knownIssue: '動作検証ステータス',
        statusLabels: { fixed: '修正済み', limitation: '既知の制約', verified: '正常確認済み' },
        reportBug: '不具合報告・要望',
        viewChangelog: '全ツールの検証履歴'
      }
    }[langKey];

    const h = localizedProfile.headings;
    const renderGuideBlock = (block) => {
      if (!block) return '';
      const pts = (block.points && block.points.length)
        ? `<ul>\n${block.points.map(p => `<li>${escapeHtml(p)}</li>`).join('\n')}\n</ul>`
        : '';
      return `
        <section>
          <h3>${escapeHtml(block.title)}</h3>
          <p>${escapeHtml(block.body)}</p>
          ${pts}
        </section>
      `;
    };

    const capabilitiesList = localizedProfile.capabilities
      .map(cap => `<li><strong>${escapeHtml(cap.title)}:</strong> ${escapeHtml(cap.desc)}</li>`)
      .join('\n');

    const whenToUseList = (toolData.whenToUse[langKey] || toolData.whenToUse.en)
      .map(item => `<li><strong>${escapeHtml(item.title)}:</strong> ${escapeHtml(item.desc)}</li>`)
      .join('\n');

    const howToUseList = (toolData.howToUse[langKey] || toolData.howToUse.en)
      .map(item => `<li><strong>${escapeHtml(item.title)}:</strong> ${escapeHtml(item.desc)}</li>`)
      .join('\n');

    const techGuide = toolData.technicalGuide && (toolData.technicalGuide[langKey] || toolData.technicalGuide.en);
    const cmp = techGuide && techGuide.comparison;
    const comparisonHtml = cmp ? `
      <section>
        <h3>${escapeHtml(labels.comparison)}: ${escapeHtml(cmp.title)}</h3>
        <h4>${escapeHtml(cmp.invalidLabel)}</h4>
        <pre><code>${escapeHtml(cmp.invalidCode)}</code></pre>
        <h4>${escapeHtml(cmp.validLabel)}</h4>
        <pre><code>${escapeHtml(cmp.validCode)}</code></pre>
        <p>${escapeHtml(cmp.explanation)}</p>
      </section>
    ` : '';

    const maintenance = toolMaintenanceMap[route];

    const troubleshootingHtml = (techGuide || maintenance) ? `
      <section>
        <h2>${escapeHtml(h.troubleshootingTitle)}</h2>
        <p>${escapeHtml(h.troubleshootingSub)}</p>
        ${renderGuideBlock(techGuide && techGuide.errorAnalysis)}
        ${comparisonHtml}
        ${maintenance ? `<p><strong>${escapeHtml(labels.knownIssue)} (${escapeHtml(labels.statusLabels[maintenance.issueStatus])}):</strong> ${escapeHtml(maintenance.issueSummary[langKey] || maintenance.issueSummary.en)}</p>` : ''}
      </section>
    ` : '';

    const principlesHtml = techGuide ? `
      <section>
        <h2>${escapeHtml(h.principlesTitle)}</h2>
        <p>${escapeHtml(h.principlesSub)}</p>
        ${renderGuideBlock(techGuide.principles)}
        ${renderGuideBlock(techGuide.productionCases)}
        ${renderGuideBlock(techGuide.performance)}
        ${renderGuideBlock(techGuide.devEnvironment)}
      </section>
    ` : '';

    const notesList = (toolData.notes[langKey] || toolData.notes.en)
      .map(item => `<li>${escapeHtml(item)}</li>`)
      .join('\n');

    const securityHtml = `
      <section>
        <h2>${escapeHtml(h.securityTitle)}</h2>
        <p>${escapeHtml(h.securitySub)}</p>
        ${maintenance?.verificationScope ? `<p>${escapeHtml(maintenance.verificationScope[langKey] || maintenance.verificationScope.en)}</p>` : ''}
        ${renderGuideBlock(techGuide && techGuide.security)}
        ${renderGuideBlock(techGuide && techGuide.limitations)}
        ${notesList ? `<h3>${escapeHtml(labels.notes)}</h3><ul>${notesList}</ul>` : ''}
      </section>
    `;

    const faqs = (toolData.faq[langKey] || toolData.faq.en);
    const faqList = faqs
      .map(item => `<h3>Q. ${escapeHtml(item.q)}</h3>\n<p>A. ${escapeHtml(item.a)}</p>`)
      .join('\n');

    const relatedArticles = (toolProfile.relatedArticleIds || [])
      .map(id => blogArticlesMetaMap[id])
      .filter(Boolean);
    const relatedArticlesHtml = relatedArticles.length ? `
      <h3>${escapeHtml(labels.guidesTitle)}</h3>
      <ul>
        ${relatedArticles.map(article => {
          const aTitle = article.title[langKey] || article.title.en;
          const aExcerpt = article.excerpt[langKey] || article.excerpt.en;
          return `<li><a href="${buildRelativePath(langKey, `blog/${article.id}`)}"><strong>${escapeHtml(aTitle)}</strong></a> (${escapeHtml(article.lastReviewed)}) — ${escapeHtml(aExcerpt)}</li>`;
        }).join('\n')}
      </ul>
    ` : '';

    const relatedList = (toolData.relatedTools || [])
      .map(rel => {
        const relDesc = rel.desc[langKey] || rel.desc.en;
        const targetHref = buildRelativePath(langKey, rel.id);
        return `<li><a href="${targetHref}"><strong>${escapeHtml(rel.name)}</strong></a>: ${escapeHtml(relDesc)}</li>`;
      })
      .join('\n');

    const gov = toolData.governance;
    const govReferencesHtml = gov && gov.references.length ? `
      <h3>${escapeHtml(labels.referencesTitle)}</h3>
      <ul>
        ${gov.references.map(ref => `<li><a href="${escapeAttr(ref.url)}" target="_blank" rel="noopener noreferrer"><strong>${escapeHtml(ref.code)}</strong>: ${escapeHtml(ref.title)}</a></li>`).join('\n')}
      </ul>
    ` : '';
    const govIssuesHtml = gov ? `
      <h3>${escapeHtml(labels.knownIssuesLogTitle)}</h3>
      ${gov.knownIssues.length ? `<ul>${gov.knownIssues.map(issue => `<li><strong>${escapeHtml(issue.id)} (${escapeHtml(issue.resolvedDate ? `${issue.foundDate} -> ${issue.resolvedDate}` : issue.foundDate)}) — ${escapeHtml(issue.title[langKey] || issue.title.en)}</strong>: ${escapeHtml(issue.summary[langKey] || issue.summary.en)}</li>`).join('\n')}</ul>` : `<p>${escapeHtml(labels.noKnownIssues)}</p>`}
    ` : '';
    const govRevisionsHtml = gov && gov.revisionHistory.length ? `
      <h3>${escapeHtml(labels.revisionHistoryTitle)}</h3>
      <ul>
        ${gov.revisionHistory.map(rev => `<li><strong>${escapeHtml(rev.date)}</strong>: ${escapeHtml(rev.summary[langKey] || rev.summary.en)}</li>`).join('\n')}
      </ul>
    ` : '';

    const auditLedgerHtml = (gov || maintenance) ? `
      ${gov ? `
        <ul>
          <li><strong>${escapeHtml(labels.createdAt)}:</strong> ${escapeHtml(gov.createdAt)}</li>
          <li><strong>${escapeHtml(labels.lastModified)}:</strong> ${escapeHtml(gov.lastModified)}</li>
          <li><strong>${escapeHtml(labels.lastReviewed)}:</strong> ${escapeHtml(gov.lastReviewed)}</li>
          <li><strong>${escapeHtml(labels.reviewStatusLabel)}:</strong> ${escapeHtml(labels.statusLabels[gov.reviewStatus])}</li>
          <li><strong>${escapeHtml(labels.testedVersion)}:</strong> ${escapeHtml(gov.testedVersion)}</li>
        </ul>
        ${govReferencesHtml}
        ${govIssuesHtml}
        ${govRevisionsHtml}
      ` : ''}
      ${maintenance ? `<p><strong>${escapeHtml(labels.recentChange)}:</strong> ${escapeHtml(maintenance.recentChange[langKey] || maintenance.recentChange.en)}</p>` : ''}
      <p>
        <a href="${buildRelativePath(langKey, 'contact')}?tool=${encodeURIComponent(route)}">${escapeHtml(labels.reportBug)}</a> ·
        <a href="${buildRelativePath(langKey, 'changelog')}">${escapeHtml(labels.viewChangelog)}</a>
      </p>
    ` : '';

    staticHtml = `
      <article>
        <h1>${escapeHtml(pageTitle)}</h1>
        <p>${escapeHtml(pageDesc)}</p>

        <section>
          <h2>${escapeHtml(h.capabilitiesTitle)}</h2>
          <p>${escapeHtml(h.capabilitiesSub)}</p>
          <p><small>${escapeHtml(localizedProfile.engineBadge)}</small></p>
          <ul>
            ${capabilitiesList}
          </ul>
          <p>${escapeHtml(toolData.overview[langKey] || toolData.overview.en)}</p>
          <h3>${escapeHtml(labels.whenToUse)}</h3>
          <ul>
            ${whenToUseList}
          </ul>
        </section>

        <section>
          <h2>${escapeHtml(h.howToUseTitle)}</h2>
          <ol>
            ${howToUseList}
          </ol>
        </section>

        <section>
          <h2>${escapeHtml(h.exampleTitle)}</h2>
          <h3>${escapeHtml(h.inputLabel)}</h3>
          <pre><code>${escapeHtml(toolData.example.input)}</code></pre>
          <h3>${escapeHtml(h.outputLabel)}</h3>
          <pre><code>${escapeHtml(toolData.example.output)}</code></pre>
        </section>

        ${troubleshootingHtml}
        ${principlesHtml}
        ${securityHtml}

        <section>
          <h2>${escapeHtml(h.faqTitle)}</h2>
          ${faqList}
        </section>

        <section>
          <h2>${escapeHtml(h.resourcesTitle)}</h2>
          ${relatedArticlesHtml}
          <h3>${escapeHtml(labels.toolsTitle)}</h3>
          <ul>
            ${relatedList}
          </ul>
          ${auditLedgerHtml}
        </section>
      </article>
    `;

    const toolSeo = toolSeoMetaMap[route];
    const toolCat = CANONICAL_TOOL_CATEGORY_MAP[route];
    const catMeta = TOOL_APPLICATION_CATEGORIES[toolCat];

    pageGraph.push({
      "@type": "SoftwareApplication",
      "name": pageTitle,
      "description": pageDesc,
      "url": currentUrl,
      "inLanguage": langKey,
      "applicationCategory": catMeta ? catMeta.schemaCategory : "DeveloperApplication",
      ...(catMeta ? { "applicationSubCategory": catMeta.subCategory[langKey] || catMeta.subCategory.en } : {}),
      "operatingSystem": "Any",
      "browserRequirements": "Requires JavaScript. Executes locally in modern web browsers.",
      "isAccessibleForFree": true,
      ...(toolSeo?.featureList?.[langKey] ? { "featureList": toolSeo.featureList[langKey] } : {}),
      ...(gov?.createdAt ? { "datePublished": gov.createdAt } : {}),
      ...(gov?.lastModified ? { "dateModified": gov.lastModified } : (toolSeo?.lastVerified ? { "dateModified": toolSeo.lastVerified } : {})),
      ...(gov?.references && gov.references.length > 0 ? {
        "citation": gov.references.map(ref => ({
          "@type": "CreativeWork",
          "name": `${ref.code} — ${ref.title}`,
          "url": ref.url
        }))
      } : {}),
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "publisher": { "@id": `${DOMAIN}/#organization` }
    });

    if (faqs && faqs.length > 0) {
      pageGraph.push({
        "@type": "FAQPage",
        "mainEntity": faqs.map(item => ({
          "@type": "Question",
          "name": item.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": item.a
          }
        }))
      });
    }

    const howToSteps = toolData.howToUse[langKey] || toolData.howToUse.en || [];
    if (howToSteps.length > 0) {
      pageGraph.push({
        "@type": "HowTo",
        "name": h.howToUseTitle,
        "description": pageDesc,
        "step": howToSteps.map(s => ({
          "@type": "HowToStep",
          "position": s.step,
          "name": s.title,
          "text": s.desc
        }))
      });
    }

    const toolBreadcrumb = buildBreadcrumbList(langKey, route, pageTitle);
    if (toolBreadcrumb) pageGraph.push(toolBreadcrumb);

  } else if (route === '') {
    const loc = CORE_LOCALES[langKey] || CORE_LOCALES.en;
    pageTitle = loc['home.pageTitle'];
    pageDesc = loc['home.subtitle'];

    const hk = homeKnowledge[langKey] || homeKnowledge.en;
    const featuredHtml = hk.featuredToolIds.map(toolId => {
      const t = toolsContentMap[toolId];
      const name = t ? (t.meta.title[langKey] || t.meta.title.en) : toolId;
      const desc = t ? (t.meta.description[langKey] || t.meta.description.en) : '';
      return `<li><a href="${buildRelativePath(langKey, toolId)}"><strong>${escapeHtml(name)}</strong></a>: ${escapeHtml(desc)}</li>`;
    }).join('\n');

    const disciplinesHtml = hk.disciplines.map(disc => {
      const discTools = Object.values(toolsContentMap).filter(t => t.category === disc.id);
      const items = discTools.map(t => {
        const name = t.meta.title[langKey] || t.meta.title.en;
        const desc = t.meta.description[langKey] || t.meta.description.en;
        return `<li><a href="${buildRelativePath(langKey, t.id)}"><strong>${escapeHtml(name)}</strong></a>: ${escapeHtml(desc)}</li>`;
      }).join('\n');
      return `
      <section>
        <h3>${escapeHtml(disc.shortLabel)} (${escapeHtml(disc.standards)})</h3>
        <p>${escapeHtml(disc.summary)}</p>
        <ul>${items}</ul>
      </section>`;
    }).join('\n');

    const guidesHtml = hk.guides.map(g => `
      <li>
        <strong>${escapeHtml(g.topic)}</strong> (${escapeHtml(g.standard)}): ${escapeHtml(g.summary)}
        <a href="${buildRelativePath(langKey, g.toolId)}">${escapeHtml(g.toolLabel)}</a> ·
        <a href="${buildRelativePath(langKey, `blog/${g.blogSlug}`)}">${escapeHtml(g.blogLabel)}</a>
      </li>
    `).join('\n');

    const casesHtml = hk.cases.map(uc => `
      <section>
        <h3>${escapeHtml(uc.tabLabel)}</h3>
        <p><strong>${escapeHtml(hk.sections.cases.symptomLabel)}:</strong> ${escapeHtml(uc.symptom)}</p>
        <p><strong>${escapeHtml(hk.sections.cases.causeLabel)}:</strong> ${escapeHtml(uc.rootCause)}</p>
        <pre><code>${escapeHtml(uc.inputCode)}</code></pre>
        <p>${escapeHtml(uc.productionTip)} (<a href="${buildRelativePath(langKey, uc.toolId)}">${escapeHtml(uc.toolLabel)}</a>)</p>
      </section>
    `).join('\n');

    const updatesHtml = siteReleaseHistory.slice(0, 4).map(rel => `
      <li><strong>${escapeHtml(rel.date)} · ${escapeHtml(rel.title[langKey] || rel.title.en)}</strong>: ${escapeHtml(rel.summary[langKey] || rel.summary.en)}</li>
    `).join('\n');

    const governanceHtml = hk.governancePillars.map(p => `
      <li><strong>${escapeHtml(p.number)}. ${escapeHtml(p.title)}</strong>: ${escapeHtml(p.description)}</li>
    `).join('\n');

    staticHtml = `
      <article>
        <h1>${escapeHtml(pageTitle)}</h1>
        <p>${escapeHtml(hk.hero.subtitleLead)}</p>
        <p>${escapeHtml(hk.hero.introSummary)}</p>

        <h2>${escapeHtml(hk.sections.featured.title)}</h2>
        <ul>${featuredHtml}</ul>

        <h2>${escapeHtml(hk.sections.disciplines.title)}</h2>
        ${disciplinesHtml}

        <h2>${escapeHtml(hk.sections.guides.title)}</h2>
        <ul>${guidesHtml}</ul>

        <h2>${escapeHtml(hk.sections.cases.title)}</h2>
        ${casesHtml}

        <h2>${escapeHtml(hk.sections.latestContent.title)}</h2>
        <ul>
          ${blogIds.map(id => {
            const meta = blogArticlesMetaMap[id];
            const title = meta ? (meta.title[langKey] || meta.title.en) : id;
            const excerpt = meta ? (meta.excerpt[langKey] || meta.excerpt.en) : '';
            return `<li><a href="${buildRelativePath(langKey, `blog/${id}`)}"><strong>${escapeHtml(title)}</strong></a> — ${escapeHtml(excerpt)}</li>`;
          }).join('\n')}
        </ul>

        <h2>${escapeHtml(hk.sections.recentUpdates.title)}</h2>
        <ul>${updatesHtml}</ul>

        <h2>${escapeHtml(hk.sections.governance.title)}</h2>
        <ul>${governanceHtml}</ul>
        <p>
          <a href="${buildRelativePath(langKey, 'about')}">${escapeHtml(hk.sections.governance.aboutLink)}</a> ·
          <a href="${buildRelativePath(langKey, 'editorial-policy')}">${escapeHtml(hk.sections.governance.editorialPolicyLink)}</a> ·
          <a href="${buildRelativePath(langKey, 'methodology')}">${escapeHtml(hk.sections.governance.methodologyLink)}</a> ·
          <a href="${buildRelativePath(langKey, 'privacy')}">${escapeHtml(hk.sections.governance.privacyLink)}</a> ·
          <a href="${buildRelativePath(langKey, 'terms')}">${escapeHtml(hk.sections.governance.termsLink)}</a> ·
          <a href="${buildRelativePath(langKey, 'changelog')}">${escapeHtml(hk.sections.governance.changelogLink)}</a> ·
          <a href="${buildRelativePath(langKey, 'contact')}">${escapeHtml(hk.sections.governance.contactLink)}</a>
        </p>
      </article>
    `;

    pageGraph.push({
      "@type": "CollectionPage",
      "name": pageTitle,
      "description": pageDesc,
      "url": currentUrl,
      "inLanguage": langKey,
      "isPartOf": { "@id": `${DOMAIN}/#website` }
    });
    pageGraph.push({
      "@type": "ItemList",
      "itemListElement": Object.values(toolsContentMap).map((t, idx) => ({
        "@type": "ListItem",
        "position": idx + 1,
        "name": t.meta.title[langKey] || t.meta.title.en,
        "url": buildCanonicalUrl(langKey, t.id)
      }))
    });

  } else if (route === 'about') {
    const about = sitePolicies[langKey].about;
    pageTitle = about.pageTitle;
    pageDesc = about.metaDescription;

    staticHtml = `
      <article>
        <h1>${escapeHtml(about.heading)}</h1>
        <p>${escapeHtml(about.subtitle)}</p>
        <p><small>${escapeHtml(about.operatorBadge)}</small></p>
        <section>
          <h2>${escapeHtml(about.operatorDetailsTitle)}</h2>
          <dl>
            ${about.operatorDetails.map(d => `<dt>${escapeHtml(d.label)}</dt><dd>${escapeHtml(d.value)}</dd>`).join('\n')}
          </dl>
        </section>
        <section>
          <ul>
            ${about.cards.map(c => `<li><h2>${escapeHtml(c.title)}</h2><p>${escapeHtml(c.desc)}</p></li>`).join('\n')}
          </ul>
        </section>
        ${about.sections.map(sec => `
          <section>
            <h2>${escapeHtml(sec.title)}</h2>
            ${sec.paragraphs.map(p => `<p>${escapeHtml(p)}</p>`).join('\n')}
          </section>
        `).join('\n')}
        <section>
          <h2>${escapeHtml(about.standardsTitle)}</h2>
          <ul>
            ${about.standards.map(item => `<li>${escapeHtml(item)}</li>`).join('\n')}
          </ul>
          <p>${escapeHtml(about.reviewSummary)}</p>
          <h3>${escapeHtml(about.governanceTitle)}</h3>
          <p>
            <a href="${buildRelativePath(langKey, 'editorial-policy')}">${escapeHtml(about.editorialPolicyLink)}</a> ·
            <a href="${buildRelativePath(langKey, 'methodology')}">${escapeHtml(about.methodologyLink)}</a> ·
            <a href="${buildRelativePath(langKey, 'changelog')}">${escapeHtml(about.changelogLink)}</a> ·
            <a href="${buildRelativePath(langKey, 'privacy')}">${escapeHtml(about.privacyLink)}</a> ·
            <a href="${buildRelativePath(langKey, 'terms')}">${escapeHtml(about.termsLink)}</a>
          </p>
          <p>
            <a href="${buildRelativePath(langKey, 'blog')}">${escapeHtml(about.exploreBlog)}</a> ·
            <a href="${buildRelativePath(langKey, 'contact')}">${escapeHtml(about.contactTeam)}</a>
          </p>
        </section>
      </article>
    `;

    pageGraph.push({
      "@type": "AboutPage",
      "name": pageTitle,
      "description": pageDesc,
      "url": currentUrl,
      "dateModified": SITE_OPERATOR.lastUpdated,
      "inLanguage": langKey,
      "mainEntity": { "@id": `${DOMAIN}/#organization` },
      "isPartOf": { "@id": `${DOMAIN}/#website` }
    });
    const aboutBreadcrumb = buildBreadcrumbList(langKey, 'about', pageTitle);
    if (aboutBreadcrumb) pageGraph.push(aboutBreadcrumb);

  } else if (route === 'editorial-policy') {
    const ep = sitePolicies[langKey].editorialPolicy;
    pageTitle = ep.pageTitle;
    pageDesc = ep.metaDescription;

    staticHtml = `
      <article>
        <p><small>${escapeHtml(ep.eyebrow)}</small></p>
        <h1>${escapeHtml(ep.heading)}</h1>
        <p>${escapeHtml(ep.subtitle)}</p>
        <p><small>${escapeHtml(ep.lastUpdatedLabel)}: ${escapeHtml(ep.lastUpdatedDate)} · ${escapeHtml(ep.reviewCadenceLabel)}: ${escapeHtml(ep.reviewCadenceValue)} · ${escapeHtml(ep.operatorLabel)}: ${escapeHtml(ep.operatorValue)}</small></p>
        <p>${escapeHtml(ep.intro)}</p>
        <section>
          <h2>${escapeHtml(ep.rulesTitle)}</h2>
          <ul>
            ${ep.rules.map(r => `
              <li>
                <h3>${escapeHtml(r.index)}. ${escapeHtml(r.title)}</h3>
                <p>${escapeHtml(r.summary)}</p>
                <ul>${r.checklist.map(c => `<li>${escapeHtml(c)}</li>`).join('\n')}</ul>
              </li>
            `).join('\n')}
          </ul>
        </section>
        <section>
          <h2>${escapeHtml(ep.citationTitle)}</h2>
          <p>${escapeHtml(ep.citationIntro)}</p>
          <ul>
            ${ep.citations.map(c => `<li><strong>${escapeHtml(c.tier)}</strong> — ${escapeHtml(c.source)}: ${escapeHtml(c.scope)}</li>`).join('\n')}
          </ul>
        </section>
        <section>
          <h2>${escapeHtml(ep.independenceTitle)}</h2>
          <p>${escapeHtml(ep.independenceBody)}</p>
        </section>
        <nav>
          <h3>${escapeHtml(ep.linksTitle)}</h3>
          <a href="${buildRelativePath(langKey, 'methodology')}">${escapeHtml(ep.methodologyLink)}</a> ·
          <a href="${buildRelativePath(langKey, 'blog')}">${escapeHtml(ep.blogLink)}</a> ·
          <a href="${buildRelativePath(langKey, 'changelog')}">${escapeHtml(ep.changelogLink)}</a> ·
          <a href="${buildRelativePath(langKey, 'contact')}">${escapeHtml(ep.contactLink)}</a>
        </nav>
      </article>
    `;

    pageGraph.push({
      "@type": "WebPage",
      "name": pageTitle,
      "description": pageDesc,
      "url": currentUrl,
      "dateModified": ep.lastUpdatedDate,
      "inLanguage": langKey,
      "isPartOf": { "@id": `${DOMAIN}/#website` }
    });
    const epBreadcrumb = buildBreadcrumbList(langKey, 'editorial-policy', pageTitle);
    if (epBreadcrumb) pageGraph.push(epBreadcrumb);

  } else if (route === 'methodology') {
    const mc = methodologyPageCopy[langKey];
    pageTitle = mc.pageTitle;
    pageDesc = mc.metaDescription;

    staticHtml = `
      <article>
        <p><small>${escapeHtml(mc.eyebrow)}</small></p>
        <h1>${escapeHtml(mc.heading)}</h1>
        <p>${escapeHtml(mc.subtitle)}</p>
        <p><small>${escapeHtml(mc.metrics.tools)}: ${toolVerificationDossiers.length} · ${escapeHtml(mc.metrics.disciplines)}: ${categoryProtocols.length} · ${escapeHtml(mc.metrics.payload)}: 0 KB · ${escapeHtml(mc.metrics.auditDate)}: ${escapeHtml(METHODOLOGY_AUDIT_DATE)}</small></p>
        <section>
          <h2>${escapeHtml(mc.layersTitle)}</h2>
          <p>${escapeHtml(mc.layersSubtitle)}</p>
          <ul>
            ${verificationLayers.map(layer => `
              <li>
                <h3>${escapeHtml(layer.index)}. ${escapeHtml(layer.title[langKey] || layer.title.en)}</h3>
                <p>${escapeHtml(layer.summary[langKey] || layer.summary.en)}</p>
                <ul>${(layer.checks[langKey] || layer.checks.en).map(chk => `<li>${escapeHtml(chk)}</li>`).join('\n')}</ul>
              </li>
            `).join('\n')}
          </ul>
        </section>
        <section>
          <h2>${escapeHtml(mc.protocolsTitle)}</h2>
          <p>${escapeHtml(mc.protocolsSubtitle)}</p>
          <ul>
            ${categoryProtocols.map(proto => `
              <li>
                <h3>${escapeHtml(proto.title[langKey] || proto.title.en)} (${escapeHtml(proto.standards)})</h3>
                <p>${escapeHtml(proto.protocolSummary[langKey] || proto.protocolSummary.en)}</p>
                <p><small><strong>${escapeHtml(mc.apisLabel)}:</strong> ${escapeHtml(proto.runtimeApis)} · <strong>${escapeHtml(mc.edgeCasesLabel)}:</strong> ${escapeHtml(proto.edgeCasesChecked[langKey] || proto.edgeCasesChecked.en)}</small></p>
              </li>
            `).join('\n')}
          </ul>
        </section>
        <section>
          <h2>${escapeHtml(mc.dossierTitle)}</h2>
          <p>${escapeHtml(mc.dossierSubtitle)}</p>
          <ul>
            ${toolVerificationDossiers.map(item => `
              <li>
                <h3><a href="${buildRelativePath(langKey, item.id)}">${escapeHtml(item.name[langKey] || item.name.en)}</a> (${escapeHtml(item.standardSpec)})</h3>
                <p><strong>${escapeHtml(mc.methodLabel)}:</strong> ${escapeHtml(item.verificationMethod[langKey] || item.verificationMethod.en)}</p>
                <pre><code>${escapeHtml(item.testVector)}</code></pre>
                <p><strong>${escapeHtml(mc.networkLabel)}:</strong> ${escapeHtml(item.networkBoundary[langKey] || item.networkBoundary.en)} (${escapeHtml(mc.verifiedLabel)}: ${escapeHtml(item.lastVerified)})</p>
              </li>
            `).join('\n')}
          </ul>
        </section>
        <section>
          <h2>${escapeHtml(mc.ctaTitle)}</h2>
          <p>${escapeHtml(mc.ctaDesc)}</p>
          <p>
            <a href="${buildRelativePath(langKey, 'contact')}?topic=bug">${escapeHtml(mc.ctaContact)}</a> ·
            <a href="${buildRelativePath(langKey, 'changelog')}">${escapeHtml(mc.ctaChangelog)}</a> ·
            <a href="${buildRelativePath(langKey, 'editorial-policy')}">${escapeHtml(mc.ctaEditorial)}</a>
          </p>
        </section>
      </article>
    `;

    pageGraph.push({
      "@type": "WebPage",
      "name": pageTitle,
      "description": pageDesc,
      "url": currentUrl,
      "dateModified": METHODOLOGY_AUDIT_DATE,
      "inLanguage": langKey,
      "isPartOf": { "@id": `${DOMAIN}/#website` }
    });
    const methBreadcrumb = buildBreadcrumbList(langKey, 'methodology', pageTitle);
    if (methBreadcrumb) pageGraph.push(methBreadcrumb);

  } else if (route === 'privacy' || route === 'terms') {
    const doc = sitePolicies[langKey][route];
    const contactCopy = sitePolicies[langKey].contact;
    pageTitle = doc.pageTitle;
    pageDesc = doc.metaDescription;

    staticHtml = `
      <article>
        <h1>${escapeHtml(doc.heading)}</h1>
        <p>${escapeHtml(doc.subtitle)}</p>
        <p><small>${escapeHtml(doc.lastUpdatedLabel)}: ${escapeHtml(doc.lastUpdatedDate)} · ${escapeHtml(doc.operatorLabel)}: ${escapeHtml(doc.operatorValue)}</small></p>
        <p>${escapeHtml(doc.intro)}</p>
        ${doc.sections.map(sec => `
          <section>
            <h2>${escapeHtml(sec.title)}</h2>
            ${sec.paragraphs.map(p => `<p>${escapeHtml(p)}</p>`).join('\n')}
            ${sec.bullets && sec.bullets.length ? `<ul>\n${sec.bullets.map(b => `<li>${escapeHtml(b)}</li>`).join('\n')}\n</ul>` : ''}
            ${sec.links && sec.links.length ? `<ul>\n${sec.links.map(l => `<li><a href="${escapeAttr(l.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)}</a></li>`).join('\n')}\n</ul>` : ''}
          </section>
        `).join('\n')}
        <nav>
          <a href="${buildRelativePath(langKey, 'methodology')}">${escapeHtml(contactCopy.methodologyLink)}</a> ·
          <a href="${buildRelativePath(langKey, 'editorial-policy')}">${escapeHtml(contactCopy.editorialPolicyLink)}</a> ·
          <a href="${buildRelativePath(langKey, route === 'privacy' ? 'terms' : 'privacy')}">${escapeHtml(route === 'privacy' ? contactCopy.termsLink : contactCopy.privacyLink)}</a> ·
          <a href="${buildRelativePath(langKey, 'about')}">${escapeHtml(contactCopy.aboutLink)}</a> ·
          <a href="${buildRelativePath(langKey, 'contact')}">${escapeHtml(contactCopy.heading)}</a>
        </nav>
      </article>
    `;

    pageGraph.push({
      "@type": "WebPage",
      "name": pageTitle,
      "description": pageDesc,
      "url": currentUrl,
      "dateModified": doc.lastUpdatedDate,
      "inLanguage": langKey,
      "isPartOf": { "@id": `${DOMAIN}/#website` }
    });
    const docBreadcrumb = buildBreadcrumbList(langKey, route, pageTitle);
    if (docBreadcrumb) pageGraph.push(docBreadcrumb);

  } else if (route === 'contact') {
    const contact = sitePolicies[langKey].contact;
    pageTitle = contact.pageTitle;
    pageDesc = contact.metaDescription;

    staticHtml = `
      <article>
        <h1>${escapeHtml(contact.heading)}</h1>
        <p>${escapeHtml(contact.subtitle)}</p>
        <section>
          <h2>${escapeHtml(contact.topicsTitle)}</h2>
          <ul>
            ${contact.topics.map(t => `<li><h3>${escapeHtml(t.title)}</h3><p>${escapeHtml(t.desc)}</p></li>`).join('\n')}
          </ul>
        </section>
        <section>
          <h2>${escapeHtml(contact.composer.title)}</h2>
          <p>${escapeHtml(contact.composer.subtitle)}</p>
          <h3>${escapeHtml(contact.composer.checklistTitle)}</h3>
          <ul>
            ${contact.composer.checklistItems.map(item => `<li>${escapeHtml(item)}</li>`).join('\n')}
          </ul>
        </section>
        <section>
          <h2>${escapeHtml(contact.supportTitle)}</h2>
          <p>${escapeHtml(contact.supportDesc)}</p>
          <p>
            <a href="${escapeAttr(SITE_OPERATOR.googleFormUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(contact.openFormLabel)}</a> ·
            <a href="mailto:${escapeAttr(SITE_OPERATOR.email)}">${escapeHtml(SITE_OPERATOR.email)}</a>
          </p>
          <p><small>${escapeHtml(contact.operatorLabel)}: ${escapeHtml(contact.operatorName)} · ${escapeHtml(contact.emailLabel)}: ${escapeHtml(SITE_OPERATOR.email)} · ${escapeHtml(contact.responseTime)}</small></p>
        </section>
        <nav>
          <span>${escapeHtml(contact.quickLinksTitle)}:</span>
          <a href="${buildRelativePath(langKey, 'editorial-policy')}">${escapeHtml(contact.editorialPolicyLink)}</a> ·
          <a href="${buildRelativePath(langKey, 'methodology')}">${escapeHtml(contact.methodologyLink)}</a> ·
          <a href="${buildRelativePath(langKey, 'changelog')}">Changelog</a> ·
          <a href="${buildRelativePath(langKey, 'about')}">${escapeHtml(contact.aboutLink)}</a> ·
          <a href="${buildRelativePath(langKey, 'privacy')}">${escapeHtml(contact.privacyLink)}</a> ·
          <a href="${buildRelativePath(langKey, 'terms')}">${escapeHtml(contact.termsLink)}</a>
        </nav>
      </article>
    `;

    pageGraph.push({
      "@type": "ContactPage",
      "name": pageTitle,
      "description": pageDesc,
      "url": currentUrl,
      "dateModified": SITE_OPERATOR.lastUpdated,
      "inLanguage": langKey,
      "isPartOf": { "@id": `${DOMAIN}/#website` }
    });
    const contactBreadcrumb = buildBreadcrumbList(langKey, 'contact', pageTitle);
    if (contactBreadcrumb) pageGraph.push(contactBreadcrumb);

  } else if (route === 'changelog') {
    const changelogCopy = {
      en: {
        pageTitle: 'Verification, Changelog & Known Issues | DevToolz',
        metaDescription: 'Verification dates, feature updates, resolved bugfixes, known browser limits, and bug reporting across all 28 DevToolz developer utilities.',
        heading: 'Operations, Verification & Release Changelog',
        subtitle: 'Every utility on DevToolz tracks its last functional verification date, technical documentation review date, recent code changes, and known browser or cryptographic boundaries.',
        releasesTitle: 'New Features, Bugfixes & Audits',
        knownIssuesTitle: 'Known Issues & Resolution Ledger',
        matrixTitle: 'Per-Tool Verification & Documentation Matrix',
        feedbackTitle: 'Report a Bug or Outdated Documentation',
        feedbackDesc: 'Spotted an edge case, encoding mismatch, or inaccurate guide on a specific browser? Send the utility route and sample input so ZezeLab engineering can reproduce and log the fix.',
        statusLabels: { fixed: 'Fixed', limitation: 'Known Limitation', verified: 'Verified' },
        funcCheckLabel: 'Functional Check',
        docReviewLabel: 'Doc Review',
        recentChangeLabel: 'Recent Change',
        reportToolBugLabel: 'Report Bug',
        contactLabel: 'Open Bug Report Page',
        methodologyLabel: 'Verification Methodology',
        editorialLabel: 'Editorial Policy'
      },
      ko: {
        pageTitle: '도구 검수 이력 · 업데이트 및 알려진 이슈 | DevToolz',
        metaDescription: 'DevToolz 28개 브라우저 도구의 마지막 기능 검수일, 기술 문서 검토일, 실제 버그 수정 이력, 알려진 브라우저 한계 및 오류 제보 안내를 투명하게 공개합니다.',
        heading: '운영 · 검수 이력 및 알려진 오류 현황',
        subtitle: 'DevToolz는 모든 도구별 마지막 기능 검수일, 기술 문서 검토일, 최근 수정 사항 및 알려진 브라우저·암호화 한계를 실제 점검 기록에 따라 관리합니다.',
        releasesTitle: '신규 기능 · 오류 수정 · 검수 업데이트 기록',
        knownIssuesTitle: '알려진 오류 및 해결 상태 기록부',
        matrixTitle: '28개 도구별 기능 검수 · 문서 검토 현황',
        feedbackTitle: '오류 제보 및 기술 문서 개선 요청',
        feedbackDesc: '특정 브라우저 환경의 인코딩 오류, 계산 오차 또는 문서 내 오래된 설명을 발견하셨나요? 도구 이름과 재현 예시를 제보해 주시면 검수 후 수정 이력에 반영합니다.',
        statusLabels: { fixed: '수정 완료', limitation: '알려진 한계', verified: '정상 동작 확인' },
        funcCheckLabel: '기능 최종 검수',
        docReviewLabel: '문서 최종 검토',
        recentChangeLabel: '최근 변경 사항',
        reportToolBugLabel: '오류 제보',
        contactLabel: '오류 제보 페이지 이동',
        methodologyLabel: '도구별 검증 방법론',
        editorialLabel: '편집·검수 정책 보기'
      },
      ja: {
        pageTitle: '動作確認・更新履歴および既知の課題 | DevToolz',
        metaDescription: 'DevToolz全28ツールの最終動作確認日、技術文書レビュー日、不具合修正履歴、既知のブラウザ制約、およびバグ報告窓口を公開しています。',
        heading: '運用・機能検証履歴および既知課題台帳',
        subtitle: 'DevToolzの各ツールについて、機能別の最終検証日、技術ガイド確認日、実際のコード修正内容、および仕様上の制約を公開しています。',
        releasesTitle: '新機能・不具合修正・品質監査履歴',
        knownIssuesTitle: '既知の不具合および対応状況',
        matrixTitle: '全28ツール別 検証・ドキュメント確認一覧',
        feedbackTitle: '不具合の報告・ドキュメント改善のご要望',
        feedbackDesc: '特定ブラウザでの文字コード不具合や計算結果の違和感、記述の不備を見つけた場合は、対象ツール名と再現例をお知らせください。確認のうえ履歴へ反映します。',
        statusLabels: { fixed: '修正済み', limitation: '既知の制約', verified: '正常確認済み' },
        funcCheckLabel: '機能最終確認',
        docReviewLabel: '文書最終確認',
        recentChangeLabel: '最近の変更',
        reportToolBugLabel: 'バグ報告',
        contactLabel: 'お問い合わせ・バグ報告へ',
        methodologyLabel: '技術検証手法を見る',
        editorialLabel: '編集・査読ポリシー'
      }
    }[langKey];

    pageTitle = changelogCopy.pageTitle;
    pageDesc = changelogCopy.metaDescription;

    staticHtml = `
      <article>
        <h1>${escapeHtml(changelogCopy.heading)}</h1>
        <p>${escapeHtml(changelogCopy.subtitle)}</p>
        <p><small>Tools: ${toolMaintenanceRecords.length} · Articles: ${blogArticlesMeta.length} · Latest Audit: ${escapeHtml(MAINTENANCE_LATEST_DATE)}</small></p>

        <section>
          <h2>${escapeHtml(changelogCopy.releasesTitle)}</h2>
          <ul>
            ${siteReleaseHistory.map(rel => `
              <li>
                <h3>${escapeHtml(rel.date)} · ${escapeHtml(rel.title[langKey] || rel.title.en)}</h3>
                <p>${escapeHtml(rel.summary[langKey] || rel.summary.en)}</p>
              </li>
            `).join('\n')}
          </ul>
        </section>

        <section>
          <h2>${escapeHtml(changelogCopy.knownIssuesTitle)}</h2>
          <ul>
            ${knownIssuesLedger.map(item => `
              <li>
                <h3>${escapeHtml(item.id)} (${escapeHtml(changelogCopy.statusLabels[item.status])}) · ${escapeHtml(item.title[langKey] || item.title.en)}</h3>
                <p>${escapeHtml(item.detail[langKey] || item.detail.en)}</p>
                <p>${escapeHtml(item.resolution[langKey] || item.resolution.en)}</p>
                <p><a href="${buildRelativePath(langKey, item.toolId)}">${escapeHtml(item.toolLabel[langKey] || item.toolLabel.en)}</a></p>
              </li>
            `).join('\n')}
          </ul>
        </section>

        <section>
          <h2>${escapeHtml(changelogCopy.matrixTitle)}</h2>
          <ul>
            ${toolMaintenanceRecords.map(rec => `
              <li>
                <h3><a href="${buildRelativePath(langKey, rec.id)}">${escapeHtml(rec.name[langKey] || rec.name.en)}</a></h3>
                <p><small>${escapeHtml(changelogCopy.funcCheckLabel)}: ${escapeHtml(rec.lastFunctionalCheck)} · ${escapeHtml(changelogCopy.docReviewLabel)}: ${escapeHtml(rec.lastDocReview)}</small></p>
                <p>${escapeHtml(rec.verificationScope[langKey] || rec.verificationScope.en)}</p>
                <p><strong>${escapeHtml(changelogCopy.recentChangeLabel)}:</strong> ${escapeHtml(rec.recentChange[langKey] || rec.recentChange.en)}</p>
                <p><strong>[${escapeHtml(changelogCopy.statusLabels[rec.issueStatus])}]</strong> ${escapeHtml(rec.issueSummary[langKey] || rec.issueSummary.en)}</p>
                <p><a href="${buildRelativePath(langKey, 'contact')}?tool=${encodeURIComponent(rec.id)}">${escapeHtml(changelogCopy.reportToolBugLabel)}</a></p>
              </li>
            `).join('\n')}
          </ul>
        </section>

        <section>
          <h2>${escapeHtml(changelogCopy.feedbackTitle)}</h2>
          <p>${escapeHtml(changelogCopy.feedbackDesc)}</p>
          <p>
            <a href="${buildRelativePath(langKey, 'contact')}?topic=bug">${escapeHtml(changelogCopy.contactLabel)}</a> ·
            <a href="${buildRelativePath(langKey, 'methodology')}">${escapeHtml(changelogCopy.methodologyLabel)}</a> ·
            <a href="${buildRelativePath(langKey, 'editorial-policy')}">${escapeHtml(changelogCopy.editorialLabel)}</a> ·
            <a href="mailto:${escapeAttr(SITE_OPERATOR.email)}">${escapeHtml(SITE_OPERATOR.email)}</a>
          </p>
        </section>
      </article>
    `;

    pageGraph.push({
      "@type": "WebPage",
      "name": pageTitle,
      "description": pageDesc,
      "url": currentUrl,
      "dateModified": MAINTENANCE_LATEST_DATE,
      "inLanguage": langKey,
      "isPartOf": { "@id": `${DOMAIN}/#website` }
    });
    const clBreadcrumb = buildBreadcrumbList(langKey, 'changelog', pageTitle);
    if (clBreadcrumb) pageGraph.push(clBreadcrumb);

  } else {
    const ext = EXTRA_LOCALES[langKey] || EXTRA_LOCALES.en;
    const donateCopy = {
      title: { en: ext['donate.title'] || 'Donate to DevToolz', ko: ext['donate.title'] || 'DevToolz 후원하기', ja: ext['donate.title'] || 'DevToolzを支援する' },
      desc: {
        en: ext['donate.description'] || 'Support DevToolz. Please note that donations are currently only available within South Korea.',
        ko: ext['donate.description'] || 'DevToolz를 후원해주세요. 현재 후원은 국내(대한민국)에서만 가능합니다.',
        ja: ext['donate.description'] || 'DevToolzの運営をご支援ください。現在、寄付は韓国内のKakaoPay送金のみ対応しています。'
      },
      body: {
        en: `<p>${escapeHtml(ext['donate.subheading'] || 'Your support helps keep DevToolz free and privacy-first.')}</p>`,
        ko: `<p>${escapeHtml(ext['donate.subheading'] || '후원을 통해 광고 부담 없이 빠르고 안전한 무료 개발자 도구를 지속적으로 운영할 수 있습니다.')}</p>`,
        ja: `<p>${escapeHtml(ext['donate.subheading'] || '皆様のご支援により、プライバシー重視の無料開発者ツールを継続的に運営・改善できます。')}</p>`
      }
    };

    const staticInfo = route === 'donate' ? donateCopy : {
      title: { en: `${route.toUpperCase()} | DevToolz`, ko: `${route.toUpperCase()} | DevToolz`, ja: `${route.toUpperCase()} | DevToolz` },
      desc: { en: 'DevToolz developer utility page running 100% locally in your browser.', ko: '브라우저에서 안전하게 실행되는 DevToolz 개발자 유틸리티 페이지입니다.', ja: 'ブラウザ内で安全に動作するDevToolz開発者ユーティリティページです。' },
      body: { en: '', ko: '', ja: '' }
    };

    pageTitle = staticInfo.title[langKey] || staticInfo.title.en;
    pageDesc = staticInfo.desc[langKey] || staticInfo.desc.en;
    const bodyHtml = (staticInfo.body && (staticInfo.body[langKey] || staticInfo.body.en)) || '';

    staticHtml = `
      <article>
        <h1>${escapeHtml(pageTitle)}</h1>
        <p>${escapeHtml(pageDesc)}</p>
        ${bodyHtml}
      </article>
    `;
  }

  const safeTitleAttr = escapeAttr(pageTitle);
  const safeDescAttr = escapeAttr(pageDesc);
  const safeTitleHtml = escapeHtml(pageTitle);
  const robotsContent = isNoindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large';
  const altOgLocaleTags = isNoindex
    ? ''
    : LANGUAGES.filter(l => l !== langKey)
        .map(l => `\n    <meta property="og:locale:alternate" content="${OG_LOCALES[l]}" data-static-seo="true" />`)
        .join('');

  let newHtml = safeReplace(baseHtml, /<html lang="[^"]*">/, `<html lang="${langKey}">`);
  newHtml = safeReplace(newHtml, /<title(?: data-static-seo="true")?>.*?<\/title>/, `<title data-static-seo="true">${safeTitleHtml}</title>`);
  newHtml = safeReplace(newHtml, /<meta name="robots" content=".*?"(?: data-static-seo="true")? \/>/, `<meta name="robots" content="${robotsContent}" data-static-seo="true" />`);
  newHtml = safeReplace(newHtml, /<meta name="description" content=".*?"(?: data-static-seo="true")? \/>/, `<meta name="description" content="${safeDescAttr}" data-static-seo="true" />`);
  newHtml = newHtml.replace(/\s*<meta property="og:locale:alternate" content="[^"]*"(?: data-static-seo="true")? \/>\n?/g, '\n');
  newHtml = safeReplace(newHtml, /<meta property="og:locale" content=".*?"(?: data-static-seo="true")? \/>/, `<meta property="og:locale" content="${OG_LOCALES[langKey]}" data-static-seo="true" />${altOgLocaleTags}`);
  newHtml = safeReplace(newHtml, /<meta property="og:type" content=".*?"(?: data-static-seo="true")? \/>/, `<meta property="og:type" content="${ogType}" data-static-seo="true" />${articleMetaTags}`);
  newHtml = safeReplace(newHtml, /<meta property="og:description" content=".*?"(?: data-static-seo="true")? \/>/, `<meta property="og:description" content="${safeDescAttr}" data-static-seo="true" />`);
  newHtml = safeReplace(newHtml, /<meta name="twitter:description" content=".*?"(?: data-static-seo="true")? \/>/, `<meta name="twitter:description" content="${safeDescAttr}" data-static-seo="true" />`);
  newHtml = safeReplace(newHtml, /<meta property="og:title" content=".*?"(?: data-static-seo="true")? \/>/, `<meta property="og:title" content="${safeTitleAttr}" data-static-seo="true" />`);
  newHtml = safeReplace(newHtml, /<meta name="twitter:title" content=".*?"(?: data-static-seo="true")? \/>/, `<meta name="twitter:title" content="${safeTitleAttr}" data-static-seo="true" />`);
  newHtml = safeReplace(newHtml, /<meta property="og:image:alt" content=".*?"(?: data-static-seo="true")? \/>/, `<meta property="og:image:alt" content="${safeTitleAttr}" data-static-seo="true" />`);
  newHtml = safeReplace(newHtml, /<meta name="twitter:image:alt" content=".*?"(?: data-static-seo="true")? \/>/, `<meta name="twitter:image:alt" content="${safeTitleAttr}" data-static-seo="true" />`);
  newHtml = safeReplace(newHtml, /<meta property="og:url" content=".*?"(?: data-static-seo="true")? \/>/, `<meta property="og:url" content="${currentUrl}" data-static-seo="true" />`);

  if (isNoindex) {
    newHtml = newHtml.replace(/\s*<link rel="canonical" href=".*?"(?: data-static-seo="true")? \/>\n?/g, '\n');
    newHtml = newHtml.replace(/\s*<link rel="alternate" hreflang="[^"]*" href=".*?"(?: data-static-seo="true")? \/>\n?/g, '\n');
    newHtml = newHtml.replace(/\s*<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>\n?/g, '\n');
  } else {
    newHtml = safeReplace(newHtml, /<link rel="canonical" href=".*?"(?: data-static-seo="true")? \/>/, `<link rel="canonical" href="${currentUrl}" data-static-seo="true" />`);
    newHtml = safeReplace(newHtml, /<link rel="alternate" hreflang="en" href=".*?"(?: data-static-seo="true")? \/>/, `<link rel="alternate" hreflang="en" href="${buildCanonicalUrl('en', route)}" data-static-seo="true" />`);
    newHtml = safeReplace(newHtml, /<link rel="alternate" hreflang="ko" href=".*?"(?: data-static-seo="true")? \/>/, `<link rel="alternate" hreflang="ko" href="${buildCanonicalUrl('ko', route)}" data-static-seo="true" />`);
    newHtml = safeReplace(newHtml, /<link rel="alternate" hreflang="ja" href=".*?"(?: data-static-seo="true")? \/>/, `<link rel="alternate" hreflang="ja" href="${buildCanonicalUrl('ja', route)}" data-static-seo="true" />`);
    newHtml = safeReplace(newHtml, /<link rel="alternate" hreflang="x-default" href=".*?"(?: data-static-seo="true")? \/>/, `<link rel="alternate" hreflang="x-default" href="${buildCanonicalUrl('en', route)}" data-static-seo="true" />`);

    const formattedJsonLd = JSON.stringify({
      "@context": "https://schema.org",
      "@graph": pageGraph
    }, null, 2);

    newHtml = safeReplace(
      newHtml,
      /<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/,
      `<script type="application/ld+json" data-static-seo="true">\n${formattedJsonLd}\n</script>`
    );
  }

  const noscriptNotices = {
    en: 'JavaScript is recommended to run the interactive tools on DevToolz.',
    ko: '인터랙티브 개발자 도구 기능을 사용하려면 브라우저에서 JavaScript를 활성화해 주세요.',
    ja: '対話型の開発者ツール機能を利用するには、ブラウザでJavaScriptを有効にしてください。'
  };
  newHtml = safeReplace(
    newHtml,
    /<div id="root"><\/div>/,
    `<div id="root"><main id="static-content" class="static-seo-container">\n${staticHtml}\n</main></div>`
  );
  newHtml = safeReplace(
    newHtml,
    /<noscript>[\s\S]*?<\/noscript>/,
    `<noscript><p class="static-seo-container">${noscriptNotices[langKey]}</p></noscript>`
  );

  fs.writeFileSync(path.join(dir, 'index.html'), newHtml);
}

function create404Page() {
  const title = '404 - Page Not Found | DevToolz';
  const desc = 'The requested page could not be found on DevToolz. Return to our free online developer tools directory.';
  const staticHtml = `
    <article>
      <h1>404 - Page Not Found</h1>
      <p>${escapeHtml(desc)}</p>
      <ul>
        <li><a href="/">DevToolz Home (English)</a></li>
        <li><a href="/ko/">DevToolz 홈 (한국어)</a></li>
        <li><a href="/ja/">DevToolz ホーム (日本語)</a></li>
      </ul>
    </article>
  `;
  let html404 = baseHtml;
  html404 = safeReplace(html404, /<title(?: data-static-seo="true")?>.*?<\/title>/, `<title data-static-seo="true">${escapeHtml(title)}</title>`);
  html404 = safeReplace(html404, /<meta name="robots" content=".*?"(?: data-static-seo="true")? \/>/, `<meta name="robots" content="noindex, nofollow" data-static-seo="true" />`);
  html404 = safeReplace(html404, /<meta name="description" content=".*?"(?: data-static-seo="true")? \/>/, `<meta name="description" content="${escapeAttr(desc)}" data-static-seo="true" />`);
  html404 = html404.replace(/\s*<meta property="og:locale:alternate" content="[^"]*"(?: data-static-seo="true")? \/>\n?/g, '\n');
  html404 = safeReplace(html404, /<meta property="og:description" content=".*?"(?: data-static-seo="true")? \/>/, `<meta property="og:description" content="${escapeAttr(desc)}" data-static-seo="true" />`);
  html404 = safeReplace(html404, /<meta name="twitter:description" content=".*?"(?: data-static-seo="true")? \/>/, `<meta name="twitter:description" content="${escapeAttr(desc)}" data-static-seo="true" />`);
  html404 = safeReplace(html404, /<meta property="og:title" content=".*?"(?: data-static-seo="true")? \/>/, `<meta property="og:title" content="${escapeAttr(title)}" data-static-seo="true" />`);
  html404 = safeReplace(html404, /<meta name="twitter:title" content=".*?"(?: data-static-seo="true")? \/>/, `<meta name="twitter:title" content="${escapeAttr(title)}" data-static-seo="true" />`);
  html404 = safeReplace(html404, /<meta property="og:image:alt" content=".*?"(?: data-static-seo="true")? \/>/, `<meta property="og:image:alt" content="${escapeAttr(title)}" data-static-seo="true" />`);
  html404 = safeReplace(html404, /<meta name="twitter:image:alt" content=".*?"(?: data-static-seo="true")? \/>/, `<meta name="twitter:image:alt" content="${escapeAttr(title)}" data-static-seo="true" />`);
  html404 = safeReplace(html404, /<meta property="og:url" content=".*?"(?: data-static-seo="true")? \/>/, `<meta property="og:url" content="${DOMAIN}/404.html" data-static-seo="true" />`);
  html404 = html404.replace(/\s*<link rel="canonical" href=".*?"(?: data-static-seo="true")? \/>\n?/g, '\n');
  html404 = html404.replace(/\s*<link rel="alternate" hreflang="[^"]*" href=".*?"(?: data-static-seo="true")? \/>\n?/g, '\n');
  html404 = html404.replace(/\s*<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>\n?/g, '\n');
  html404 = safeReplace(
    html404,
    /<div id="root"><\/div>/,
    `<div id="root"><main id="static-content" class="static-seo-container">\n${staticHtml}\n</main></div>`
  );
  html404 = safeReplace(
    html404,
    /<noscript>[\s\S]*?<\/noscript>/,
    `<noscript><p class="static-seo-container">JavaScript is recommended to browse DevToolz.</p></noscript>`
  );

  fs.writeFileSync(path.join(__dirname, 'dist', '404.html'), html404);
  console.log('Generated dist/404.html with noindex, nofollow.');
}

function runDistOutputVerification() {
  const seenTitles = new Map();
  const seenDescs = new Map();
  const indexableCanonicals = new Set();
  const validRelTargets = new Set();

  for (const route of baseRoutes) {
    for (const langKey of LANGUAGES) {
      validRelTargets.add(buildRelativePath(langKey, route));
    }
  }

  for (const route of baseRoutes) {
    for (const langKey of LANGUAGES) {
      const langPrefix = langKey === 'en' ? '' : `/${langKey}`;
      const fullDirRoute = `${langPrefix}${route ? `/${route}` : ''}`;
      const filePath = path.join(__dirname, 'dist', fullDirRoute, 'index.html');
      const html = fs.readFileSync(filePath, 'utf8');
      const expectedCanonical = buildCanonicalUrl(langKey, route);
      const isNoindex = route === 'donate';

      // Verify static-content wasn't corrupted by String.replace "$" expansion
      const mainStart = html.indexOf('<main id="static-content"');
      if (mainStart === -1) {
        throw new Error(`Missing #static-content in ${filePath}`);
      }
      const staticPart = html.slice(mainStart);
      if (staticPart.includes('<!doctype html>') || staticPart.includes('data-static-seo=')) {
        throw new Error(`Detected corrupted/duplicated HTML head inside #static-content in ${filePath}`);
      }

      const titleMatch = html.match(/<title data-static-seo="true">(.*?)<\/title>/);
      const descMatch = html.match(/<meta name="description" content="(.*?)"/);
      if (!titleMatch || !descMatch) {
        throw new Error(`Missing data-static-seo title or description in ${filePath}`);
      }
      if (!html.includes('property="og:image:type"') || !html.includes('property="og:image:alt"') || !html.includes('name="twitter:image:alt"')) {
        throw new Error(`Missing og:image:type / og:image:alt / twitter:image:alt in ${filePath}`);
      }
      const pageTitle = titleMatch[1];
      const pageDesc = descMatch[1];

      const hasCanonical = /<link rel="canonical" href="([^"]+)"/.exec(html);
      const hreflangCount = (html.match(/<link rel="alternate" hreflang="/g) || []).length;
      const ldMatch = /<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/.exec(html);

      if (isNoindex) {
        if (hasCanonical || hreflangCount !== 0 || ldMatch) {
          throw new Error(`Noindex route ${filePath} must not emit canonical, hreflang, or JSON-LD.`);
        }
        if (!html.includes('content="noindex, nofollow"')) {
          throw new Error(`Noindex route ${filePath} missing noindex, nofollow robots meta.`);
        }
      } else {
        indexableCanonicals.add(expectedCanonical);
        if (!hasCanonical || hasCanonical[1] !== expectedCanonical) {
          throw new Error(`Canonical mismatch in ${filePath}: got ${hasCanonical && hasCanonical[1]}, expected ${expectedCanonical}`);
        }
        if (hreflangCount !== 4) {
          throw new Error(`Expected 4 hreflang tags in ${filePath}, got ${hreflangCount}`);
        }
        if (seenTitles.has(pageTitle)) {
          throw new Error(`Duplicate <title> "${pageTitle}" in ${filePath} and ${seenTitles.get(pageTitle)}`);
        }
        seenTitles.set(pageTitle, filePath);

        if (seenDescs.has(pageDesc)) {
          throw new Error(`Duplicate <meta name="description"> in ${filePath} and ${seenDescs.get(pageDesc)}`);
        }
        seenDescs.set(pageDesc, filePath);

        if (!ldMatch) {
          throw new Error(`Missing JSON-LD in ${filePath}`);
        }
        const graph = JSON.parse(ldMatch[1])['@graph'] || [];
        const types = graph.map(n => n['@type']);
        const isToolRoute = CANONICAL_TOOL_ID_SET.has(route);
        const isBlogPost = route.startsWith('blog/');

        if (isToolRoute && (!types.includes('SoftwareApplication') || !types.includes('FAQPage') || !types.includes('HowTo') || !types.includes('BreadcrumbList'))) {
          throw new Error(`Tool page ${filePath} missing SoftwareApplication/FAQPage/HowTo/BreadcrumbList: [${types.join(', ')}]`);
        }
        if (isToolRoute) {
          const appNode = graph.find(n => n['@type'] === 'SoftwareApplication');
          if (!appNode || !Array.isArray(appNode.citation) || appNode.citation.length === 0) {
            throw new Error(`Tool page ${filePath} missing SoftwareApplication.citation references`);
          }
          const howToNode = graph.find(n => n['@type'] === 'HowTo');
          if (!howToNode || !Array.isArray(howToNode.step) || howToNode.step.length === 0) {
            throw new Error(`Tool page ${filePath} missing HowTo steps`);
          }
        }
        if (!isToolRoute && types.includes('SoftwareApplication')) {
          throw new Error(`Non-tool page ${filePath} must not emit SoftwareApplication: [${types.join(', ')}]`);
        }
        if (isBlogPost && (!types.includes('Article') || !types.includes('BreadcrumbList'))) {
          throw new Error(`Blog post ${filePath} missing Article/BreadcrumbList: [${types.join(', ')}]`);
        }
        if (isBlogPost && !html.includes('property="article:published_time"')) {
          throw new Error(`Blog post ${filePath} missing article:published_time`);
        }
        const orgNode = graph.find(n => n['@type'] === 'Organization');
        if (!orgNode || !orgNode.logo || typeof orgNode.logo !== 'object' || !String(orgNode.logo.url || '').endsWith('.png')) {
          throw new Error(`Organization.logo must be a raster PNG ImageObject in ${filePath}`);
        }
      }

      // Check internal <a href="/..."> links inside staticHtml
      const hrefMatches = [...staticPart.matchAll(/<a\s+[^>]*href="(\/[^"]*)"/g)];
      for (const m of hrefMatches) {
        const cleanHref = m[1].split('?')[0].split('#')[0];
        if (!validRelTargets.has(cleanHref)) {
          throw new Error(`Broken internal link "${m[1]}" inside ${filePath}`);
        }
      }
    }
  }

  // Verify dist/404.html
  const html404 = fs.readFileSync(path.join(__dirname, 'dist', '404.html'), 'utf8');
  if (!html404.includes('content="noindex, nofollow"') || /<link rel="(?:canonical|alternate)"/.test(html404) || /application\/ld\+json/.test(html404)) {
    throw new Error('dist/404.html failed noindex/no-canonical/no-schema check.');
  }

  // Verify public/sitemap.xml URL parity
  const sitemapPath = path.join(__dirname, 'public', 'sitemap.xml');
  const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
  const sitemapLocs = [...sitemapXml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
  if (sitemapLocs.length !== indexableCanonicals.size) {
    throw new Error(`Sitemap URL count (${sitemapLocs.length}) does not match indexable static pages (${indexableCanonicals.size}). Run generate_sitemap.cjs.`);
  }
  for (const loc of sitemapLocs) {
    if (!indexableCanonicals.has(loc)) {
      throw new Error(`Sitemap contains unexpected URL not in static dist build: ${loc}`);
    }
  }

  console.log(`Dist verification passed: ${indexableCanonicals.size} indexable pages + 3 noindex + 404.html verified (100% unique titles/descriptions, valid JSON-LD, 0 broken internal links, exact sitemap parity).`);
}

baseRoutes.forEach(route => {
  LANGUAGES.forEach(lang => {
    createStaticPage(route, lang);
  });
});
create404Page();
runDistOutputVerification();

console.log(`Static pages generated for ${baseRoutes.length} routes across ${LANGUAGES.length} languages (${baseRoutes.length * LANGUAGES.length} pages + 404.html)!`);

fs.rmSync(path.join(__dirname, 'temp_build'), { recursive: true, force: true });
