import { useEffect, useState, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import {
  History,
  CheckCircle2,
  AlertTriangle,
  Wrench,
  FileCheck2,
  Bug,
  ArrowRight,
  Clock,
  Mail,
} from 'lucide-react';
import { SEO } from '../components/SEO';
import {
  toolMaintenanceRecords,
  siteReleaseHistory,
  knownIssuesLedger,
  MAINTENANCE_LATEST_DATE,
  MaintenanceLang,
  IssueStatus,
  ToolMaintenanceRecord,
} from '../data/toolMaintenance';
import { SITE_OPERATOR } from '../data/sitePolicies';
import { blogArticlesMeta } from '../data/blogMeta';

type CategoryFilter = 'all' | ToolMaintenanceRecord['category'];

const COPY: Record<
  MaintenanceLang,
  {
    pageTitle: string;
    metaDescription: string;
    heading: string;
    subtitle: string;
    metrics: { tools: string; articles: string; latestAudit: string };
    releasesTitle: string;
    releasesSubtitle: string;
    releaseTypes: Record<'feature' | 'fix' | 'docs' | 'audit', string>;
    affectedToolsLabel: string;
    knownIssuesTitle: string;
    knownIssuesSubtitle: string;
    reportedLabel: string;
    resolvedLabel: string;
    openToolLabel: string;
    statusLabels: Record<IssueStatus, string>;
    matrixTitle: string;
    matrixSubtitle: string;
    categories: Record<CategoryFilter, string>;
    funcCheckLabel: string;
    docReviewLabel: string;
    recentChangeLabel: string;
    statusLabel: string;
    reportToolBugLabel: string;
    feedbackTitle: string;
    feedbackDesc: string;
    feedbackContactBtn: string;
    feedbackEditorialBtn: string;
    feedbackMethodologyBtn: string;
  }
> = {
  en: {
    pageTitle: 'Verification, Changelog & Known Issues | DevToolz',
    metaDescription:
      'Verification dates, feature updates, resolved bugfixes, known browser limits, and bug reporting across all 28 DevToolz developer utilities.',
    heading: 'Operations, Verification & Release Changelog',
    subtitle:
      'Every utility on DevToolz tracks its last functional verification date, technical documentation review date, recent code changes, and known browser or cryptographic boundaries.',
    metrics: {
      tools: 'Verified Tools',
      articles: 'Reviewed Tech Articles',
      latestAudit: 'Latest Audit Date',
    },
    releasesTitle: 'New Features, Bugfixes & Audits',
    releasesSubtitle:
      'Chronological engineering log of functional code fixes, schema/guide expansions, and repository audits.',
    releaseTypes: {
      fix: 'Bugfix',
      feature: 'Feature',
      docs: 'Documentation',
      audit: 'Quality Audit',
    },
    affectedToolsLabel: 'Affected utilities',
    knownIssuesTitle: 'Known Issues & Resolution Ledger',
    knownIssuesSubtitle:
      'Concrete runtime defects resolved in code alongside verified browser security or cryptographic limitations.',
    reportedLabel: 'Logged',
    resolvedLabel: 'Resolved',
    openToolLabel: 'Open utility',
    statusLabels: {
      fixed: 'Fixed',
      limitation: 'Known Limitation',
      verified: 'Verified',
    },
    matrixTitle: 'Per-Tool Verification & Documentation Matrix',
    matrixSubtitle:
      'Filter all 28 canonical utilities by category to inspect verification scope, latest review dates, and direct bug-reporting links.',
    categories: {
      all: 'All (28)',
      developer: 'Developer (8)',
      security: 'Security (2)',
      text: 'Text (2)',
      design: 'Design (3)',
      ai: 'AI & LLM (13)',
    },
    funcCheckLabel: 'Functional Check',
    docReviewLabel: 'Doc Review',
    recentChangeLabel: 'Recent Change',
    statusLabel: 'Verification Status',
    reportToolBugLabel: 'Report Bug',
    feedbackTitle: 'Report a Bug or Outdated Documentation',
    feedbackDesc:
      'Spotted an edge case, encoding mismatch, or inaccurate guide on a specific browser? Send the utility route and sample input so ZezeLab engineering can reproduce and log the fix.',
    feedbackContactBtn: 'Open Bug Report Page',
    feedbackEditorialBtn: 'Editorial Policy',
    feedbackMethodologyBtn: 'Verification Methodology',
  },
  ko: {
    pageTitle: '도구 검수 이력 · 업데이트 및 알려진 이슈 | DevToolz',
    metaDescription:
      'DevToolz 28개 브라우저 도구의 마지막 기능 검수일, 기술 문서 검토일, 실제 버그 수정 이력, 알려진 브라우저 한계 및 오류 제보 안내를 투명하게 공개합니다.',
    heading: '운영 · 검수 이력 및 알려진 오류 현황',
    subtitle:
      'DevToolz는 모든 도구별 마지막 기능 검수일, 기술 문서 검토일, 최근 수정 사항 및 알려진 브라우저·암호화 한계를 실제 점검 기록에 따라 관리합니다.',
    metrics: {
      tools: '검수 완료 도구',
      articles: '검토 완료 가이드',
      latestAudit: '최신 정기 검수일',
    },
    releasesTitle: '신규 기능 · 오류 수정 · 검수 업데이트 기록',
    releasesSubtitle:
      '실제 소스 코드 수정, 가이드 확장, 레지스트리 및 정책 일치화 작업의 시간순 변경 이력입니다.',
    releaseTypes: {
      fix: '오류 수정',
      feature: '신규 기능',
      docs: '기술 문서',
      audit: '품질 검수',
    },
    affectedToolsLabel: '관련 도구',
    knownIssuesTitle: '알려진 오류 및 해결 상태 기록부',
    knownIssuesSubtitle:
      '코드 레벨에서 수정이 완료된 결함과 브라우저 보안·암호화 설계상 명확히 안내하는 기술 한계 목록입니다.',
    reportedLabel: '확인일',
    resolvedLabel: '해결일',
    openToolLabel: '도구 열기',
    statusLabels: {
      fixed: '수정 완료',
      limitation: '알려진 한계',
      verified: '정상 동작 확인',
    },
    matrixTitle: '28개 도구별 기능 검수 · 문서 검토 현황',
    matrixSubtitle:
      '카테고리별로 각 도구의 기능 검수일, 문서 검토일, 점검 범위, 최근 변경 사항 및 개별 오류 제보 링크를 확인할 수 있습니다.',
    categories: {
      all: '전체 (28)',
      developer: '개발·데이터 (8)',
      security: '보안·암호화 (2)',
      text: '텍스트·문서 (2)',
      design: '디자인·이미지 (3)',
      ai: 'AI·프롬프트 (13)',
    },
    funcCheckLabel: '기능 최종 검수',
    docReviewLabel: '문서 최종 검토',
    recentChangeLabel: '최근 변경 사항',
    statusLabel: '현재 상태',
    reportToolBugLabel: '오류 제보',
    feedbackTitle: '오류 제보 및 기술 문서 개선 요청',
    feedbackDesc:
      '특정 브라우저 환경의 인코딩 오류, 계산 오차 또는 문서 내 오래된 설명을 발견하셨나요? 도구 이름과 재현 예시를 제보해 주시면 검수 후 수정 이력에 반영합니다.',
    feedbackContactBtn: '오류 제보 페이지 이동',
    feedbackEditorialBtn: '편집·검수 정책 보기',
    feedbackMethodologyBtn: '도구별 검증 방법론',
  },
  ja: {
    pageTitle: '動作確認・更新履歴および既知の課題 | DevToolz',
    metaDescription:
      'DevToolz全28ツールの最終動作確認日、技術文書レビュー日、不具合修正履歴、既知のブラウザ制約、およびバグ報告窓口を公開しています。',
    heading: '運用・機能検証履歴および既知課題台帳',
    subtitle:
      'DevToolzの各ツールについて、機能別の最終検証日、技術ガイド確認日、実際のコード修正内容、および仕様上の制約を公開しています。',
    metrics: {
      tools: '検証済みツール',
      articles: 'レビュー済み記事',
      latestAudit: '最新監査日',
    },
    releasesTitle: '新機能・不具合修正・品質監査履歴',
    releasesSubtitle:
      'ソースコードの修正、ドキュメント拡充、整合性チェックの時系列メンテナンスログです。',
    releaseTypes: {
      fix: '不具合修正',
      feature: '新機能',
      docs: '技術文書',
      audit: '品質監査',
    },
    affectedToolsLabel: '対象ツール',
    knownIssuesTitle: '既知の不具合および対応状況',
    knownIssuesSubtitle:
      'コード修正を完了した課題と、ブラウザ仕様・セキュリティ設計に基づく技術的制約を整理しています。',
    reportedLabel: '確認日',
    resolvedLabel: '解決日',
    openToolLabel: 'ツールを開く',
    statusLabels: {
      fixed: '修正済み',
      limitation: '既知の制約',
      verified: '正常確認済み',
    },
    matrixTitle: '全28ツール別 検証・ドキュメント確認一覧',
    matrixSubtitle:
      'カテゴリ別に各ツールの最終検証日、確認範囲、最近の変更点、および個別バグ報告リンクを確認できます。',
    categories: {
      all: 'すべて (28)',
      developer: '開発・データ (8)',
      security: 'セキュリティ (2)',
      text: 'テキスト (2)',
      design: 'デザイン・画像 (3)',
      ai: 'AI・LLM (13)',
    },
    funcCheckLabel: '機能最終確認',
    docReviewLabel: '文書最終確認',
    recentChangeLabel: '最近の変更',
    statusLabel: 'ステータス',
    reportToolBugLabel: 'バグ報告',
    feedbackTitle: '不具合の報告・ドキュメント改善のご要望',
    feedbackDesc:
      '特定ブラウザでの文字コード不具合や計算結果の違和感、記述の不備を見つけた場合は、対象ツール名と再現例をお知らせください。確認のうえ履歴へ反映します。',
    feedbackContactBtn: 'お問い合わせ・バグ報告へ',
    feedbackEditorialBtn: '編集・査読ポリシー',
    feedbackMethodologyBtn: '技術検証手法を見る',
  },
};

export function Changelog() {
  const { i18n } = useTranslation();
  const { lang } = useParams();
  const currentLang: MaintenanceLang = lang === 'ko' || lang === 'ja' ? lang : 'en';
  const langPrefix = currentLang === 'en' ? '' : `/${currentLang}`;
  const copy = COPY[currentLang];
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');

  useEffect(() => {
    if (i18n.language !== currentLang) {
      i18n.changeLanguage(currentLang);
    }
  }, [currentLang, i18n]);

  const filteredTools = useMemo(() => {
    if (categoryFilter === 'all') return toolMaintenanceRecords;
    return toolMaintenanceRecords.filter((item) => item.category === categoryFilter);
  }, [categoryFilter]);

  return (
    <div className="max-w-5xl mx-auto py-8 px-4 sm:px-6 space-y-12">
      <SEO
        title={copy.pageTitle}
        description={copy.metaDescription}
        url={`${langPrefix}/changelog`}
        pageType="WebPage"
        dateModified={MAINTENANCE_LATEST_DATE}
      />

      {/* Header & Summary Strip */}
      <header className="space-y-6">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            <History className="w-4 h-4 shrink-0" />
            <span>DevToolz Quality Ledger</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white leading-tight [text-wrap:balance]">
            {copy.heading}
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
            {copy.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-slate-200 dark:border-slate-700/80 py-5">
          <div>
            <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white">
              {toolMaintenanceRecords.length}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {copy.metrics.tools}
            </div>
          </div>
          <div>
            <div className="text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-white">
              {blogArticlesMeta.length}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {copy.metrics.articles}
            </div>
          </div>
          <div>
            <div className="text-2xl font-bold font-mono tabular-nums text-emerald-700 dark:text-emerald-400">
              {MAINTENANCE_LATEST_DATE}
            </div>
            <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {copy.metrics.latestAudit}
            </div>
          </div>
        </div>
      </header>

      {/* 1. Release & Fix History */}
      <section aria-labelledby="releases-heading" className="space-y-5">
        <div>
          <h2 id="releases-heading" className="text-2xl font-bold text-slate-900 dark:text-white">
            {copy.releasesTitle}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            {copy.releasesSubtitle}
          </p>
        </div>

        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl divide-y divide-slate-200 dark:divide-slate-700/80">
          {siteReleaseHistory.map((release) => (
            <article
              key={`${release.date}-${release.type}-${release.title.en}`}
              className="p-5 sm:p-6 flex flex-col md:flex-row md:items-start gap-3 md:gap-8"
            >
              <div className="md:w-44 shrink-0 space-y-1">
                <div className="font-mono text-sm font-bold tabular-nums text-slate-900 dark:text-slate-100">
                  {release.date}
                </div>
                <div className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                  {copy.releaseTypes[release.type]}
                </div>
              </div>
              <div className="flex-1 min-w-0 space-y-2">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                  {release.title[currentLang]}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {release.summary[currentLang]}
                </p>
                {release.affectedTools.length > 0 && (
                  <div className="pt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-medium">{copy.affectedToolsLabel}:</span>
                    {release.affectedTools.map((toolId) => {
                      const targetHref = toolId === 'home' ? `${langPrefix}/` : `${langPrefix}/${toolId}/`;
                      const label = toolId === 'home' ? '/' : `/${toolId}/`;
                      return (
                        <Link
                          key={toolId}
                          to={targetHref}
                          className="font-mono text-emerald-700 dark:text-emerald-400 hover:underline"
                        >
                          {label}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 2. Known Issues & Resolution Ledger */}
      <section aria-labelledby="known-issues-heading" className="space-y-5">
        <div>
          <h2 id="known-issues-heading" className="text-2xl font-bold text-slate-900 dark:text-white">
            {copy.knownIssuesTitle}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            {copy.knownIssuesSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {knownIssuesLedger.map((entry) => {
            const isFixed = entry.status === 'fixed';
            return (
              <article
                key={entry.id}
                className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-5 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                      {entry.id} · {entry.toolLabel[currentLang]}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 font-semibold ${
                        isFixed
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-amber-700 dark:text-amber-400'
                      }`}
                    >
                      {isFixed ? (
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      ) : (
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                      )}
                      <span>{copy.statusLabels[entry.status]}</span>
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug">
                    {entry.title[currentLang]}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {entry.detail[currentLang]}
                  </p>

                  <p className="text-xs text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-700/80 rounded-lg p-3 leading-relaxed">
                    {entry.resolution[currentLang]}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-700/60 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  <span>
                    {copy.reportedLabel}: {entry.reportedOrFoundDate}
                    {entry.resolvedDate ? ` · ${copy.resolvedLabel}: ${entry.resolvedDate}` : ''}
                  </span>
                  <Link
                    to={`${langPrefix}/${entry.toolId}/`}
                    className="inline-flex items-center font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    <span>{copy.openToolLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. Per-Tool Verification Matrix */}
      <section aria-labelledby="tool-matrix-heading" className="space-y-5">
        <div>
          <h2 id="tool-matrix-heading" className="text-2xl font-bold text-slate-900 dark:text-white">
            {copy.matrixTitle}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            {copy.matrixSubtitle}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={copy.matrixTitle}
          className="flex flex-wrap gap-2"
        >
          {(['all', 'developer', 'security', 'text', 'design', 'ai'] as CategoryFilter[]).map((cat) => {
            const selected = categoryFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap ${
                  selected
                    ? 'bg-slate-900 text-white dark:bg-emerald-600 dark:text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                }`}
              >
                {copy.categories[cat]}
              </button>
            );
          })}
        </div>

        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl divide-y divide-slate-200 dark:divide-slate-700/80">
          {filteredTools.map((rec) => {
            const StatusIcon =
              rec.issueStatus === 'fixed'
                ? Wrench
                : rec.issueStatus === 'limitation'
                  ? AlertTriangle
                  : FileCheck2;
            const statusClass =
              rec.issueStatus === 'fixed'
                ? 'text-blue-600 dark:text-blue-400'
                : rec.issueStatus === 'limitation'
                  ? 'text-amber-700 dark:text-amber-400'
                  : 'text-emerald-700 dark:text-emerald-400';

            return (
              <div
                key={rec.id}
                className="p-5 flex flex-col lg:flex-row lg:items-start gap-4 lg:gap-6"
              >
                <div className="lg:w-64 shrink-0 space-y-1.5">
                  <Link
                    to={`${langPrefix}/${rec.id}/`}
                    className="text-base font-bold text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors block"
                  >
                    {rec.name[currentLang]}
                  </Link>
                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums space-y-0.5">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {copy.funcCheckLabel}: {rec.lastFunctionalCheck}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <FileCheck2 className="w-3.5 h-3.5 shrink-0" />
                      <span>
                        {copy.docReviewLabel}: {rec.lastDocReview}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex-1 min-w-0 space-y-2 text-xs sm:text-sm">
                  <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                    {rec.verificationScope[currentLang]}
                  </p>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {copy.recentChangeLabel}:{' '}
                    </span>
                    {rec.recentChange[currentLang]}
                  </p>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed flex items-start gap-1.5">
                    <StatusIcon className={`w-4 h-4 shrink-0 mt-0.5 ${statusClass}`} />
                    <span>
                      <strong className={statusClass}>
                        [{copy.statusLabels[rec.issueStatus]}]
                      </strong>{' '}
                      {rec.issueSummary[currentLang]}
                    </span>
                  </p>
                </div>

                <div className="lg:w-32 shrink-0 flex lg:flex-col items-start lg:items-end justify-between gap-2 text-xs font-semibold">
                  <Link
                    to={`${langPrefix}/${rec.id}/`}
                    className="text-emerald-700 dark:text-emerald-400 hover:underline whitespace-nowrap"
                  >
                    {copy.openToolLabel} →
                  </Link>
                  <Link
                    to={`${langPrefix}/contact/?tool=${rec.id}`}
                    className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:underline whitespace-nowrap"
                  >
                    <Bug className="w-3.5 h-3.5 shrink-0" />
                    <span>{copy.reportToolBugLabel}</span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. User Bug Reports & Feedback Channel */}
      <section aria-labelledby="feedback-heading" className="bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <h2 id="feedback-heading" className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Bug className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
            <span>{copy.feedbackTitle}</span>
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            {copy.feedbackDesc}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            ZezeLab · <a href={`mailto:${SITE_OPERATOR.email}`} className="underline hover:text-blue-600 dark:hover:text-blue-400">{SITE_OPERATOR.email}</a>
          </p>
        </div>

        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            to={`${langPrefix}/contact/?topic=bug`}
            className="inline-flex items-center px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
          >
            <Mail className="w-4 h-4 mr-2 shrink-0" />
            <span>{copy.feedbackContactBtn}</span>
          </Link>
          <Link
            to={`${langPrefix}/methodology/`}
            className="inline-flex items-center px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-100 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          >
            <span>{copy.feedbackMethodologyBtn}</span>
          </Link>
          <Link
            to={`${langPrefix}/editorial-policy/`}
            className="inline-flex items-center px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-100 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          >
            <span>{copy.feedbackEditorialBtn}</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
