import { useEffect } from 'react';
import { SEO } from '../components/SEO';
import { useTranslation } from 'react-i18next';
import { Info, Code2, Globe, Shield, CheckCircle2, BookOpen, ArrowRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { PolicyLang, sitePolicies } from '../data/sitePolicies';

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
      />

      <div className="max-w-3xl mx-auto py-8 px-4 space-y-8">
        <div className="mb-8 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-blue-100 dark:bg-blue-900/50 rounded-full mb-4">
            <Info className="h-8 w-8 text-blue-600 dark:text-blue-400" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">{content.heading}</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-3 text-lg leading-relaxed">{content.subtitle}</p>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-3 tabular-nums">
            {content.operatorBadge}
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-sm p-6 sm:p-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.cards.map((card) => (
              <div key={card.id} className="text-center">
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
                <h2 className="font-bold text-base text-gray-900 dark:text-white mb-2">{card.title}</h2>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>

          <hr className="border-gray-200 dark:border-gray-700" />

          <div className="space-y-6">
            {content.sections.map((section) => (
              <section key={section.title} className="space-y-3">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">{section.title}</h2>
                {section.paragraphs.map((paragraph, index) => (
                  <p key={index} className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <div className="pt-6 border-t border-gray-200 dark:border-gray-700 space-y-5">
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">{content.standardsTitle}</h2>
            <ul className="space-y-3">
              {content.standards.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-slate-600 dark:text-slate-400">{content.reviewSummary}</p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                to={`${langPrefix}/blog/`}
                className="inline-flex items-center px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors"
              >
                <BookOpen className="w-4 h-4 mr-2" />
                {content.exploreBlog}
              </Link>
              <Link
                to={`${langPrefix}/contact/`}
                className="inline-flex items-center px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-100 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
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
