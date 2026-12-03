import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Link, useParams, useLocation } from 'react-router-dom';
import { Code2, Key, Type, ArrowRight, Binary, Link as LinkIcon, Search, Shield, Terminal, FileText, FileJson, Palette, Fingerprint, Hash, Clock, QrCode, FileDiff, Image as ImageIcon, Bot, Braces, Layers, Calculator, Star, PinOff, Activity, TrendingUp, BookOpen, Store, ScanFace } from 'lucide-react';
import { SEO } from '../components/SEO';
import { useTranslation } from 'react-i18next';
import { useFavorites } from '../hooks/useFavorites';
import { FavoriteButton } from '../components/FavoriteButton';
import { useToolUsage } from '../hooks/useToolUsage';
import { useShortcuts } from '../components/ShortcutProvider';
import type { SearchableTool } from '../data/searchTools';
import { blogArticlesMeta, BlogLang } from '../data/blogMeta';

let kakaoScriptScheduled = false;

function KakaoAd({
  unit = 'DAN-bjHuQZDtMivOytId',
  width = 728,
  height = 90,
}: {
  unit?: string;
  width?: number;
  height?: number;
}) {
  useEffect(() => {
    if (kakaoScriptScheduled) return;
    kakaoScriptScheduled = true;

    const injectScript = () => {
      const existing = document.querySelector('script[data-kakao-adfit="true"]');
      if (existing) existing.remove();
      const script = document.createElement('script');
      script.src = '//t1.kakaocdn.net/kas/static/ba.min.js';
      script.async = true;
      script.type = 'text/javascript';
      script.dataset.kakaoAdfit = 'true';
      document.body.appendChild(script);
    };

    const timer = window.setTimeout(() => {
      if ('requestIdleCallback' in window) {
        (window as unknown as { requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => void }).requestIdleCallback(injectScript, { timeout: 1200 });
      } else {
        injectScript();
      }
    }, 150);

    return () => {
      window.clearTimeout(timer);
      kakaoScriptScheduled = false;
    };
  }, [unit]);

  const minHeightClass =
    height === 250
      ? 'min-h-[250px]'
      : height === 50
        ? 'min-h-[50px]'
        : 'min-h-[90px]';

  return (
    <div
      className={`flex justify-center w-full my-8 overflow-hidden ${minHeightClass}`}
    >
      <ins
        className="kakao_ad_area"
        style={{ display: 'none' }}
        data-ad-unit={unit}
        data-ad-width={String(width)}
        data-ad-height={String(height)}
      ></ins>
    </div>
  );
}

