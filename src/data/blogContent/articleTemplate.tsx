import React from 'react';
import type { BlogLang } from '../blogCategories';
import { blogArticlesMetaMap, type BlogStandardReference } from '../blogMeta';

export interface StructuredUseCase {
  title: string;
  desc: string;
}

export interface StructuredToolLink {
  href: string;
  label: string;
}

export interface StructuredArticleSpec {
  lead: string;
  backgroundTitle: string;
  backgroundBody: string[];
  backgroundPoints?: string[];
  detailsTitle: string;
  detailsBody: string[];
  detailsPoints?: string[];
  codeTitle: string;
  codeIntro: string;
  code: string;
  outputLabel?: string;
  output: string;
  useCasesTitle: string;
  useCases: StructuredUseCase[];
  caveatsTitle: string;
  caveats: string[];
  workflowTitle: string;
  workflowSummary: string;
  workflowLinks: StructuredToolLink[];
}

const SECTION_HEADING_CLASS =
  'text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mt-8 mb-3 [text-wrap:balance]';
const BODY_P_CLASS =
  'mb-4 text-slate-700 dark:text-slate-300 leading-relaxed text-[15px] sm:text-base break-words';
const LINK_CLASS =
  'text-blue-600 dark:text-blue-400 underline underline-offset-2 font-medium hover:text-blue-700 dark:hover:text-blue-300';

const labelsByLang: Record<BlogLang, { codeHeader: string; outputHeader: string; specBasis: string }> = {
  en: {
    codeHeader: 'Runnable Example',
    outputHeader: 'Verified Execution Output',
    specBasis: 'Verified Technical References',
  },
  ko: {
    codeHeader: '실행 가능한 코드',
    outputHeader: '검증된 실행 결과',
    specBasis: '본문 검증 공식 표준·참고 자료',
  },
  ja: {
    codeHeader: '実行可能なコード',
    outputHeader: '検証済み実行結果',
    specBasis: '本文で参照した公式仕様・技術文献',
  },
};

interface InlineCitationRule {
  pattern: string;
  url: string;
  onlyArticles?: string[];
}

const BASE_CITATION_RULES: InlineCitationRule[] = [
  { pattern: 'RFC\\s*8725', url: 'https://datatracker.ietf.org/doc/html/rfc8725' },
  { pattern: 'RFC\\s*7519', url: 'https://datatracker.ietf.org/doc/html/rfc7519' },
  { pattern: 'RFC\\s*8259', url: 'https://datatracker.ietf.org/doc/html/rfc8259' },
  { pattern: 'RFC\\s*4648', url: 'https://datatracker.ietf.org/doc/html/rfc4648' },
  { pattern: 'RFC\\s*7636', url: 'https://datatracker.ietf.org/doc/html/rfc7636#appendix-A' },
  { pattern: 'RFC\\s*9562', url: 'https://datatracker.ietf.org/doc/html/rfc9562' },
  { pattern: 'RFC\\s*4122', url: 'https://datatracker.ietf.org/doc/html/rfc4122' },
  { pattern: 'RFC\\s*3339', url: 'https://datatracker.ietf.org/doc/html/rfc3339' },
  { pattern: 'RFC\\s*5510', url: 'https://datatracker.ietf.org/doc/html/rfc5510' },
  { pattern: 'JSON Schema 2020-12', url: 'https://json-schema.org/draft/2020-12/schema' },
  { pattern: 'W3C Web Crypto(?:\\s*API)?', url: 'https://www.w3.org/TR/WebCryptoAPI/' },
  { pattern: 'NIST SP 800-63B', url: 'https://pages.nist.gov/800-63-3/sp800-63b.html' },
  { pattern: 'ECMA-262(?:\\s*§[0-9.]+)?', url: 'https://tc39.es/ecma262/' },
  { pattern: 'ISO\\/IEC 18004', url: 'https://www.iso.org/standard/62021.html' },
  { pattern: 'WHATWG URL', url: 'https://url.spec.whatwg.org/' },
  { pattern: 'POSIX\\.1-2024', url: 'https://pubs.opengroup.org/onlinepubs/9799919799/basedefs/V1_chap04.html#tag_04_19' },
  { pattern: 'Core Web Vitals', url: 'https://web.dev/articles/vitals' },
  { pattern: 'WebAssembly', url: 'https://www.w3.org/TR/wasm-core-2/', onlyArticles: ['webassembly-and-local-processing'] },
  { pattern: 'Web Workers?', url: 'https://html.spec.whatwg.org/multipage/workers.html', onlyArticles: ['webassembly-and-local-processing'] },
  { pattern: 'OWASP', url: 'https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_for_Java_Cheat_Sheet.html', onlyArticles: ['jwt-security-principles'] },
  { pattern: 'OWASP', url: 'https://owasp.org/www-community/attacks/Regular_expression_Denial_of_Service_-_ReDoS', onlyArticles: ['regex-performance-backtracking'] },
  { pattern: 'Google RE2|RE2', url: 'https://github.com/google/re2/wiki/Syntax', onlyArticles: ['regex-performance-backtracking'] },
  { pattern: 'Structured Outputs?', url: 'https://platform.openai.com/docs/guides/structured-outputs', onlyArticles: ['prompt-engineering-best-practices'] },
  { pattern: 'Function Calling', url: 'https://platform.openai.com/docs/guides/function-calling', onlyArticles: ['llm-function-calling-and-json-schema'] },
  { pattern: 'Byte-Pair Encoding(?:\\s*\\(BPE\\))?', url: 'https://platform.openai.com/docs/concepts#tokens', onlyArticles: ['llm-tokenization-and-context-budgets'] },
  { pattern: 'Retrieval-Augmented Generation(?:\\s*\\(RAG\\))?', url: 'https://arxiv.org/abs/2005.11401', onlyArticles: ['rag-chunking-strategies-and-overlap'] },
  { pattern: 'Myers(?:\\s*O\\(ND\\))?', url: 'https://doi.org/10.1007/BF01840446', onlyArticles: ['diff-algorithms-explained'] },
  { pattern: 'Unicode(?:\\s*UTS #18)?', url: 'https://unicode.org/reports/tr18/', onlyArticles: ['regex-mastery-for-developers'] },
];

