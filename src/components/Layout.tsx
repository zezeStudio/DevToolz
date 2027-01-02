import React, { lazy, Suspense } from 'react';
import { Outlet, Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { Code2, Key, Type, Home, Menu, X, Globe, Binary, Link as LinkIcon, FileJson, Palette, FileText, Fingerprint, Hash, Clock, QrCode, Search, Sun, Moon, FileDiff, Image as ImageIcon, Bot, Braces, Layers, Terminal, BookOpen, Heart, Keyboard } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '../lib/utils';
import { useTheme } from './ThemeProvider';
import { Breadcrumbs } from './Breadcrumbs';
import { GlobalSearch } from './GlobalSearch';
import { useShortcuts } from './ShortcutProvider';
import { useRouteToolUsageTracker } from '../hooks/useToolUsage';
import { getConsentStatus, OPEN_COOKIE_SETTINGS_EVENT, openCookiePreferences } from '../lib/consent';

const CookieConsent = lazy(() =>
  import('./CookieConsent').then((m) => ({ default: m.CookieConsent }))
);
const KeyboardShortcutsModal = lazy(() =>
  import('./KeyboardShortcutsModal').then((m) => ({ default: m.KeyboardShortcutsModal }))
);
const NotFound = lazy(() =>
  import('../pages/NotFound').then((m) => ({ default: m.NotFound }))
);

interface LayoutProps {
  forceNotFound?: boolean;
}

export function Layout({ forceNotFound = false }: LayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);
  const [shouldRenderCookieBanner, setShouldRenderCookieBanner] = React.useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { lang } = useParams();
  const { t } = useTranslation();
  const { theme, setTheme } = useTheme();
  const { toggleHelp, isHelpOpen } = useShortcuts();

  useRouteToolUsageTracker();

  React.useEffect(() => {
    const handleOpenSettings = () => {
      setShouldRenderCookieBanner(true);
    };
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpenSettings);

    let timer: number | undefined;
    if (getConsentStatus() === null) {
      timer = window.setTimeout(() => setShouldRenderCookieBanner(true), 250);
    }

    return () => {
      window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpenSettings);
      if (timer !== undefined) window.clearTimeout(timer);
    };
  }, []);

  const currentLang = lang === 'ko' || lang === 'ja' ? lang : 'en';
  const basePath = currentLang === 'en' ? '' : `/${currentLang}`;
  const homePath = basePath ? `${basePath}/` : '/';

  const navGroups = [
    {
      group: t('home.category.home') || 'Home',
      items: [
        { name: t('nav.home'), path: homePath, icon: Home }
      ]
    },
    {
      group: t('home.category.ai') || 'AI Tools',
      items: [
        { name: t('nav.functionBuilder') || 'Function Payload Builder', path: `${basePath}/function-calling-builder/`, icon: Bot },
        { name: t('nav.jsonSchema') || 'JSON Schema Generator', path: `${basePath}/json-schema-generator/`, icon: Bot },
        { name: t('nav.jsonTs') || 'JSON to TS', path: `${basePath}/json-to-ts/`, icon: Bot },
        { name: t('nav.tokenCounter') || 'Token Counter', path: `${basePath}/token-counter/`, icon: Terminal },
        { name: t('nav.llmOptimizer'), path: `${basePath}/llm-optimizer/`, icon: Bot },
        { name: t('nav.promptWrapper'), path: `${basePath}/prompt-wrapper/`, icon: Braces },
        { name: t('nav.chunkingSimulator'), path: `${basePath}/chunking-simulator/`, icon: Layers },
        { name: t('nav.systemPrompt'), path: `${basePath}/system-prompt/`, icon: Terminal },
        { name: t('nav.promptInjector') || 'Prompt Injector', path: `${basePath}/prompt-variable-injector/`, icon: Terminal },
        { name: t('nav.promptSplitter') || 'Prompt Splitter', path: `${basePath}/prompt-token-splitter/`, icon: Layers },
        { name: t('nav.llmPlayground') || 'LLM Playground', path: `${basePath}/llm-parameter-playground/`, icon: Terminal },
        { name: t('nav.xmlGuardrail') || 'XML Guardrail', path: `${basePath}/xml-guardrail-generator/`, icon: Terminal },
        { name: t('nav.fewShotBuilder') || 'Few-Shot Builder', path: `${basePath}/few-shot-builder/`, icon: Terminal },
      ]
    },
    {
      group: t('home.category.developer') || 'Developer Tools',
      items: [
        { name: t('nav.json'), path: `${basePath}/json-formatter/`, icon: Code2 },
        { name: t('nav.base64'), path: `${basePath}/base64-converter/`, icon: Binary },
        { name: t('nav.url'), path: `${basePath}/url-encoder/`, icon: LinkIcon },
        { name: t('nav.jwt'), path: `${basePath}/jwt-decoder/`, icon: FileJson },
        { name: t('nav.uuid'), path: `${basePath}/uuid-generator/`, icon: Fingerprint },
        { name: t('nav.unix'), path: `${basePath}/unix-timestamp/`, icon: Clock },
        { name: t('nav.regex'), path: `${basePath}/regex-tester/`, icon: Search },
        { name: t('nav.diff'), path: `${basePath}/diff-checker/`, icon: FileDiff },
      ]
    },
    {
      group: t('home.category.text') || 'Text & Formatting',
      items: [
        { name: t('nav.text'), path: `${basePath}/text-analyzer/`, icon: Type },
        { name: t('nav.markdown'), path: `${basePath}/markdown-editor/`, icon: FileText },
      ]
    },
    {
      group: currentLang === 'ko' ? '기술 문서 · 가이드' : currentLang === 'ja' ? '技術記事・ガイド' : 'Article & Guide',
      items: [
        { name: t('footer.blog') || 'Tech Blog', path: `${basePath}/blog/`, icon: BookOpen }
      ]
    },
    {
      group: t('home.category.design') || 'Design & Security',
      items: [
        { name: t('nav.color'), path: `${basePath}/color-converter/`, icon: Palette },
        { name: t('nav.qr'), path: `${basePath}/qr-code/`, icon: QrCode },
        { name: t('nav.imageCompressor'), path: `${basePath}/image-compressor/`, icon: ImageIcon },
        { name: t('nav.password'), path: `${basePath}/password-generator/`, icon: Key },
        { name: t('nav.hash'), path: `${basePath}/hash-generator/`, icon: Hash },
      ]
    }
  ];

  const handleLanguageChange = (newLang: string) => {
    const currentPath = location.pathname;
    const pathSegments = currentPath.split('/').filter(Boolean);

    if (pathSegments.length > 0 && ['en', 'ko', 'ja'].includes(pathSegments[0])) {
      pathSegments.shift();
    }

    if (newLang !== 'en') {
      pathSegments.unshift(newLang);
    }

    navigate(pathSegments.length === 0 ? '/' : `/${pathSegments.join('/')}/`);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col font-sans text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* Header */}
      <header className="bg-white/90 dark:bg-slate-800/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 shadow-[0_1px_3px_rgba(0,0,0,0.02)] dark:shadow-none sticky top-0 z-30 transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 gap-2 sm:gap-4">
            <div className="flex items-center gap-3 sm:gap-6 flex-1 min-w-0">
              <Link to={homePath} className="flex items-center shrink-0">
                <Globe className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                <span className="ml-2 text-xl font-bold text-slate-900 dark:text-white tracking-tight">DevToolz</span>
              </Link>

              {/* Global Tool Search */}
              <GlobalSearch />
            </div>

            <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
              <span className="text-sm text-slate-500 dark:text-slate-400 hidden xl:inline-block mr-2">{t('header.subtitle')}</span>
              
              <Link
                to={`${basePath}/donate/`}
                className="min-w-[40px] min-h-[40px] p-2 rounded-md text-pink-500 dark:text-pink-400 hover:bg-pink-50 dark:hover:bg-pink-900/20 focus:outline-none transition-colors inline-flex items-center justify-center gap-1.5 font-medium"
                aria-label={t('footer.donate') || 'Donate'}
              >
                <Heart className="h-5 w-5" />
                <span className="text-sm hidden sm:inline-block">{t('footer.donate') || 'Donate'}</span>
              </Link>

              <button
                type="button"
                onClick={toggleHelp}
                className="hidden sm:inline-flex p-2 rounded-md text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 transition-colors"
                aria-label={t('shortcuts.title') || 'Keyboard Shortcuts'}
                title={`${t('shortcuts.title') || 'Keyboard Shortcuts'} (?)`}
              >
                <Keyboard className="h-5 w-5" />
              </button>

              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="min-w-[40px] min-h-[40px] p-2 rounded-md text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 focus:outline-none transition-colors inline-flex items-center justify-center"
                aria-label={
                  currentLang === 'ko'
                    ? (theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환')
                    : currentLang === 'ja'
                      ? (theme === 'dark' ? 'ライトモードに切替' : 'ダークモードに切替')
                      : (theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode')
                }
              >
                {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>

              <select
                value={currentLang}
                onChange={(e) => handleLanguageChange(e.target.value)}
                aria-label={currentLang === 'ko' ? '언어 선택' : currentLang === 'ja' ? '言語切り替え' : 'Select language'}
                className="text-sm border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 rounded-md shadow-sm focus:ring-emerald-500 focus:border-emerald-500 py-1 pl-2 pr-6 transition-colors"
              >
                <option value="en">English</option>
                <option value="ko">한국어</option>
                <option value="ja">日本語</option>
              </select>

              <button
                type="button"
                aria-label={
                  currentLang === 'ko'
                    ? (isSidebarOpen ? '메뉴 닫기' : '메뉴 열기')
                    : currentLang === 'ja'
                      ? (isSidebarOpen ? 'メニューを閉じる' : 'メニューを開く')
                      : (isSidebarOpen ? 'Close navigation menu' : 'Open navigation menu')
                }
                aria-expanded={isSidebarOpen}
                className="md:hidden ml-1 min-w-[40px] min-h-[40px] p-2 rounded-md text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 focus:outline-none inline-flex items-center justify-center"
                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              >
                {isSidebarOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 flex max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Sidebar Navigation */}
        <aside
          className={cn(
            "fixed top-16 left-0 z-20 w-64 h-[calc(100vh-4rem)] bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-800 transform transition-transform duration-200 ease-in-out md:relative md:top-0 md:h-fit md:min-h-[calc(100vh-4rem)] md:rounded-xl md:shadow-sm md:border md:mr-6 flex flex-col",
            isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
          )}
        >
          <nav className="flex-1 px-4 py-4 space-y-6 overflow-y-auto md:overflow-y-visible">
            {navGroups.map((group) => (
              <div key={group.group}>
                {group.group !== 'Home' && group.group !== t('home.category.home') && (
                  <h3 className="px-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">
                    {group.group}
                  </h3>
                )}
                <div className="space-y-1">
                  {group.items.map((item) => {
                    const normalizeRoute = (p: string) => p.replace(/\/+$/, '') || '/';
                    const isActive = normalizeRoute(location.pathname) === normalizeRoute(item.path);
                    return (
                      <Link
                        key={item.name}
                        to={item.path}
                        onClick={() => setIsSidebarOpen(false)}
                        className={cn(
                          "group flex items-center px-4 py-2.5 text-sm font-medium transition-all relative overflow-hidden",
                          isActive
                            ? "bg-emerald-50/80 dark:bg-emerald-500/[0.08] text-emerald-800 dark:text-emerald-400 font-bold border-l-[3px] border-emerald-500 dark:border-emerald-500/50 rounded-r-xl rounded-l-none shadow-[inset_1px_0_0_rgba(16,185,129,0.1)] dark:shadow-none"
                            : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white rounded-xl"
                        )}
                      >
                        <item.icon
                          className={cn(
                            "mr-3 flex-shrink-0 h-5 w-5 transition-colors",
                            isActive ? "text-emerald-600 dark:text-emerald-400" : "text-slate-400 dark:text-slate-400 group-hover:text-slate-500 dark:group-hover:text-slate-300"
                          )}
                        />
                        {item.name}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 min-w-0 flex flex-col min-h-[calc(100dvh-4rem)]">
          {/* Breadcrumb Navigation */}
          {!forceNotFound && <Breadcrumbs />}

          {/* Page Content */}
          <div className="flex-1 bg-white dark:bg-slate-800 rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-slate-200 dark:border-slate-800 p-4 sm:p-6 lg:p-8 transition-colors duration-200">
            {forceNotFound ? (
              <Suspense fallback={<div className="min-h-[100dvh]" />}>
                <NotFound />
              </Suspense>
            ) : (
              <Outlet />
            )}
          </div>

          {/* Bottom Ad Slot */}
          <div className="mt-6">
            {/* Removed bottom ad placeholder */}
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-800 mt-auto transition-colors duration-200">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-col space-y-2 text-center md:text-left">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              &copy; {new Date().getFullYear()} DevToolz. {t('footer.rights')}
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-400 max-w-xl">
              {t('footer.disclaimer')}
            </p>
          </div>
          <div className="flex flex-col items-center md:items-end space-y-4">
            <div className="flex flex-wrap justify-center md:justify-end gap-x-5 gap-y-2">
              <Link to={`${basePath}/blog/`} className="text-sm text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200">{t('footer.blog') || 'Blog'}</Link>
              <Link to={`${basePath}/methodology/`} className="text-sm text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200">
                {currentLang === 'ko' ? '기술 검증 방법' : currentLang === 'ja' ? '技術検証手法' : 'Methodology'}
              </Link>
              <Link to={`${basePath}/editorial-policy/`} className="text-sm text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200">
                {currentLang === 'ko' ? '편집·검수 정책' : currentLang === 'ja' ? '編集ポリシー' : 'Editorial Policy'}
              </Link>
              <Link to={`${basePath}/changelog/`} className="text-sm text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200">
                {currentLang === 'ko' ? '검수·업데이트' : currentLang === 'ja' ? '検証・更新履歴' : 'Changelog'}
              </Link>
              <Link to={`${basePath}/about/`} className="text-sm text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200">{t('footer.about')}</Link>
              <Link to={`${basePath}/donate/`} className="text-sm text-pink-500 dark:text-pink-400 hover:text-pink-600 dark:hover:text-pink-300 font-medium flex items-center gap-1">
                <Heart className="h-4 w-4" />
                {t('footer.donate') || 'Donate'}
              </Link>
              <Link to={`${basePath}/privacy/`} className="text-sm text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200">{t('footer.privacy')}</Link>
              <button
                type="button"
                data-testid="footer_cookie_settings_button"
                onClick={() => {
                  openCookiePreferences();
                  setShouldRenderCookieBanner(true);
                }}
                className="text-sm text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 underline-offset-4 hover:underline cursor-pointer"
              >
                {currentLang === 'ko' ? '쿠키 설정' : currentLang === 'ja' ? 'Cookie設定' : 'Cookie Settings'}
              </button>
              <Link to={`${basePath}/terms/`} className="text-sm text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200">{t('footer.terms')}</Link>
              <Link to={`${basePath}/contact/`} className="text-sm text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200">{t('footer.contact')}</Link>
            </div>
            {(() => {
              const cleanSubPath = location.pathname
                .replace(/^\/(en|ko|ja)(?=\/|$)/, '')
                .replace(/^\/+|\/+$/g, '');
              const enTo = cleanSubPath ? `/${cleanSubPath}/` : '/';
              const koTo = cleanSubPath ? `/ko/${cleanSubPath}/` : '/ko/';
              const jaTo = cleanSubPath ? `/ja/${cleanSubPath}/` : '/ja/';
              return (
                <div className="flex space-x-4 text-xs text-slate-400 dark:text-slate-400">
                  <Link to={enTo} className={cn("transition-colors", currentLang === 'en' ? "text-blue-600 dark:text-blue-400 font-bold" : "hover:text-blue-600 dark:hover:text-blue-400")}>English</Link>
                  <span>•</span>
                  <Link to={koTo} className={cn("transition-colors", currentLang === 'ko' ? "text-blue-600 dark:text-blue-400 font-bold" : "hover:text-blue-600 dark:hover:text-blue-400")}>한국어</Link>
                  <span>•</span>
                  <Link to={jaTo} className={cn("transition-colors", currentLang === 'ja' ? "text-blue-600 dark:text-blue-400 font-bold" : "hover:text-blue-600 dark:hover:text-blue-400")}>日本語</Link>
                </div>
              );
            })()}
          </div>
        </div>
      </footer>
      {shouldRenderCookieBanner && (
        <Suspense fallback={null}>
          <CookieConsent />
        </Suspense>
      )}
      {isHelpOpen && (
        <Suspense fallback={null}>
          <KeyboardShortcutsModal />
        </Suspense>
      )}
    </div>
  );
}