export function Home() {
  const { t } = useTranslation();
  const { lang } = useParams();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState(() => new URLSearchParams(location.search).get('q') || '');
  const [sortMode, setSortMode] = useState<'category' | 'popular'>('category');
  const [extraSearchIndex, setExtraSearchIndex] = useState<SearchableTool[] | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const loadSearchIndex = () => {
    if (extraSearchIndex) return;
    void import('../data/searchTools').then((m) => {
      setExtraSearchIndex(m.SEARCHABLE_TOOLS);
    });
  };

  useEffect(() => {
    const qParam = new URLSearchParams(location.search).get('q');
    if (qParam !== null) {
      setSearchQuery(qParam);
    }
  }, [location.search]);

  useEffect(() => {
    const hashId = location.hash?.replace(/^#/, '');
    if (hashId && ['ai', 'developer', 'design', 'text', 'security'].includes(hashId)) {
      setSortMode('category');
      const timer = window.setTimeout(() => {
        document.getElementById(hashId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [location.hash]);

  const currentLang = lang === 'ko' || lang === 'ja' ? lang : 'en';
  const langPrefix = currentLang === 'en' ? '' : `/${currentLang}`;
  const { favorites, isFavorite, toggleFavorite } = useFavorites();
  const { usageMap } = useToolUsage();
  const { openSearch, modKey } = useShortcuts();

  const tools = useMemo(() => {
    const rawTools = [
      {
      name: t('home.tools.json.name'),
      description: t('home.tools.json.desc'),
      icon: Code2,
      path: `${langPrefix}/json-formatter/`,
      color: 'bg-emerald-500',
      category: 'developer'
    },
    {
      name: t('home.tools.base64.name'),
      description: t('home.tools.base64.desc'),
      icon: Binary,
      path: `${langPrefix}/base64-converter/`,
      color: 'bg-slate-800',
      category: 'developer'
    },
    {
      name: t('home.tools.url.name'),
      description: t('home.tools.url.desc'),
      icon: LinkIcon,
      path: `${langPrefix}/url-encoder/`,
      color: 'bg-indigo-500',
      category: 'developer'
    },
    {
      name: t('home.tools.jwt.name'),
      description: t('home.tools.jwt.desc'),
      icon: FileJson,
      path: `${langPrefix}/jwt-decoder/`,
      color: 'bg-teal-500',
      category: 'developer'
    },
    {
      name: t('home.tools.color.name'),
      description: t('home.tools.color.desc'),
      icon: Palette,
      path: `${langPrefix}/color-converter/`,
      color: 'bg-pink-500',
      category: 'design'
    },
    {
      name: t('home.tools.text.name'),
      description: t('home.tools.text.desc'),
      icon: Type,
      path: `${langPrefix}/text-analyzer/`,
      color: 'bg-purple-500',
      category: 'text'
    },
    {
      name: t('home.tools.markdown.name'),
      description: t('home.tools.markdown.desc'),
      icon: FileText,
      path: `${langPrefix}/markdown-editor/`,
      color: 'bg-slate-700',
      category: 'text'
    },
    {
      name: t('home.tools.password.name'),
      description: t('home.tools.password.desc'),
      icon: Key,
      path: `${langPrefix}/password-generator/`,
      color: 'bg-green-500',
      category: 'security'
    },
    {
      name: t('home.tools.uuid.name'),
      description: t('home.tools.uuid.desc'),
      icon: Fingerprint,
      path: `${langPrefix}/uuid-generator/`,
      color: 'bg-indigo-600',
      category: 'developer'
    },
    {
      name: t('home.tools.hash.name'),
      description: t('home.tools.hash.desc'),
      icon: Hash,
      path: `${langPrefix}/hash-generator/`,
      color: 'bg-red-500',
      category: 'security'
    },
    {
      name: t('home.tools.unix.name'),
      description: t('home.tools.unix.desc'),
      icon: Clock,
      path: `${langPrefix}/unix-timestamp/`,
      color: 'bg-cyan-600',
      category: 'developer'
    },
    {
      name: t('home.tools.qr.name'),
      description: t('home.tools.qr.desc'),
      icon: QrCode,
      path: `${langPrefix}/qr-code/`,
      color: 'bg-yellow-500',
      category: 'design'
    },
    {
      name: t('home.tools.regex.name'),
      description: t('home.tools.regex.desc'),
      icon: Search,
      path: `${langPrefix}/regex-tester/`,
      color: 'bg-slate-800',
      category: 'developer'
    },
    {
      name: t('home.tools.diff.name'),
      description: t('home.tools.diff.desc'),
      icon: FileDiff,
      path: `${langPrefix}/diff-checker/`,
      color: 'bg-emerald-600',
      category: 'developer'
    },
    {
      name: t('home.tools.imageCompressor.name'),
      description: t('home.tools.imageCompressor.desc'),
      icon: ImageIcon,
      path: `${langPrefix}/image-compressor/`,
      color: 'bg-rose-500',
      category: 'design'
    },
    {
      name: t('nav.jsonTs') || 'JSON to TS Converter',
      description: t('jsonTs.desc') || 'Convert JSON objects to TypeScript interfaces instantly. Perfect for strongly typing your AI API responses.',
      icon: Code2,
      path: `${langPrefix}/json-to-ts/`,
      color: 'bg-emerald-600',
      category: 'ai',
      keywords: ['json', 'typescript', 'ts', 'converter', 'ai', 'interface']
    },
    {
      name: t('nav.tokenCounter') || 'Token Counter',
      description: t('tokenCounter.desc') || 'Calculate API tokens for your AI prompts and estimate costs for various models.',
      icon: Terminal,
      path: `${langPrefix}/token-counter/`,
      color: 'bg-teal-600',
      category: 'ai',
      keywords: ['token', 'counter', 'ai', 'gpt', 'claude', 'gemini', 'cost']
    },
    {
      name: t('nav.llmOptimizer') || 'LLM Context Optimizer',
      description: t('llm.subtitle') || 'Combine multiple code files into a clean token-optimized Markdown format for AI.',
      icon: Bot,
      path: `${langPrefix}/llm-optimizer/`,
      color: 'bg-blue-600',
      category: 'ai',
      keywords: ['ai', 'llm', 'context', 'compressor', 'optimizer', 'gpt', 'claude']
    },
    {
      name: t('nav.promptWrapper') || 'Prompt Wrapper',
      description: t('promptWrapper.subtitle') || 'Structure your AI prompts perfectly using XML tags or Markdown to reduce hallucinations.',
      icon: Braces,
      path: `${langPrefix}/prompt-wrapper/`,
      color: 'bg-indigo-600',
      category: 'ai',
      keywords: ['ai', 'prompt', 'xml', 'markdown', 'wrapper', 'claude']
    },
    {
      name: t('nav.chunkingSimulator') || 'Chunking Simulator',
      description: t('chunking.subtitle') || 'Visualize how text is split into chunks for Vector Embeddings (RAG).',
      icon: Layers,
      path: `${langPrefix}/chunking-simulator/`,
      color: 'bg-rose-600',
      category: 'ai',
      keywords: ['ai', 'chunking', 'simulator', 'rag', 'vector', 'embedding', 'llm']
    },
    {
      name: t('nav.systemPrompt') || 'System Prompt Generator',
      description: t('systemPrompt.subtitle') || 'Create rock-solid System Prompts to force Claude, ChatGPT, or Gemini into returning strictly valid JSON.',
      icon: Terminal,
      path: `${langPrefix}/system-prompt/`,
      color: 'bg-amber-600',
      category: 'ai',
      keywords: ['ai', 'system prompt', 'json', 'generator', 'chatgpt', 'gemini']
    },
    {
      name: t('nav.promptInjector') || 'Prompt Variable Injector',
      description: t('promptInjector.subtitle') || 'Dynamically inject variables into your AI prompt templates.',
      icon: Terminal,
      path: `${langPrefix}/prompt-variable-injector/`,
      color: 'bg-rose-500',
      category: 'ai',
      keywords: ['ai', 'prompt', 'template', 'injector', 'variables']
    },
    {
      name: t('nav.promptSplitter') || 'Prompt Token Splitter',
      description: t('promptSplitter.subtitle') || 'Split long texts into smaller LLM-friendly chunks.',
      icon: Layers,
      path: `${langPrefix}/prompt-token-splitter/`,
      color: 'bg-purple-500',
      category: 'ai',
      keywords: ['ai', 'prompt', 'split', 'chunk', 'tokens', 'limit']
    },
    {
      name: t('nav.llmPlayground') || 'LLM Parameter Playground',
      description: t('llmPlayground.subtitle') || 'Interactive guide to understand AI parameters.',
      icon: Layers,
      path: `${langPrefix}/llm-parameter-playground/`,
      color: 'bg-blue-500',
      category: 'ai',
      keywords: ['ai', 'llm', 'parameter', 'temperature', 'top-p', 'penalty']
    },
    {
      name: t('nav.xmlGuardrail') || 'XML Guardrail Generator',
      description: t('xmlGuardrail.subtitle') || 'Instantly generate XML system prompts.',
      icon: Terminal,
      path: `${langPrefix}/xml-guardrail-generator/`,
      color: 'bg-teal-500',
      category: 'ai',
      keywords: ['ai', 'prompt', 'xml', 'guardrail', 'system']
    },
    {
      name: t('nav.fewShotBuilder') || 'Few-Shot Example Builder',
      description: t('fewShotBuilder.subtitle') || 'Construct optimized few-shot examples.',
      icon: Layers,
      path: `${langPrefix}/few-shot-builder/`,
      color: 'bg-orange-500',
      category: 'ai',
      keywords: ['ai', 'few-shot', 'example', 'prompt', 'json', 'xml']
    },
    {
      name: t('nav.functionBuilder') || 'Function Payload Builder',
      description: t('functionBuilder.desc') || 'Visually build and format tools array for OpenAI, Anthropic, and Gemini function calling.',
      icon: Bot,
      path: `${langPrefix}/function-calling-builder/`,
      color: 'bg-indigo-500',
      category: 'ai',
      keywords: ['ai', 'function', 'openai', 'anthropic', 'gemini', 'tool', 'calling']
    },
    {
      name: t('nav.jsonSchema') || 'JSON Schema Generator',
      description: t('jsonSchema.desc') || 'Generate strict JSON Schemas for OpenAI and Gemini Structured Outputs.',
      icon: Bot,
      path: `${langPrefix}/json-schema-generator/`,
      color: 'bg-teal-500',
      category: 'ai',
      keywords: ['ai', 'json', 'schema', 'openai', 'gemini', 'structured', 'output']
    },
  ];
    const searchIndexById = extraSearchIndex
      ? new Map(extraSearchIndex.map(item => [item.id, item]))
      : null;
    return rawTools.map(tool => {
      const id = tool.path.replace(/^\/(?:ko|ja)\//, '').replace(/^\/|\/$/g, '');
      const indexed = searchIndexById?.get(id);
      const mergedKeywords = indexed
        ? Array.from(new Set([...(tool.keywords || []), ...indexed.keywords]))
        : (tool.keywords || []);
      return {
        ...tool,
        id,
        keywords: mergedKeywords,
        searchableHaystack: [
          tool.name,
          tool.description,
          id,
          indexed?.name.en || '',
          indexed?.name.ko || '',
          indexed?.name.ja || '',
          indexed?.description.en || '',
          ...mergedKeywords,
        ]
          .join(' ')
          .toLowerCase(),
      };
    });
  }, [t, langPrefix, extraSearchIndex]);

  const pinnedTools = useMemo(() => {
    if (favorites.length === 0) return [];
    return favorites
      .map(favId => tools.find(tool => tool.id === favId))
      .filter((tool): tool is typeof tools[0] => Boolean(tool));
  }, [favorites, tools]);

  const categories = [
    { id: 'ai', name: t('home.category.ai'), icon: Bot },
    { id: 'developer', name: t('home.category.developer'), icon: Terminal },
    { id: 'design', name: t('home.category.design'), icon: Palette },
    { id: 'text', name: t('home.category.text'), icon: FileText },
    { id: 'security', name: t('home.category.security'), icon: Shield },
  ];

  const filteredTools = useMemo(() => {
    const tokens = searchQuery.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (tokens.length === 0) return tools;
    return tools.filter(tool =>
      tokens.every(token => tool.searchableHaystack.includes(token))
    );
  }, [searchQuery, tools]);

  const toolsByCategory = useMemo(() => {
    const grouped: Record<string, typeof tools> = {};
    filteredTools.forEach(tool => {
      if (!grouped[tool.category]) {
        grouped[tool.category] = [];
      }
      grouped[tool.category].push(tool);
    });
    return grouped;
  }, [filteredTools]);

  const popularSortedTools = useMemo(() => {
    return [...filteredTools].sort((a, b) => {
      const usageDiff = (usageMap[b.id] || 0) - (usageMap[a.id] || 0);
      if (usageDiff !== 0) return usageDiff;
      const favDiff = (isFavorite(b.id) ? 1 : 0) - (isFavorite(a.id) ? 1 : 0);
      if (favDiff !== 0) return favDiff;
      return 0;
    });
  }, [filteredTools, usageMap, isFavorite]);

  const homeSchema = useMemo(() => [
    {
      "@type": "WebApplication",
      "name": "DevToolz",
      "description": t('home.subtitle'),
      "applicationCategory": "DeveloperApplication",
      "operatingSystem": "All",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "featureList": tools.map(tool => tool.name)
    },
    {
      "@type": "ItemList",
      "itemListElement": tools.map((tool, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "url": `https://www.zezelab.xyz${tool.path}`,
        "name": tool.name,
        "description": tool.description
      }))
    }
  ], [t, tools]);

  return (
    <>
      <SEO 
        title={t('home.pageTitle')}
        description={t('home.subtitle')}
        url={langPrefix ? `${langPrefix}/` : '/'}
        keywords={["AI tools", "LLM optimization", "prompt engineering", "JSON formatter", "developer tools", "JSON Schema Generator", "Token Counter", "Few-Shot Builder", "Function Calling Builder", "AI 프롬프트 최적화", "개발자 도구", "제제랩", "devtoolz"]}
        schema={homeSchema}
      />

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Hero Section */}
        <div className="text-center mb-10 md:mb-16">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight leading-[1.15] mb-4 md:mb-6">
            {t('home.title1')} <span className="text-emerald-600 dark:text-emerald-400">{t('home.title2')}</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto mb-8 md:mb-10 px-2">
            {t('home.subtitle')}
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto relative px-2 sm:px-0">
            <div className="absolute inset-y-0 left-0 pl-6 sm:pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 md:h-6 md:w-6 text-slate-500 dark:text-slate-400" />
            </div>
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onFocus={loadSearchIndex}
              onChange={(e) => {
                loadSearchIndex();
                setSearchQuery(e.target.value);
              }}
              className="block w-full pl-12 pr-24 py-3 md:py-4 border border-slate-300/80 hover:border-slate-400/80 dark:border-white/[0.06] rounded-2xl leading-5 dark:bg-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/20 dark:focus:ring-emerald-400/20 text-base md:text-lg transition-all shadow-[inset_0_2px_4px_rgba(0,0,0,0.02)] bg-slate-50 dark:bg-black/20"
              placeholder={t('home.searchPlaceholder')}
            />
            <div className="absolute inset-y-0 right-0 pr-5 sm:pr-3 flex items-center">
              <button
                type="button"
                onClick={openSearch}
                title={t('shortcuts.openSearch')}
                aria-label={t('shortcuts.openSearch')}
                className="hidden sm:inline-flex items-center gap-0.5 bg-slate-100 hover:bg-emerald-50 dark:bg-slate-800/90 dark:hover:bg-slate-700 text-slate-500 hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-300 font-mono text-xs font-bold px-2.5 py-1 rounded-lg shadow-xs border border-slate-200 dark:border-slate-700 transition-colors"
              >
                <span>{modKey}</span>
                <span>K</span>
              </button>
            </div>
          </div>
        </div>

        <KakaoAd />

        {/* Pinned Utilities Section */}
        {pinnedTools.length > 0 && (
          <section className="mb-14 bg-gradient-to-br from-amber-50/70 via-amber-50/20 to-white dark:from-amber-950/20 dark:via-slate-800/60 dark:to-slate-800/90 border border-amber-200/80 dark:border-amber-800/40 rounded-3xl p-6 sm:p-8 shadow-sm">
            <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                  <Star className="h-5 w-5 fill-amber-400 text-amber-500" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
                      {t('home.pinnedTitle')}
                    </h2>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-900/50 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                      {pinnedTools.length}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                    {t('home.pinnedSubtitle')}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pinnedTools.map((tool) => {
                const count = usageMap[tool.id] || 0;
                return (
                  <div
                    key={`pinned-${tool.id}`}
                    className="group relative bg-white dark:bg-slate-800/90 border border-amber-200/70 dark:border-amber-800/40 hover:border-amber-400 dark:hover:border-amber-600 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1 shadow-xs"
                  >
                    <div className="flex items-start justify-between mb-4 md:mb-5">
                      <div className="inline-flex p-2.5 md:p-3 rounded-xl bg-amber-500/10 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/50 text-amber-600 dark:text-amber-400 group-hover:scale-105 shadow-xs transition-transform">
                        <tool.icon className="h-5 w-5 md:h-6 md:w-6" />
                      </div>

                      <div className="flex items-center gap-1.5">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold bg-amber-100/90 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 border border-amber-200/80 dark:border-amber-700/50">
                          <Star className="w-3 h-3 fill-amber-400 text-amber-500" />
                          {t('home.pinnedBadge')}
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            toggleFavorite(tool.id);
                          }}
                          title={t('tool.unpin')}
                          aria-label={t('tool.unpin')}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
                        >
                          <PinOff className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <Link to={tool.path} className="flex-1 flex flex-col focus:outline-none">
                      <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-slate-100 mb-2 md:mb-3 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                        {tool.name}
                      </h3>
                      <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 flex-1 mb-6 leading-relaxed">
                        {tool.description}
                      </p>
                      <div className="flex items-center justify-between gap-3 pt-4 mt-auto border-t border-amber-200/60 dark:border-amber-800/40">
                        <span className="inline-flex items-center text-sm text-emerald-600 dark:text-emerald-400 font-bold min-w-0 truncate">
                          <span className="truncate">{t('home.useTool', { tool: tool.name })}</span>
                          <ArrowRight className="ml-1.5 h-4 w-4 shrink-0 group-hover:translate-x-1.5 transition-transform" />
                        </span>
                        <span
                          className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap shrink-0"
                          title={t('tool.usageTooltip', { count })}
                          data-testid={`pinned-tool-usage-${tool.id}`}
                        >
                          <Activity className="w-3.5 h-3.5 text-emerald-600/80 dark:text-emerald-400/80 shrink-0" aria-hidden="true" />
                          <span>{t('home.usageCount', { count })}</span>
                        </span>
                      </div>
                    </Link>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Sort Mode Toggle Header */}
        <div className="flex items-center justify-between gap-4 mb-8 flex-wrap">
          <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            {sortMode === 'popular' && (
              <>
                <TrendingUp className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
                <span>{t('home.popularSectionSubtitle')}</span>
              </>
            )}
          </div>
          <div
            role="group"
            aria-label="Sort tools"
            className="inline-flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700/80 ml-auto"
          >
            <button
              type="button"
              onClick={() => setSortMode('category')}
              aria-pressed={sortMode === 'category'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-all ${
                sortMode === 'category'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <Layers className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{t('home.sort.category')}</span>
            </button>
            <button
              type="button"
              onClick={() => setSortMode('popular')}
              aria-pressed={sortMode === 'popular'}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-all ${
                sortMode === 'popular'
                  ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{t('home.sort.popular')}</span>
            </button>
          </div>
        </div>

        {/* Tools Grid (By Category or Most Used) */}
        {filteredTools.length > 0 ? (
          sortMode === 'popular' ? (
            <div>
              <div className="flex items-center mb-6">
                <TrendingUp className="h-6 w-6 text-emerald-600 dark:text-emerald-400 mr-3 shrink-0" aria-hidden="true" />
                <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                  {t('home.popularSectionTitle')}
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {popularSortedTools.slice(0, 12).map((tool, index) => {
                  const count = usageMap[tool.id] || 0;
                  return (
                    <div
                      key={`popular-${tool.id}`}
                      className="group relative bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 hover:shadow-xl hover:border-emerald-300 transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1"
                    >
                      <div className="flex items-start justify-between mb-4 md:mb-5">
                        <div className="flex items-center gap-2.5">
                          <div className="inline-flex p-2.5 md:p-3 rounded-xl bg-slate-100/80 dark:bg-slate-900/50 border border-slate-300/60 dark:border-slate-800/50 text-slate-600 dark:text-slate-400 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 group-hover:bg-emerald-50 dark:group-hover:bg-emerald-900/40 w-fit shadow-sm transition-colors">
                            <tool.icon className="h-5 w-5 md:h-6 md:w-6" />
                          </div>
                          <span className="font-mono text-xs font-semibold text-slate-400 dark:text-slate-400 tabular-nums">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                        </div>
                        <FavoriteButton toolId={tool.id} variant="icon" size="sm" />
                      </div>
                      <Link to={tool.path} className="flex-1 flex flex-col focus:outline-none">
                        <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-slate-100 mb-2 md:mb-3 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                          {tool.name}
                        </h3>
                        <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 flex-1 mb-6 leading-relaxed">
                          {tool.description}
                        </p>
                        <div className="flex items-center justify-between gap-3 pt-4 mt-auto border-t border-slate-100 dark:border-slate-700/60">
                          <span className="inline-flex items-center text-sm text-emerald-600 dark:text-emerald-400 font-bold min-w-0 truncate">
                            <span className="truncate">{t('home.useTool', { tool: tool.name })}</span>
                            <ArrowRight className="ml-1.5 h-4 w-4 shrink-0 group-hover:translate-x-1.5 transition-transform" />
                          </span>
                          <span
                            className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 dark:text-slate-400 tabular-nums whitespace-nowrap shrink-0"
                            title={t('tool.usageTooltip', { count })}
                            data-testid={`home-tool-usage-${tool.id}`}
                          >
                            <Activity className="w-3.5 h-3.5 text-emerald-600/80 dark:text-emerald-400/80 shrink-0" aria-hidden="true" />
                            <span>{t('home.usageCount', { count })}</span>
                          </span>
                        </div>
                      </Link>
                    </div>
                  );
                })}
              </div>

              <KakaoAd unit="DAN-nzSb276heEvTGlH6" width={320} height={50} />

              {popularSortedTools.length > 12 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {popularSortedTools.slice(12).map((tool, index) => {
                    const count = usageMap[tool.id] || 0;
                    return (
                      <div
                        key={`popular-${tool.id}`}
                        className="group relative bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 hover:shadow-xl hover:border-emerald-300 transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1"
                      >
                        <div className="flex items-start justify-between mb-4 md:mb-5">
                          <div className="flex items-center gap-2.5">
                            <div className="inline-flex p-2.5 md:p-3 rounded-xl bg-slate-100/80 dark:bg-slate-900/50 border border-slate-300/60 dark:border-slate-800/50 text-slate-600 dark:text-slate-400 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 group-hover:bg-emerald-50 dark:group-hover:bg-emerald-900/40 w-fit shadow-sm transition-colors">
                              <tool.icon className="h-5 w-5 md:h-6 md:w-6" />
                            </div>
                            <span className="font-mono text-xs font-semibold text-slate-400 dark:text-slate-400 tabular-nums">
                              {String(index + 13).padStart(2, '0')}
                            </span>
                          </div>
                          <FavoriteButton toolId={tool.id} variant="icon" size="sm" />
                        </div>
                        <Link to={tool.path} className="flex-1 flex flex-col focus:outline-none">
                          <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-slate-100 mb-2 md:mb-3 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                            {tool.name}
                          </h3>
                          <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 flex-1 mb-6 leading-relaxed">
                            {tool.description}
                          </p>
                          <div className="flex items-center justify-between gap-3 pt-4 mt-auto border-t border-slate-100 dark:border-slate-700/60">
                            <span className="inline-flex items-center text-sm text-emerald-600 dark:text-emerald-400 font-bold min-w-0 truncate">
                              <span className="truncate">{t('home.useTool', { tool: tool.name })}</span>
                              <ArrowRight className="ml-1.5 h-4 w-4 shrink-0 group-hover:translate-x-1.5 transition-transform" />
                            </span>
                            <span
                              className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 dark:text-slate-400 tabular-nums whitespace-nowrap shrink-0"
                              title={t('tool.usageTooltip', { count })}
                              data-testid={`home-tool-usage-${tool.id}`}
                            >
                              <Activity className="w-3.5 h-3.5 text-emerald-600/80 dark:text-emerald-400/80 shrink-0" aria-hidden="true" />
                              <span>{t('home.usageCount', { count })}</span>
                            </span>
                          </div>
                        </Link>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-16">
              {(() => {
                const visibleCategories = categories.filter(
                  cat => (toolsByCategory[cat.id]?.length || 0) > 0
                );
                const midAdAfterIndex = visibleCategories.length > 1 ? Math.min(1, visibleCategories.length - 1) : 0;

                return visibleCategories.map((category, catIndex) => {
                  const categoryTools = toolsByCategory[category.id];
                  return (
                    <React.Fragment key={category.id}>
                      <div id={category.id} className="scroll-mt-24">
                        <div className="flex items-center mb-6">
                          <category.icon className="h-6 w-6 text-slate-500 dark:text-slate-400 mr-3" />
                          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">{category.name}</h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                          {categoryTools.map((tool) => {
                            const count = usageMap[tool.id] || 0;
                            return (
                              <div
                                key={tool.name}
                                className="group relative bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 hover:shadow-xl hover:border-emerald-300 transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1"
                              >
                                <div className="flex items-start justify-between mb-4 md:mb-5">
                                  <div className="inline-flex p-2.5 md:p-3 rounded-xl bg-slate-100/80 dark:bg-slate-900/50 border border-slate-300/60 dark:border-slate-800/50 text-slate-600 dark:text-slate-400 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 group-hover:bg-emerald-50 dark:group-hover:bg-emerald-900/40 w-fit shadow-sm transition-colors">
                                    <tool.icon className="h-5 w-5 md:h-6 md:w-6" />
                                  </div>
                                  <FavoriteButton toolId={tool.id} variant="icon" size="sm" />
                                </div>
                                <Link to={tool.path} className="flex-1 flex flex-col focus:outline-none">
                                  <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-slate-100 mb-2 md:mb-3 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                                    {tool.name}
                                  </h3>
                                  <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 flex-1 mb-6 leading-relaxed">
                                    {tool.description}
                                  </p>
                                  <div className="flex items-center justify-between gap-3 pt-4 mt-auto border-t border-slate-100 dark:border-slate-700/60">
                                    <span className="inline-flex items-center text-sm text-emerald-600 dark:text-emerald-400 font-bold min-w-0 truncate">
                                      <span className="truncate">{t('home.useTool', { tool: tool.name })}</span>
                                      <ArrowRight className="ml-1.5 h-4 w-4 shrink-0 group-hover:translate-x-1.5 transition-transform" />
                                    </span>
                                    <span
                                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 dark:text-slate-400 tabular-nums whitespace-nowrap shrink-0"
                                      title={t('tool.usageTooltip', { count })}
                                      data-testid={`home-tool-usage-${tool.id}`}
                                    >
                                      <Activity className="w-3.5 h-3.5 text-emerald-600/80 dark:text-emerald-400/80 shrink-0" aria-hidden="true" />
                                      <span>{t('home.usageCount', { count })}</span>
                                    </span>
                                  </div>
                                </Link>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                      {catIndex === midAdAfterIndex && (
                        <KakaoAd unit="DAN-nzSb276heEvTGlH6" width={320} height={50} />
                      )}
                    </React.Fragment>
                  );
                });
              })()}
            </div>
          )
        ) : (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 dark:bg-slate-700 mb-4">
              <Search className="h-8 w-8 text-slate-500 dark:text-slate-400" />
            </div>
            <h3 className="text-xl font-medium text-slate-900 dark:text-slate-100 mb-2">{t('home.noResults')}</h3>
            <button 
              onClick={() => setSearchQuery('')}
              className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 font-medium"
            >
              Clear search
            </button>
          </div>
        )}

        {/* Partner Sites Section */}
        <div className="mt-20 mb-8">
          <div className="flex items-center mb-6">
            <LinkIcon className="h-6 w-6 text-slate-500 dark:text-slate-400 mr-3" />
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">{t('home.partners.title')}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <a href="https://everydaycalcs.pages.dev" target="_blank" rel="noopener noreferrer" className="group relative bg-gradient-to-br from-indigo-50 to-white dark:from-indigo-900/20 dark:to-slate-800 border border-indigo-100 dark:border-indigo-800/50 rounded-2xl p-6 hover:shadow-lg hover:border-indigo-300 dark:hover:border-indigo-500/50 transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1">
              <div className="inline-flex p-3 rounded-xl bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 mb-4 w-fit shadow-sm">
                <Calculator className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {t('home.partners.everydaycalcs')}
              </h3>
              <p className="text-slate-500 dark:text-slate-400 flex-1 mb-4 leading-relaxed">
                {t('home.partners.everydaycalcs.desc')}
              </p>
              <div className="flex items-center text-indigo-600 dark:text-indigo-400 font-bold mt-auto text-sm">
                Visit Site <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-2 transition-transform" />
              </div>
            </a>
            
            <a href="https://www.zezeworklab.xyz" target="_blank" rel="noopener noreferrer" className="group relative bg-gradient-to-br from-emerald-50 to-white dark:from-emerald-900/20 dark:to-slate-800 border border-emerald-100 dark:border-emerald-800/50 rounded-2xl p-6 hover:shadow-lg hover:border-emerald-300 dark:hover:border-emerald-500/50 transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1">
              <div className="inline-flex p-3 rounded-xl bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 mb-4 w-fit shadow-sm">
                <Terminal className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                {t('home.partners.zezeworklab')}
              </h3>
              <p className="text-slate-500 dark:text-slate-400 flex-1 mb-4 leading-relaxed">
                {t('home.partners.zezeworklab.desc')}
              </p>
              <div className="flex items-center text-emerald-600 dark:text-emerald-400 font-bold mt-auto text-sm">
                Visit Site <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-2 transition-transform" />
              </div>
            </a>

            <a href="https://inselfcolor.pages.dev" target="_blank" rel="noopener noreferrer" className="group relative bg-gradient-to-br from-rose-50 to-white dark:from-rose-900/20 dark:to-slate-800 border border-rose-100 dark:border-rose-800/50 rounded-2xl p-6 hover:shadow-lg hover:border-rose-300 dark:hover:border-rose-500/50 transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1">
              <div className="inline-flex p-3 rounded-xl bg-rose-100 dark:bg-rose-900/50 text-rose-600 dark:text-rose-400 mb-4 w-fit shadow-sm">
                <Palette className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2 group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                {t('home.partners.inselfcolor')}
              </h3>
              <p className="text-slate-500 dark:text-slate-400 flex-1 mb-4 leading-relaxed">
                {t('home.partners.inselfcolor.desc')}
              </p>
              <div className="flex items-center text-rose-600 dark:text-rose-400 font-bold mt-auto text-sm">
                Visit Site <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-2 transition-transform" />
              </div>
            </a>

            <a href="https://zeze-lotto.vercel.app" target="_blank" rel="noopener noreferrer" className="group relative bg-gradient-to-br from-amber-50 to-white dark:from-amber-900/20 dark:to-slate-800 border border-amber-100 dark:border-amber-800/50 rounded-2xl p-6 hover:shadow-lg hover:border-amber-300 dark:hover:border-amber-500/50 transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1">
              <div className="inline-flex p-3 rounded-xl bg-amber-100 dark:bg-amber-900/50 text-amber-600 dark:text-amber-400 mb-4 w-fit shadow-sm">
                <TrendingUp className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                {t('home.partners.lottolab')}
              </h3>
              <p className="text-slate-500 dark:text-slate-400 flex-1 mb-4 leading-relaxed">
                {t('home.partners.lottolab.desc')}
              </p>
              <div className="flex items-center text-amber-600 dark:text-amber-400 font-bold mt-auto text-sm">
                Visit Site <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-2 transition-transform" />
              </div>
            </a>

            <a href="https://marginfit.pages.dev" target="_blank" rel="noopener noreferrer" className="group relative bg-gradient-to-br from-cyan-50 to-white dark:from-cyan-900/20 dark:to-slate-800 border border-cyan-100 dark:border-cyan-800/50 rounded-2xl p-6 hover:shadow-lg hover:border-cyan-300 dark:hover:border-cyan-500/50 transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1">
              <div className="inline-flex p-3 rounded-xl bg-cyan-100 dark:bg-cyan-900/50 text-cyan-600 dark:text-cyan-400 mb-4 w-fit shadow-sm">
                <Store className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                {t('home.partners.marginfit')}
              </h3>
              <p className="text-slate-500 dark:text-slate-400 flex-1 mb-4 leading-relaxed">
                {t('home.partners.marginfit.desc')}
              </p>
              <div className="flex items-center text-cyan-600 dark:text-cyan-400 font-bold mt-auto text-sm">
                Visit Site <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-2 transition-transform" />
              </div>
            </a>

            <a href="https://calculator-5ft.pages.dev" target="_blank" rel="noopener noreferrer" className="group relative bg-gradient-to-br from-blue-50 to-white dark:from-blue-900/20 dark:to-slate-800 border border-blue-100 dark:border-blue-800/50 rounded-2xl p-6 hover:shadow-lg hover:border-blue-300 dark:hover:border-blue-500/50 transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1">
              <div className="inline-flex p-3 rounded-xl bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 mb-4 w-fit shadow-sm">
                <Calculator className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {t('home.partners.standardcalc')}
              </h3>
              <p className="text-slate-500 dark:text-slate-400 flex-1 mb-4 leading-relaxed">
                {t('home.partners.standardcalc.desc')}
              </p>
              <div className="flex items-center text-blue-600 dark:text-blue-400 font-bold mt-auto text-sm">
                Visit Site <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-2 transition-transform" />
              </div>
            </a>

            <a href="https://animalfacetest.pages.dev" target="_blank" rel="noopener noreferrer" className="group relative bg-gradient-to-br from-purple-50 to-white dark:from-purple-900/20 dark:to-slate-800 border border-purple-100 dark:border-purple-800/50 rounded-2xl p-6 hover:shadow-lg hover:border-purple-300 dark:hover:border-purple-500/50 transition-all duration-300 flex flex-col h-full transform hover:-translate-y-1">
              <div className="inline-flex p-3 rounded-xl bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-400 mb-4 w-fit shadow-sm">
                <ScanFace className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                {t('home.partners.animalfacetest')}
              </h3>
              <p className="text-slate-500 dark:text-slate-400 flex-1 mb-4 leading-relaxed">
                {t('home.partners.animalfacetest.desc')}
              </p>
              <div className="flex items-center text-purple-600 dark:text-purple-400 font-bold mt-auto text-sm">
                Visit Site <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-2 transition-transform" />
              </div>
            </a>
          </div>
        </div>

        {/* Why Choose Us Section */}
        <div className="mt-24 bg-gradient-to-br from-slate-50 to-white dark:from-slate-800 dark:to-slate-900 rounded-3xl p-8 md:p-12 border border-slate-200 dark:border-slate-800 shadow-sm text-center">
          <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-12">{t('home.why.title')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-3">{t('home.why.free.title')}</h3>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed">{t('home.why.free.desc')}</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/50 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mb-4">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-3">{t('home.why.privacy.title')}</h3>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed">{t('home.why.privacy.desc')}</p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-400 rounded-full flex items-center justify-center mb-4">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-3">{t('home.why.fast.title')}</h3>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed">{t('home.why.fast.desc')}</p>
            </div>
          </div>
        </div>

        {/* Featured Engineering Guides Section */}
        {(() => {
          const guideLang: BlogLang = currentLang === 'ko' || currentLang === 'ja' ? currentLang : 'en';
          const guidePrefix = guideLang === 'en' ? '' : `/${guideLang}`;
          const sectionTitle =
            guideLang === 'ko'
              ? '엔지니어링 블로그 & 기술 가이드'
              : guideLang === 'ja'
                ? '技術ブログ・実践ガイド'
                : 'Engineering Guides & Technical Articles';
          const viewAllLabel =
            guideLang === 'ko'
              ? '전체 기술 아티클 보기'
              : guideLang === 'ja'
                ? 'すべての技術記事を見る'
                : 'View all articles';

          return (
            <section className="mt-20">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div className="flex items-center">
                  <BookOpen className="h-6 w-6 text-blue-600 dark:text-blue-400 mr-3 shrink-0" />
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                    {sectionTitle}
                  </h2>
                </div>
                <Link
                  to={`${guidePrefix}/blog/`}
                  className="inline-flex items-center text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                >
                  <span>{viewAllLabel}</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {blogArticlesMeta.slice(0, 6).map((article) => (
                  <Link
                    key={article.id}
                    to={`${guidePrefix}/blog/${article.id}/`}
                    className="group bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 hover:shadow-lg hover:border-blue-300 dark:hover:border-blue-600/50 transition-all flex flex-col"
                  >
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 mb-3">
                      <span className="font-semibold text-blue-600 dark:text-blue-400">
                        {article.category[guideLang]}
                      </span>
                      <span>{article.readTime[guideLang]}</span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug">
                      {article.title[guideLang]}
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed flex-1">
                      {article.excerpt[guideLang]}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          );
        })()}

        {/* SEO Detailed Text Block */}
        <div className="mt-16 text-left px-4 md:px-8 max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-4">{t('home.about.longTitle')}</h2>
          <div className="prose prose-gray dark:prose-invert max-w-none text-slate-600 dark:text-slate-400">
             {(t('home.about.longDesc', { defaultValue: '' }) as string).split('\n\n').map((paragraph, index) => (
                <p key={`${currentLang}-${index}`} className="mb-6 leading-[1.85] tracking-[0.015em] text-[15px]">{paragraph}</p>
             ))}
          </div>
        </div>

        <KakaoAd unit="DAN-JR6RxHemfN77CsPy" width={300} height={250} />
      </div>
    </>
  );
}