function linkifyTextSegment(
  segment: string,
  rules: InlineCitationRule[],
  linkedUrls: Set<string>,
  keyPrefix: string
): React.ReactNode[] {
  if (!segment || rules.length === 0) return [segment];

  const combined = new RegExp(`(${rules.map((r) => r.pattern).join('|')})`, 'g');
  const nodes: React.ReactNode[] = [];
  let lastIdx = 0;
  let match: RegExpExecArray | null;
  let hitCount = 0;

  while ((match = combined.exec(segment)) !== null) {
    const matchedText = match[0];
    const startIdx = match.index;
    const rule = rules.find((r) => new RegExp(`^(?:${r.pattern})$`).test(matchedText));

    if (!rule || linkedUrls.has(rule.url)) {
      continue;
    }

    if (startIdx > lastIdx) {
      nodes.push(segment.slice(lastIdx, startIdx));
    }

    linkedUrls.add(rule.url);
    nodes.push(
      <a
        key={`${keyPrefix}-cit-${hitCount++}`}
        href={rule.url}
        target="_blank"
        rel="noopener noreferrer"
        className={LINK_CLASS}
      >
        {matchedText}
      </a>
    );
    lastIdx = startIdx + matchedText.length;
  }

  if (lastIdx < segment.length) {
    nodes.push(segment.slice(lastIdx));
  }

  return nodes.length > 0 ? nodes : [segment];
}

function renderRichProse(
  text: string,
  rules: InlineCitationRule[],
  linkedUrls: Set<string>,
  keyPrefix: string
): React.ReactNode {
  // Preserve inline backtick code spans untouched while linkifying external spec citations in prose.
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length >= 2) {
      return part;
    }
    return (
      <React.Fragment key={`${keyPrefix}-seg-${idx}`}>
        {linkifyTextSegment(part, rules, linkedUrls, `${keyPrefix}-${idx}`)}
      </React.Fragment>
    );
  });
}

