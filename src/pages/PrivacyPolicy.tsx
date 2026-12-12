import { useEffect } from 'react';
import { SEO } from '../components/SEO';
import { useTranslation } from 'react-i18next';
import { Shield, ExternalLink } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { PolicyLang, sitePolicies } from '../data/sitePolicies';

export function PrivacyPolicy() {
  const { i18n } = useTranslation();
  const { lang } = useParams();
  const currentLang: PolicyLang = lang === 'ko' || lang === 'ja' ? lang : 'en';
  const langPrefix = currentLang === 'en' ? '' : `/${currentLang}`;
  const policy = sitePolicies[currentLang].privacy;
  const contactCopy = sitePolicies[currentLang].contact;

  useEffect(() => {
    if (i18n.language !== currentLang) {
      i18n.changeLanguage(currentLang);
    }
  }, [currentLang, i18n]);

  return (
    <>
      <SEO
        title={policy.pageTitle}
        description={policy.metaDescription}
        url={`${langPrefix}/privacy`}
      />

      <div className="max-w-3xl mx-auto py-8 px-4 space-y-8">
        <div className="text-center">
          <div className="inline-flex items-center justify-center p-3 bg-blue-100 dark:bg-blue-900/50 rounded-full mb-4">
            <Shield className="h-8 w-8 text-blue-600 dark:text-blue-400" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">{policy.heading}</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-3 text-base leading-relaxed">{policy.subtitle}</p>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-3 tabular-nums">
            {policy.lastUpdatedLabel}: {policy.lastUpdatedDate} · {policy.operatorLabel}: {policy.operatorValue}
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-sm p-6 sm:p-8 space-y-8">
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{policy.intro}</p>

          <div className="space-y-8">
            {policy.sections.map((section) => (
              <section key={section.id} className="space-y-3 border-t border-gray-100 dark:border-gray-700/70 pt-6">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">{section.title}</h2>
                {section.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="list-disc pl-5 space-y-2 text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                    {section.bullets.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                )}
                {section.links && section.links.length > 0 && (
                  <div className="flex flex-wrap gap-4 pt-1">
                    {section.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        <span>{link.label}</span>
                        <ExternalLink className="w-3.5 h-3.5 ml-1" />
                      </a>
                    ))}
                  </div>
                )}
              </section>
            ))}
          </div>

          <div className="pt-6 border-t border-gray-200 dark:border-gray-700 flex flex-wrap gap-4 text-sm">
            <Link to={`${langPrefix}/terms/`} className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
              {contactCopy.termsLink}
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
