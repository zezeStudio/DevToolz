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
    toolMaintenance: 'src/data/toolMaintenance.ts'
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
const { blogArticlesMeta, blogArticlesMetaMap } = require('./temp_build/blogMeta.cjs');
const { toolsContentMap } = require('./temp_build/toolsContent.cjs');
const { homeKnowledge } = require('./temp_build/homeKnowledge.cjs');
const { CANONICAL_TOOL_IDS, CANONICAL_TOOL_ID_SET, PUBLIC_INFO_ROUTES, NOINDEX_ROUTES } = require('./temp_build/siteRegistry.cjs');
const { sitePolicies, SITE_OPERATOR } = require('./temp_build/sitePolicies.cjs');
const { toolMaintenanceRecords, toolMaintenanceMap, siteReleaseHistory, knownIssuesLedger, MAINTENANCE_LATEST_DATE } = require('./temp_build/toolMaintenance.cjs');

const DOMAIN = 'https://www.zezelab.xyz';
const LANGUAGES = ['en', 'ko', 'ja'];
const OG_LOCALES = {
  en: 'en_US',
  ko: 'ko_KR',
  ja: 'ja_JP'
};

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

  if (!appSrc.includes('path="changelog"')) {
    throw new Error('Route "changelog" is missing from src/App.tsx');
  }
  if (!layoutSrc.includes('/changelog/')) {
    throw new Error('Footer link "/changelog/" is missing from src/components/Layout.tsx');
  }

  for (const id of CANONICAL_TOOL_IDS) {
    if (!appSrc.includes(`path="${id}"`)) {
      throw new Error(`Tool route "${id}" is missing from src/App.tsx`);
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
    for (const rel of (tool.relatedTools || [])) {
      if (!CANONICAL_TOOL_ID_SET.has(rel.id)) {
        throw new Error(`Tool "${id}" has unknown relatedTool "${rel.id}"`);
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
  }

  const blogIdSet = new Set(blogArticlesMeta.map(item => item.id));
  for (const post of blogArticlesMeta) {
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
  }

  console.log(`Consistency audit passed: ${CANONICAL_TOOL_IDS.length} tools and ${blogArticlesMeta.length} blog posts verified 1:1 across registry, router, navigation, and content.`);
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

  const organizationNode = {
    "@type": "Organization",
    "@id": `${DOMAIN}/#organization`,
    "name": "DevToolz",
    "url": `${DOMAIN}/`,
    "logo": `${DOMAIN}/favicon.svg`,
    "email": "support@zezelab.xyz"
  };

  let pageGraph = [
    organizationNode,
    {
      "@type": "WebSite",
      "@id": `${DOMAIN}/#website`,
      "name": "DevToolz",
      "url": `${DOMAIN}/`,
      "inLanguage": langKey,
      "description": "Free, private, and client-side online developer tools and LLM utilities.",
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
        published: 'Published',
        reviewed: 'Last Reviewed',
        standards: 'Official Standards & Technical References',
        changelog: 'Review & Revision History',
        related: 'Related Developer Tools',
        back: 'Back to Engineering Blog'
      },
      ko: {
        published: '최초 발행',
        reviewed: '최종 검수',
        standards: '공식 기술 표준 및 참고 문서',
        changelog: '기술 검수 및 변경 이력',
        related: '본문과 관련된 브라우저 도구',
        back: '기술 블로그 목록으로 돌아가기'
      },
      ja: {
        published: '公開日',
        reviewed: '最終確認',
        standards: '公式技術標準・リファレンス',
        changelog: 'レビューおよび更新履歴',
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

    const metaLineHtml = articleMeta
      ? `<p><small>${escapeHtml(labels.published)}: ${escapeHtml(articleMeta.date)} · ${escapeHtml(labels.reviewed)}: ${escapeHtml(articleMeta.lastReviewed)} · ${escapeHtml(articleMeta.readTime[langKey] || articleMeta.readTime.en)}</small></p>`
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
        <h1>${escapeHtml(headlineTitle)}</h1>
        ${metaLineHtml}
        <p class="lead">${escapeHtml(pageDesc)}</p>
        <div class="article-body">
          ${renderedArticle}
        </div>
        ${standardsHtml}
        ${changelogHtml}
        ${relatedToolsHtml}
        <p><a href="${buildRelativePath(langKey, 'blog')}">← ${escapeHtml(labels.back)}</a></p>
      </article>
    `;

    pageGraph.push({
      "@type": "BlogPosting",
      "headline": headlineTitle,
      "description": pageDesc,
      "url": currentUrl,
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": currentUrl
      },
      "inLanguage": langKey,
      ...(articleMeta?.date ? { "datePublished": articleMeta.date, "dateModified": articleMeta.lastReviewed || articleMeta.date } : {}),
      "image": `${DOMAIN}/og-image.png`,
      "author": {
        "@type": "Organization",
        "name": "DevToolz Engineering",
        "url": `${DOMAIN}/`
      },
      "publisher": { "@id": `${DOMAIN}/#organization` }
    });

    pageGraph.push({
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": homeUrl },
        { "@type": "ListItem", "position": 2, "name": "Blog", "item": buildCanonicalUrl(langKey, 'blog') },
        { "@type": "ListItem", "position": 3, "name": headlineTitle, "item": currentUrl }
      ]
    });

  } else if (route === 'blog') {
    const titles = {
      en: 'DevToolz Engineering Blog | Tech Articles & Architecture',
      ko: 'DevToolz 기술 블로그 | 개발자를 위한 심층 기술 아티클',
      ja: 'DevToolz 技術ブログ | 開発者のための実践的技術記事'
    };
    const descs = {
      en: 'Read our technical articles covering TypeScript interfaces, regular expressions, password entropy, JWT architecture, and LLM prompt engineering.',
      ko: 'TypeScript 인터페이스, 정규식 최적화, 암호학적 엔트로피, JWT 보안 및 LLM 프롬프트 엔지니어링에 관한 실무 기술 아티클을 제공합니다.',
      ja: 'TypeScript、正規表現、パスワードエントロピー、JWTセキュリティ、LLMプロンプト設計に関する実践的記事をお届けします。'
    };
    pageTitle = titles[langKey];
    pageDesc = descs[langKey];

    const blogListHtml = blogIds.map(id => {
      const meta = blogArticlesMetaMap[id];
      const itemTitle = meta ? (meta.title[langKey] || meta.title.en) : id;
      const itemDesc = meta ? (meta.excerpt[langKey] || meta.excerpt.en) : '';
      const dateStr = meta ? ` (${meta.date} · ${meta.lastReviewed})` : '';
      return `
        <li>
          <a href="${buildRelativePath(langKey, `blog/${id}`)}"><strong>${escapeHtml(itemTitle)}</strong></a>${escapeHtml(dateStr)}
          <p>${escapeHtml(itemDesc)}</p>
        </li>
      `;
    }).join('\n');

    staticHtml = `
      <article>
        <h1>${escapeHtml(pageTitle)}</h1>
        <p>${escapeHtml(pageDesc)}</p>
        <h2>Technical Articles</h2>
        <ul>
          ${blogListHtml}
        </ul>
      </article>
    `;

    pageGraph.push({
      "@type": "CollectionPage",
      "name": pageTitle,
      "description": pageDesc,
      "url": currentUrl,
      "inLanguage": langKey
    });

  } else if (toolData) {
    pageTitle = toolData.meta.title[langKey] || toolData.meta.title.en;
    pageDesc = toolData.meta.description[langKey] || toolData.meta.description.en;

    const labels = {
      en: {
        whenToUse: 'When to Use This Tool',
        howToUse: 'How to Use',
        example: 'Input & Output Example',
        technicalGuide: 'Engineering Deep Dive & Technical Reference',
        comparison: 'Invalid vs. Valid Comparison',
        faq: 'Frequently Asked Questions',
        notes: 'Engineering & Privacy Notes',
        maintenanceTitle: 'Verification, Changelog & Bug Reports',
        lastFunctionalCheck: 'Last Functional Check',
        lastDocReview: 'Last Doc Review',
        recentChange: 'Recent Update',
        knownIssue: 'Status & Known Boundaries',
        statusLabels: { fixed: 'Fixed', limitation: 'Known Limitation', verified: 'Verified' },
        reportBug: 'Report Bug or Feedback',
        viewChangelog: 'Full Audit & Changelog',
        related: 'Related Developer Tools'
      },
      ko: {
        whenToUse: '이런 상황에서 사용하세요',
        howToUse: '사용 방법 및 실무 가이드',
        example: '입출력 실무 예시',
        technicalGuide: '기술 심층 가이드 및 실무 레퍼런스',
        comparison: '잘못된 예 vs 올바른 예 비교',
        faq: '자주 묻는 질문 (FAQ)',
        notes: '기술 및 보안 유의사항',
        maintenanceTitle: '기능 검수 이력 · 변경 내역 · 오류 제보',
        lastFunctionalCheck: '기능 최종 검수일',
        lastDocReview: '기술 문서 검토일',
        recentChange: '최근 변경 사항',
        knownIssue: '오류 해결 및 알려진 한계',
        statusLabels: { fixed: '수정 완료', limitation: '알려진 한계', verified: '정상 검증' },
        reportBug: '이 도구 오류 제보·피드백',
        viewChangelog: '전체 검수·업데이트 기록',
        related: '함께 사용하면 좋은 관련 도구'
      },
      ja: {
        whenToUse: 'このような場面で活用できます',
        howToUse: '使い方と実務ガイド',
        example: '入出力の実務例',
        technicalGuide: '技術詳細ガイド・実務リファレンス',
        comparison: '誤った例 vs 正しい例の比較',
        faq: 'よくある質問（FAQ）',
        notes: '技術・セキュリティ上の注意事項',
        maintenanceTitle: '機能検証履歴・更新内容・バグ報告',
        lastFunctionalCheck: '機能最終確認日',
        lastDocReview: '技術文書確認日',
        recentChange: '最近の変更点',
        knownIssue: '検証ステータス・既知の制約',
        statusLabels: { fixed: '修正済み', limitation: '既知の制約', verified: '正常確認済み' },
        reportBug: 'このツールの不具合報告・要望',
        viewChangelog: '全ツールの検証・更新履歴',
        related: 'あわせて使える関連ツール'
      }
    }[langKey];

    const whenToUseList = (toolData.whenToUse[langKey] || toolData.whenToUse.en)
      .map(item => `<li><strong>${escapeHtml(item.title)}:</strong> ${escapeHtml(item.desc)}</li>`)
      .join('\n');

    const howToUseList = (toolData.howToUse[langKey] || toolData.howToUse.en)
      .map(item => `<li><strong>${escapeHtml(item.title)}:</strong> ${escapeHtml(item.desc)}</li>`)
      .join('\n');

    const techGuide = toolData.technicalGuide && (toolData.technicalGuide[langKey] || toolData.technicalGuide.en);
    let technicalGuideHtml = '';
    if (techGuide) {
      const renderBlock = (block) => {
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
      const cmp = techGuide.comparison;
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

      technicalGuideHtml = `
        <h2>${escapeHtml(labels.technicalGuide)}</h2>
        ${renderBlock(techGuide.principles)}
        ${renderBlock(techGuide.errorAnalysis)}
        ${renderBlock(techGuide.productionCases)}
        ${comparisonHtml}
        ${renderBlock(techGuide.performance)}
        ${renderBlock(techGuide.security)}
        ${renderBlock(techGuide.devEnvironment)}
        ${renderBlock(techGuide.limitations)}
      `;
    }

    const faqs = (toolData.faq[langKey] || toolData.faq.en);
    const faqList = faqs
      .map(item => `<h3>Q. ${escapeHtml(item.q)}</h3>\n<p>A. ${escapeHtml(item.a)}</p>`)
      .join('\n');

    const notesList = (toolData.notes[langKey] || toolData.notes.en)
      .map(item => `<li>${escapeHtml(item)}</li>`)
      .join('\n');

    const relatedList = (toolData.relatedTools || [])
      .map(rel => {
        const relDesc = rel.desc[langKey] || rel.desc.en;
        const targetHref = buildRelativePath(langKey, rel.id);
        return `<li><a href="${targetHref}"><strong>${escapeHtml(rel.name)}</strong></a>: ${escapeHtml(relDesc)}</li>`;
      })
      .join('\n');

    const maintenance = toolMaintenanceMap[route];
    const maintenanceHtml = maintenance ? `
      <section>
        <h2>${escapeHtml(labels.maintenanceTitle)}</h2>
        <ul>
          <li><strong>${escapeHtml(labels.lastFunctionalCheck)}:</strong> ${escapeHtml(maintenance.lastFunctionalCheck)}</li>
          <li><strong>${escapeHtml(labels.lastDocReview)}:</strong> ${escapeHtml(maintenance.lastDocReview)}</li>
        </ul>
        <p>${escapeHtml(maintenance.verificationScope[langKey] || maintenance.verificationScope.en)}</p>
        <p><strong>${escapeHtml(labels.recentChange)}:</strong> ${escapeHtml(maintenance.recentChange[langKey] || maintenance.recentChange.en)}</p>
        <p><strong>${escapeHtml(labels.knownIssue)} (${escapeHtml(labels.statusLabels[maintenance.issueStatus])}):</strong> ${escapeHtml(maintenance.issueSummary[langKey] || maintenance.issueSummary.en)}</p>
        <p>
          <a href="${buildRelativePath(langKey, 'contact')}?tool=${encodeURIComponent(route)}">${escapeHtml(labels.reportBug)}</a> ·
          <a href="${buildRelativePath(langKey, 'changelog')}">${escapeHtml(labels.viewChangelog)}</a>
        </p>
      </section>
    ` : '';

    staticHtml = `
      <article>
        <h1>${escapeHtml(pageTitle)}</h1>
        <p>${escapeHtml(toolData.overview[langKey] || toolData.overview.en)}</p>

        <h2>${labels.whenToUse}</h2>
        <ul>
          ${whenToUseList}
        </ul>

        <h2>${labels.howToUse}</h2>
        <ol>
          ${howToUseList}
        </ol>

        <h2>${labels.example}</h2>
        <h3>Input:</h3>
        <pre><code>${escapeHtml(toolData.example.input)}</code></pre>
        <h3>Output:</h3>
        <pre><code>${escapeHtml(toolData.example.output)}</code></pre>

        ${technicalGuideHtml}

        <h2>${labels.faq}</h2>
        ${faqList}

        <h2>${labels.notes}</h2>
        <ul>
          ${notesList}
        </ul>

        ${maintenanceHtml}

        <h2>${labels.related}</h2>
        <ul>
          ${relatedList}
        </ul>
      </article>
    `;

    pageGraph.push({
      "@type": "SoftwareApplication",
      "name": pageTitle,
      "description": pageDesc,
      "url": currentUrl,
      "inLanguage": langKey,
      "applicationCategory": "DeveloperApplication",
      "operatingSystem": "All",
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

    pageGraph.push({
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": homeUrl },
        { "@type": "ListItem", "position": 2, "name": pageTitle, "item": currentUrl }
      ]
    });

  } else if (route === '') {
    const titles = {
      en: 'DevToolz - Fast & Private Online Developer Tools & AI Utilities',
      ko: 'DevToolz - 안전한 무료 온라인 개발자 도구 및 AI 유틸리티 모음',
      ja: 'DevToolz - 安全で高速な無料オンライン開発者ツール＆AIユーティリティ'
    };
    const descs = {
      en: 'Free, privacy-first online developer tools running 100% in your browser. Format JSON, decode JWTs, generate UUIDs, and optimize LLM prompts safely.',
      ko: '브라우저에서 100% 로컬로 동작하는 28개 이상의 무료 개발자 도구 모음. JSON 정렬기, JWT 디코더, 비밀번호 생성기, 정규식 테스터, LLM 프롬프트 엔지니어링 유틸리티를 서버 전송 없이 안전하게 사용하세요.',
      ja: 'ブラウザ内で100%安全に動作する28種以上の無料開発者ツール。JSON整形、JWTデコード、UUID生成、正規表現テスト、LLMプロンプト支援ツールを完備。'
    };
    pageTitle = titles[langKey];
    pageDesc = descs[langKey];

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
          <a href="${buildRelativePath(langKey, 'privacy')}">${escapeHtml(hk.sections.governance.privacyLink)}</a> ·
          <a href="${buildRelativePath(langKey, 'terms')}">${escapeHtml(hk.sections.governance.termsLink)}</a> ·
          <a href="${buildRelativePath(langKey, 'changelog')}">${escapeHtml(hk.sections.governance.changelogLink)}</a> ·
          <a href="${buildRelativePath(langKey, 'contact')}">${escapeHtml(hk.sections.governance.contactLink)}</a>
        </p>
      </article>
    `;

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
      "inLanguage": langKey
    });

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
      "inLanguage": langKey
    });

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
      "inLanguage": langKey
    });

  } else if (route === 'changelog') {
    const changelogCopy = {
      en: {
        pageTitle: 'Verification, Changelog & Known Issues | DevToolz',
        metaDescription: 'Operational verification dates, feature updates, resolved runtime bugfixes, known browser limitations, and direct bug-reporting across all 28 DevToolz utilities.',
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
        aboutLabel: 'Editorial & Testing Policy'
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
        aboutLabel: '검수·운영 원칙 보기'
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
        aboutLabel: '運営・検証方針を見る'
      }
    }[langKey];

    pageTitle = changelogCopy.pageTitle;
    pageDesc = changelogCopy.metaDescription;

    staticHtml = `
      <article>
        <h1>${escapeHtml(changelogCopy.heading)}</h1>
        <p>${escapeHtml(changelogCopy.subtitle)}</p>
        <p><small>Tools: ${toolMaintenanceRecords.length} · Articles: 14 · Latest Audit: ${escapeHtml(MAINTENANCE_LATEST_DATE)}</small></p>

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
            <a href="${buildRelativePath(langKey, 'contact')}">${escapeHtml(changelogCopy.contactLabel)}</a> ·
            <a href="${buildRelativePath(langKey, 'about')}">${escapeHtml(changelogCopy.aboutLabel)}</a> ·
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
      "inLanguage": langKey
    });

  } else {
    const donateCopy = {
      title: { en: 'Support & Donate to DevToolz | DevToolz', ko: 'DevToolz 후원하기 | 개발자 도구 운영 지원', ja: 'DevToolzを支援する | 寄付のご案内' },
      desc: {
        en: 'Support DevToolz development and hosting. Free, privacy-first online developer utilities and AI prompt tools running locally in your browser.',
        ko: 'DevToolz 서비스 운영 및 기능 개선을 응원해 주세요. 모든 개발자 도구는 브라우저에서 무료로 안전하게 실행됩니다.',
        ja: 'DevToolzの運営と機能開発をご支援いただけます。すべての開発者ツールはブラウザ内で無料・安全に動作します。'
      },
      body: {
        en: `<p>Your support helps keep DevToolz free and privacy-first for developers worldwide.</p>`,
        ko: `<p>후원을 통해 광고 부담 없이 빠르고 안전한 무료 개발자 도구를 지속적으로 운영할 수 있습니다.</p>`,
        ja: `<p>皆様のご支援により、プライバシー重視の無料開発者ツールを継続的に運営・改善できます。</p>`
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

    pageGraph.push({
      "@type": "WebPage",
      "name": pageTitle,
      "description": pageDesc,
      "url": currentUrl,
      "inLanguage": langKey
    });
  }

  const safeTitleAttr = escapeAttr(pageTitle);
  const safeDescAttr = escapeAttr(pageDesc);
  const safeTitleHtml = escapeHtml(pageTitle);
  const robotsContent = isNoindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large';

  let newHtml = baseHtml.replace(/<html lang="[^"]*">/, `<html lang="${langKey}">`);
  newHtml = newHtml.replace(/<title>.*?<\/title>/, `<title>${safeTitleHtml}</title>`);
  newHtml = newHtml.replace(/<meta name="robots" content=".*?"(?: data-static-seo="true")? \/>/, `<meta name="robots" content="${robotsContent}" data-static-seo="true" />`);
  newHtml = newHtml.replace(/<meta name="description" content=".*?"(?: data-static-seo="true")? \/>/, `<meta name="description" content="${safeDescAttr}" data-static-seo="true" />`);
  newHtml = newHtml.replace(/<meta property="og:locale" content=".*?"(?: data-static-seo="true")? \/>/, `<meta property="og:locale" content="${OG_LOCALES[langKey]}" data-static-seo="true" />`);
  newHtml = newHtml.replace(/<meta property="og:description" content=".*?"(?: data-static-seo="true")? \/>/, `<meta property="og:description" content="${safeDescAttr}" data-static-seo="true" />`);
  newHtml = newHtml.replace(/<meta name="twitter:description" content=".*?"(?: data-static-seo="true")? \/>/, `<meta name="twitter:description" content="${safeDescAttr}" data-static-seo="true" />`);
  newHtml = newHtml.replace(/<meta property="og:title" content=".*?"(?: data-static-seo="true")? \/>/, `<meta property="og:title" content="${safeTitleAttr}" data-static-seo="true" />`);
  newHtml = newHtml.replace(/<meta name="twitter:title" content=".*?"(?: data-static-seo="true")? \/>/, `<meta name="twitter:title" content="${safeTitleAttr}" data-static-seo="true" />`);
  newHtml = newHtml.replace(/<meta property="og:url" content=".*?"(?: data-static-seo="true")? \/>/, `<meta property="og:url" content="${currentUrl}" data-static-seo="true" />`);

  newHtml = newHtml.replace(/<link rel="canonical" href=".*?"(?: data-static-seo="true")? \/>/, `<link rel="canonical" href="${currentUrl}" data-static-seo="true" />`);
  newHtml = newHtml.replace(/<link rel="alternate" hreflang="en" href=".*?"(?: data-static-seo="true")? \/>/, `<link rel="alternate" hreflang="en" href="${buildCanonicalUrl('en', route)}" data-static-seo="true" />`);
  newHtml = newHtml.replace(/<link rel="alternate" hreflang="ko" href=".*?"(?: data-static-seo="true")? \/>/, `<link rel="alternate" hreflang="ko" href="${buildCanonicalUrl('ko', route)}" data-static-seo="true" />`);
  newHtml = newHtml.replace(/<link rel="alternate" hreflang="ja" href=".*?"(?: data-static-seo="true")? \/>/, `<link rel="alternate" hreflang="ja" href="${buildCanonicalUrl('ja', route)}" data-static-seo="true" />`);
  newHtml = newHtml.replace(/<link rel="alternate" hreflang="x-default" href=".*?"(?: data-static-seo="true")? \/>/, `<link rel="alternate" hreflang="x-default" href="${buildCanonicalUrl('en', route)}" data-static-seo="true" />`);

  const formattedJsonLd = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": pageGraph
  }, null, 2);

  newHtml = newHtml.replace(
    /<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/,
    `<script type="application/ld+json" data-static-seo="true">\n${formattedJsonLd}\n</script>`
  );

  const noscriptNotices = {
    en: 'JavaScript is recommended to run the interactive tools on DevToolz.',
    ko: '인터랙티브 개발자 도구 기능을 사용하려면 브라우저에서 JavaScript를 활성화해 주세요.',
    ja: '対話型の開発者ツール機能を利用するには、ブラウザでJavaScriptを有効にしてください。'
  };
  newHtml = newHtml.replace(
    /<div id="root"><\/div>/,
    `<div id="root"><main id="static-content" class="static-seo-container">\n${staticHtml}\n</main></div>`
  );
  newHtml = newHtml.replace(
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
  html404 = html404.replace(/<title>.*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
  html404 = html404.replace(/<meta name="robots" content=".*?"(?: data-static-seo="true")? \/>/, `<meta name="robots" content="noindex, nofollow" data-static-seo="true" />`);
  html404 = html404.replace(/<meta name="description" content=".*?"(?: data-static-seo="true")? \/>/, `<meta name="description" content="${escapeAttr(desc)}" data-static-seo="true" />`);
  html404 = html404.replace(/<meta property="og:description" content=".*?"(?: data-static-seo="true")? \/>/, `<meta property="og:description" content="${escapeAttr(desc)}" data-static-seo="true" />`);
  html404 = html404.replace(/<meta name="twitter:description" content=".*?"(?: data-static-seo="true")? \/>/, `<meta name="twitter:description" content="${escapeAttr(desc)}" data-static-seo="true" />`);
  html404 = html404.replace(/<meta property="og:title" content=".*?"(?: data-static-seo="true")? \/>/, `<meta property="og:title" content="${escapeAttr(title)}" data-static-seo="true" />`);
  html404 = html404.replace(/<meta name="twitter:title" content=".*?"(?: data-static-seo="true")? \/>/, `<meta name="twitter:title" content="${escapeAttr(title)}" data-static-seo="true" />`);
  html404 = html404.replace(/<meta property="og:url" content=".*?"(?: data-static-seo="true")? \/>/, `<meta property="og:url" content="${DOMAIN}/404.html" data-static-seo="true" />`);
  html404 = html404.replace(/\s*<link rel="canonical" href=".*?"(?: data-static-seo="true")? \/>\n?/g, '\n');
  html404 = html404.replace(/\s*<link rel="alternate" hreflang="[^"]*" href=".*?"(?: data-static-seo="true")? \/>\n?/g, '\n');
  html404 = html404.replace(/\s*<script type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>\n?/g, '\n');
  html404 = html404.replace(
    /<div id="root"><\/div>/,
    `<div id="root"><main id="static-content" class="static-seo-container">\n${staticHtml}\n</main></div>`
  );
  html404 = html404.replace(
    /<noscript>[\s\S]*?<\/noscript>/,
    `<noscript><p class="static-seo-container">JavaScript is recommended to browse DevToolz.</p></noscript>`
  );

  fs.writeFileSync(path.join(__dirname, 'dist', '404.html'), html404);
  console.log('Generated dist/404.html with noindex, nofollow.');
}

baseRoutes.forEach(route => {
  LANGUAGES.forEach(lang => {
    createStaticPage(route, lang);
  });
});
create404Page();

console.log(`Static pages generated for ${baseRoutes.length} routes across ${LANGUAGES.length} languages (${baseRoutes.length * LANGUAGES.length} pages + 404.html)!`);

fs.rmSync(path.join(__dirname, 'temp_build'), { recursive: true, force: true });