export function renderStructuredArticle(
  spec: StructuredArticleSpec,
  lang: BlogLang,
  articleId?: string
): React.ReactNode {
  const labels = labelsByLang[lang];
  const standards: BlogStandardReference[] =
    articleId && blogArticlesMetaMap[articleId] ? blogArticlesMetaMap[articleId].standards : [];

  const activeRules = BASE_CITATION_RULES.filter(
    (rule) => !rule.onlyArticles || (articleId && rule.onlyArticles.includes(articleId))
  );
  const linkedUrls = new Set<string>();

  return (
    <div className="prose prose-slate dark:prose-invert max-w-none min-w-0">
      <p className="lead text-base sm:text-lg text-slate-700 dark:text-slate-300 md:leading-relaxed mb-6 break-words">
        {renderRichProse(spec.lead, activeRules, linkedUrls, 'lead')}
      </p>

      {/* 1. 기술적인 배경 (or Incident Symptom) */}
      <section className="min-w-0">
        <h2 className={SECTION_HEADING_CLASS}>{spec.backgroundTitle}</h2>
        {spec.backgroundBody.map((p, idx) => (
          <p key={idx} className={BODY_P_CLASS}>
            {renderRichProse(p, activeRules, linkedUrls, `bg-${idx}`)}
          </p>
        ))}
        {spec.backgroundPoints && spec.backgroundPoints.length > 0 && (
          <ul className="list-disc pl-5 space-y-2 text-slate-700 dark:text-slate-300 mb-4 text-sm sm:text-base">
            {spec.backgroundPoints.map((pt, idx) => (
              <li key={idx} className="leading-relaxed break-words">
                {renderRichProse(pt, activeRules, linkedUrls, `bgp-${idx}`)}
              </li>
            ))}
          </ul>
        )}
        {standards.length > 0 && (
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 border-l-2 border-blue-500/60 pl-3 py-1 my-4 leading-relaxed break-words">
            <span className="font-semibold text-slate-800 dark:text-slate-200">
              {labels.specBasis}:{' '}
            </span>
            {standards.map((ref, idx) => (
              <React.Fragment key={ref.url}>
                {idx > 0 && ' · '}
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={LINK_CLASS}
                >
                  {ref.code} ({ref.title})
                </a>
              </React.Fragment>
            ))}
          </p>
        )}
      </section>

      {/* 2. 상세한 설명 (or Root-Cause Analysis & Architecture) */}
      <section className="min-w-0">
        <h2 className={SECTION_HEADING_CLASS}>{spec.detailsTitle}</h2>
        {spec.detailsBody.map((p, idx) => (
          <p key={idx} className={BODY_P_CLASS}>
            {renderRichProse(p, activeRules, linkedUrls, `det-${idx}`)}
          </p>
        ))}
        {spec.detailsPoints && spec.detailsPoints.length > 0 && (
          <ul className="list-disc pl-5 space-y-2 text-slate-700 dark:text-slate-300 mb-4 text-sm sm:text-base">
            {spec.detailsPoints.map((pt, idx) => (
              <li key={idx} className="leading-relaxed break-words">
                {renderRichProse(pt, activeRules, linkedUrls, `detp-${idx}`)}
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* 3. 실행 가능한 코드 + 실행 결과 */}
      <section className="min-w-0">
        <h2 className={SECTION_HEADING_CLASS}>{spec.codeTitle}</h2>
        <p className={BODY_P_CLASS}>{spec.codeIntro}</p>

        <div className="not-prose my-5 space-y-3 min-w-0">
          <div className="rounded-xl bg-slate-900 border border-slate-800 overflow-hidden">
            <div className="px-4 py-2 bg-slate-950/80 border-b border-slate-800 text-[11px] font-mono uppercase tracking-wider text-slate-400">
              {labels.codeHeader}
            </div>
            <pre className="p-4 text-xs sm:text-sm font-mono text-slate-100 overflow-x-auto leading-relaxed">
              <code>{spec.code}</code>
            </pre>
          </div>

          <div className="rounded-xl bg-slate-950 border border-emerald-900/60 overflow-hidden">
            <div className="px-4 py-2 bg-emerald-950/40 border-b border-emerald-900/50 text-[11px] font-mono uppercase tracking-wider text-emerald-300">
              {spec.outputLabel || labels.outputHeader}
            </div>
            <pre className="p-4 text-xs sm:text-sm font-mono text-emerald-300 overflow-x-auto leading-relaxed whitespace-pre-wrap break-words">
              <code>{spec.output}</code>
            </pre>
          </div>
        </div>
      </section>

      {/* 4. 실제 사용 사례 */}
      <section className="min-w-0">
        <h2 className={SECTION_HEADING_CLASS}>{spec.useCasesTitle}</h2>
        <div className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-4 my-4">
          {spec.useCases.map((uc, idx) => (
            <div
              key={idx}
              className="min-w-0 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700/80 rounded-xl p-4"
            >
              <div className="font-mono text-[11px] tabular-nums text-blue-600 dark:text-blue-400 mb-1">
                CASE 0{idx + 1}
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white text-sm mb-1.5 leading-snug break-words">
                {uc.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed break-words">
                {uc.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. 주의사항 */}
      <section className="min-w-0">
        <h2 className={SECTION_HEADING_CLASS}>{spec.caveatsTitle}</h2>
        <div className="not-prose bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 rounded-xl p-5 my-4">
          <ul className="space-y-2 text-xs sm:text-sm text-amber-950/90 dark:text-amber-200/90 leading-relaxed list-disc pl-5">
            {spec.caveats.map((item, idx) => (
              <li key={idx} className="break-words">
                {renderRichProse(item, activeRules, linkedUrls, `cav-${idx}`)}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. 실무 도구 연계 */}
      <section className="min-w-0">
        <h2 className={SECTION_HEADING_CLASS}>{spec.workflowTitle}</h2>
        <p className={BODY_P_CLASS}>{spec.workflowSummary}</p>
        <div className="not-prose flex flex-wrap gap-3 mt-3">
          {spec.workflowLinks.map((lnk) => (
            <a
              key={lnk.href}
              href={lnk.href}
              className={`inline-flex items-center px-3.5 py-2 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs sm:text-sm ${LINK_CLASS}`}
            >
              {lnk.label} →
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
