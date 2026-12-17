import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  FileCheck2,
  CheckCircle2,
  BookOpen,
  ShieldCheck,
  Scale,
  ArrowRight,
  Clock,
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { PolicyLang, sitePolicies } from '../data/sitePolicies';

export function EditorialPolicy() {
  const { i18n } = useTranslation();
  const { lang } = useParams();
  const currentLang: PolicyLang = lang === 'ko' || lang === 'ja' ? lang : 'en';
  const langPrefix = currentLang === 'en' ? '' : `/${currentLang}`;
  const content = sitePolicies[currentLang].editorialPolicy;

  useEffect(() => {
    if (i18n.language !== currentLang) {
      i18n.changeLanguage(currentLang);
    }
  }, [currentLang, i18n]);

  return (
    <>
      <SEO
        title={content.pageTitle}
        description={content.metaDescription}
        url={`${langPrefix}/editorial-policy`}
        pageType="WebPage"
        dateModified={content.lastUpdatedDate}
      />

      <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 space-y-10">
        <header className="space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            <FileCheck2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{content.eyebrow}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white leading-tight [text-wrap:balance]">
            {content.heading}
          </h1>
          <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
            {content.subtitle}
          </p>

          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-slate-200 dark:border-slate-700/80 py-4 text-xs sm:text-sm">
            <div className="min-w-0">
              <dt className="text-slate-500 dark:text-slate-400">{content.lastUpdatedLabel}</dt>
              <dd className="font-mono font-bold text-slate-900 dark:text-white tabular-nums mt-0.5">
                {content.lastUpdatedDate}
              </dd>
            </div>
            <div className="min-w-0">
              <dt className="text-slate-500 dark:text-slate-400">{content.reviewCadenceLabel}</dt>
              <dd className="font-semibold text-slate-900 dark:text-white mt-0.5 break-words">
                {content.reviewCadenceValue}
              </dd>
            </div>
            <div className="min-w-0">
              <dt className="text-slate-500 dark:text-slate-400">{content.operatorLabel}</dt>
              <dd className="font-semibold text-slate-900 dark:text-white mt-0.5 break-words">
                {content.operatorValue}
              </dd>
            </div>
          </dl>
        </header>

        <section className="bg-slate-50/80 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-6">
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
            {content.intro}
          </p>
        </section>

        {/* Six Mandatory Editorial & Review Rules */}
        <section aria-labelledby="editorial-rules-heading" className="space-y-5">
          <h2 id="editorial-rules-heading" className="text-2xl font-bold text-slate-900 dark:text-white">
            {content.rulesTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {content.rules.map((rule) => (
              <article
                key={rule.id}
                className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-6 flex flex-col min-w-0"
              >
                <div className="text-xs font-mono font-bold tabular-nums text-emerald-700 dark:text-emerald-400 mb-1.5">
                  {rule.index}.
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2 leading-snug">
                  {rule.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  {rule.summary}
                </p>
                <ul className="space-y-2 mt-auto pt-3 border-t border-slate-100 dark:border-slate-700/60">
                  {rule.checklist.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span className="min-w-0 break-words">{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Citation Hierarchy */}
        <section aria-labelledby="citation-heading" className="space-y-4">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" aria-hidden="true" />
            <h2 id="citation-heading" className="text-2xl font-bold text-slate-900 dark:text-white">
              {content.citationTitle}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {content.citationIntro}
          </p>
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl divide-y divide-slate-200 dark:divide-slate-700/80">
            {content.citations.map((item) => (
              <div key={item.tier} className="p-5 sm:p-6 flex flex-col md:flex-row md:items-start gap-3 md:gap-6">
                <div className="md:w-48 shrink-0 text-xs font-mono font-bold text-blue-600 dark:text-blue-400">
                  {item.tier}
                </div>
                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-white break-words">
                    {item.source}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.scope}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Advertising & Editorial Independence */}
        <section
          aria-labelledby="independence-heading"
          className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-6 sm:p-7 space-y-3"
        >
          <div className="flex items-center gap-2">
            <Scale className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
            <h2 id="independence-heading" className="text-xl font-bold text-slate-900 dark:text-white">
              {content.independenceTitle}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            {content.independenceBody}
          </p>
        </section>

        {/* Cross-Navigation */}
        <section className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-6 space-y-4">
          <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
            <span>{content.linksTitle}</span>
          </h2>
          <div className="flex flex-wrap gap-3">
            <Link
              to={`${langPrefix}/methodology/`}
              className="inline-flex items-center px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
            >
              <span>{content.methodologyLink}</span>
              <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
            </Link>
            <Link
              to={`${langPrefix}/blog/`}
              className="inline-flex items-center px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-100 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            >
              <span>{content.blogLink}</span>
            </Link>
            <Link
              to={`${langPrefix}/changelog/`}
              className="inline-flex items-center px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-100 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            >
              <Clock className="w-4 h-4 mr-1.5" aria-hidden="true" />
              <span>{content.changelogLink}</span>
            </Link>
            <Link
              to={`${langPrefix}/contact/?topic=bug`}
              className="inline-flex items-center px-4 py-2.5 rounded-xl border border-blue-200 dark:border-blue-800/70 text-blue-700 dark:text-blue-300 text-sm font-semibold hover:bg-blue-50 dark:hover:bg-blue-950/30 transition-colors"
            >
              <span>{content.contactLink}</span>
            </Link>
          </div>
        </section>
      </div>
    </>
  );
}
