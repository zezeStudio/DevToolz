import { useEffect } from 'react';
import { SEO } from '../components/SEO';
import { useTranslation } from 'react-i18next';
import {
  Info,
  Code2,
  Globe,
  Shield,
  CheckCircle2,
  BookOpen,
  ArrowRight,
  Building2,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { PolicyLang, SITE_OPERATOR, sitePolicies } from '../data/sitePolicies';

export function AboutUs() {
  const { i18n } = useTranslation();
  const { lang } = useParams();
  const currentLang: PolicyLang = lang === 'ko' || lang === 'ja' ? lang : 'en';
  const langPrefix = currentLang === 'en' ? '' : `/${currentLang}`;
  const content = sitePolicies[currentLang].about;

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
        url={`${langPrefix}/about`}
        pageType="AboutPage"
        dateModified={SITE_OPERATOR.lastUpdated}
      />

      <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 space-y-8">
        <header className="mb-6 text-center space-y-3">
          <div className="inline-flex items-center justify-center p-3 bg-blue-100 dark:bg-blue-900/50 rounded-2xl">
            <Info className="h-7 w-7 text-blue-600 dark:text-blue-400" aria-hidden="true" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-slate-100 [text-wrap:balance]">
            {content.heading}
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            {content.subtitle}
          </p>
          <p className="text-xs font-mono font-medium text-slate-500 dark:text-slate-400 tabular-nums">
            {content.operatorBadge}
          </p>
        </header>

        {/* Operator Identity Summary */}
        <section
          aria-labelledby="operator-details-heading"
          className="bg-slate-50/90 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-6 space-y-4"
        >
          <h2
            id="operator-details-heading"
            className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2"
          >
            <Building2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
            <span>{content.operatorDetailsTitle}</span>
          </h2>
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs sm:text-sm">
            {content.operatorDetails.map((item) => (
              <div
                key={item.label}
                className="bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 rounded-xl p-3.5 min-w-0"
              >
                <dt className="text-slate-500 dark:text-slate-400">{item.label}</dt>
                <dd className="font-semibold text-slate-900 dark:text-white mt-1 break-words tabular-nums">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-6 sm:p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.cards.map((card) => (
              <div key={card.id} className="text-center min-w-0">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3 ${
                    card.id === 'mission'
                      ? 'bg-emerald-100 dark:bg-emerald-900/30'
                      : card.id === 'privacy'
                        ? 'bg-blue-100 dark:bg-blue-900/30'
                        : 'bg-purple-100 dark:bg-purple-900/30'
                  }`}
                >
                  {card.id === 'mission' && <Code2 className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />}
                  {card.id === 'privacy' && <Shield className="h-6 w-6 text-blue-600 dark:text-blue-400" />}
                  {card.id === 'global' && <Globe className="h-6 w-6 text-purple-600 dark:text-purple-400" />}
                </div>
                <h2 className="font-bold text-base text-slate-900 dark:text-white mb-2">{card.title}</h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed break-words">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>

          <hr className="border-slate-200 dark:border-slate-700" />

          <div className="space-y-6">
            {content.sections.map((section) => (
              <section key={section.title} className="space-y-3">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">{section.title}</h2>
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index} className="text-slate-700 dark:text-slate-300 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <div className="pt-6 border-t border-slate-200 dark:border-slate-700 space-y-5">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">{content.standardsTitle}</h2>
            <ul className="space-y-3">
              {content.standards.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1" />
                  <span className="min-w-0 break-words">{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-slate-600 dark:text-slate-400">{content.reviewSummary}</p>

            {/* Governance Directory */}
            <div className="bg-slate-50 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-700/80 rounded-xl p-5 space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {content.governanceTitle}
              </h3>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                <Link
                  to={`${langPrefix}/editorial-policy/`}
                  className="text-emerald-700 dark:text-emerald-400 hover:underline whitespace-nowrap"
                >
                  {content.editorialPolicyLink}
                </Link>
                <Link
                  to={`${langPrefix}/methodology/`}
                  className="text-emerald-700 dark:text-emerald-400 hover:underline whitespace-nowrap"
                >
                  {content.methodologyLink}
                </Link>
                <Link
                  to={`${langPrefix}/changelog/`}
                  className="text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap"
                >
                  {content.changelogLink}
                </Link>
                <Link
                  to={`${langPrefix}/privacy/`}
                  className="text-slate-700 dark:text-slate-300 hover:underline whitespace-nowrap"
                >
                  {content.privacyLink}
                </Link>
                <Link
                  to={`${langPrefix}/terms/`}
                  className="text-slate-700 dark:text-slate-300 hover:underline whitespace-nowrap"
                >
                  {content.termsLink}
                </Link>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to={`${langPrefix}/blog/`}
                className="inline-flex items-center px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors"
              >
                <BookOpen className="w-4 h-4 mr-2" />
                {content.exploreBlog}
              </Link>
              <Link
                to={`${langPrefix}/contact/`}
                className="inline-flex items-center px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-100 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                <span>{content.contactTeam}</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
