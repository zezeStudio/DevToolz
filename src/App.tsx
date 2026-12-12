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

import { Home } from './pages/Home';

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
const NotFound = lazyWithLocale(() => import('./pages/NotFound').then(m => ({ default: m.NotFound })));
const Donate = lazyWithLocale(() => import('./pages/Donate').then(m => ({ default: m.Donate })));

const PageLoader = () => (
  <div className="flex h-[60vh] w-full items-center justify-center">
    <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-t-2 border-blue-600"></div>
  </div>
);

function LanguageWrapper() {
  const { lang = 'en' } = useParams();
  const { i18n } = useTranslation();
  const location = useLocation();

  if (location.pathname === '/en' || location.pathname.startsWith('/en/')) {
    const stripped = location.pathname.replace(/^\/en(?=\/|$)/, '') || '/';
    return <Navigate to={stripped.endsWith('/') ? stripped : `${stripped}/`} replace />;
  }

  const supportedLangs: SupportedLang[] = ['en', 'ko', 'ja'];
  const targetLang: SupportedLang = supportedLangs.includes(lang as SupportedLang) ? (lang as SupportedLang) : 'en';

  const pathParts = location.pathname.split('/').filter(Boolean);
  const hasLangPrefix = pathParts.length > 0 && supportedLangs.includes(pathParts[0] as SupportedLang);
  const basePath = hasLangPrefix ? pathParts.slice(1).join('/') : pathParts.join('/');
  const isHomeRoute = basePath === '';

  useLayoutEffect(() => {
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
  }, [i18n, targetLang, isHomeRoute]);

  return <Layout />;
}


