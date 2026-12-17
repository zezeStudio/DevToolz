import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { SEO } from '../components/SEO';
import {
  MessageSquare,
  ExternalLink,
  Mail,
  Bug,
  Lightbulb,
  ShieldCheck,
  Clock,
  ArrowRight,
  Copy,
  Check,
  CheckCircle2,
} from 'lucide-react';
import { PolicyLang, SITE_OPERATOR, sitePolicies } from '../data/sitePolicies';
import { toolMaintenanceMap, toolMaintenanceRecords } from '../data/toolMaintenance';

type ReportTopic = 'bug' | 'idea' | 'shield';

export function Contact() {
  const { i18n } = useTranslation();
  const { lang } = useParams();
  const [searchParams] = useSearchParams();
  const currentLang: PolicyLang = lang === 'ko' || lang === 'ja' ? lang : 'en';
  const langPrefix = currentLang === 'en' ? '' : `/${currentLang}`;
  const content = sitePolicies[currentLang].contact;

  const requestedToolId = (searchParams.get('tool') || '').trim();
  const requestedArticle = (searchParams.get('article') || '').trim();
  const requestedTopicParam = (searchParams.get('topic') || '').trim();
  const initialTopic: ReportTopic =
    requestedTopicParam === 'idea' || requestedTopicParam === 'shield' ? requestedTopicParam : 'bug';

  const [topic, setTopic] = useState<ReportTopic>(initialTopic);
  const [targetToolId, setTargetToolId] = useState<string>(
    requestedToolId && toolMaintenanceMap[requestedToolId] ? requestedToolId : 'general'
  );
  const [summary, setSummary] = useState<string>('');
  const [sampleInput, setSampleInput] = useState<string>('');
  const [expectedOutput, setExpectedOutput] = useState<string>('');
  const [includeEnv, setIncludeEnv] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    if (requestedToolId && toolMaintenanceMap[requestedToolId]) {
      setTargetToolId(requestedToolId);
    }
  }, [requestedToolId]);

  useEffect(() => {
    if (
      requestedTopicParam === 'bug' ||
      requestedTopicParam === 'idea' ||
      requestedTopicParam === 'shield'
    ) {
      setTopic(requestedTopicParam);
    }
  }, [requestedTopicParam]);

  useEffect(() => {
    if (i18n.language !== currentLang) {
      i18n.changeLanguage(currentLang);
    }
  }, [currentLang, i18n]);

  const selectedTool = targetToolId !== 'general' ? toolMaintenanceMap[targetToolId] : undefined;

  const formattedReport = useMemo(() => {
    const topicLabelMap: Record<ReportTopic, string> = {
      bug: 'Bug / Spec Edge Case',
      idea: 'Feature / Tool Request',
      shield: 'Privacy / Security / Policy',
    };
    const targetName = selectedTool
      ? `${selectedTool.name[currentLang]} (/${selectedTool.id}/)`
      : requestedArticle
        ? `Article: /blog/${requestedArticle}/`
        : content.composer.generalOption;

    const lines = [
      `[Category] ${topicLabelMap[topic]}`,
      `[Target] ${targetName}`,
      `[Summary] ${summary.trim() || '(Not provided yet)'}`,
      '',
      '[Sample Input / Reproduction Steps]',
      sampleInput.trim() || '(None provided)',
      '',
      '[Expected vs. Actual Output]',
      expectedOutput.trim() || '(None provided)',
    ];

    if (includeEnv && typeof window !== 'undefined') {
      lines.push(
        '',
        '[Environment]',
        `Locale: ${currentLang} | Viewport: ${window.innerWidth}x${window.innerHeight}`,
        `UA: ${window.navigator.userAgent}`
      );
    }

    return lines.join('\n');
  }, [
    topic,
    selectedTool,
    currentLang,
    requestedArticle,
    content.composer.generalOption,
    summary,
    sampleInput,
    expectedOutput,
    includeEnv,
  ]);

  const emailSubject = useMemo(() => {
    const tag = topic === 'bug' ? 'Bug' : topic === 'idea' ? 'Request' : 'Security/Policy';
    const targetPart = selectedTool ? selectedTool.id : requestedArticle || 'site';
    const summaryPart = summary.trim() ? ` - ${summary.trim().slice(0, 60)}` : '';
    return `[DevToolz ${tag}] ${targetPart}${summaryPart}`;
  }, [topic, selectedTool, requestedArticle, summary]);

  const mailtoHref = `mailto:${SITE_OPERATOR.email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(formattedReport)}`;

  const handleCopyReport = async () => {
    try {
      await navigator.clipboard.writeText(formattedReport);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8 space-y-10">
      <SEO
        title={content.pageTitle}
        description={content.metaDescription}
        url={`${langPrefix}/contact`}
        pageType="ContactPage"
        dateModified={SITE_OPERATOR.lastUpdated}
      />

      <div className="text-center space-y-3">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white [text-wrap:balance]">
          {content.heading}
        </h1>
        <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
          {content.subtitle}
        </p>
      </div>

      {selectedTool && (
        <div
          data-testid="contact-selected-tool"
          className="bg-blue-50/80 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800/60 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="space-y-1 min-w-0">
            <div className="text-xs font-mono uppercase tracking-wider text-blue-700 dark:text-blue-400">
              {currentLang === 'ko'
                ? '선택된 오류 제보 대상 도구'
                : currentLang === 'ja'
                  ? '選択された報告対象ツール'
                  : 'Selected Utility for Report'}
            </div>
            <div className="text-base font-bold text-slate-900 dark:text-white break-words">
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
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      )}

      <section aria-labelledby="contact-topics-heading" className="space-y-4">
        <h2 id="contact-topics-heading" className="text-lg font-bold text-slate-900 dark:text-white text-center">
          {content.topicsTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {content.topics.map((item) => (
            <div
              key={item.id}
              className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 min-w-0"
            >
              <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
                {item.id === 'bug' && <Bug className="w-5 h-5" aria-hidden="true" />}
                {item.id === 'idea' && <Lightbulb className="w-5 h-5" aria-hidden="true" />}
                {item.id === 'shield' && <ShieldCheck className="w-5 h-5" aria-hidden="true" />}
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed break-words">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Structured Local Report Builder */}
      <section
        aria-labelledby="report-composer-heading"
        className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-6 sm:p-8 space-y-6"
      >
        <div className="space-y-1.5">
          <h2 id="report-composer-heading" className="text-xl font-bold text-slate-900 dark:text-white">
            {content.composer.title}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {content.composer.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="report-topic-select" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              {content.composer.topicLabel}
            </label>
            <select
              id="report-topic-select"
              value={topic}
              onChange={(e) => setTopic(e.target.value as ReportTopic)}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 px-3 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-500"
            >
              {content.topics.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.title}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="report-target-select" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              {content.composer.targetLabel}
            </label>
            <select
              id="report-target-select"
              value={targetToolId}
              onChange={(e) => setTargetToolId(e.target.value)}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 px-3 py-2.5 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-emerald-500"
            >
              <option value="general">{content.composer.generalOption}</option>
              {toolMaintenanceRecords.map((rec) => (
                <option key={rec.id} value={rec.id}>
                  {rec.name[currentLang]} (/{rec.id}/)
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="report-summary-input" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
            {content.composer.summaryLabel}
          </label>
          <input
            id="report-summary-input"
            type="text"
            value={summary}
            onChange={(e) => setSummary(e.target.value)}
            placeholder={content.composer.summaryPlaceholder}
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="report-sample-input" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              {content.composer.sampleInputLabel}
            </label>
            <textarea
              id="report-sample-input"
              rows={4}
              value={sampleInput}
              onChange={(e) => setSampleInput(e.target.value)}
              placeholder={content.composer.sampleInputPlaceholder}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 px-3.5 py-2.5 text-sm font-mono text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-emerald-500"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="report-expected-input" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              {content.composer.expectedLabel}
            </label>
            <textarea
              id="report-expected-input"
              rows={4}
              value={expectedOutput}
              onChange={(e) => setExpectedOutput(e.target.value)}
              placeholder={content.composer.expectedPlaceholder}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/60 px-3.5 py-2.5 text-sm font-mono text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        <label className="inline-flex items-center gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 cursor-pointer">
          <input
            type="checkbox"
            checked={includeEnv}
            onChange={(e) => setIncludeEnv(e.target.checked)}
            className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 w-4 h-4"
          />
          <span>{content.composer.includeEnvLabel}</span>
        </label>

        <div className="space-y-2">
          <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
            {content.composer.previewLabel}
          </div>
          <pre
            data-testid="contact-report-preview"
            className="bg-slate-900 dark:bg-slate-950 text-slate-100 rounded-xl p-4 text-xs font-mono overflow-x-auto leading-relaxed whitespace-pre-wrap break-words"
          >
            {formattedReport}
          </pre>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleCopyReport}
            data-testid="copy-report-button"
            className="inline-flex items-center px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
          >
            {copied ? <Check className="w-4 h-4 mr-2" aria-hidden="true" /> : <Copy className="w-4 h-4 mr-2" aria-hidden="true" />}
            <span>{copied ? content.composer.copiedButtonLabel : content.composer.copyButtonLabel}</span>
          </button>
          <a
            href={mailtoHref}
            className="inline-flex items-center px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-100 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          >
            <Mail className="w-4 h-4 mr-2 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            <span>{content.composer.emailDraftLabel}</span>
          </a>
        </div>

        <div className="pt-4 border-t border-slate-100 dark:border-slate-700/70 space-y-2">
          <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
            {content.composer.checklistTitle}
          </div>
          <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
            {content.composer.checklistItems.map((item) => (
              <li key={item} className="flex items-start gap-2 leading-relaxed">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="min-w-0 break-words">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700/80 p-8 text-center">
        <MessageSquare className="w-12 h-12 text-blue-600 dark:text-blue-400 mx-auto mb-4" aria-hidden="true" />
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-3">
          {content.supportTitle}
        </h2>
        <p className="text-slate-600 dark:text-slate-300 mb-6 max-w-2xl mx-auto leading-relaxed">
          {content.supportDesc}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
          <a
            href={SITE_OPERATOR.googleFormUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 border border-transparent text-base font-semibold rounded-xl text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
          >
            <ExternalLink className="w-5 h-5 mr-2.5" aria-hidden="true" />
            {content.openFormLabel}
          </a>

          <a
            href={mailtoHref}
            className="inline-flex items-center px-6 py-3 border border-slate-300 dark:border-slate-600 text-base font-semibold rounded-xl text-slate-800 dark:text-slate-100 bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          >
            <Mail className="w-5 h-5 mr-2.5 text-blue-600 dark:text-blue-400" aria-hidden="true" />
            <span>{SITE_OPERATOR.email}</span>
          </a>
        </div>

        <p className="inline-flex flex-wrap items-center justify-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
          <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>
            {content.operatorLabel}: {content.operatorName} · {content.emailLabel}: {SITE_OPERATOR.email} · {content.responseTime}
          </span>
        </p>
      </div>

      <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 flex flex-wrap items-center justify-between gap-4">
        <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
          {content.quickLinksTitle}
        </span>
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <Link to={`${langPrefix}/editorial-policy/`} className="text-emerald-700 dark:text-emerald-400 hover:underline font-semibold">
            {content.editorialPolicyLink}
          </Link>
          <Link to={`${langPrefix}/methodology/`} className="text-emerald-700 dark:text-emerald-400 hover:underline font-semibold">
            {content.methodologyLink}
          </Link>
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
