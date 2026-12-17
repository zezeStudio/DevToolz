/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useEffect, useLayoutEffect } from 'react';
import type { ComponentType } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useParams, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { ThemeProvider } from './components/ThemeProvider';
import { Layout } from './components/Layout';
import { ShortcutProvider } from './components/ShortcutProvider';
import { useTranslation } from 'react-i18next';
import { ensureCoreLocale, ensureFullLocale, getInitialLanguage, SupportedLang } from './lib/i18n';
import { getConsentStatus, loadConsentedThirdPartyScripts, trackConsentedPageView } from './lib/consent';
import { CANONICAL_TOOLS, type CanonicalToolId } from './data/siteRegistry';

const Home = lazy(() => import('./pages/Home').then(m => ({ default: m.Home })));

const lazyWithLocale = <T extends ComponentType<any>>(
  loader: () => Promise<{ default: T }>
) =>
  lazy(() =>
    Promise.all([loader(), ensureFullLocale(getInitialLanguage())]).then(([mod]) => mod)
  );

// Lazy loaded pages
const JsonFormatter = lazyWithLocale(() => import('./pages/JsonFormatter').then(m => ({ default: m.JsonFormatter })));
const PasswordGenerator = lazyWithLocale(() => import('./pages/PasswordGenerator').then(m => ({ default: m.PasswordGenerator })));
const TextAnalyzer = lazyWithLocale(() => import('./pages/TextAnalyzer').then(m => ({ default: m.TextAnalyzer })));
const Base64Converter = lazyWithLocale(() => import('./pages/Base64Converter').then(m => ({ default: m.Base64Converter })));
const UrlEncoder = lazyWithLocale(() => import('./pages/UrlEncoder').then(m => ({ default: m.UrlEncoder })));
const JwtDecoder = lazyWithLocale(() => import('./pages/JwtDecoder').then(m => ({ default: m.JwtDecoder })));
const ColorConverter = lazyWithLocale(() => import('./pages/ColorConverter').then(m => ({ default: m.ColorConverter })));
const MarkdownEditor = lazyWithLocale(() => import('./pages/MarkdownEditor').then(m => ({ default: m.MarkdownEditor })));
const UuidGenerator = lazyWithLocale(() => import('./pages/UuidGenerator').then(m => ({ default: m.UuidGenerator })));
const HashGenerator = lazyWithLocale(() => import('./pages/HashGenerator').then(m => ({ default: m.HashGenerator })));
const UnixTimestampConverter = lazyWithLocale(() => import('./pages/UnixTimestampConverter').then(m => ({ default: m.UnixTimestampConverter })));
const QrCodeGenerator = lazyWithLocale(() => import('./pages/QrCodeGenerator').then(m => ({ default: m.QrCodeGenerator })));
const RegexTester = lazyWithLocale(() => import('./pages/RegexTester').then(m => ({ default: m.RegexTester })));
const DiffChecker = lazyWithLocale(() => import('./pages/DiffChecker').then(m => ({ default: m.DiffChecker })));
const ImageCompressor = lazyWithLocale(() => import('./pages/ImageCompressor').then(m => ({ default: m.ImageCompressor })));
const JsonToTsConverter = lazyWithLocale(() => import('./pages/JsonToTsConverter').then(m => ({ default: m.JsonToTsConverter })));
const TokenCounter = lazyWithLocale(() => import('./pages/TokenCounter').then(m => ({ default: m.TokenCounter })));
const LlmOptimizer = lazyWithLocale(() => import('./pages/LlmOptimizer').then(m => ({ default: m.LlmOptimizer })));
const PromptWrapper = lazyWithLocale(() => import('./pages/PromptWrapper').then(m => ({ default: m.PromptWrapper })));
const ChunkingSimulator = lazyWithLocale(() => import('./pages/ChunkingSimulator').then(m => ({ default: m.ChunkingSimulator })));
const SystemPromptGenerator = lazyWithLocale(() => import('./pages/SystemPromptGenerator').then(m => ({ default: m.SystemPromptGenerator })));
const PromptVariableInjector = lazyWithLocale(() => import('./pages/PromptVariableInjector').then(m => ({ default: m.PromptVariableInjector })));
const LlmParameterPlayground = lazyWithLocale(() => import('./pages/LlmParameterPlayground').then(m => ({ default: m.LlmParameterPlayground })));
const XmlGuardrailGenerator = lazyWithLocale(() => import('./pages/XmlGuardrailGenerator').then(m => ({ default: m.XmlGuardrailGenerator })));
const FewShotBuilder = lazyWithLocale(() => import('./pages/FewShotBuilder').then(m => ({ default: m.FewShotBuilder })));
const PromptTokenSplitter = lazyWithLocale(() => import('./pages/PromptTokenSplitter').then(m => ({ default: m.PromptTokenSplitter })));
const JsonSchemaGenerator = lazyWithLocale(() => import('./pages/JsonSchemaGenerator').then(m => ({ default: m.JsonSchemaGenerator })));
const FunctionCallingBuilder = lazyWithLocale(() => import('./pages/FunctionCallingBuilder').then(m => ({ default: m.FunctionCallingBuilder })));
const Blog = lazyWithLocale(() => import('./pages/Blog').then(m => ({ default: m.Blog })));
const BlogPost = lazyWithLocale(() => import('./pages/BlogPost').then(m => ({ default: m.BlogPost })));
const PrivacyPolicy = lazyWithLocale(() => import('./pages/PrivacyPolicy').then(m => ({ default: m.PrivacyPolicy })));
const TermsOfService = lazyWithLocale(() => import('./pages/TermsOfService').then(m => ({ default: m.TermsOfService })));
const Contact = lazyWithLocale(() => import('./pages/Contact').then(m => ({ default: m.Contact })));
const AboutUs = lazyWithLocale(() => import('./pages/AboutUs').then(m => ({ default: m.AboutUs })));
const Changelog = lazyWithLocale(() => import('./pages/Changelog').then(m => ({ default: m.Changelog })));
const EditorialPolicy = lazyWithLocale(() => import('./pages/EditorialPolicy').then(m => ({ default: m.EditorialPolicy })));
const Methodology = lazyWithLocale(() => import('./pages/Methodology').then(m => ({ default: m.Methodology })));
const NotFound = lazyWithLocale(() => import('./pages/NotFound').then(m => ({ default: m.NotFound })));
const Donate = lazyWithLocale(() => import('./pages/Donate').then(m => ({ default: m.Donate })));

