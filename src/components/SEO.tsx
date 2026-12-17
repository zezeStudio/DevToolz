import { useLayoutEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import { CANONICAL_TOOL_CATEGORY_MAP, CANONICAL_TOOL_ID_SET } from '../data/siteRegistry';
import { TOOL_APPLICATION_CATEGORIES, toolSeoMetaMap } from '../data/toolSeoMeta';

export type SeoPageType =
  | 'WebPage'
  | 'AboutPage'
  | 'ContactPage'
  | 'CollectionPage'
  | 'Article'
  | 'BlogPosting'
  | 'SoftwareApplication';

interface SEOProps {
  title: string;
  description: string;
  url: string;
  schema?: object[];
  pageType?: SeoPageType;
  applicationCategory?: string;
  noindex?: boolean;
  /** Deprecated for GEO/SEO: accepted for call-site compatibility, not emitted as meta keywords */
  keywords?: string[];
  datePublished?: string;
  dateModified?: string;
  authorName?: string;
  reviewerName?: string;
  articleSection?: string;
  standardCitations?: Array<{ name: string; url: string }>;
}

const OG_LOCALES = {
  en: 'en_US',
  ko: 'ko_KR',
  ja: 'ja_JP',
} as const;

export function SEO({
  title,
  description,
  url,
  schema,
  pageType,
  applicationCategory,
  noindex = false,
  datePublished,
  dateModified,
  authorName,
  reviewerName,
  articleSection,
  standardCitations,
}: SEOProps) {
  const { i18n } = useTranslation();
  const { lang } = useParams();
  const activeLang: 'en' | 'ko' | 'ja' =
    lang === 'ko' || lang === 'ja'
      ? lang
      : lang === 'en'
        ? 'en'
        : i18n.language === 'ko' || i18n.language === 'ja'
          ? i18n.language
          : 'en';

  const baseUrl = 'https://www.zezelab.xyz';
  const cleanPath = url.replace(/^\/(en|ko|ja)(?=\/|$)/, '').replace(/^\/+|\/+$/g, '');
  const routeSegment = cleanPath ? `/${cleanPath}/` : '/';
  const langPrefix = activeLang === 'en' ? '' : `/${activeLang}`;
  const fullUrl = `${baseUrl}${langPrefix}${routeSegment}`;
  const homeUrl = `${baseUrl}${langPrefix}/`;

  const isCanonicalTool = !noindex && CANONICAL_TOOL_ID_SET.has(cleanPath);
  const toolSeo = isCanonicalTool ? toolSeoMetaMap[cleanPath] : undefined;
  const toolCategory = isCanonicalTool ? CANONICAL_TOOL_CATEGORY_MAP[cleanPath] : undefined;

  const effectiveTitle = toolSeo ? toolSeo.title[activeLang] : title;
  const effectiveDescription = toolSeo ? toolSeo.description[activeLang] : description;

  const organizationSchema = {
    '@type': 'Organization',
    '@id': `${baseUrl}/#organization`,
    name: 'DevToolz',
    url: `${baseUrl}/`,
    logo: `${baseUrl}/favicon.svg`,
    email: 'support@zezelab.xyz',
  };

  const websiteSchema = {
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    name: 'DevToolz',
    url: `${baseUrl}/`,
    inLanguage: activeLang,
    publisher: { '@id': `${baseUrl}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: `${homeUrl}?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };

  const resolvedPageType: SeoPageType =
    pageType ||
    (isCanonicalTool
      ? 'SoftwareApplication'
      : applicationCategory === 'Article' || applicationCategory === 'BlogPosting'
        ? 'Article'
        : 'WebPage');

  let primarySchemaNode: object;

  if (isCanonicalTool && toolSeo && toolCategory) {
    const catMeta = TOOL_APPLICATION_CATEGORIES[toolCategory];
    primarySchemaNode = {
      '@type': 'SoftwareApplication',
      name: effectiveTitle,
      description: effectiveDescription,
      url: fullUrl,
      inLanguage: activeLang,
      applicationCategory: catMeta.schemaCategory,
      applicationSubCategory: catMeta.subCategory[activeLang],
      operatingSystem: 'Any',
      browserRequirements: 'Requires JavaScript. Executes locally in modern web browsers.',
      isAccessibleForFree: true,
      featureList: toolSeo.featureList[activeLang],
      dateModified: toolSeo.lastVerified,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
      publisher: { '@id': `${baseUrl}/#organization` },
    };
  } else if (resolvedPageType === 'Article' || resolvedPageType === 'BlogPosting') {
    primarySchemaNode = {
      '@type': resolvedPageType,
      headline: effectiveTitle.replace(' | DevToolz', ''),
      description: effectiveDescription,
      url: fullUrl,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': fullUrl,
      },
      inLanguage: activeLang,
      ...(articleSection ? { articleSection } : {}),
      ...(datePublished
        ? { datePublished, dateModified: dateModified || datePublished }
        : {}),
      image: `${baseUrl}/og-image.png`,
      author: authorName
        ? {
            '@type': 'Person',
            name: authorName,
          }
        : {
            '@type': 'Organization',
            name: 'DevToolz Engineering',
            url: `${baseUrl}/`,
          },
      ...(reviewerName
        ? {
            reviewedBy: {
              '@type': 'Person',
              name: reviewerName,
            },
          }
        : {}),
      ...(standardCitations && standardCitations.length > 0
        ? {
            citation: standardCitations.map((c) => ({
              '@type': 'CreativeWork',
              name: c.name,
              url: c.url,
            })),
          }
        : {}),
      publisher: { '@id': `${baseUrl}/#organization` },
    };
  } else {
    primarySchemaNode = {
      '@type': resolvedPageType,
      name: effectiveTitle,
      description: effectiveDescription,
      url: fullUrl,
      inLanguage: activeLang,
      ...(dateModified ? { dateModified } : {}),
      isPartOf: { '@id': `${baseUrl}/#website` },
    };
  }

  const extraSchemas = (schema || []).filter((node) => {
    const t = (node as { '@type'?: string })?.['@type'];
    if (isCanonicalTool && (t === 'SoftwareApplication' || t === 'WebApplication')) {
      return false;
    }
    return true;
  });

  const graphNodes: object[] = [
    organizationSchema,
    websiteSchema,
    primarySchemaNode,
    ...extraSchemas,
  ];

  const finalSchema = {
    '@context': 'https://schema.org',
    '@graph': graphNodes,
  };

  useLayoutEffect(() => {
    document.head
      .querySelectorAll('[data-static-seo="true"]')
      .forEach((el) => el.remove());
  }, []);

  const ogType =
    resolvedPageType === 'Article' || resolvedPageType === 'BlogPosting'
      ? 'article'
      : 'website';

  const alternateOgLocales = (['en', 'ko', 'ja'] as const).filter(
    (l) => l !== activeLang
  );

  return (
    <Helmet>
      <html lang={activeLang} />
      <title>{effectiveTitle}</title>
      <meta name="description" content={effectiveDescription} />
      <meta
        name="robots"
        content={noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'}
      />
      {!noindex && <link rel="canonical" href={fullUrl} />}

      <meta property="og:title" content={effectiveTitle} />
      <meta property="og:description" content={effectiveDescription} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:site_name" content="DevToolz" />
      <meta property="og:locale" content={OG_LOCALES[activeLang]} />
      {!noindex &&
        alternateOgLocales.map((l) => (
          <meta
            key={l}
            property="og:locale:alternate"
            content={OG_LOCALES[l]}
          />
        ))}
      <meta property="og:image" content={`${baseUrl}/og-image.png`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={effectiveTitle} />
      <meta name="twitter:description" content={effectiveDescription} />
      <meta name="twitter:image" content={`${baseUrl}/og-image.png`} />

      {!noindex && <link rel="alternate" hrefLang="en" href={`${baseUrl}${routeSegment}`} />}
      {!noindex && <link rel="alternate" hrefLang="ko" href={`${baseUrl}/ko${routeSegment}`} />}
      {!noindex && <link rel="alternate" hrefLang="ja" href={`${baseUrl}/ja${routeSegment}`} />}
      {!noindex && <link rel="alternate" hrefLang="x-default" href={`${baseUrl}${routeSegment}`} />}

      {!noindex && (
        <script type="application/ld+json">{JSON.stringify(finalSchema)}</script>
      )}
    </Helmet>
  );
}
