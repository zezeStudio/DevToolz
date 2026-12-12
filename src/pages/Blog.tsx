import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BookOpen, Calendar, Clock, ChevronRight, RefreshCw } from 'lucide-react';
import { SEO } from '../components/SEO';
import { blogArticlesMeta, BlogLang } from '../data/blogMeta';

const blogPageCopy: Record<BlogLang, {
  seoTitle: string;
  seoDesc: string;
  kicker: string;
  heading: string;
  subtitle: string;
  allCategories: string;
  reviewedLabel: string;
  readMore: string;
}> = {
  en: {
    seoTitle: 'Engineering Blog & Technical Guides | DevToolz',
    seoDesc: 'In-depth engineering articles on TypeScript interfaces, JWT security, regular expressions, Web Crypto entropy, and LLM prompt architecture.',
    kicker: 'DevToolz Knowledge Base',
    heading: 'DevToolz Engineering Blog',
    subtitle: 'Original technical guides with runnable code examples, official RFC/W3C standard references, and regularly reviewed engineering notes.',
    allCategories: 'All Topics',
    reviewedLabel: 'Reviewed',
    readMore: 'Read Full Article',
  },
  ko: {
    seoTitle: '엔지니어링 블로그 & 기술 가이드 | DevToolz',
    seoDesc: 'TypeScript 인터페이스, JWT 보안, 정규표현식 백트래킹, Web Crypto 엔트로피 및 LLM 프롬프트 설계에 대한 실무 기술 아티클.',
    kicker: 'DevToolz 기술 지식 라이브러리',
    heading: 'DevToolz 기술 블로그',
    subtitle: '실행 가능한 코드 예제, 공식 RFC/W3C 표준 규격 근거, 정기 기술 검수 이력을 포함한 실무 엔지니어링 가이드를 제공합니다.',
    allCategories: '전체 주제',
    reviewedLabel: '검수일',
    readMore: '전체 글 읽기',
  },
  ja: {
    seoTitle: '技術ブログ & エンジニアリングガイド | DevToolz',
    seoDesc: 'TypeScript設計、JWTセキュリティ、正規表現バックトラッキング対策、Web Crypto、LLMプロンプト設計の実践的技術記事。',
    kicker: 'DevToolz 技術ナレッジベース',
    heading: 'DevToolz 技術ブログ',
    subtitle: '実行可能なコード例、公式RFC/W3C仕様の出典、定期レビュー履歴を備えた実践的なエンジニアリング解説記事を掲載しています。',
    allCategories: 'すべて',
    reviewedLabel: '最終確認',
    readMore: '記事を読む',
  },
};

export function Blog() {
  const { lang = 'en' } = useParams();
  const currentLang: BlogLang = lang === 'ko' || lang === 'ja' ? lang : 'en';
  const langPrefix = currentLang === 'en' ? '' : `/${currentLang}`;
  const copy = blogPageCopy[currentLang];

  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const categories = useMemo(() => {
    const seen = new Set<string>();
    blogArticlesMeta.forEach((post) => seen.add(post.category[currentLang]));
    return Array.from(seen);
  }, [currentLang]);

  const visiblePosts = useMemo(() => {
    if (selectedCategory === 'ALL') return blogArticlesMeta;
    return blogArticlesMeta.filter((post) => post.category[currentLang] === selectedCategory);
  }, [selectedCategory, currentLang]);

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <SEO
        title={copy.seoTitle}
        description={copy.seoDesc}
        url={`${langPrefix}/blog`}
        applicationCategory="BlogPosting"
      />

      <div className="border-b border-slate-200 dark:border-slate-700 pb-6">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2">
          <BookOpen className="w-4 h-4 shrink-0" />
          <span>{copy.kicker}</span>
        </div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{copy.heading}</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl">
          {copy.subtitle}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('ALL')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
              selectedCategory === 'ALL'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {copy.allCategories} ({blogArticlesMeta.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {visiblePosts.map((post) => (
          <article
            key={post.id}
            className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow overflow-hidden flex flex-col items-start p-6"
          >
            <div className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-2">
              {post.category[currentLang]}
            </div>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2.5 leading-snug">
              <Link
                to={`${langPrefix}/blog/${post.id}/`}
                className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                {post.title[currentLang]}
              </Link>
            </h2>

            <div className="flex flex-wrap items-center text-xs text-slate-500 dark:text-slate-400 mb-3.5 gap-x-3 gap-y-1 tabular-nums">
              <span className="inline-flex items-center">
                <Calendar className="w-3.5 h-3.5 mr-1 shrink-0" />
                {post.date}
              </span>
              <span className="inline-flex items-center text-emerald-700 dark:text-emerald-400">
                <RefreshCw className="w-3 h-3 mr-1 shrink-0" />
                {copy.reviewedLabel} {post.lastReviewed}
              </span>
              <span className="inline-flex items-center">
                <Clock className="w-3.5 h-3.5 mr-1 shrink-0" />
                {post.readTime[currentLang]}
              </span>
            </div>

            <p className="text-slate-600 dark:text-slate-400 mb-5 flex-grow text-sm leading-relaxed">
              {post.excerpt[currentLang]}
            </p>

            <Link
              to={`${langPrefix}/blog/${post.id}/`}
              className="inline-flex items-center text-sm font-semibold text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 mt-auto"
            >
              {copy.readMore} <ChevronRight className="w-4 h-4 ml-1" />
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