function AnalyticsTracker() {
  const location = useLocation();

  useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).wcs && (window as any).wcs_do) {
      (window as any).wcs_do();
    }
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
              <Route index element={<Home />} />
              <Route path="json-formatter" element={
                <Suspense fallback={<PageLoader />}>
                  <JsonFormatter />
                </Suspense>
              } />
              <Route path="password-generator" element={
                <Suspense fallback={<PageLoader />}>
                  <PasswordGenerator />
                </Suspense>
              } />
              <Route path="text-analyzer" element={
                <Suspense fallback={<PageLoader />}>
                  <TextAnalyzer />
                </Suspense>
              } />
              <Route path="base64-converter" element={
                <Suspense fallback={<PageLoader />}>
                  <Base64Converter />
                </Suspense>
              } />
              <Route path="url-encoder" element={
                <Suspense fallback={<PageLoader />}>
                  <UrlEncoder />
                </Suspense>
              } />
              <Route path="jwt-decoder" element={
                <Suspense fallback={<PageLoader />}>
                  <JwtDecoder />
                </Suspense>
              } />
              <Route path="color-converter" element={
                <Suspense fallback={<PageLoader />}>
                  <ColorConverter />
                </Suspense>
              } />
              <Route path="markdown-editor" element={
                <Suspense fallback={<PageLoader />}>
                  <MarkdownEditor />
                </Suspense>
              } />
              <Route path="uuid-generator" element={
                <Suspense fallback={<PageLoader />}>
                  <UuidGenerator />
                </Suspense>
              } />
              <Route path="hash-generator" element={
                <Suspense fallback={<PageLoader />}>
                  <HashGenerator />
                </Suspense>
              } />
              <Route path="unix-timestamp" element={
                <Suspense fallback={<PageLoader />}>
                  <UnixTimestampConverter />
                </Suspense>
              } />
              <Route path="qr-code" element={
                <Suspense fallback={<PageLoader />}>
                  <QrCodeGenerator />
                </Suspense>
              } />
              <Route path="regex-tester" element={
                <Suspense fallback={<PageLoader />}>
                  <RegexTester />
                </Suspense>
              } />
              <Route path="diff-checker" element={
                <Suspense fallback={<PageLoader />}>
                  <DiffChecker />
                </Suspense>
              } />
              <Route path="image-compressor" element={
                <Suspense fallback={<PageLoader />}>
                  <ImageCompressor />
                </Suspense>
              } />
              <Route path="json-schema-generator" element={<Suspense fallback={<PageLoader />}><JsonSchemaGenerator /></Suspense>} />
              <Route path="function-calling-builder" element={<Suspense fallback={<PageLoader />}><FunctionCallingBuilder /></Suspense>} />
              <Route path="json-to-ts" element={
                <Suspense fallback={<PageLoader />}>
                  <JsonToTsConverter />
                </Suspense>
              } />
              <Route path="token-counter" element={
                <Suspense fallback={<PageLoader />}>
                  <TokenCounter />
                </Suspense>
              } />
              <Route path="llm-optimizer" element={
                <Suspense fallback={<PageLoader />}>
                  <LlmOptimizer />
                </Suspense>
              } />
              <Route path="prompt-wrapper" element={
                <Suspense fallback={<PageLoader />}>
                  <PromptWrapper />
                </Suspense>
              } />
              <Route path="chunking-simulator" element={
                <Suspense fallback={<PageLoader />}>
                  <ChunkingSimulator />
                </Suspense>
              } />
              <Route path="system-prompt" element={
                <Suspense fallback={<PageLoader />}>
                  <SystemPromptGenerator />
                </Suspense>
              } />
              <Route path="prompt-variable-injector" element={
                <Suspense fallback={<PageLoader />}>
                  <PromptVariableInjector />
                </Suspense>
              } />
              <Route path="llm-parameter-playground" element={
                <Suspense fallback={<PageLoader />}>
                  <LlmParameterPlayground />
                </Suspense>
              } />
              <Route path="xml-guardrail-generator" element={
                <Suspense fallback={<PageLoader />}>
                  <XmlGuardrailGenerator />
                </Suspense>
              } />
              <Route path="few-shot-builder" element={
                <Suspense fallback={<PageLoader />}>
                  <FewShotBuilder />
                </Suspense>
              } />
              <Route path="prompt-token-splitter" element={
                <Suspense fallback={<PageLoader />}>
                  <PromptTokenSplitter />
                </Suspense>
              } />
              <Route path="blog" element={
                <Suspense fallback={<PageLoader />}>
                  <Blog />
                </Suspense>
              } />
              <Route path="blog/:id" element={
                <Suspense fallback={<PageLoader />}>
                  <BlogPost />
                </Suspense>
              } />
              <Route path="privacy" element={
                <Suspense fallback={<PageLoader />}>
                  <PrivacyPolicy />
                </Suspense>
              } />
              <Route path="terms" element={
                <Suspense fallback={<PageLoader />}>
                  <TermsOfService />
                </Suspense>
              } />
              <Route path="contact" element={
                <Suspense fallback={<PageLoader />}>
                  <Contact />
                </Suspense>
              } />
              <Route path="about" element={
                <Suspense fallback={<PageLoader />}>
                  <AboutUs />
                </Suspense>
              } />
              <Route path="changelog" element={
                <Suspense fallback={<PageLoader />}>
                  <Changelog />
                </Suspense>
              } />
              <Route path="donate" element={
                <Suspense fallback={<PageLoader />}>
                  <Donate />
                </Suspense>
              } />
              <Route path="*" element={
                <Suspense fallback={<PageLoader />}>
                  <NotFound />
                </Suspense>
              } />
            </Route>
            <Route path="/" element={<LanguageWrapper />}>
              <Route index element={<Home />} />
              <Route path="json-formatter" element={
                <Suspense fallback={<PageLoader />}>
                  <JsonFormatter />
                </Suspense>
              } />
              <Route path="password-generator" element={
                <Suspense fallback={<PageLoader />}>
                  <PasswordGenerator />
                </Suspense>
              } />
              <Route path="text-analyzer" element={
                <Suspense fallback={<PageLoader />}>
                  <TextAnalyzer />
                </Suspense>
              } />
              <Route path="base64-converter" element={
                <Suspense fallback={<PageLoader />}>
                  <Base64Converter />
                </Suspense>
              } />
              <Route path="url-encoder" element={
                <Suspense fallback={<PageLoader />}>
                  <UrlEncoder />
                </Suspense>
              } />
              <Route path="jwt-decoder" element={
                <Suspense fallback={<PageLoader />}>
                  <JwtDecoder />
                </Suspense>
              } />
              <Route path="color-converter" element={
                <Suspense fallback={<PageLoader />}>
                  <ColorConverter />
                </Suspense>
              } />
              <Route path="markdown-editor" element={
                <Suspense fallback={<PageLoader />}>
                  <MarkdownEditor />
                </Suspense>
              } />
              <Route path="uuid-generator" element={
                <Suspense fallback={<PageLoader />}>
                  <UuidGenerator />
                </Suspense>
              } />
              <Route path="hash-generator" element={
                <Suspense fallback={<PageLoader />}>
                  <HashGenerator />
                </Suspense>
              } />
              <Route path="unix-timestamp" element={
                <Suspense fallback={<PageLoader />}>
                  <UnixTimestampConverter />
                </Suspense>
              } />
              <Route path="qr-code" element={
                <Suspense fallback={<PageLoader />}>
                  <QrCodeGenerator />
                </Suspense>
              } />
              <Route path="regex-tester" element={
                <Suspense fallback={<PageLoader />}>
                  <RegexTester />
                </Suspense>
              } />
              <Route path="diff-checker" element={
                <Suspense fallback={<PageLoader />}>
                  <DiffChecker />
                </Suspense>
              } />
              <Route path="image-compressor" element={
                <Suspense fallback={<PageLoader />}>
                  <ImageCompressor />
                </Suspense>
              } />
              <Route path="json-schema-generator" element={<Suspense fallback={<PageLoader />}><JsonSchemaGenerator /></Suspense>} />
              <Route path="function-calling-builder" element={<Suspense fallback={<PageLoader />}><FunctionCallingBuilder /></Suspense>} />
              <Route path="json-to-ts" element={
                <Suspense fallback={<PageLoader />}>
                  <JsonToTsConverter />
                </Suspense>
              } />
              <Route path="token-counter" element={
                <Suspense fallback={<PageLoader />}>
                  <TokenCounter />
                </Suspense>
              } />
              <Route path="llm-optimizer" element={
                <Suspense fallback={<PageLoader />}>
                  <LlmOptimizer />
                </Suspense>
              } />
              <Route path="prompt-wrapper" element={
                <Suspense fallback={<PageLoader />}>
                  <PromptWrapper />
                </Suspense>
              } />
              <Route path="chunking-simulator" element={
                <Suspense fallback={<PageLoader />}>
                  <ChunkingSimulator />
                </Suspense>
              } />
              <Route path="system-prompt" element={
                <Suspense fallback={<PageLoader />}>
                  <SystemPromptGenerator />
                </Suspense>
              } />
              <Route path="prompt-variable-injector" element={
                <Suspense fallback={<PageLoader />}>
                  <PromptVariableInjector />
                </Suspense>
              } />
              <Route path="llm-parameter-playground" element={
                <Suspense fallback={<PageLoader />}>
                  <LlmParameterPlayground />
                </Suspense>
              } />
              <Route path="xml-guardrail-generator" element={
                <Suspense fallback={<PageLoader />}>
                  <XmlGuardrailGenerator />
                </Suspense>
              } />
              <Route path="few-shot-builder" element={
                <Suspense fallback={<PageLoader />}>
                  <FewShotBuilder />
                </Suspense>
              } />
              <Route path="prompt-token-splitter" element={
                <Suspense fallback={<PageLoader />}>
                  <PromptTokenSplitter />
                </Suspense>
              } />
              <Route path="blog" element={
                <Suspense fallback={<PageLoader />}>
                  <Blog />
                </Suspense>
              } />
              <Route path="blog/:id" element={
                <Suspense fallback={<PageLoader />}>
                  <BlogPost />
                </Suspense>
              } />
              <Route path="privacy" element={
                <Suspense fallback={<PageLoader />}>
                  <PrivacyPolicy />
                </Suspense>
              } />
              <Route path="terms" element={
                <Suspense fallback={<PageLoader />}>
                  <TermsOfService />
                </Suspense>
              } />
              <Route path="contact" element={
                <Suspense fallback={<PageLoader />}>
                  <Contact />
                </Suspense>
              } />
              <Route path="about" element={
                <Suspense fallback={<PageLoader />}>
                  <AboutUs />
                </Suspense>
              } />
              <Route path="changelog" element={
                <Suspense fallback={<PageLoader />}>
                  <Changelog />
                </Suspense>
              } />
              <Route path="donate" element={
                <Suspense fallback={<PageLoader />}>
                  <Donate />
                </Suspense>
              } />
              <Route path="*" element={
                <Suspense fallback={<PageLoader />}>
                  <NotFound />
                </Suspense>
              } />
            </Route>
                      </Routes>
          </ShortcutProvider>
        </BrowserRouter>
      </ThemeProvider>
    </HelmetProvider>
  );
}
