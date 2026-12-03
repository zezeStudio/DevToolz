import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, Calendar, Clock, User, Wrench, ArrowRight } from 'lucide-react';
import { SEO } from '../components/SEO';
import { blogArticles } from './blogData';
import { blogArticlesKo } from './blogDataKo';
import { blogArticlesJa } from './blogDataJa';
import { blogArticlesMetaMap, BlogLang } from '../data/blogMeta';

const uiCopy: Record<BlogLang, {
  backToBlog: string;
  author: string;
  relatedTools: string;
  openTool: string;
  aboutHeading: string;
  aboutBody: string;
  notFoundTitle: string;
  notFoundDesc: string;
}> = {
  en: {
    backToBlog: 'Back to Engineering Blog',
    author: 'DevToolz Engineering Team',
    relatedTools: 'Try the Related Tools in Your Browser',
    openTool: 'Open Tool',
    aboutHeading: 'About DevToolz',
    aboutBody: 'DevToolz publishes practical technical guides alongside browser-based developer utilities. Every tool runs locally on your device using standard Web APIs without transmitting payloads to external servers.',
    notFoundTitle: 'Article Not Found',
    notFoundDesc: 'The requested technical article could not be found. Browse our engineering blog to view all available guides.',
  },
  ko: {
    backToBlog: '기술 블로그 목록으로 돌아가기',
    author: 'DevToolz 엔지니어링 팀',
    relatedTools: '본문과 관련된 브라우저 도구 바로 실행하기',
    openTool: '도구 열기',
    aboutHeading: 'DevToolz 소개',
    aboutBody: 'DevToolz는 실무 개발자를 위한 웹 유틸리티와 기술 아키텍처 가이드를 함께 제공합니다. 모든 도구는 표준 Web API를 기반으로 사용자의 브라우저에서 로컬 실행되며 입력 데이터를 외부 서버로 전송하지 않습니다.',
    notFoundTitle: '요청하신 글을 찾을 수 없습니다',
    notFoundDesc: '존재하지 않거나 이동된 기술 아티클입니다. 블로그 목록에서 전체 기술 가이드를 확인해 보세요.',
  },
  ja: {
    backToBlog: '技術ブログ一覧に戻る',
    author: 'DevToolz エンジニアリングチーム',
    relatedTools: '記事に関連するブラウザツールを試す',
    openTool: 'ツールを開く',
    aboutHeading: 'DevToolzについて',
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

  const getArticleContent = (postId: string): React.ReactNode | null => {
    if (currentLang === 'ko' && blogArticlesKo[postId]) {
      return blogArticlesKo[postId];
    }
    if (currentLang === 'ja' && blogArticlesJa[postId]) {
      return blogArticlesJa[postId];
    }
    if (blogArticles[postId]) {
      return blogArticles[postId];
    }
    return null;
  };

  const articleBody = getArticleContent(id);

  if (!meta || !articleBody) {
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
          to={`${langPrefix}/blog`}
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
    <div className="max-w-4xl mx-auto py-8">
      <SEO
        title={`${displayTitle} | DevToolz`}
        description={displayDesc}
        url={`${langPrefix}/blog/${id}/`}
        applicationCategory="BlogPosting"
        datePublished={meta.date}
      />

      <div className="mb-8">
        <Link
          to={`${langPrefix}/blog/`}
          className="inline-flex items-center text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors mb-6"
        >
          <ChevronLeft className="w-4 h-4 mr-1" />
          {copy.backToBlog}
        </Link>

        <div className="mb-3">
          <span className="inline-block px-3 py-1 rounded-md text-xs font-semibold bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-200/70 dark:border-blue-800/60">
            {meta.category[currentLang]}
          </span>
        </div>

        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight mb-6">
          {displayTitle}
        </h1>

        <div className="flex flex-wrap items-center text-sm text-slate-500 dark:text-slate-400 gap-x-5 gap-y-2">
          <span className="flex items-center">
            <User className="w-4 h-4 mr-1.5" />
            {copy.author}
          </span>
          <span className="flex items-center">
            <Calendar className="w-4 h-4 mr-1.5" />
            {meta.date}
          </span>
          <span className="flex items-center">
            <Clock className="w-4 h-4 mr-1.5" />
            {meta.readTime[currentLang]}
          </span>
        </div>
      </div>

      <article className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 p-6 md:p-10">
        {articleBody}
      </article>

      {meta.relatedTools.length > 0 && (
        <section className="mt-10 bg-slate-50 dark:bg-slate-800/60 rounded-2xl border border-slate-200 dark:border-slate-700 p-6">
          <div className="flex items-center gap-2 mb-4">
            <Wrench className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">{copy.relatedTools}</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {meta.relatedTools.map((tool) => (
              <Link
                key={tool.id}
                to={`${langPrefix}/${tool.id}/`}
                className="flex items-center justify-between p-4 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-emerald-500 transition-colors"
              >
                <span className="font-semibold text-slate-900 dark:text-white text-sm">
                  {tool.name[currentLang]}
                </span>
                <span className="inline-flex items-center text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  {copy.openTool}
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="mt-10 pt-8 border-t border-slate-200 dark:border-slate-700">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{copy.aboutHeading}</h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          {copy.aboutBody}
        </p>
      </div>
    </div>
  );
}
