import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BookOpen, Calendar, Clock, ChevronRight, RefreshCw, UserCheck } from 'lucide-react';
import { SEO } from '../components/SEO';
import {
  BLOG_CATEGORIES,
  blogArticlesMeta,
  BlogCategoryId,
  BlogLang,
} from '../data/blogMeta';

const blogPageCopy: Record<BlogLang, {
  seoTitle: string;
  seoDesc: string;
  kicker: string;
  heading: string;
  subtitle: string;
  categoriesLabel: string;
  allCategories: string;
  articlesUnit: string;
  reviewedLabel: string;
  readMore: string;
}> = {
  en: {
    seoTitle: 'Engineering Blog & Technical Guides | DevToolz',
    seoDesc: '18 in-depth engineering articles across 5 categories: Data Processing & JSON, Web Security & Cryptography, Programming & Development, AI Engineering, and Production Troubleshooting.',
    kicker: 'DevToolz Engineering Knowledge Base',
    heading: 'DevToolz Engineering Blog',
    subtitle: 'Eighteen trilingual engineering guides across five core disciplines—complete with writing purpose, author & reviewer verification, runnable TypeScript snippets, verified execution outputs, official specs, and companion browser tools.',
    categoriesLabel: 'Five Core Engineering Categories',
    allCategories: 'All Categories',
    articlesUnit: 'articles',
    reviewedLabel: 'Reviewed',
    readMore: 'Read Full Article',
  },
  ko: {
    seoTitle: '엔지니어링 블로그 & 기술 가이드 | DevToolz',
    seoDesc: '데이터 처리 및 JSON, 웹 보안 및 암호학, 프로그래밍 및 개발, AI 엔지니어링, 실무 문제 해결 5대 카테고리로 구성된 18편의 심층 기술 아티클.',
    kicker: 'DevToolz 엔지니어링 지식 베이스',
    heading: 'DevToolz 기술 블로그',
    subtitle: '5개 핵심 분야로 체계화된 18편의 3개국어 기술 아티클입니다. 모든 글에 작성 목적, 작성자·검수자, 실행 가능한 코드와 분리된 출력 결과, 실무 사례, 주의사항 및 공식 표준 참고 자료를 포함합니다.',
    categoriesLabel: '5대 기술 아티클 카테고리',
    allCategories: '전체 보기',
    articlesUnit: '편',
    reviewedLabel: '검토일',
    readMore: '전체 글 읽기',
  },
  ja: {
    seoTitle: '技術ブログ & エンジニアリングガイド | DevToolz',
    seoDesc: 'データ処理とJSON、Webセキュリティと暗号技術、プログラミング・開発、AIエンジニアリング、実務トラブルシューティングの5領域・全18本の技術記事。',
    kicker: 'DevToolz エンジニアリングナレッジベース',
    heading: 'DevToolz 技術ブログ',
    subtitle: '5つの技術領域に整理された全18本の3言語エンジニアリング解説です。全記事に執筆目的、著者・査読者、実行可能コードと独立した実行結果、実務事例、注意点、公式仕様リファレンスを備えています。',
    categoriesLabel: '5つの専門カテゴリ体系',
    allCategories: 'すべて表示',
    articlesUnit: '本',
    reviewedLabel: '最終確認',
    readMore: '記事を読む',
  },
};

