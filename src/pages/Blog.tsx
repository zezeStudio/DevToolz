import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BookOpen, Calendar, Clock, ChevronRight, Layers } from 'lucide-react';
import { SEO } from '../components/SEO';
import { blogArticlesMeta, BlogLang } from '../data/blogMeta';

const blogPageCopy: Record<BlogLang, {
  seoTitle: string;
  seoDesc: string;
  heading: string;
  subtitle: string;
  allCategories: string;
  readMore: string;
}> = {
  en: {
    seoTitle: 'Engineering Blog & Technical Guides | DevToolz',
    seoDesc: 'In-depth engineering articles on TypeScript interfaces, JWT security, regular expressions, Web Crypto entropy, and LLM prompt architecture.',
    heading: 'DevToolz Engineering Blog',
    subtitle: 'Original technical guides, security deep dives, and practical architecture notes written for web engineers and AI builders.',
    allCategories: 'All Topics',
    readMore: 'Read Full Article',
  },
  ko: {
    seoTitle: '엔지니어링 블로그 & 기술 가이드 | DevToolz',
    seoDesc: 'TypeScript 인터페이스, JWT 보안, 정규표현식 백트래킹, Web Crypto 엔트로피 및 LLM 프롬프트 설계에 대한 실무 기술 아티클.',
    heading: 'DevToolz 기술 블로그',
    subtitle: '웹 개발자와 AI 엔지니어를 위한 실무 아키텍처, 보안 점검 가이드, 알고리즘 심층 해설을 제공합니다.',
    allCategories: '전체 주제',
    readMore: '전체 글 읽기',
  },
  ja: {
    seoTitle: '技術ブログ & エンジニアリングガイド | DevToolz',
    seoDesc: 'TypeScript設計、JWTセキュリティ、正規表現バックトラッキング対策、Web Crypto、LLMプロンプト設計の実践的技術記事。',
    heading: 'DevToolz 技術ブログ',
    subtitle: 'WebエンジニアとAI開発者のためのアーキテクチャ解説、セキュリティ実践ガイド、アルゴリズム深掘り記事を掲載しています。',
    allCategories: 'すべて',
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
        <div className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400 mb-2">
          <BookOpen className="w-4 h-4" />
          <span>DevToolz Knowledge Base</span>
        </div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{copy.heading}</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400 leading-relaxed">
          {copy.subtitle}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('ALL')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              selectedCategory === 'ALL'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-100 dark:bg-slate-700/60 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {copy.allCategories} ({blogArticlesMeta.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 dark:bg-slate-700/60 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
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
            <div className="flex flex-wrap items-center text-xs text-slate-500 dark:text-slate-400 mb-3 gap-x-4 gap-y-1">
              <span className="inline-flex items-center font-semibold text-blue-600 dark:text-blue-400">
                <Layers className="w-3.5 h-3.5 mr-1" />
                {post.category[currentLang]}
              </span>
              <span className="flex items-center">
                <Calendar className="w-3.5 h-3.5 mr-1" />
                {post.date}
              </span>
              <span className="flex items-center">
                <Clock className="w-3.5 h-3.5 mr-1" />
                {post.readTime[currentLang]}
              </span>
            </div>

            <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-2 leading-tight">
              <Link
                to={`${langPrefix}/blog/${post.id}/`}
                className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                {post.title[currentLang]}
              </Link>
            </h2>

            <p className="text-slate-600 dark:text-slate-400 mb-6 flex-grow text-sm leading-relaxed">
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
