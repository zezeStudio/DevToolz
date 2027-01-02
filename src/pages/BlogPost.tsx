import React from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ChevronLeft,
  Calendar,
  Clock,
  User,
  ShieldCheck,
  Target,
  Wrench,
  ArrowRight,
  RefreshCw,
  BookMarked,
  ExternalLink,
  History,
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { blogArticlesMetaMap, BlogLang } from '../data/blogMeta';

const loadBlogBundle = async (lang: BlogLang): Promise<Record<string, React.ReactNode>> => {
  if (lang === 'ko') {
    const mod = await import('./blogDataKo');
    return mod.blogArticlesKo;
  }
  if (lang === 'ja') {
    const mod = await import('./blogDataJa');
    return mod.blogArticlesJa;
  }
  const mod = await import('./blogData');
  return mod.blogArticles;
};

const uiCopy: Record<BlogLang, {
  backToBlog: string;
  authorLabel: string;
  reviewerLabel: string;
  purposeTitle: string;
  published: string;
  lastReviewed: string;
  standardsTitle: string;
  standardsSubtitle: string;
  changelogTitle: string;
  relatedTools: string;
  openTool: string;
  aboutHeading: string;
  aboutBody: string;
  notFoundTitle: string;
  notFoundDesc: string;
}> = {
  en: {
    backToBlog: 'Back to Engineering Blog',
    authorLabel: 'Author',
    reviewerLabel: 'Technical Reviewer',
    purposeTitle: 'Article Purpose & Scope',
    published: 'Published',
    lastReviewed: 'Last Reviewed',
    standardsTitle: 'Official Standards & Technical References',
    standardsSubtitle: 'Primary specifications and official documentation verified for this guide:',
    changelogTitle: 'Review & Revision History',
    relatedTools: 'Try the Related Tools in Your Browser',
    openTool: 'Open Tool',
    aboutHeading: 'About DevToolz Engineering',
    aboutBody: 'DevToolz publishes practical technical guides alongside browser-based developer utilities. Every tool runs locally on your device using standard Web APIs without transmitting payloads to external servers.',
    notFoundTitle: 'Article Not Found',
    notFoundDesc: 'The requested technical article could not be found. Browse our engineering blog to view all available guides.',
  },
  ko: {
    backToBlog: '기술 블로그 목록으로 돌아가기',
    authorLabel: '작성자',
    reviewerLabel: '기술 검수자',
    purposeTitle: '작성 목적',
    published: '최초 작성일',
    lastReviewed: '최종 검토일',
    standardsTitle: '공식 참고 자료 및 표준 규격',
    standardsSubtitle: '본 아티클 작성 및 검증 시 참조한 공식 표준 규격과 기술 문서입니다:',
    changelogTitle: '검수 및 변경 이력',
    relatedTools: '관련 브라우저 도구 바로 실행하기',
    openTool: '도구 열기',
    aboutHeading: 'DevToolz 엔지니어링 소개',
    aboutBody: 'DevToolz는 실무 개발자를 위한 웹 유틸리티와 기술 아키텍처 가이드를 함께 제공합니다. 모든 도구는 표준 Web API를 기반으로 사용자의 브라우저에서 로컬 실행되며 입력 데이터를 외부 서버로 전송하지 않습니다.',
    notFoundTitle: '요청하신 글을 찾을 수 없습니다',
    notFoundDesc: '존재하지 않거나 이동된 기술 아티클입니다. 블로그 목록에서 전체 기술 가이드를 확인해 보세요.',
  },
  ja: {
    backToBlog: '技術ブログ一覧に戻る',
    authorLabel: '執筆者',
    reviewerLabel: '技術査読者',
    purposeTitle: '執筆目的と適用範囲',
    published: '初版公開日',
    lastReviewed: '最終確認日',
    standardsTitle: '公式リファレンスおよび技術標準',
    standardsSubtitle: '本記事の執筆および技術検証で参照した公式仕様・ドキュメント一覧です：',
    changelogTitle: 'レビューおよび改訂履歴',
    relatedTools: '記事に関連するブラウザツールを試す',
    openTool: 'ツールを開く',
    aboutHeading: 'DevToolz エンジニアリングについて',
    aboutBody: 'DevToolzは、実践的な技術解説とブラウザ完結型の開発者ユーティリティを提供しています。すべてのツールは標準Web APIを用いて端末内で動作し、入力データを外部サーバーへ送信しません。',
    notFoundTitle: '記事が見つかりませんでした',
    notFoundDesc: 'お探しの技術記事は見つかりませんでした。技術ブログ一覧から他の解説記事をご覧ください。',
  },
};

