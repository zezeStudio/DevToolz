import { lazy, Suspense, useEffect, useRef } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Search } from 'lucide-react';
import { cn } from '../lib/utils';
import { useShortcuts } from './ShortcutProvider';

const GlobalSearchModal = lazy(() =>
  import('./GlobalSearchModal').then((m) => ({ default: m.GlobalSearchModal }))
);

const preloadSearchModal = () => {
  void import('./GlobalSearchModal');
};

export function GlobalSearch() {
  const { isSearchOpen: isOpen, setIsSearchOpen: setIsOpen, isMac } = useShortcuts();
  const { lang } = useParams();
  const location = useLocation();
  const { t, i18n } = useTranslation();
  const prevPathRef = useRef(location.pathname);

  useEffect(() => {
    if (prevPathRef.current !== location.pathname) {
      prevPathRef.current = location.pathname;
      setIsOpen(false);
    }
  }, [location.pathname, setIsOpen]);

  const currentLang = (lang || i18n.language || 'en') as 'en' | 'ko' | 'ja';
  const effectiveLang: 'en' | 'ko' | 'ja' = ['en', 'ko', 'ja'].includes(currentLang) ? currentLang : 'en';

  return (
    <>
      <div className="flex items-center">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          onMouseEnter={preloadSearchModal}
          onFocus={preloadSearchModal}
          aria-keyshortcuts="Meta+k Control+k"
          className={cn(
            "hidden md:flex items-center justify-between w-56 lg:w-72 xl:w-80 h-9 px-3 text-xs font-normal",
            "bg-slate-100/80 hover:bg-slate-100 dark:bg-slate-800/90 dark:hover:bg-slate-800",
            "text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200",
            "border border-slate-200/90 dark:border-slate-700/80 hover:border-slate-300 dark:hover:border-slate-600",
            "rounded-lg shadow-[0_1px_2px_rgba(0,0,0,0.04)] dark:shadow-none transition-all duration-150 group"
          )}
          aria-label={t('search.placeholder') || 'Search tools...'}
        >
          <div className="flex items-center gap-2 truncate">
            <Search className="h-3.5 w-3.5 text-slate-400 group-hover:text-blue-500 transition-colors shrink-0" />
            <span className="truncate">
              {t('search.placeholder') || (effectiveLang === 'ko' ? '도구 검색...' : effectiveLang === 'ja' ? 'ツールを検索...' : 'Search tools...')}
            </span>
          </div>
          <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-medium tracking-tight text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-700/80 border border-slate-200 dark:border-slate-600 rounded shadow-xs shrink-0 ml-2">
            <span>{isMac ? '⌘' : 'Ctrl'}</span>
            <span>K</span>
          </kbd>
        </button>

        <button
          type="button"
          onClick={() => setIsOpen(true)}
          onMouseEnter={preloadSearchModal}
          className="md:hidden p-2 rounded-md text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 focus:outline-none transition-colors"
          aria-label="Search tools"
        >
          <Search className="h-5 w-5" />
        </button>
      </div>

      {isOpen && (
        <Suspense fallback={null}>
          <GlobalSearchModal />
        </Suspense>
      )}
    </>
  );
}
