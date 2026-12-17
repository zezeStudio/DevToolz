import React from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ChevronRight, Home, Activity } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Helmet } from 'react-helmet-async';
import { FavoriteButton } from './FavoriteButton';
import { useToolUsage } from '../hooks/useToolUsage';
import { blogArticlesMetaMap, BlogLang } from '../data/blogMeta';

interface BreadcrumbItem {
  label: string;
  path?: string; // If undefined, rendered as current page (non-clickable)
}

const TOOL_TITLE_KEYS: Record<string, string> = {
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
  'few-shot-builder': 'nav.fewShotBuilder',
};

const TOOL_CATEGORY_KEYS: Record<string, { categoryId: string; titleKey: string }> = {
  'function-calling-builder': { categoryId: 'ai', titleKey: 'home.category.ai' },
  'token-counter': { categoryId: 'ai', titleKey: 'home.category.ai' },
  'json-schema-generator': { categoryId: 'ai', titleKey: 'home.category.ai' },
  'json-to-ts': { categoryId: 'ai', titleKey: 'home.category.ai' },
  'llm-optimizer': { categoryId: 'ai', titleKey: 'home.category.ai' },
  'prompt-wrapper': { categoryId: 'ai', titleKey: 'home.category.ai' },
  'chunking-simulator': { categoryId: 'ai', titleKey: 'home.category.ai' },
  'system-prompt': { categoryId: 'ai', titleKey: 'home.category.ai' },
  'prompt-variable-injector': { categoryId: 'ai', titleKey: 'home.category.ai' },
  'prompt-token-splitter': { categoryId: 'ai', titleKey: 'home.category.ai' },
  'llm-parameter-playground': { categoryId: 'ai', titleKey: 'home.category.ai' },
  'xml-guardrail-generator': { categoryId: 'ai', titleKey: 'home.category.ai' },
  'few-shot-builder': { categoryId: 'ai', titleKey: 'home.category.ai' },
  'json-formatter': { categoryId: 'developer', titleKey: 'home.category.developer' },
  'base64-converter': { categoryId: 'developer', titleKey: 'home.category.developer' },
  'url-encoder': { categoryId: 'developer', titleKey: 'home.category.developer' },
  'jwt-decoder': { categoryId: 'developer', titleKey: 'home.category.developer' },
  'uuid-generator': { categoryId: 'developer', titleKey: 'home.category.developer' },
  'unix-timestamp': { categoryId: 'developer', titleKey: 'home.category.developer' },
  'regex-tester': { categoryId: 'developer', titleKey: 'home.category.developer' },
  'diff-checker': { categoryId: 'developer', titleKey: 'home.category.developer' },
  'text-analyzer': { categoryId: 'text', titleKey: 'home.category.text' },
  'markdown-editor': { categoryId: 'text', titleKey: 'home.category.text' },
  'color-converter': { categoryId: 'design', titleKey: 'home.category.design' },
  'qr-code': { categoryId: 'design', titleKey: 'home.category.design' },
  'image-compressor': { categoryId: 'design', titleKey: 'home.category.design' },
  'password-generator': { categoryId: 'security', titleKey: 'home.category.security' },
  'hash-generator': { categoryId: 'security', titleKey: 'home.category.security' },
};

const STATIC_PAGE_KEYS: Record<string, string> = {
  about: 'footer.about',
  privacy: 'footer.privacy',
  terms: 'footer.terms',
  contact: 'footer.contact',
  donate: 'footer.donate',
};

const GOVERNANCE_LABELS: Record<string, { en: string; ko: string; ja: string }> = {
  changelog: {
    en: 'Changelog & Verification',
    ko: '검수·업데이트 이력',
    ja: '検証・更新履歴',
  },
  'editorial-policy': {
    en: 'Editorial Policy',
    ko: '편집·검수 정책',
    ja: '編集・査読ポリシー',
  },
  methodology: {
    en: 'Verification Methodology',
    ko: '도구별 기술 검증 방법',
    ja: '技術検証手法',
  },
};