const PageLoader = () => (
  <div className="flex min-h-[100dvh] w-full items-center justify-center">
    <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-t-2 border-blue-600"></div>
  </div>
);

function LanguageWrapper() {
  const { lang } = useParams();
  const { i18n } = useTranslation();
  const location = useLocation();

  const isLegacyEnPrefix =
    location.pathname === '/en' || location.pathname.startsWith('/en/');

  const supportedLangs: SupportedLang[] = ['en', 'ko', 'ja'];
  const isInvalidLangSegment =
    !isLegacyEnPrefix && Boolean(lang && !supportedLangs.includes(lang as SupportedLang));
  const targetLang: SupportedLang =
    !isLegacyEnPrefix && lang && supportedLangs.includes(lang as SupportedLang)
      ? (lang as SupportedLang)
      : 'en';

  const pathParts = location.pathname.split('/').filter(Boolean);
  const hasLangPrefix = pathParts.length > 0 && supportedLangs.includes(pathParts[0] as SupportedLang);
  const basePath = hasLangPrefix ? pathParts.slice(1).join('/') : pathParts.join('/');
  const isHomeRoute = !isInvalidLangSegment && basePath === '';

  useLayoutEffect(() => {
    if (isLegacyEnPrefix) return;
    let cancelled = false;
    const syncLanguage = async () => {
      await ensureCoreLocale(targetLang);
      if (!isHomeRoute) {
        await ensureFullLocale(targetLang);
      }
      if (!cancelled && i18n.language !== targetLang) {
        await i18n.changeLanguage(targetLang);
      }
    };
    void syncLanguage();
    if (typeof document !== 'undefined') {
      document.documentElement.lang = targetLang;
    }
    return () => {
      cancelled = true;
    };
  }, [i18n, targetLang, isHomeRoute, isLegacyEnPrefix]);

  if (isLegacyEnPrefix) {
    const stripped = location.pathname.replace(/^\/en(?=\/|$)/, '') || '/';
    return <Navigate to={stripped.endsWith('/') ? stripped : `${stripped}/`} replace />;
  }

  return <Layout forceNotFound={isInvalidLangSegment} />;
}