export function BlogPost() {
  const { lang = 'en', id = '' } = useParams();
  const currentLang: BlogLang = lang === 'ko' || lang === 'ja' ? lang : 'en';
  const langPrefix = currentLang === 'en' ? '' : `/${currentLang}`;
  const copy = uiCopy[currentLang];

  const meta = id ? blogArticlesMetaMap[id] : undefined;
  const [articleBody, setArticleBody] = React.useState<React.ReactNode | null>(null);
  const [loadingBody, setLoadingBody] = React.useState<boolean>(Boolean(meta));

  React.useEffect(() => {
    let cancelled = false;
    if (!meta || !id) {
      setArticleBody(null);
      setLoadingBody(false);
      return;
    }
    setArticleBody(null);
    setLoadingBody(true);
    loadBlogBundle(currentLang)
      .then(async (bundle) => {
        if (cancelled) return;
        if (bundle[id]) {
          setArticleBody(bundle[id]);
          return;
        }
        if (currentLang !== 'en') {
          const fallback = await loadBlogBundle('en');
          if (!cancelled) setArticleBody(fallback[id] ?? null);
          return;
        }
        setArticleBody(null);
      })
      .finally(() => {
        if (!cancelled) setLoadingBody(false);
      });
    return () => {
      cancelled = true;
    };
  }, [currentLang, id, meta]);

  if (!meta) {
    return (
      <div className="max-w-3xl mx-auto py-12 text-center space-y-6">
        <SEO
          title={`${copy.notFoundTitle} | DevToolz`}
          description={copy.notFoundDesc}
          url={`${langPrefix}/blog/${id}`}
          noindex={true}
        />
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{copy.notFoundTitle}</h1>
        <p className="text-slate-600 dark:text-slate-400">{copy.notFoundDesc}</p>
        <Link
          to={`${langPrefix}/blog/`}
          className="inline-flex items-center px-5 py-2.5 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-colors"
        >
          <ChevronLeft className="w-4 h-4 mr-1.5" />
          {copy.backToBlog}
        </Link>
      </div>
    );
  }

  const displayTitle = meta.title[currentLang];
  const displayDesc = meta.excerpt[currentLang];

  return (
    <div className="max-w-4xl mx-auto py-6 sm:py-8 min-w-0">
      <SEO
        title={`${displayTitle} | DevToolz`}
        description={displayDesc}
        url={`${langPrefix}/blog/${id}/`}
        pageType="Article"
        datePublished={meta.date}
        dateModified={meta.lastReviewed}
        authorName={meta.author[currentLang]}
        reviewerName={meta.reviewer[currentLang]}
        articleSection={meta.category[currentLang]}
        standardCitations={meta.standards.map((ref) => ({
          name: `${ref.code} — ${ref.title}`,
          url: ref.url,
        }))}
      />

      <header className="mb-8 min-w-0">
        <Link
          to={`${langPrefix}/blog/`}
          className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors mb-5"
        >
          <ChevronLeft className="w-4 h-4 mr-1 shrink-0" />
          {copy.backToBlog}
        </Link>

        <div className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2.5 break-words">
          {meta.category[currentLang]}
        </div>

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight mb-5 [text-wrap:balance] break-words">
          {displayTitle}
        </h1>

        {/* Author, Reviewer, Dates & Read Time Metadata Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700/80 text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-5">
          <div className="inline-flex items-start gap-2 min-w-0">
            <User className="w-4 h-4 mt-0.5 text-slate-500 dark:text-slate-400 shrink-0" />
            <div className="min-w-0 break-words">
              <span className="text-slate-500 dark:text-slate-400 mr-1.5">{copy.authorLabel}:</span>
              <span className="font-medium text-slate-900 dark:text-white">{meta.author[currentLang]}</span>
            </div>
          </div>
          <div className="inline-flex items-start gap-2 min-w-0">
            <ShieldCheck className="w-4 h-4 mt-0.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <div className="min-w-0 break-words">
              <span className="text-slate-500 dark:text-slate-400 mr-1.5">{copy.reviewerLabel}:</span>
              <span className="font-medium text-slate-900 dark:text-white">{meta.reviewer[currentLang]}</span>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 sm:col-span-2 pt-2 border-t border-slate-200/80 dark:border-slate-700/80 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
            <span className="inline-flex items-center">
              <Calendar className="w-3.5 h-3.5 mr-1.5 shrink-0" />
              {copy.published}: {meta.date}
            </span>
            <span className="inline-flex items-center text-emerald-700 dark:text-emerald-400 font-medium">
              <RefreshCw className="w-3.5 h-3.5 mr-1.5 shrink-0" />
              {copy.lastReviewed}: {meta.lastReviewed}
            </span>
            <span className="inline-flex items-center">
              <Clock className="w-3.5 h-3.5 mr-1.5 shrink-0" />
              {meta.readTime[currentLang]}
            </span>
          </div>
        </div>

        {/* Writing Purpose Dossier Box */}
        <div className="rounded-xl bg-blue-50/60 dark:bg-blue-950/25 border border-blue-200/80 dark:border-blue-900/50 p-4 sm:p-5 min-w-0">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300 mb-1.5">
            <Target className="w-4 h-4 shrink-0" />
            <span>{copy.purposeTitle}</span>
          </div>
          <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed break-words">
            {meta.purpose[currentLang]}
          </p>
        </div>
      </header>

      <article className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-5 sm:p-6 md:p-10 min-w-0">
        {loadingBody ? (
          <div className="space-y-4 animate-pulse" aria-busy="true">
            <div className="h-5 w-2/3 rounded bg-slate-200 dark:bg-slate-700" />
            <div className="h-4 w-full rounded bg-slate-200 dark:bg-slate-700" />
            <div className="h-4 w-11/12 rounded bg-slate-200 dark:bg-slate-700" />
            <div className="h-4 w-4/5 rounded bg-slate-200 dark:bg-slate-700" />
          </div>
        ) : (
          articleBody ?? <p className="text-slate-600 dark:text-slate-400">{copy.notFoundDesc}</p>
        )}
      </article>

      {meta.standards.length > 0 && (
        <section className="mt-8 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 min-w-0">
          <div className="flex items-center gap-2 mb-1.5">
            <BookMarked className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {copy.standardsTitle}
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 break-words">
            {copy.standardsSubtitle}
          </p>
          <ul className="divide-y divide-slate-200 dark:divide-slate-700">
            {meta.standards.map((ref) => (
              <li key={ref.url} className="py-3 first:pt-0 last:pb-0">
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-4 text-sm hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  <div className="min-w-0 break-words">
                    <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                      {ref.code}
                    </span>
                    <span className="text-slate-600 dark:text-slate-400 ml-2">
                      — {ref.title}
                    </span>
                  </div>
                  <ExternalLink className="w-4 h-4 shrink-0 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 mt-0.5" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {meta.revisionHistory.length > 0 && (
        <section className="mt-6 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 min-w-0">
          <div className="flex items-center gap-2 mb-4">
            <History className="w-5 h-5 text-slate-600 dark:text-slate-300 shrink-0" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {copy.changelogTitle}
            </h2>
          </div>
          <ul className="space-y-3">
            {meta.revisionHistory.map((entry) => (
              <li
                key={entry.date}
                className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 text-sm"
              >
                <span className="font-mono text-xs font-semibold text-slate-700 dark:text-slate-300 tabular-nums shrink-0">
                  {entry.date}
                </span>
                <span className="text-slate-600 dark:text-slate-400 leading-relaxed break-words min-w-0">
                  {entry.summary[currentLang]}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {meta.relatedTools.length > 0 && (
        <section className="mt-8 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 min-w-0">
          <div className="flex items-center gap-2 mb-4">
            <Wrench className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {copy.relatedTools}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {meta.relatedTools.map((tool) => (
              <Link
                key={tool.id}
                to={`${langPrefix}/${tool.id}/`}
                className="flex items-center justify-between p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-emerald-500 transition-colors min-w-0"
              >
                <span className="font-semibold text-slate-900 dark:text-white text-sm break-words min-w-0">
                  {tool.name[currentLang]}
                </span>
                <span className="inline-flex items-center text-xs font-semibold text-emerald-600 dark:text-emerald-400 whitespace-nowrap ml-2 shrink-0">
                  {copy.openTool}
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="mt-10 pt-8 border-t border-slate-200 dark:border-slate-700 min-w-0">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
          {copy.aboutHeading}
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed break-words">
          {copy.aboutBody}
        </p>
      </div>
    </div>
  );
}