export function Breadcrumbs() {
  const location = useLocation();
  const { lang } = useParams();
  const { t } = useTranslation();

  const currentLang = lang === 'ko' || lang === 'ja' ? lang : 'en';
  const basePath = currentLang === 'en' ? '' : `/${currentLang}`;
  const homePath = basePath ? `${basePath}/` : '/';

  // Extract segments ignoring language prefix
  const rawSegments = location.pathname.split('/').filter(Boolean);
  const segments = (rawSegments.length > 0 && ['en', 'ko', 'ja'].includes(rawSegments[0]))
    ? rawSegments.slice(1)
    : rawSegments;

  const firstSeg = segments[0];
  const isTool = Boolean(firstSeg && TOOL_TITLE_KEYS[firstSeg]);
  const currentToolId = isTool ? firstSeg : null;
  const { count: usageCount } = useToolUsage(currentToolId || undefined);

  // Don't render breadcrumbs on homepage
  if (segments.length === 0) {
    return null;
  }

  const items: BreadcrumbItem[] = [
    {
      label: t('nav.home') || 'Home',
      path: homePath,
    },
  ];

  const isNoindexBreadcrumb = firstSeg === 'donate';
  let isKnownRoute = true;

  if (firstSeg === 'blog') {
    const blogIndexPath = `${basePath}/blog/`;
    if (segments.length === 1) {
      // /blog
      items.push({
        label: t('footer.blog') || 'Tech Blog',
      });
    } else {
      // /blog/:id
      const postSlug = segments[1];
      const postMeta = blogArticlesMetaMap[postSlug];
      if (!postMeta) {
        isKnownRoute = false;
      } else {
        const localizedTitle = postMeta.title[currentLang as BlogLang] || postMeta.title.en;
        items.push({
          label: t('footer.blog') || 'Tech Blog',
          path: blogIndexPath,
        });
        items.push({
          label: localizedTitle,
        });
      }
    }
  } else if (TOOL_TITLE_KEYS[firstSeg]) {
    // Tool page: Home -> Category -> Tool Name
    const categoryMeta = TOOL_CATEGORY_KEYS[firstSeg];
    if (categoryMeta) {
      const categoryLabel = t(categoryMeta.titleKey);
      if (categoryLabel) {
        items.push({
          label: categoryLabel,
          path: `${basePath || ''}/#${categoryMeta.categoryId}`,
        });
      }
    }
    const toolTitle = t(TOOL_TITLE_KEYS[firstSeg]) || firstSeg;
    items.push({
      label: toolTitle,
    });
  } else if (GOVERNANCE_LABELS[firstSeg]) {
    items.push({
      label: GOVERNANCE_LABELS[firstSeg][currentLang],
    });
  } else if (STATIC_PAGE_KEYS[firstSeg]) {
    const pageTitle = t(STATIC_PAGE_KEYS[firstSeg]) || firstSeg.charAt(0).toUpperCase() + firstSeg.slice(1);
    items.push({
      label: pageTitle,
    });
  } else {
    isKnownRoute = false;
  }

  if (!isKnownRoute) {
    return null;
  }

  // Generate BreadcrumbList Schema for Google SEO Rich Snippets
  const baseUrl = 'https://www.zezelab.xyz';
  const normalizeCanonicalPath = (rawPath: string) => {
    if (rawPath.includes('#')) {
      return rawPath.startsWith('/') ? rawPath : `/${rawPath}`;
    }
    const cleaned = rawPath.replace(/^\/en(?=\/|$)/, '') || '/';
    return cleaned.endsWith('/') ? cleaned : `${cleaned}/`;
  };

  const schemaBreadcrumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => {
      const isLast = index === items.length - 1;
      const itemPath = isLast ? location.pathname : (item.path || '/');
      const normalizedItemUrl = `${baseUrl}${normalizeCanonicalPath(itemPath)}`;

      return {
        '@type': 'ListItem',
        position: index + 1,
        name: item.label,
        item: normalizedItemUrl,
      };
    }),
  };

  return (
    <>
      {!isNoindexBreadcrumb && (
        <Helmet>
          <script type="application/ld+json">
            {JSON.stringify(schemaBreadcrumbs)}
          </script>
        </Helmet>
      )}
      <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center space-x-1.5 text-xs sm:text-sm text-slate-500 dark:text-slate-400 px-1 overflow-x-auto py-1 scrollbar-none"
        >
          <ol className="flex items-center space-x-1.5 list-none p-0 m-0">
            {items.map((item, index) => {
              const isLast = index === items.length - 1;
              const isFirst = index === 0;

              return (
                <li key={index} className="flex items-center space-x-1.5 flex-shrink-0">
                  {index > 0 && (
                    <ChevronRight
                      className="w-3.5 h-3.5 text-slate-400 dark:text-slate-400 flex-shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  {isLast ? (
                    <span
                      aria-current="page"
                      className="font-medium text-slate-800 dark:text-slate-200 max-w-[200px] sm:max-w-xs md:max-w-md truncate"
                      title={item.label}
                    >
                      {item.label}
                    </span>
                  ) : (
                    <Link
                      to={item.path || '#'}
                      className="flex items-center text-slate-500 hover:text-emerald-600 dark:text-slate-400 dark:hover:text-emerald-400 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded px-1 -mx-1 whitespace-nowrap"
                    >
                      {isFirst && <Home className="w-3.5 h-3.5 mr-1 shrink-0" aria-hidden="true" />}
                      <span>{item.label}</span>
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        {currentToolId && (
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <span
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400 tabular-nums whitespace-nowrap"
              title={t('tool.usageTooltip', { count: usageCount })}
              data-testid="tool-usage-count"
            >
              <Activity
                className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0"
                aria-hidden="true"
              />
              <span>
                {t('tool.usedCount', { count: usageCount }) ||
                  `Used ${usageCount} ${usageCount === 1 ? 'time' : 'times'}`}
              </span>
            </span>
            <span
              className="text-slate-300 dark:text-slate-700 select-none"
              aria-hidden="true"
            >
              ·
            </span>
            <FavoriteButton toolId={currentToolId} showLabel={true} size="sm" />
          </div>
        )}
      </div>
    </>
  );
}