function AnalyticsTracker() {
  const location = useLocation();

  useEffect(() => {
    if (getConsentStatus() !== 'accepted') return;
    if (typeof window.requestIdleCallback === 'function') {
      const id = window.requestIdleCallback(() => loadConsentedThirdPartyScripts(), { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = globalThis.setTimeout(() => loadConsentedThirdPartyScripts(), 200);
    return () => globalThis.clearTimeout(timer);
  }, []);

  useEffect(() => {
    trackConsentedPageView(location.pathname);
  }, [location.pathname, location.search]);

  return null;
}

function PrerenderEvent() {
  useEffect(() => {
    // Small delay to ensure everything is rendered and i18n is applied
    const timer = setTimeout(() => {
      document.dispatchEvent(new Event('render-event'));
    }, 1000);
    return () => clearTimeout(timer);
  }, []);
  return null;
}

const TOOL_COMPONENTS: Record<CanonicalToolId, ComponentType<any>> = {
  'json-formatter': JsonFormatter,
  'base64-converter': Base64Converter,
  'url-encoder': UrlEncoder,
  'jwt-decoder': JwtDecoder,
  'uuid-generator': UuidGenerator,
  'unix-timestamp': UnixTimestampConverter,
  'regex-tester': RegexTester,
  'diff-checker': DiffChecker,
  'password-generator': PasswordGenerator,
  'hash-generator': HashGenerator,
  'text-analyzer': TextAnalyzer,
  'markdown-editor': MarkdownEditor,
  'color-converter': ColorConverter,
  'qr-code': QrCodeGenerator,
  'image-compressor': ImageCompressor,
  'function-calling-builder': FunctionCallingBuilder,
  'json-schema-generator': JsonSchemaGenerator,
  'json-to-ts': JsonToTsConverter,
  'token-counter': TokenCounter,
  'llm-optimizer': LlmOptimizer,
  'prompt-wrapper': PromptWrapper,
  'chunking-simulator': ChunkingSimulator,
  'system-prompt': SystemPromptGenerator,
  'prompt-variable-injector': PromptVariableInjector,
  'prompt-token-splitter': PromptTokenSplitter,
  'llm-parameter-playground': LlmParameterPlayground,
  'xml-guardrail-generator': XmlGuardrailGenerator,
  'few-shot-builder': FewShotBuilder,
};

function renderLocaleChildRoutes(scopeKey: string) {
  return (
    <>
      <Route
        key={`${scopeKey}-index`}
        index
        element={
          <Suspense fallback={<PageLoader />}>
            <Home />
          </Suspense>
        }
      />
      {CANONICAL_TOOLS.map(({ id }) => {
        const ToolComponent = TOOL_COMPONENTS[id];
        return (
          <Route
            key={`${scopeKey}-${id}`}
            path={id}
            element={
              <Suspense fallback={<PageLoader />}>
                <ToolComponent />
              </Suspense>
            }
          />
        );
      })}
      <Route
        key={`${scopeKey}-blog`}
        path="blog"
        element={
          <Suspense fallback={<PageLoader />}>
            <Blog />
          </Suspense>
        }
      />
      <Route
        key={`${scopeKey}-blog-id`}
        path="blog/:id"
        element={
          <Suspense fallback={<PageLoader />}>
            <BlogPost />
          </Suspense>
        }
      />
      <Route
        key={`${scopeKey}-privacy`}
        path="privacy"
        element={
          <Suspense fallback={<PageLoader />}>
            <PrivacyPolicy />
          </Suspense>
        }
      />
      <Route
        key={`${scopeKey}-terms`}
        path="terms"
        element={
          <Suspense fallback={<PageLoader />}>
            <TermsOfService />
          </Suspense>
        }
      />
      <Route
        key={`${scopeKey}-contact`}
        path="contact"
        element={
          <Suspense fallback={<PageLoader />}>
            <Contact />
          </Suspense>
        }
      />
      <Route
        key={`${scopeKey}-about`}
        path="about"
        element={
          <Suspense fallback={<PageLoader />}>
            <AboutUs />
          </Suspense>
        }
      />
      <Route
        key={`${scopeKey}-changelog`}
        path="changelog"
        element={
          <Suspense fallback={<PageLoader />}>
            <Changelog />
          </Suspense>
        }
      />
      <Route
        key={`${scopeKey}-editorial-policy`}
        path="editorial-policy"
        element={
          <Suspense fallback={<PageLoader />}>
            <EditorialPolicy />
          </Suspense>
        }
      />
      <Route
        key={`${scopeKey}-methodology`}
        path="methodology"
        element={
          <Suspense fallback={<PageLoader />}>
            <Methodology />
          </Suspense>
        }
      />
      <Route
        key={`${scopeKey}-donate`}
        path="donate"
        element={
          <Suspense fallback={<PageLoader />}>
            <Donate />
          </Suspense>
        }
      />
      <Route
        key={`${scopeKey}-notfound`}
        path="*"
        element={
          <Suspense fallback={<PageLoader />}>
            <NotFound />
          </Suspense>
        }
      />
    </>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <ThemeProvider defaultTheme="light" storageKey="devtoolz-theme">
        <BrowserRouter>
          <ShortcutProvider>
            <AnalyticsTracker />
            <PrerenderEvent />
            <Routes>
              <Route path="/:lang" element={<LanguageWrapper />}>
                {renderLocaleChildRoutes('lang')}
              </Route>
              <Route path="/" element={<LanguageWrapper />}>
                {renderLocaleChildRoutes('root')}
              </Route>
            </Routes>
          </ShortcutProvider>
        </BrowserRouter>
      </ThemeProvider>
    </HelmetProvider>
  );
}
