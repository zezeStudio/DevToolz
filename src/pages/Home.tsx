import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Link, useParams, useLocation } from 'react-router-dom';
import {
  Code2,
  Key,
  Type,
  ArrowRight,
  Binary,
  Link as LinkIcon,
  Search,
  Shield,
  Terminal,
  FileText,
  FileJson,
  Palette,
  Fingerprint,
  Hash,
  Clock,
  QrCode,
  FileDiff,
  Image as ImageIcon,
  Bot,
  Braces,
  Layers,
  Calculator,
  Star,
  PinOff,
  Activity,
  TrendingUp,
  BookOpen,
  Store,
  ScanFace,
  Wrench,
  BookMarked,
  History,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { SEO } from '../components/SEO';
import { useTranslation } from 'react-i18next';
import { useFavorites } from '../hooks/useFavorites';
import { FavoriteButton } from '../components/FavoriteButton';
import { useToolUsage } from '../hooks/useToolUsage';
import { useShortcuts } from '../components/ShortcutProvider';
import type { SearchableTool } from '../data/searchTools';
import type { CanonicalToolCategory } from '../data/siteRegistry';
import { blogArticlesMeta, BlogLang } from '../data/blogMeta';
import { homeKnowledge, HomeLang } from '../data/homeKnowledge';
import { siteReleaseHistory, toolMaintenanceMap } from '../data/toolMaintenance';
import { getConsentStatus, subscribeConsentChange } from '../lib/consent';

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
  const [hasConsent, setHasConsent] = useState<boolean>(() => getConsentStatus() === 'accepted');

  useEffect(() => {
    return subscribeConsentChange((status) => {
      setHasConsent(status === 'accepted');
    });
  }, []);

  useEffect(() => {
    if (!hasConsent) return;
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
        (
          window as unknown as {
            requestIdleCallback: (cb: () => void, opts?: { timeout: number }) => void;
          }
        ).requestIdleCallback(injectScript, { timeout: 1200 });
      } else {
        injectScript();
      }
    }, 150);

    return () => {
      window.clearTimeout(timer);
      kakaoScriptScheduled = false;
    };
  }, [unit, hasConsent]);

  if (!hasConsent) {
    return null;
  }

  const minHeightClass =
    height === 250
      ? 'min-h-[250px]'
      : height === 50
        ? 'min-h-[50px]'
        : 'min-h-[90px]';

  return (
    <div className={`flex justify-center w-full my-8 overflow-hidden ${minHeightClass}`}>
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

const VALID_DISCIPLINES: CanonicalToolCategory[] = ['developer', 'ai', 'security', 'text', 'design'];

export function Home() {
  const { t } = useTranslation();
  const { lang } = useParams();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState(
    () => new URLSearchParams(location.search).get('q') || ''
  );
  const [sortMode, setSortMode] = useState<'category' | 'popular'>('category');
  const [activeDiscipline, setActiveDiscipline] = useState<CanonicalToolCategory | 'all'>('developer');
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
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
      if (qParam.trim().length > 0) {
        loadSearchIndex();
        setActiveDiscipline('all');
      }
    }
  }, [location.search]);

  useEffect(() => {
    const hashId = location.hash?.replace(/^#/, '') as CanonicalToolCategory | '';
    if (hashId && VALID_DISCIPLINES.includes(hashId)) {
      setSortMode('category');
      setActiveDiscipline(hashId);
      const timer = window.setTimeout(() => {
        document.getElementById('tools-by-discipline')?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
      return () => window.clearTimeout(timer);
    }
  }, [location.hash]);

  const currentLang: HomeLang = lang === 'ko' || lang === 'ja' ? lang : 'en';
  const langPrefix = currentLang === 'en' ? '' : `/${currentLang}`;
  const knowledge = homeKnowledge[currentLang] || homeKnowledge.en;
  const activeCase = knowledge.cases[activeCaseIndex] || knowledge.cases[0];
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
        category: 'developer' as CanonicalToolCategory,
      },
      {
        name: t('home.tools.base64.name'),
        description: t('home.tools.base64.desc'),
        icon: Binary,
        path: `${langPrefix}/base64-converter/`,
        category: 'developer' as CanonicalToolCategory,
      },
      {
        name: t('home.tools.url.name'),
        description: t('home.tools.url.desc'),
        icon: LinkIcon,
        path: `${langPrefix}/url-encoder/`,
        category: 'developer' as CanonicalToolCategory,
      },
      {
        name: t('home.tools.jwt.name'),
        description: t('home.tools.jwt.desc'),
        icon: FileJson,
        path: `${langPrefix}/jwt-decoder/`,
        category: 'developer' as CanonicalToolCategory,
      },
      {
        name: t('home.tools.color.name'),
        description: t('home.tools.color.desc'),
        icon: Palette,
        path: `${langPrefix}/color-converter/`,
        category: 'design' as CanonicalToolCategory,
      },
      {
        name: t('home.tools.text.name'),
        description: t('home.tools.text.desc'),
        icon: Type,
        path: `${langPrefix}/text-analyzer/`,
        category: 'text' as CanonicalToolCategory,
      },
      {
        name: t('home.tools.markdown.name'),
        description: t('home.tools.markdown.desc'),
        icon: FileText,
        path: `${langPrefix}/markdown-editor/`,
        category: 'text' as CanonicalToolCategory,
      },
      {
        name: t('home.tools.password.name'),
        description: t('home.tools.password.desc'),
        icon: Key,
        path: `${langPrefix}/password-generator/`,
        category: 'security' as CanonicalToolCategory,
      },
      {
        name: t('home.tools.uuid.name'),
        description: t('home.tools.uuid.desc'),
        icon: Fingerprint,
        path: `${langPrefix}/uuid-generator/`,
        category: 'developer' as CanonicalToolCategory,
      },
      {
        name: t('home.tools.hash.name'),
        description: t('home.tools.hash.desc'),
        icon: Hash,
        path: `${langPrefix}/hash-generator/`,
        category: 'security' as CanonicalToolCategory,
      },
      {
        name: t('home.tools.unix.name'),
        description: t('home.tools.unix.desc'),
        icon: Clock,
        path: `${langPrefix}/unix-timestamp/`,
        category: 'developer' as CanonicalToolCategory,
      },
      {
        name: t('home.tools.qr.name'),
        description: t('home.tools.qr.desc'),
        icon: QrCode,
        path: `${langPrefix}/qr-code/`,
        category: 'design' as CanonicalToolCategory,
      },
      {
        name: t('home.tools.regex.name'),
        description: t('home.tools.regex.desc'),
        icon: Search,
        path: `${langPrefix}/regex-tester/`,
        category: 'developer' as CanonicalToolCategory,
      },
      {
        name: t('home.tools.diff.name'),
        description: t('home.tools.diff.desc'),
        icon: FileDiff,
        path: `${langPrefix}/diff-checker/`,
        category: 'developer' as CanonicalToolCategory,
      },
      {
        name: t('home.tools.imageCompressor.name'),
        description: t('home.tools.imageCompressor.desc'),
        icon: ImageIcon,
        path: `${langPrefix}/image-compressor/`,
        category: 'design' as CanonicalToolCategory,
      },
      {
        name: t('nav.jsonTs') || 'JSON to TS Converter',
        description:
          t('jsonTs.desc') ||
          'Convert JSON objects to TypeScript interfaces instantly. Perfect for strongly typing your AI API responses.',
        icon: Code2,
        path: `${langPrefix}/json-to-ts/`,
        category: 'ai' as CanonicalToolCategory,
        keywords: ['json', 'typescript', 'ts', 'converter', 'ai', 'interface'],
      },
      {
        name: t('nav.tokenCounter') || 'Token Counter',
        description:
          t('tokenCounter.desc') ||
          'Calculate API tokens for your AI prompts and estimate costs for various models.',
        icon: Terminal,
        path: `${langPrefix}/token-counter/`,
        category: 'ai' as CanonicalToolCategory,
        keywords: ['token', 'counter', 'ai', 'gpt', 'claude', 'gemini', 'cost'],
      },
      {
        name: t('nav.llmOptimizer') || 'LLM Context Optimizer',
        description:
          t('llm.subtitle') ||
          'Combine multiple code files into a clean token-optimized Markdown format for AI.',
        icon: Bot,
        path: `${langPrefix}/llm-optimizer/`,
        category: 'ai' as CanonicalToolCategory,
        keywords: ['ai', 'llm', 'context', 'compressor', 'optimizer', 'gpt', 'claude'],
      },
      {
        name: t('nav.promptWrapper') || 'Prompt Wrapper',
        description:
          t('promptWrapper.subtitle') ||
          'Structure your AI prompts perfectly using XML tags or Markdown to reduce hallucinations.',
        icon: Braces,
        path: `${langPrefix}/prompt-wrapper/`,
        category: 'ai' as CanonicalToolCategory,
        keywords: ['ai', 'prompt', 'xml', 'markdown', 'wrapper', 'claude'],
      },
      {
        name: t('nav.chunkingSimulator') || 'Chunking Simulator',
        description:
          t('chunking.subtitle') ||
          'Visualize how text is split into chunks for Vector Embeddings (RAG).',
        icon: Layers,
        path: `${langPrefix}/chunking-simulator/`,
        category: 'ai' as CanonicalToolCategory,
        keywords: ['ai', 'chunking', 'simulator', 'rag', 'vector', 'embedding', 'llm'],
      },
      {
        name: t('nav.systemPrompt') || 'System Prompt Generator',
        description:
          t('systemPrompt.subtitle') ||
          'Create rock-solid System Prompts to force Claude, ChatGPT, or Gemini into returning strictly valid JSON.',
        icon: Terminal,
        path: `${langPrefix}/system-prompt/`,
        category: 'ai' as CanonicalToolCategory,
        keywords: ['ai', 'system prompt', 'json', 'generator', 'chatgpt', 'gemini'],
      },
      {
        name: t('nav.promptInjector') || 'Prompt Variable Injector',
        description:
          t('promptInjector.subtitle') ||
          'Dynamically inject variables into your AI prompt templates.',
        icon: Terminal,
        path: `${langPrefix}/prompt-variable-injector/`,
        category: 'ai' as CanonicalToolCategory,
        keywords: ['ai', 'prompt', 'template', 'injector', 'variables'],
      },
      {
        name: t('nav.promptSplitter') || 'Prompt Token Splitter',
        description:
          t('promptSplitter.subtitle') || 'Split long texts into smaller LLM-friendly chunks.',
        icon: Layers,
        path: `${langPrefix}/prompt-token-splitter/`,
        category: 'ai' as CanonicalToolCategory,
        keywords: ['ai', 'prompt', 'split', 'chunk', 'tokens', 'limit'],
      },
      {
        name: t('nav.llmPlayground') || 'LLM Parameter Playground',
        description:
          t('llmPlayground.subtitle') || 'Interactive guide to understand AI parameters.',
        icon: Layers,
        path: `${langPrefix}/llm-parameter-playground/`,
        category: 'ai' as CanonicalToolCategory,
        keywords: ['ai', 'llm', 'parameter', 'temperature', 'top-p', 'penalty'],
      },
      {
        name: t('nav.xmlGuardrail') || 'XML Guardrail Generator',
        description:
          t('xmlGuardrail.subtitle') || 'Instantly generate XML system prompts.',
        icon: Terminal,
        path: `${langPrefix}/xml-guardrail-generator/`,
        category: 'ai' as CanonicalToolCategory,
        keywords: ['ai', 'prompt', 'xml', 'guardrail', 'system'],
      },
      {
        name: t('nav.fewShotBuilder') || 'Few-Shot Example Builder',
        description:
          t('fewShotBuilder.subtitle') || 'Construct optimized few-shot examples.',
        icon: Layers,
        path: `${langPrefix}/few-shot-builder/`,
        category: 'ai' as CanonicalToolCategory,
        keywords: ['ai', 'few-shot', 'example', 'prompt', 'json', 'xml'],
      },
      {
        name: t('nav.functionBuilder') || 'Function Payload Builder',
        description:
          t('functionBuilder.desc') ||
          'Visually build and format tools array for OpenAI, Anthropic, and Gemini function calling.',
        icon: Bot,
        path: `${langPrefix}/function-calling-builder/`,
        category: 'ai' as CanonicalToolCategory,
        keywords: ['ai', 'function', 'openai', 'anthropic', 'gemini', 'tool', 'calling'],
      },
      {
        name: t('nav.jsonSchema') || 'JSON Schema Generator',
        description:
          t('jsonSchema.desc') ||
          'Generate strict JSON Schemas for OpenAI and Gemini Structured Outputs.',
        icon: Bot,
        path: `${langPrefix}/json-schema-generator/`,
        category: 'ai' as CanonicalToolCategory,
        keywords: ['ai', 'json', 'schema', 'openai', 'gemini', 'structured', 'output'],
      },
    ];

    const searchIndexById = extraSearchIndex
      ? new Map(extraSearchIndex.map((item) => [item.id, item]))
      : null;

    return rawTools.map((tool) => {
      const id = tool.path.replace(/^\/(?:ko|ja)\//, '').replace(/^\/|\/$/g, '');
      const indexed = searchIndexById?.get(id);
      const mergedKeywords = indexed
        ? Array.from(new Set([...(tool.keywords || []), ...indexed.keywords]))
        : tool.keywords || [];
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

  const toolsById = useMemo(() => {
    return new Map(tools.map((tool) => [tool.id, tool]));
  }, [tools]);

  const featuredTools = useMemo(() => {
    return knowledge.featuredToolIds
      .map((id) => toolsById.get(id))
      .filter((tool): tool is (typeof tools)[0] => Boolean(tool));
  }, [knowledge.featuredToolIds, toolsById]);

  const pinnedTools = useMemo(() => {
    if (favorites.length === 0) return [];
    return favorites
      .map((favId) => toolsById.get(favId))
      .filter((tool): tool is (typeof tools)[0] => Boolean(tool));
  }, [favorites, toolsById]);

  const categories = useMemo(
    () => [
      { id: 'developer' as CanonicalToolCategory, name: t('home.category.developer'), icon: Terminal },
      { id: 'ai' as CanonicalToolCategory, name: t('home.category.ai'), icon: Bot },
      { id: 'security' as CanonicalToolCategory, name: t('home.category.security'), icon: Shield },
      { id: 'text' as CanonicalToolCategory, name: t('home.category.text'), icon: FileText },
      { id: 'design' as CanonicalToolCategory, name: t('home.category.design'), icon: Palette },
    ],
    [t]
  );

  const disciplineMetaMap = useMemo(() => {
    return new Map(knowledge.disciplines.map((item) => [item.id, item]));
  }, [knowledge.disciplines]);

  const filteredTools = useMemo(() => {
    const tokens = searchQuery.toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (tokens.length === 0) return tools;
    return tools.filter((tool) =>
      tokens.every((token) => tool.searchableHaystack.includes(token))
    );
  }, [searchQuery, tools]);

  const toolsByCategory = useMemo(() => {
    const grouped: Record<string, typeof tools> = {};
    tools.forEach((tool) => {
      if (!grouped[tool.category]) {
        grouped[tool.category] = [];
      }
      grouped[tool.category].push(tool);
    });
    return grouped;
  }, [tools]);

  const popularSortedTools = useMemo(() => {
    return [...tools].sort((a, b) => {
      const usageDiff = (usageMap[b.id] || 0) - (usageMap[a.id] || 0);
      if (usageDiff !== 0) return usageDiff;
      const favDiff = (isFavorite(b.id) ? 1 : 0) - (isFavorite(a.id) ? 1 : 0);
      if (favDiff !== 0) return favDiff;
      return 0;
    });
  }, [tools, usageMap, isFavorite]);

  const homeSchema = useMemo(
    () => [
      {
        '@type': 'ItemList',
        itemListElement: tools.map((tool, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: `https://www.zezelab.xyz${tool.path}`,
          name: tool.name,
          description: tool.description,
        })),
      },
    ],
    [tools]
  );

  const activeDisciplineMeta =
    activeDiscipline !== 'all' ? disciplineMetaMap.get(activeDiscipline) : undefined;
  const isSearching = searchQuery.trim().length > 0;
  const guideLang: BlogLang = currentLang;

  const renderToolCard = (tool: (typeof tools)[0], compact = false, rankLabel?: string) => {
    const count = usageMap[tool.id] || 0;
    const disciplineShort = disciplineMetaMap.get(tool.category)?.shortLabel || tool.category;
    return (
      <div
        key={tool.id}
        className={`group bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl ${
          compact ? 'p-5' : 'p-6'
        } hover:border-emerald-400 dark:hover:border-emerald-600/80 transition-colors flex flex-col h-full`}
      >
        <div className="flex items-start justify-between gap-2 mb-3.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="inline-flex p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-700/70 text-slate-700 dark:text-slate-300 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 group-hover:bg-emerald-50 dark:group-hover:bg-emerald-950/40 transition-colors shrink-0">
              <tool.icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
                {rankLabel ? `${rankLabel} · ${disciplineShort}` : disciplineShort}
              </div>
            </div>
          </div>
          <FavoriteButton toolId={tool.id} variant="icon" size="sm" />
        </div>

        <Link to={tool.path} className="flex-1 flex flex-col focus:outline-none">
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors leading-snug">
            {tool.name}
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-400 flex-1 mb-5 leading-relaxed line-clamp-3">
            {tool.description}
          </p>
          <div className="flex items-center justify-between gap-3 pt-3.5 mt-auto border-t border-slate-100 dark:border-slate-700/60">
            <span className="inline-flex items-center text-sm text-emerald-700 dark:text-emerald-400 font-semibold min-w-0 truncate">
              <span className="truncate">{t('home.useTool', { tool: tool.name })}</span>
              <ArrowRight className="ml-1.5 h-3.5 w-3.5 shrink-0 group-hover:translate-x-1 transition-transform" />
            </span>
            <span
              className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap shrink-0"
              title={t('tool.usageTooltip', { count })}
              data-testid={`home-tool-usage-${tool.id}`}
            >
              <Activity
                className="w-3.5 h-3.5 text-emerald-600/80 dark:text-emerald-400/80 shrink-0"
                aria-hidden="true"
              />
              <span>{t('home.usageCount', { count })}</span>
            </span>
          </div>
        </Link>
      </div>
    );
  };

  return (
    <>
      <SEO
        title={t('home.pageTitle')}
        description={t('home.subtitle')}
        url={langPrefix ? `${langPrefix}/` : '/'}
        pageType="CollectionPage"
        schema={homeSchema}
      />

      <div className="max-w-6xl mx-auto px-4 py-6 sm:py-8">
        {/* 01. DevToolz Service Intro & Primary Search Entry */}
        <section id="service-intro" className="text-center mb-10 md:mb-12">
          <p className="text-xs sm:text-sm font-medium text-emerald-700 dark:text-emerald-400 tracking-wide mb-3">
            {knowledge.hero.eyebrow}
          </p>
          <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight leading-[1.15] [text-wrap:balance] mb-4">
            {t('home.title1')}{' '}
            <span className="text-emerald-600 dark:text-emerald-400">{t('home.title2')}</span>
          </h1>
          <p className="text-base md:text-lg text-slate-700 dark:text-slate-200 max-w-3xl mx-auto mb-3 px-2 leading-relaxed">
            {knowledge.hero.subtitleLead}
          </p>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-2xl mx-auto mb-7 px-2 leading-relaxed">
            {knowledge.hero.introSummary}{' '}
            <Link
              to={`${langPrefix}/about/`}
              className="text-emerald-700 dark:text-emerald-400 font-medium hover:underline whitespace-nowrap"
            >
              {knowledge.hero.aboutLinkLabel}
            </Link>
            <span className="mx-1.5 text-slate-300 dark:text-slate-600" aria-hidden="true">
              ·
            </span>
            <Link
              to={`${langPrefix}/changelog/`}
              className="text-blue-600 dark:text-blue-400 font-medium hover:underline whitespace-nowrap"
            >
              {knowledge.hero.changelogLinkLabel}
            </Link>
          </p>

          {/* Search Bar (Preserved UX) */}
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
              className="block w-full pl-12 pr-24 py-3 md:py-4 border border-slate-300/80 hover:border-slate-400/80 dark:border-slate-700 rounded-2xl leading-5 bg-slate-50 dark:bg-slate-900/60 placeholder-slate-400 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/20 dark:focus:ring-emerald-400/20 text-base md:text-lg transition-all"
              placeholder={t('home.searchPlaceholder')}
            />
            <div className="absolute inset-y-0 right-0 pr-5 sm:pr-3 flex items-center">
              <button
                type="button"
                onClick={openSearch}
                title={t('shortcuts.openSearch')}
                aria-label={t('shortcuts.openSearch')}
                className="hidden sm:inline-flex items-center gap-0.5 bg-slate-100 hover:bg-emerald-50 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 hover:text-emerald-700 dark:text-slate-400 dark:hover:text-emerald-300 font-mono text-xs font-bold px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 transition-colors"
              >
                <span>{modKey}</span>
                <span>K</span>
              </button>
            </div>
          </div>

          {/* Section Jump Links */}
          <nav
            aria-label="Workspace Sections"
            className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300"
          >
            {knowledge.hero.quickLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-emerald-600 dark:hover:text-emerald-400 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Compact Workspace Proof Strip */}
          <div className="mt-7 grid grid-cols-3 gap-4 max-w-2xl mx-auto border-y border-slate-200 dark:border-slate-700/80 py-3.5">
            {knowledge.hero.metrics.map((metric) => (
              <div key={metric.label} className="flex flex-col items-center">
                <span className="text-xl sm:text-2xl font-bold font-mono tabular-nums text-slate-900 dark:text-slate-100">
                  {metric.value}
                </span>
                <span className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Pinned Utilities Section (Preserved Favorites UX, Zero-Pill Style) */}
        {pinnedTools.length > 0 && (
          <section className="mb-12 bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/40 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20">
                  <Star className="h-5 w-5 fill-amber-400 text-amber-500" />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-slate-100">
                    {t('home.pinnedTitle')}{' '}
                    <span className="font-mono tabular-nums text-sm font-semibold text-amber-700 dark:text-amber-300">
                      · {pinnedTools.length}
                    </span>
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-0.5">
                    {t('home.pinnedSubtitle')}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {pinnedTools.map((tool) => {
                const count = usageMap[tool.id] || 0;
                return (
                  <div
                    key={`pinned-${tool.id}`}
                    className="group relative bg-white dark:bg-slate-800/90 border border-amber-200/80 dark:border-amber-800/40 hover:border-amber-400 dark:hover:border-amber-600 rounded-2xl p-5 transition-colors flex flex-col h-full"
                  >
                    <div className="flex items-start justify-between mb-3.5">
                      <div className="inline-flex p-2.5 rounded-xl bg-amber-500/10 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/50 text-amber-600 dark:text-amber-400">
                        <tool.icon className="h-5 w-5" />
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold text-amber-700 dark:text-amber-300">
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
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100 mb-2 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                        {tool.name}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-slate-400 flex-1 mb-4 leading-relaxed">
                        {tool.description}
                      </p>
                      <div className="flex items-center justify-between gap-3 pt-3.5 mt-auto border-t border-amber-200/60 dark:border-amber-800/40">
                        <span className="inline-flex items-center text-sm text-emerald-700 dark:text-emerald-400 font-semibold min-w-0 truncate">
                          <span className="truncate">{t('home.useTool', { tool: tool.name })}</span>
                          <ArrowRight className="ml-1.5 h-3.5 w-3.5 shrink-0" />
                        </span>
                        <span
                          className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums whitespace-nowrap shrink-0"
                          title={t('tool.usageTooltip', { count })}
                          data-testid={`pinned-tool-usage-${tool.id}`}
                        >
                          <Activity
                            className="w-3.5 h-3.5 text-emerald-600/80 dark:text-emerald-400/80 shrink-0"
                            aria-hidden="true"
                          />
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

        {/* Instant Search Results View (When searching) */}
        {isSearching && (
          <section className="mb-14" aria-live="polite">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
                {knowledge.sections.disciplines.searchResultsTitle}{' '}
                <span className="font-mono tabular-nums text-base font-semibold text-emerald-700 dark:text-emerald-400">
                  · {filteredTools.length}
                </span>
              </h2>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:underline whitespace-nowrap shrink-0"
              >
                {knowledge.sections.disciplines.searchClearLabel}
              </button>
            </div>

            {filteredTools.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredTools.map((tool) => renderToolCard(tool))}
              </div>
            ) : (
              <div className="text-center py-16 border border-slate-200 dark:border-slate-700/80 rounded-2xl bg-slate-50/60 dark:bg-slate-900/40">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-slate-100 dark:bg-slate-800 mb-4">
                  <Search className="h-7 w-7 text-slate-500 dark:text-slate-400" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-2">
                  {t('home.noResults')}
                </h3>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
                >
                  {knowledge.sections.disciplines.searchClearLabel}
                </button>
              </div>
            )}
          </section>
        )}

        <KakaoAd />

        {/* 02. Featured Practical Tools (6-8 Tools) */}
        {!isSearching && (
          <section id="featured-tools" className="mb-16 scroll-mt-24">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-400 font-mono tabular-nums mb-1">
                  <Wrench className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{knowledge.sections.featured.index}</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 [text-wrap:balance]">
                  {knowledge.sections.featured.title}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-1.5 max-w-3xl leading-relaxed">
                  {knowledge.sections.featured.subtitle}
                </p>
              </div>
              <a
                href="#tools-by-discipline"
                className="inline-flex items-center text-sm font-semibold text-emerald-700 dark:text-emerald-400 hover:underline whitespace-nowrap shrink-0"
              >
                <span>{knowledge.sections.featured.browseAll}</span>
                <ArrowRight className="w-4 h-4 ml-1" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {featuredTools.map((tool) => renderToolCard(tool, true))}
            </div>
          </section>
        )}

        {/* 03. Tools Classified by Engineering Discipline (Interactive Tabbed Explorer) */}
        {!isSearching && (
          <section id="tools-by-discipline" className="mb-16 scroll-mt-24 pt-2">
            <div className="mb-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-400 font-mono tabular-nums mb-1">
                <Layers className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{knowledge.sections.disciplines.index}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 [text-wrap:balance]">
                {knowledge.sections.disciplines.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-1.5 max-w-3xl leading-relaxed">
                {knowledge.sections.disciplines.subtitle}
              </p>
            </div>

            {/* Segmented Discipline Tabs + Popular Sort */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div
                role="tablist"
                aria-label={knowledge.sections.disciplines.title}
                className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-900/60 border border-slate-200/80 dark:border-slate-700/80"
              >
                {categories.map((cat) => {
                  const meta = disciplineMetaMap.get(cat.id);
                  const count = toolsByCategory[cat.id]?.length || 0;
                  const isActive = sortMode === 'category' && activeDiscipline === cat.id;
                  return (
                    <button
                      key={cat.id}
                      id={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setSortMode('category');
                        setActiveDiscipline(cat.id);
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors scroll-mt-24 ${
                        isActive
                          ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-xs'
                          : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                      }`}
                    >
                      <cat.icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{meta?.shortLabel || cat.name}</span>
                      <span className="font-mono tabular-nums text-[11px] opacity-75">
                        {count}
                      </span>
                    </button>
                  );
                })}
                <button
                  type="button"
                  role="tab"
                  aria-selected={sortMode === 'category' && activeDiscipline === 'all'}
                  onClick={() => {
                    setSortMode('category');
                    setActiveDiscipline('all');
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    sortMode === 'category' && activeDiscipline === 'all'
                      ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-slate-100 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  <span>{knowledge.sections.disciplines.allTabLabel}</span>
                </button>
              </div>

              <button
                type="button"
                aria-pressed={sortMode === 'popular'}
                onClick={() => setSortMode(sortMode === 'popular' ? 'category' : 'popular')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border whitespace-nowrap shrink-0 transition-colors ${
                  sortMode === 'popular'
                    ? 'bg-slate-900 text-white border-slate-900 dark:bg-emerald-600 dark:border-emerald-600'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-slate-300'
                }`}
              >
                <TrendingUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{knowledge.sections.disciplines.popularTabLabel}</span>
              </button>
            </div>

            {sortMode === 'popular' ? (
              <div>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-5">
                  {t('home.popularSectionSubtitle')}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {popularSortedTools.map((tool, index) =>
                    renderToolCard(tool, false, String(index + 1).padStart(2, '0'))
                  )}
                </div>
              </div>
            ) : activeDiscipline === 'all' ? (
              <div className="space-y-12">
                {categories.map((cat) => {
                  const categoryTools = toolsByCategory[cat.id] || [];
                  const meta = disciplineMetaMap.get(cat.id);
                  return (
                    <div key={cat.id}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 mb-5 border-b border-slate-200 dark:border-slate-700/80">
                        <div className="flex items-center gap-2.5">
                          <cat.icon className="w-5 h-5 text-slate-500 dark:text-slate-400 shrink-0" />
                          <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                            {cat.name}
                          </h3>
                          <span className="font-mono tabular-nums text-xs text-slate-500 dark:text-slate-400">
                            · {categoryTools.length} {knowledge.sections.disciplines.toolsCountSuffix}
                          </span>
                        </div>
                        {meta && (
                          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                            {meta.standards}
                          </span>
                        )}
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {categoryTools.map((tool) => renderToolCard(tool))}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div>
                {activeDisciplineMeta && (
                  <div className="mb-6 p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-700/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      {activeDisciplineMeta.summary}
                    </p>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400 shrink-0">
                      {activeDisciplineMeta.standards}
                    </span>
                  </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {(toolsByCategory[activeDiscipline] || []).map((tool) => renderToolCard(tool))}
                </div>
              </div>
            )}
          </section>
        )}

        <KakaoAd unit="DAN-nzSb276heEvTGlH6" width={320} height={50} />

        {/* 04. Practical Engineering Guides */}
        <section id="practical-guides" className="mt-16 scroll-mt-24">
          <div className="mb-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400 font-mono tabular-nums mb-1">
              <BookMarked className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{knowledge.sections.guides.index}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 [text-wrap:balance]">
              {knowledge.sections.guides.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-1.5 max-w-3xl leading-relaxed">
              {knowledge.sections.guides.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {knowledge.guides.map((guide) => (
              <article
                key={guide.id}
                className="bg-slate-50/70 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-2">
                    {guide.standard}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2.5 leading-snug">
                    {guide.topic}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                    {guide.summary}
                  </p>
                  <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400 mb-5">
                    {guide.keyRules.map((rule) => (
                      <li key={rule} className="flex items-start gap-2 leading-relaxed">
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3.5 border-t border-slate-200/80 dark:border-slate-700/60 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
                  <Link
                    to={`${langPrefix}/${guide.toolId}/`}
                    className="inline-flex items-center text-emerald-700 dark:text-emerald-400 hover:underline whitespace-nowrap"
                  >
                    <span>{guide.toolLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1" aria-hidden="true" />
                  </Link>
                  <Link
                    to={`${langPrefix}/blog/${guide.blogSlug}/`}
                    className="text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap"
                  >
                    {guide.blogLabel}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* 05. Developer Problem-Solving Case Studies */}
        <section id="case-studies" className="mt-20 scroll-mt-24">
          <div className="mb-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-400 font-mono tabular-nums mb-1">
              <Terminal className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{knowledge.sections.cases.index}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 [text-wrap:balance]">
              {knowledge.sections.cases.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-1.5 max-w-3xl leading-relaxed">
              {knowledge.sections.cases.subtitle}
            </p>
          </div>

          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-5 sm:p-8">
            {/* Case Selector Tabs */}
            <div
              role="tablist"
              aria-label={knowledge.sections.cases.title}
              className="flex flex-wrap gap-2 pb-5 border-b border-slate-200 dark:border-slate-700/80"
            >
              {knowledge.cases.map((useCase, idx) => {
                const isSelected = idx === activeCaseIndex;
                return (
                  <button
                    key={useCase.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCaseIndex(idx)}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      isSelected
                        ? 'bg-slate-900 text-white dark:bg-emerald-600 dark:text-white'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-900/60 dark:text-slate-300 dark:hover:bg-slate-700'
                    }`}
                  >
                    {useCase.tabLabel}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  {activeCase.domain}
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to={`${langPrefix}/blog/${activeCase.blogSlug}/`}
                    className="text-xs sm:text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
                  >
                    {activeCase.blogLabel}
                  </Link>
                  <Link
                    to={`${langPrefix}/${activeCase.toolId}/`}
                    className="inline-flex items-center px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>
                      {knowledge.sections.cases.tryLive}: {activeCase.toolLabel}
                    </span>
                    <ArrowRight className="w-4 h-4 ml-1.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <dl className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-700/80 text-sm">
                <div>
                  <dt className="font-bold text-slate-900 dark:text-slate-100 mb-1">
                    {knowledge.sections.cases.symptomLabel}
                  </dt>
                  <dd className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    {activeCase.symptom}
                  </dd>
                </div>
                <div>
                  <dt className="font-bold text-slate-900 dark:text-slate-100 mb-1">
                    {knowledge.sections.cases.causeLabel}
                  </dt>
                  <dd className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    {activeCase.rootCause}
                  </dd>
                </div>
              </dl>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-5">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-2">
                      {knowledge.sections.cases.stepInput}{' '}
                      <span className="font-normal text-slate-500 dark:text-slate-400">
                        · {activeCase.inputLabel}
                      </span>
                    </h3>
                    <pre className="bg-slate-900 dark:bg-slate-950 text-slate-100 rounded-xl p-4 text-xs sm:text-sm font-mono overflow-x-auto leading-relaxed">
                      <code>{activeCase.inputCode}</code>
                    </pre>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-2">
                      {knowledge.sections.cases.stepProcess}
                    </h3>
                    <ol className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
                      {activeCase.processSteps.map((step, sIdx) => (
                        <li key={step} className="flex items-start gap-2.5 leading-relaxed">
                          <span className="font-mono tabular-nums text-xs font-bold text-emerald-700 dark:text-emerald-400 mt-1 shrink-0">
                            {String(sIdx + 1).padStart(2, '0')}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="space-y-5">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-2">
                      {knowledge.sections.cases.stepOutput}{' '}
                      <span className="font-normal text-slate-500 dark:text-slate-400">
                        · {activeCase.outputLabel}
                      </span>
                    </h3>
                    <pre className="bg-slate-900 dark:bg-slate-950 text-emerald-300 rounded-xl p-4 text-xs sm:text-sm font-mono overflow-x-auto leading-relaxed">
                      <code>{activeCase.outputCode}</code>
                    </pre>
                  </div>

                  <div className="pt-3 border-t border-slate-200 dark:border-slate-700/80">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-1.5">
                      {knowledge.sections.cases.stepApply}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {activeCase.productionTip}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 06. Latest Technical Content */}
        <section id="latest-content" className="mt-20 scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400 font-mono tabular-nums mb-1">
                <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{knowledge.sections.latestContent.index}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 [text-wrap:balance]">
                {knowledge.sections.latestContent.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-1.5 max-w-3xl leading-relaxed">
                {knowledge.sections.latestContent.subtitle}
              </p>
            </div>
            <Link
              to={`${langPrefix}/blog/`}
              className="inline-flex items-center text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
            >
              <span>{knowledge.sections.latestContent.viewAll}</span>
              <ArrowRight className="w-4 h-4 ml-1" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogArticlesMeta.slice(0, 6).map((article) => (
              <Link
                key={article.id}
                to={`${langPrefix}/blog/${article.id}/`}
                className="group bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-6 hover:border-blue-400 dark:hover:border-blue-600/80 transition-colors flex flex-col"
              >
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400 mb-3">
                  <span className="font-semibold text-blue-600 dark:text-blue-400">
                    {article.category[guideLang]}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime[guideLang]}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">
                    {knowledge.sections.latestContent.reviewedPrefix} {article.lastReviewed}
                  </span>
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors leading-snug">
                  {article.title[guideLang]}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed flex-1">
                  {article.excerpt[guideLang]}
                </p>
              </Link>
            ))}
          </div>
        </section>

        {/* 07. Recent Tool Updates & Verification */}
        <section id="recent-updates" className="mt-20 scroll-mt-24">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300 font-mono tabular-nums mb-1">
                <History className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{knowledge.sections.recentUpdates.index}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 [text-wrap:balance]">
                {knowledge.sections.recentUpdates.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-1.5 max-w-3xl leading-relaxed">
                {knowledge.sections.recentUpdates.subtitle}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm font-semibold">
              <Link
                to={`${langPrefix}/changelog/`}
                className="text-emerald-700 dark:text-emerald-400 hover:underline whitespace-nowrap shrink-0"
              >
                {knowledge.sections.recentUpdates.viewChangelog}
              </Link>
              <Link
                to={`${langPrefix}/contact/`}
                className="text-slate-600 dark:text-slate-300 hover:underline whitespace-nowrap shrink-0"
              >
                {knowledge.sections.recentUpdates.reportIssue}
              </Link>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl divide-y divide-slate-200 dark:divide-slate-700/80">
            {siteReleaseHistory.slice(0, 4).map((entry) => (
              <div
                key={`${entry.date}-${entry.type}-${entry.title.en}`}
                className="p-5 sm:p-6 flex flex-col md:flex-row md:items-start gap-3 md:gap-8"
              >
                <div className="md:w-44 shrink-0 text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  <div className="font-mono tabular-nums font-semibold text-slate-800 dark:text-slate-200">
                    {entry.date}
                  </div>
                  <div className="mt-0.5 font-medium text-emerald-700 dark:text-emerald-400">
                    {knowledge.sections.recentUpdates.typeLabels[entry.type]}
                  </div>
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-1.5">
                    {entry.title[currentLang]}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                    {entry.summary[currentLang]}
                  </p>
                  {entry.affectedTools.length > 0 && (
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                      <span className="text-slate-500 dark:text-slate-400">
                        {knowledge.sections.recentUpdates.affectedLabel}:
                      </span>
                      {entry.affectedTools.map((toolId) => {
                        const toolRecord = toolMaintenanceMap[toolId];
                        const label = toolRecord ? toolRecord.name[currentLang] : toolId;
                        return (
                          <Link
                            key={toolId}
                            to={`${langPrefix}/${toolId}/`}
                            className="font-medium text-emerald-700 dark:text-emerald-400 hover:underline whitespace-nowrap"
                          >
                            {label}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 08. Service Operations & Security Principles */}
        <section id="ops-security" className="mt-20 scroll-mt-24">
          <div className="mb-6">
            <div className="flex items-center gap-2 text-sm font-semibold text-emerald-700 dark:text-emerald-400 font-mono tabular-nums mb-1">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{knowledge.sections.governance.index}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 [text-wrap:balance]">
              {knowledge.sections.governance.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-1.5 max-w-3xl leading-relaxed">
              {knowledge.sections.governance.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {knowledge.governancePillars.map((pillar) => (
              <div
                key={pillar.number}
                className="bg-slate-50/70 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-6 flex flex-col"
              >
                <div className="text-xs font-mono tabular-nums font-bold text-emerald-700 dark:text-emerald-400 mb-1.5">
                  {pillar.number}.
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  {pillar.description}
                </p>
                <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400 mt-auto">
                  {pillar.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2 leading-relaxed">
                      <CheckCircle2
                        className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold border-t border-slate-200 dark:border-slate-700/80 pt-5">
            <Link
              to={`${langPrefix}/about/`}
              className="text-emerald-700 dark:text-emerald-400 hover:underline whitespace-nowrap shrink-0"
            >
              {knowledge.sections.governance.aboutLink}
            </Link>
            <Link
              to={`${langPrefix}/editorial-policy/`}
              className="text-emerald-700 dark:text-emerald-400 hover:underline whitespace-nowrap shrink-0"
            >
              {knowledge.sections.governance.editorialPolicyLink}
            </Link>
            <Link
              to={`${langPrefix}/methodology/`}
              className="text-emerald-700 dark:text-emerald-400 hover:underline whitespace-nowrap shrink-0"
            >
              {knowledge.sections.governance.methodologyLink}
            </Link>
            <Link
              to={`${langPrefix}/privacy/`}
              className="text-slate-700 dark:text-slate-300 hover:underline whitespace-nowrap shrink-0"
            >
              {knowledge.sections.governance.privacyLink}
            </Link>
            <Link
              to={`${langPrefix}/terms/`}
              className="text-slate-700 dark:text-slate-300 hover:underline whitespace-nowrap shrink-0"
            >
              {knowledge.sections.governance.termsLink}
            </Link>
            <Link
              to={`${langPrefix}/changelog/`}
              className="text-slate-700 dark:text-slate-300 hover:underline whitespace-nowrap shrink-0"
            >
              {knowledge.sections.governance.changelogLink}
            </Link>
            <Link
              to={`${langPrefix}/contact/`}
              className="text-blue-600 dark:text-blue-400 hover:underline whitespace-nowrap shrink-0"
            >
              {knowledge.sections.governance.contactLink}
            </Link>
          </div>
        </section>

        {/* Partner Sites Section (Our Network — Preserved) */}
        <section className="mt-20 mb-8">
          <div className="flex items-center mb-6">
            <LinkIcon className="h-5 w-5 text-slate-500 dark:text-slate-400 mr-2.5 shrink-0" />
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-slate-100">
              {t('home.partners.title')}
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <a
              href="https://everydaycalcs.pages.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-5 hover:border-indigo-300 dark:hover:border-indigo-500/60 transition-colors flex flex-col h-full"
            >
              <div className="inline-flex p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 mb-3 w-fit">
                <Calculator className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-1.5 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {t('home.partners.everydaycalcs')}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 flex-1 mb-4 leading-relaxed">
                {t('home.partners.everydaycalcs.desc')}
              </p>
              <div className="flex items-center text-indigo-600 dark:text-indigo-400 font-semibold mt-auto text-xs">
                Visit Site <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </div>
            </a>

            <a
              href="https://www.zezeworklab.xyz"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-5 hover:border-emerald-300 dark:hover:border-emerald-500/60 transition-colors flex flex-col h-full"
            >
              <div className="inline-flex p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 mb-3 w-fit">
                <Terminal className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-1.5 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                {t('home.partners.zezeworklab')}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 flex-1 mb-4 leading-relaxed">
                {t('home.partners.zezeworklab.desc')}
              </p>
              <div className="flex items-center text-emerald-600 dark:text-emerald-400 font-semibold mt-auto text-xs">
                Visit Site <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </div>
            </a>

            <a
              href="https://inselfcolor.pages.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-5 hover:border-rose-300 dark:hover:border-rose-500/60 transition-colors flex flex-col h-full"
            >
              <div className="inline-flex p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 mb-3 w-fit">
                <Palette className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-1.5 group-hover:text-rose-600 dark:group-hover:text-rose-400 transition-colors">
                {t('home.partners.inselfcolor')}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 flex-1 mb-4 leading-relaxed">
                {t('home.partners.inselfcolor.desc')}
              </p>
              <div className="flex items-center text-rose-600 dark:text-rose-400 font-semibold mt-auto text-xs">
                Visit Site <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </div>
            </a>

            <a
              href="https://zeze-lotto.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-5 hover:border-amber-300 dark:hover:border-amber-500/60 transition-colors flex flex-col h-full"
            >
              <div className="inline-flex p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 mb-3 w-fit">
                <TrendingUp className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-1.5 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                {t('home.partners.lottolab')}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 flex-1 mb-4 leading-relaxed">
                {t('home.partners.lottolab.desc')}
              </p>
              <div className="flex items-center text-amber-600 dark:text-amber-400 font-semibold mt-auto text-xs">
                Visit Site <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </div>
            </a>

            <a
              href="https://marginfit.pages.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-5 hover:border-cyan-300 dark:hover:border-cyan-500/60 transition-colors flex flex-col h-full"
            >
              <div className="inline-flex p-2.5 rounded-xl bg-cyan-50 dark:bg-cyan-950/40 text-cyan-600 dark:text-cyan-400 mb-3 w-fit">
                <Store className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-1.5 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                {t('home.partners.marginfit')}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 flex-1 mb-4 leading-relaxed">
                {t('home.partners.marginfit.desc')}
              </p>
              <div className="flex items-center text-cyan-600 dark:text-cyan-400 font-semibold mt-auto text-xs">
                Visit Site <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </div>
            </a>

            <a
              href="https://calculator-5ft.pages.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-5 hover:border-blue-300 dark:hover:border-blue-500/60 transition-colors flex flex-col h-full"
            >
              <div className="inline-flex p-2.5 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 mb-3 w-fit">
                <Calculator className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-1.5 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                {t('home.partners.standardcalc')}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 flex-1 mb-4 leading-relaxed">
                {t('home.partners.standardcalc.desc')}
              </p>
              <div className="flex items-center text-blue-600 dark:text-blue-400 font-semibold mt-auto text-xs">
                Visit Site <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </div>
            </a>

            <a
              href="https://animalfacetest.pages.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-5 hover:border-purple-300 dark:hover:border-purple-500/60 transition-colors flex flex-col h-full"
            >
              <div className="inline-flex p-2.5 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 mb-3 w-fit">
                <ScanFace className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100 mb-1.5 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                {t('home.partners.animalfacetest')}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 flex-1 mb-4 leading-relaxed">
                {t('home.partners.animalfacetest.desc')}
              </p>
              <div className="flex items-center text-purple-600 dark:text-purple-400 font-semibold mt-auto text-xs">
                Visit Site <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </div>
            </a>
          </div>
        </section>

        <KakaoAd unit="DAN-JR6RxHemfN77CsPy" width={300} height={250} />
      </div>
    </>
  );
}
