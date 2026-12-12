import { useEffect } from 'react';
import { SEO } from '../components/SEO';
import { useTranslation } from 'react-i18next';
import { FileText } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { PolicyLang, sitePolicies } from '../data/sitePolicies';

export function TermsOfService() {
  const { i18n } = useTranslation();
  const { lang } = useParams();
  const currentLang: PolicyLang = lang === 'ko' || lang === 'ja' ? lang : 'en';
  const langPrefix = currentLang === 'en' ? '' : `/${currentLang}`;
  const terms = sitePolicies[currentLang].terms;
  const contactCopy = sitePolicies[currentLang].contact;

  useEffect(() => {
    if (i18n.language !== currentLang) {
      i18n.changeLanguage(currentLang);
    }
  }, [currentLang, i18n]);

  return (
    <>
      <SEO
        title={terms.pageTitle}
        description={terms.metaDescription}
        url={`${langPrefix}/terms`}
      />

      <div className="max-w-3xl mx-auto py-8 px-4 space-y-8">
        <div className="text-center">
          <div className="inline-flex items-center justify-center p-3 bg-gray-100 dark:bg-gray-700 rounded-full mb-4">
            <FileText className="h-8 w-8 text-gray-600 dark:text-gray-300" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">{terms.heading}</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-3 text-base leading-relaxed">{terms.subtitle}</p>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-3 tabular-nums">
            {terms.lastUpdatedLabel}: {terms.lastUpdatedDate} · {terms.operatorLabel}: {terms.operatorValue}
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-sm p-6 sm:p-8 space-y-8">
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{terms.intro}</p>

          <div className="space-y-8">
            {terms.sections.map((section) => (
              <section key={section.id} className="space-y-3 border-t border-gray-100 dark:border-gray-700/70 pt-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">{section.title}</h2>
                {section.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <div className="pt-6 border-t border-gray-200 dark:border-gray-700 flex flex-wrap gap-4 text-sm">
            <Link to={`${langPrefix}/privacy/`} className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
              {contactCopy.privacyLink}
            </Link>
            <Link to={`${langPrefix}/about/`} className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
              {contactCopy.aboutLink}
            </Link>
            <Link to={`${langPrefix}/contact/`} className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
              {contactCopy.heading}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
