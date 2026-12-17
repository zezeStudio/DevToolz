import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  ShieldCheck,
  CheckCircle2,
  Search,
  FlaskConical,
  ArrowRight,
  Bug,
  Layers,
  X,
} from 'lucide-react';
import { SEO } from '../components/SEO';
import type { CanonicalToolCategory } from '../data/siteRegistry';
import {
  METHODOLOGY_AUDIT_DATE,
  MethodologyLang,
  categoryProtocols,
  methodologyPageCopy,
  toolVerificationDossiers,
  verificationLayers,
} from '../data/toolMethodology';

type CategoryFilter = 'all' | CanonicalToolCategory;

export function Methodology() {
  const { i18n } = useTranslation();
  const { lang } = useParams();
  const currentLang: MethodologyLang = lang === 'ko' || lang === 'ja' ? lang : 'en';
  const langPrefix = currentLang === 'en' ? '' : `/${currentLang}`;
  const copy = methodologyPageCopy[currentLang];

  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (i18n.language !== currentLang) {
      i18n.changeLanguage(currentLang);
    }
  }, [currentLang, i18n]);

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return toolVerificationDossiers.filter((entry) => {
      if (categoryFilter !== 'all' && entry.category !== categoryFilter) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        entry.id,
        entry.name[currentLang],
        entry.standardSpec,
        entry.verificationMethod[currentLang],
        entry.testVector,
        entry.networkBoundary[currentLang],
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [categoryFilter, query, currentLang]);

  return (
    <>
      <SEO
        title={copy.pageTitle}
        description={copy.metaDescription}
        url={`${langPrefix}/methodology`}
        pageType="WebPage"
        dateModified={METHODOLOGY_AUDIT_DATE}
      />

      <div className="max-w-5xl mx-auto py-8 px-4 sm:px-6 space-y-12">
        {/* Header & Verification Metrics */}
        <header className="space-y-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              <FlaskConical className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{copy.eyebrow}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white leading-tight [text-wrap:balance]">
              {copy.heading}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
              {copy.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-y border-slate-200 dark:border-slate-700/80 py-5">
            <div>
              <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                {toolVerificationDossiers.length}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {copy.metrics.tools}
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                {categoryProtocols.length}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {copy.metrics.disciplines}
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
                0 KB
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {copy.metrics.payload}
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white">
                {METHODOLOGY_AUDIT_DATE}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {copy.metrics.auditDate}
              </div>
            </div>
          </div>
        </header>

        {/* 1. Four-Layer Verification Pipeline */}
        <section aria-labelledby="layers-heading" className="space-y-5">
          <div>
            <h2 id="layers-heading" className="text-2xl font-bold text-slate-900 dark:text-white">
              {copy.layersTitle}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
              {copy.layersSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {verificationLayers.map((layer) => (
              <article
                key={layer.id}
                className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-6 flex flex-col min-w-0"
              >
                <div className="text-xs font-mono font-bold tabular-nums text-emerald-700 dark:text-emerald-400 mb-1.5">
                  {layer.index}.
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 leading-snug">
                  {layer.title[currentLang]}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  {layer.summary[currentLang]}
                </p>
                <ul className="space-y-2 mt-auto pt-3 border-t border-slate-100 dark:border-slate-700/60">
                  {layer.checks[currentLang].map((check) => (
                    <li
                      key={check}
                      className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="min-w-0 break-words">{check}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* 2. Category Protocols */}
        <section aria-labelledby="protocols-heading" className="space-y-5">
          <div>
            <h2 id="protocols-heading" className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" aria-hidden="true" />
              <span>{copy.protocolsTitle}</span>
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
              {copy.protocolsSubtitle}
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl divide-y divide-slate-200 dark:divide-slate-700/80">
            {categoryProtocols.map((proto) => (
              <article key={proto.category} className="p-5 sm:p-6 space-y-3 min-w-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {proto.title[currentLang]}
                  </h3>
                  <span className="text-xs font-mono text-blue-600 dark:text-blue-400 break-words">
                    {proto.standards}
                  </span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {proto.protocolSummary[currentLang]}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1 text-xs">
                  <div className="bg-slate-50 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-700/80 rounded-xl p-3 min-w-0">
                    <div className="font-semibold text-slate-800 dark:text-slate-200 mb-1">
                      {copy.apisLabel}
                    </div>
                    <div className="font-mono text-slate-600 dark:text-slate-300 break-words">
                      {proto.runtimeApis}
                    </div>
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-700/80 rounded-xl p-3 min-w-0">
                    <div className="font-semibold text-slate-800 dark:text-slate-200 mb-1">
                      {copy.edgeCasesLabel}
                    </div>
                    <div className="text-slate-600 dark:text-slate-300 leading-relaxed break-words">
                      {proto.edgeCasesChecked[currentLang]}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 3. Filterable 28-Tool Verification Matrix */}
        <section aria-labelledby="dossier-heading" className="space-y-5">
          <div>
            <h2 id="dossier-heading" className="text-2xl font-bold text-slate-900 dark:text-white">
              {copy.dossierTitle}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
              {copy.dossierSubtitle}
            </p>
          </div>

          <div className="space-y-3">
            <div className="relative">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={copy.searchPlaceholder}
                aria-label={copy.searchPlaceholder}
                data-testid="methodology-search-input"
                className="w-full pl-10 pr-20 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex items-center gap-1 px-2 py-1 text-xs font-medium text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{copy.clearSearchLabel}</span>
                </button>
              )}
            </div>

            <div
              role="tablist"
              aria-label={copy.dossierTitle}
              className="flex flex-wrap gap-2"
            >
              {(['all', 'developer', 'security', 'text', 'design', 'ai'] as CategoryFilter[]).map(
                (cat) => {
                  const selected = categoryFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      data-testid={`methodology-tab-${cat}`}
                      onClick={() => setCategoryFilter(cat)}
                      className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap ${
                        selected
                          ? 'bg-slate-900 text-white dark:bg-emerald-600 dark:text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                      }`}
                    >
                      {copy.categories[cat]}
                    </button>
                  );
                }
              )}
            </div>
          </div>

          {filteredTools.length === 0 ? (
            <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              {copy.noResults}
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl divide-y divide-slate-200 dark:divide-slate-700/80">
              {filteredTools.map((entry) => (
                <article
                  key={entry.id}
                  data-testid={`methodology-row-${entry.id}`}
                  className="p-5 sm:p-6 flex flex-col lg:flex-row lg:items-start gap-4 lg:gap-6 min-w-0"
                >
                  <div className="lg:w-64 shrink-0 space-y-1.5 min-w-0">
                    <Link
                      to={`${langPrefix}/${entry.id}/`}
                      className="text-base font-bold text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors block break-words"
                    >
                      {entry.name[currentLang]}
                    </Link>
                    <div className="text-xs font-mono text-blue-600 dark:text-blue-400 break-words">
                      {entry.standardSpec}
                    </div>
                    <div className="text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
                      {copy.verifiedLabel}: {entry.lastVerified}
                    </div>
                  </div>

                  <div className="flex-1 min-w-0 space-y-2.5 text-xs sm:text-sm">
                    <p className="text-slate-700 dark:text-slate-200 leading-relaxed break-words">
                      <span className="font-semibold text-slate-900 dark:text-white">
                        {copy.methodLabel}:{' '}
                      </span>
                      {entry.verificationMethod[currentLang]}
                    </p>
                    <div className="bg-slate-900 dark:bg-slate-950 text-emerald-300 rounded-xl px-3.5 py-2.5 text-xs font-mono overflow-x-auto">
                      <span className="text-slate-400 select-none mr-2">$</span>
                      <span>{entry.testVector}</span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 leading-relaxed flex items-start gap-1.5 break-words">
                      <ShieldCheck
                        className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="min-w-0">
                        <strong className="text-slate-800 dark:text-slate-200">
                          {copy.networkLabel}:{' '}
                        </strong>
                        {entry.networkBoundary[currentLang]}
                      </span>
                    </p>
                  </div>

                  <div className="lg:w-32 shrink-0 flex lg:flex-col items-start lg:items-end justify-between gap-2 text-xs font-semibold">
                    <Link
                      to={`${langPrefix}/${entry.id}/`}
                      className="text-emerald-700 dark:text-emerald-400 hover:underline whitespace-nowrap"
                    >
                      {copy.openToolLabel} →
                    </Link>
                    <Link
                      to={`${langPrefix}/contact/?tool=${entry.id}&topic=bug`}
                      className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:underline whitespace-nowrap"
                    >
                      <Bug className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{copy.reportEdgeCaseLabel}</span>
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Bottom Governance CTA */}
        <section
          aria-labelledby="methodology-cta-heading"
          className="bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="space-y-2 max-w-2xl">
            <h2 id="methodology-cta-heading" className="text-xl font-bold text-slate-900 dark:text-white">
              {copy.ctaTitle}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {copy.ctaDesc}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to={`${langPrefix}/contact/?topic=bug`}
              className="inline-flex items-center px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
            >
              <span>{copy.ctaContact}</span>
              <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
            </Link>
            <Link
              to={`${langPrefix}/changelog/`}
              className="inline-flex items-center px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-100 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            >
              <span>{copy.ctaChangelog}</span>
            </Link>
            <Link
              to={`${langPrefix}/editorial-policy/`}
              className="inline-flex items-center px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-100 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            >
              <span>{copy.ctaEditorial}</span>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