export function Blog() {
  const { lang = 'en' } = useParams();
  const currentLang: BlogLang = lang === 'ko' || lang === 'ja' ? lang : 'en';
  const langPrefix = currentLang === 'en' ? '' : `/${currentLang}`;
  const copy = blogPageCopy[currentLang];

  const [selectedCategory, setSelectedCategory] = useState<'ALL' | BlogCategoryId>('ALL');

  const categoryCounts = useMemo(() => {
    const counts: Record<BlogCategoryId, number> = {
      'data-json': 0,
      'web-security': 0,
      'programming-dev': 0,
      'ai-engineering': 0,
      troubleshooting: 0,
    };
    blogArticlesMeta.forEach((post) => {
      counts[post.categoryId] += 1;
    });
    return counts;
  }, []);

  const visiblePosts = useMemo(() => {
    if (selectedCategory === 'ALL') return blogArticlesMeta;
    return blogArticlesMeta.filter((post) => post.categoryId === selectedCategory);
  }, [selectedCategory]);

  const blogListSchema = useMemo(
    () => [
      {
        '@type': 'ItemList',
        itemListElement: blogArticlesMeta.map((post, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: post.title[currentLang],
          url: `https://www.zezelab.xyz${langPrefix}/blog/${post.id}/`,
        })),
      },
    ],
    [currentLang, langPrefix]
  );

  return (
    <div className="max-w-5xl mx-auto space-y-8 min-w-0">
      <SEO
        title={copy.seoTitle}
        description={copy.seoDesc}
        url={`${langPrefix}/blog/`}
        pageType="CollectionPage"
        schema={blogListSchema}
      />

      {/* Page Header & 5-Category Filter Tabs */}
      <header className="border-b border-slate-200 dark:border-slate-700 pb-6 min-w-0">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2">
          <BookOpen className="w-4 h-4 shrink-0" />
          <span>{copy.kicker}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white [text-wrap:balance]">
          {copy.heading}
        </h1>
        <p className="mt-2.5 text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl text-sm sm:text-base break-words">
          {copy.subtitle}
        </p>

        {/* 5-Category Architecture Overview Cards */}
        <div className="mt-6">
          <div className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
            {copy.categoriesLabel}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            {BLOG_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(active ? 'ALL' : cat.id)}
                  aria-pressed={active}
                  className={`min-w-0 text-left p-3.5 rounded-xl border transition-colors flex flex-col justify-between ${
                    active
                      ? 'bg-blue-50/80 dark:bg-blue-950/40 border-blue-500 dark:border-blue-400'
                      : 'bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 hover:border-blue-400 dark:hover:border-blue-500'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-mono text-xs font-semibold text-blue-600 dark:text-blue-400 tabular-nums">
                        {cat.code}
                      </span>
                      <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                        {categoryCounts[cat.id]} {copy.articlesUnit}
                      </span>
                    </div>
                    <div className="font-bold text-sm text-slate-900 dark:text-white leading-snug break-words">
                      {cat.shortName[currentLang]}
                    </div>
                    <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed break-words">
                      {cat.topics[currentLang]}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Filter Bar */}
        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('ALL')}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors min-h-[38px] ${
              selectedCategory === 'ALL'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {copy.allCategories} ({blogArticlesMeta.length})
          </button>
          {BLOG_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors min-h-[38px] ${
                selectedCategory === cat.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat.title[currentLang]} ({categoryCounts[cat.id]})
            </button>
          ))}
        </div>
      </header>

      {/* Article Cards Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {visiblePosts.map((post) => (
          <article
            key={post.id}
            className="min-w-0 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col items-start p-6"
          >
            <div className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2 break-words">
              {post.category[currentLang]}
            </div>

            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2.5 leading-snug [text-wrap:balance] break-words w-full">
              <Link
                to={`${langPrefix}/blog/${post.id}/`}
                className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                {post.title[currentLang]}
              </Link>
            </h2>

            <div className="flex flex-wrap items-center text-xs text-slate-500 dark:text-slate-400 mb-3 gap-x-3 gap-y-1.5 tabular-nums w-full">
              <span className="inline-flex items-center">
                <Calendar className="w-3.5 h-3.5 mr-1 shrink-0" />
                {post.date}
              </span>
              <span className="inline-flex items-center text-emerald-700 dark:text-emerald-400 font-medium">
                <RefreshCw className="w-3 h-3 mr-1 shrink-0" />
                {copy.reviewedLabel} {post.lastReviewed}
              </span>
              <span className="inline-flex items-center">
                <Clock className="w-3.5 h-3.5 mr-1 shrink-0" />
                {post.readTime[currentLang]}
              </span>
            </div>

            <p className="text-slate-600 dark:text-slate-400 mb-4 flex-grow text-sm leading-relaxed break-words w-full">
              {post.excerpt[currentLang]}
            </p>

            <div className="text-xs text-slate-500 dark:text-slate-400 mb-4 inline-flex items-center gap-1.5 min-w-0 max-w-full">
              <UserCheck className="w-3.5 h-3.5 shrink-0 text-slate-400" />
              <span className="truncate">{post.author[currentLang]}</span>
            </div>

            <Link
              to={`${langPrefix}/blog/${post.id}/`}
              className="inline-flex items-center text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 mt-auto"
            >
              {copy.readMore} <ChevronRight className="w-4 h-4 ml-1 shrink-0" />
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
