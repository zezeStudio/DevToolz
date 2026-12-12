import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { MessageSquare, ExternalLink, Mail, Bug, Lightbulb, ShieldCheck, Clock, ArrowRight } from 'lucide-react';
import { PolicyLang, SITE_OPERATOR, sitePolicies } from '../data/sitePolicies';
import { toolMaintenanceMap } from '../data/toolMaintenance';

export function Contact() {
  const { i18n } = useTranslation();
  const { lang } = useParams();
  const [searchParams] = useSearchParams();
  const currentLang: PolicyLang = lang === 'ko' || lang === 'ja' ? lang : 'en';
  const langPrefix = currentLang === 'en' ? '' : `/${currentLang}`;
  const content = sitePolicies[currentLang].contact;

  const requestedToolId = (searchParams.get('tool') || '').trim();
  const selectedTool = requestedToolId ? toolMaintenanceMap[requestedToolId] : undefined;
  const mailtoHref = selectedTool
    ? `mailto:${SITE_OPERATOR.email}?subject=${encodeURIComponent(`[DevToolz Bug/Feedback] ${selectedTool.id}`)}`
    : `mailto:${SITE_OPERATOR.email}`;

  useEffect(() => {
    if (i18n.language !== currentLang) {
      i18n.changeLanguage(currentLang);
    }
  }, [currentLang, i18n]);

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8 space-y-10">
      <SEO
        title={content.pageTitle}
        description={content.metaDescription}
        url={`${langPrefix}/contact`}
      />

      <div className="text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          {content.heading}
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          {content.subtitle}
        </p>
      </div>

      {selectedTool && (
        <div
          data-testid="contact-selected-tool"
          className="bg-blue-50/80 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800/60 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="space-y-1">
            <div className="text-xs font-mono uppercase tracking-wider text-blue-700 dark:text-blue-400">
              {currentLang === 'ko'
                ? '선택된 오류 제보 대상 도구'
                : currentLang === 'ja'
                  ? '選択された報告対象ツール'
                  : 'Selected Utility for Report'}
            </div>
            <div className="text-base font-bold text-slate-900 dark:text-white">
              {selectedTool.name[currentLang]}
            </div>
            <div className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
              {currentLang === 'ko'
                ? `최근 검수일: ${selectedTool.lastFunctionalCheck}`
                : currentLang === 'ja'
                  ? `最終検証日: ${selectedTool.lastFunctionalCheck}`
                  : `Last verified: ${selectedTool.lastFunctionalCheck}`}
            </div>
          </div>
          <Link
            to={`${langPrefix}/${selectedTool.id}/`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 dark:text-blue-300 hover:underline shrink-0"
          >
            <span>
              {currentLang === 'ko'
                ? '도구로 돌아가기'
                : currentLang === 'ja'
                  ? 'ツールへ戻る'
                  : 'Back to tool'}
            </span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}

      <section aria-labelledby="contact-topics-heading" className="space-y-4">
        <h2 id="contact-topics-heading" className="text-lg font-bold text-slate-900 dark:text-white text-center">
          {content.topicsTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {content.topics.map((topic) => (
            <div
              key={topic.id}
              className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl p-6"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
                {topic.id === 'bug' && <Bug className="w-5 h-5" />}
                {topic.id === 'idea' && <Lightbulb className="w-5 h-5" />}
                {topic.id === 'shield' && <ShieldCheck className="w-5 h-5" />}
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                {topic.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {topic.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-8 text-center">
        <MessageSquare className="w-14 h-14 text-blue-600 dark:text-blue-400 mx-auto mb-5" />
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">
          {content.supportTitle}
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto leading-relaxed">
          {content.supportDesc}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
          <a
            href={SITE_OPERATOR.googleFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-7 py-3.5 border border-transparent text-base font-semibold rounded-xl shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
          >
            <ExternalLink className="w-5 h-5 mr-2.5" />
            {content.openFormLabel}
          </a>

          <a
            href={mailtoHref}
            className="inline-flex items-center px-6 py-3.5 border border-slate-300 dark:border-slate-600 text-base font-semibold rounded-xl text-slate-800 dark:text-slate-100 bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          >
            <Mail className="w-5 h-5 mr-2.5 text-blue-600 dark:text-blue-400" />
            <span>{SITE_OPERATOR.email}</span>
          </a>
        </div>

        <p className="inline-flex flex-wrap items-center justify-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
          <Clock className="w-3.5 h-3.5 shrink-0" />
          <span>
            {content.operatorLabel}: {content.operatorName} · {content.emailLabel}: {SITE_OPERATOR.email} · {content.responseTime}
          </span>
        </p>
      </div>

      <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 flex flex-wrap items-center justify-between gap-4">
        <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
          {content.quickLinksTitle}
        </span>
        <div className="flex flex-wrap gap-4 text-sm">
          <Link to={`${langPrefix}/changelog/`} className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
            {currentLang === 'ko' ? '검수·업데이트 기록' : currentLang === 'ja' ? '検証・更新履歴' : 'Changelog'}
          </Link>
          <Link to={`${langPrefix}/about/`} className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
            {content.aboutLink}
          </Link>
          <Link to={`${langPrefix}/privacy/`} className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
            {content.privacyLink}
          </Link>
          <Link to={`${langPrefix}/terms/`} className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
            {content.termsLink}
          </Link>
        </div>
      </div>
    </div>
  );
}
