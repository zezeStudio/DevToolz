import React, { useLayoutEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';

interface SEOProps {
  title: string;
  description: string;
  url: string;
  schema?: object[];
  applicationCategory?: string;
  noindex?: boolean;
  keywords?: string[];
  datePublished?: string;
  dateModified?: string;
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
  applicationCategory = 'DeveloperApplication',
  noindex = false,
  keywords = [],
  datePublished,
  dateModified,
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

  const hasExplicitAppOrArticle = Boolean(
    schema?.some((item) => {
      const t = (item as { '@type'?: string })?.['@type'];
      return (
        t === 'SoftwareApplication' ||
        t === 'WebApplication' ||
        t === 'Article' ||
        t === 'BlogPosting'
      );
    })
  );

  const dynamicSchema =
    applicationCategory === 'Article' || applicationCategory === 'BlogPosting'
      ? {
          '@type': applicationCategory,
          headline: title.replace(' | DevToolz', ''),
          description,
          url: fullUrl,
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': fullUrl,
          },
          inLanguage: activeLang,
          ...(datePublished
            ? { datePublished, dateModified: dateModified || datePublished }
            : {}),
          image: `${baseUrl}/og-image.png`,
          author: {
            '@type': 'Organization',
            name: 'DevToolz Engineering',
            url: `${baseUrl}/`,
          },
          publisher: { '@id': `${baseUrl}/#organization` },
        }
      : {
          '@type': 'SoftwareApplication',
          name: title,
          description,
          url: fullUrl,
          inLanguage: activeLang,
          applicationCategory,
          operatingSystem: 'Any',
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
          publisher: { '@id': `${baseUrl}/#organization` },
        };

  const graphNodes: object[] = [organizationSchema, websiteSchema];
  if (!hasExplicitAppOrArticle) {
    graphNodes.push(dynamicSchema);
  }
  if (schema && schema.length > 0) {
    graphNodes.push(...schema);
  }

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
    applicationCategory === 'Article' || applicationCategory === 'BlogPosting'
      ? 'article'
      : 'website';

  return (
    <Helmet>
      <html lang={activeLang} />
      <title>{title}</title>
      <meta name="description" content={description} />
      {keywords && keywords.length > 0 && (
        <meta name="keywords" content={keywords.join(', ')} />
      )}
      <meta
        name="robots"
        content={noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'}
      />
      {!noindex && <link rel="canonical" href={fullUrl} />}

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:site_name" content="DevToolz" />
      <meta property="og:locale" content={OG_LOCALES[activeLang]} />
      <meta property="og:image" content={`${baseUrl}/og-image.png`} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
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
