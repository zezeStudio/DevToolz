import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  Sparkles,
  HelpCircle,
  FileCode,
  ShieldCheck,
  AlertTriangle,
  Layers,
  ArrowRight,
  Code,
  Shield,
  Braces,
  FileJson,
  Binary,
  Link as LinkIcon,
  Fingerprint,
  KeyRound,
  FileText,
  Edit3,
  Palette,
  QrCode,
  Image,
  Cpu,
  Wand2,
  Scissors,
  Sliders,
  ShieldAlert,
  ListOrdered,
  Terminal,
  BookOpen,
  CheckCircle2,
  XCircle,
  FileCheck2,
  Wrench,
  Bug,
  Newspaper,
  ExternalLink,
  History,
  Calendar,
  type LucideIcon
} from 'lucide-react';
import type { SupportedLang, ToolGuideBlock } from '../data/toolsContent/types';
import {
  getCachedToolDetail,
  loadToolDetail,
  type LoadedToolDetail,
} from '../data/toolsContent/loadToolDetail';

interface ToolDetailSectionProps {
  toolId: string;
}

const iconMap: Record<string, LucideIcon> = {
  Sparkles,
  HelpCircle,
  FileCode,
  ShieldCheck,
  AlertTriangle,
  Layers,
  Code,
  Shield,
  Braces,
  FileJson,
  Binary,
  Link: LinkIcon,
  Fingerprint,
  KeyRound,
  FileText,
  Edit3,
  Palette,
  QrCode,
  Image,
  Cpu,
  Wand2,
  Scissors,
  Sliders,
  ShieldAlert,
  ListOrdered,
  Terminal
};

function GuideCard({ kicker, block }: { kicker: string; block: ToolGuideBlock }) {
  return (
    <article className="min-w-0 bg-white dark:bg-slate-800/80 p-5 rounded-xl border border-slate-200 dark:border-slate-700/80 flex flex-col">
      <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
        {kicker}
      </div>
      <h3 className="font-bold text-slate-900 dark:text-white text-base mb-2.5 leading-snug break-words">
        {block.title}
      </h3>
      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-3 break-words">
        {block.body}
      </p>
      {block.points && block.points.length > 0 && (
        <ul className="mt-auto pt-3 border-t border-slate-100 dark:border-slate-700/60 space-y-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
          {block.points.map((point, idx) => (
            <li key={idx} className="flex items-start gap-2 min-w-0">
              <span className="font-mono text-slate-400 dark:text-slate-500 select-none mt-0.5 shrink-0">-</span>
              <span className="min-w-0 break-words [overflow-wrap:anywhere]">{point}</span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

export function ToolDetailSection({ toolId }: ToolDetailSectionProps) {
  const { i18n } = useTranslation();
  const { lang: routeLang } = useParams();
  const normalizedI18nLang = (i18n.language || 'en').toLowerCase();
  const lang: SupportedLang =
    routeLang === 'ko' || routeLang === 'ja'
      ? routeLang
      : routeLang === 'en'
        ? 'en'
        : normalizedI18nLang.startsWith('ko')
          ? 'ko'
          : normalizedI18nLang.startsWith('ja')
            ? 'ja'
            : 'en';
  const [detail, setDetail] = useState<LoadedToolDetail | null>(() => getCachedToolDetail(toolId));

  useEffect(() => {
    const cached = getCachedToolDetail(toolId);
    if (cached) {
      setDetail(cached);
      return;
    }
    let cancelled = false;
    setDetail(null);
    void loadToolDetail(toolId).then((loaded) => {
      if (!cancelled) {
        setDetail(loaded);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [toolId]);

  if (!detail) {
    return (
      <div
        className="mt-14 pt-10 border-t border-slate-200 dark:border-slate-700/80 max-w-5xl mx-auto pb-16 px-4 min-h-[280px]"
        aria-busy="true"
      >
        <div className="space-y-4 animate-pulse">
          <div className="h-3 w-40 rounded bg-slate-200 dark:bg-slate-700/70" />
          <div className="h-7 w-72 rounded bg-slate-200 dark:bg-slate-700/70" />
          <div className="h-4 w-full max-w-xl rounded bg-slate-200 dark:bg-slate-700/70" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
            <div className="h-28 rounded-xl bg-slate-100 dark:bg-slate-800/60" />
            <div className="h-28 rounded-xl bg-slate-100 dark:bg-slate-800/60" />
            <div className="h-28 rounded-xl bg-slate-100 dark:bg-slate-800/60" />
          </div>
        </div>
      </div>
    );
  }

  const { tool, maintenance, relatedArticles } = detail;
  const profile = detail.profile?.locale[lang];
  const langPrefix = lang === 'en' ? '' : `/${lang}`;
  const guide = tool.technicalGuide?.[lang];

  const labels = {
    en: {
      sectionTags: {
        capabilities: '04 · Capabilities & Modes',
        workflow: '05 · Step-by-Step Usage',
        example: '06 · Practical Example',
        troubleshooting: '07 · Troubleshooting & Diagnostics',
        principles: '08 · Technical Architecture',
        security: '09 · Security & Boundaries',
        faq: '10 · Frequently Asked Questions',
        resources: '11 · Guides, Related Tools & Audit'
      },
      fallbackHeadings: {
        capabilitiesTitle: 'Supported Features & Processing Model',
        capabilitiesSub: 'Built for deterministic local browser execution with practical developer controls.',
        howToUseTitle: 'How to Use This Tool',
        exampleTitle: 'Real-World Input & Output Example',
        inputLabel: 'INPUT',
        outputLabel: 'OUTPUT',
        troubleshootingTitle: 'Common Errors & Issue Diagnostics',
        troubleshootingSub: 'Diagnose invalid inputs, edge-case failures, and known runtime boundaries.',
        principlesTitle: 'Internal Mechanics, Production Cases & Dev Workflows',
        principlesSub: 'Standards, scaling limits, and companion CLI or editor workflows.',
        securityTitle: 'Client-Side Privacy, Data Handling & Limitations',
        securitySub: 'Browser memory boundaries and safety practices for production payloads.',
        faqTitle: 'Frequently Asked Questions',
        resourcesTitle: 'Engineering Guides, Related Tools & Verification Ledger'
      },
      whenToUseSub: 'Key scenarios where this workspace speeds up debugging or delivery:',
      errorAnalysisKicker: 'Failure Root-Cause Analysis',
      principlesKicker: 'Internal Mechanics & Standard Spec',
      productionCasesKicker: 'Production Engineering Scenarios',
      performanceKicker: 'Scale & Runtime Latency',
      devEnvironmentKicker: 'CLI, SDK & Editor Workflows',
      securityKicker: 'Data Isolation & Privacy Model',
      limitationsKicker: 'Unsupported Cases & Boundaries',
      notesTitle: 'Critical Operational Checklist',
      knownIssue: 'Runtime Audit Status',
      statusLabels: { fixed: 'Fixed', limitation: 'Known Boundary', verified: 'Verified' },
      readGuide: 'Read deep-dive guide',
      guidesTitle: 'Related Technical Articles',
      toolsTitle: 'Companion Developer Tools',
      openTool: 'Open tool',
      lastFunctionalCheck: 'Last Functional Check',
      lastDocReview: 'Last Doc Review',
      createdAt: 'Created',
      lastModified: 'Last Updated',
      lastReviewed: 'Technical Review',
      testedVersion: 'Verified Runtime / Baseline',
      reviewStatusLabel: 'Audit Status',
      referencesTitle: 'Standards & Technical References',
      knownIssuesLogTitle: 'Known Issues & Resolution Log',
      noKnownIssues: 'No active defects reported under current verification baseline.',
      revisionHistoryTitle: 'Revision History',
      recentChange: 'Latest Audit Change',
      reportBug: 'Report Issue or Request',
      viewChangelog: 'Full Changelog'
    },
    ko: {
      sectionTags: {
        capabilities: '04 · 기능 설명 및 처리 방식',
        workflow: '05 · 단계별 사용 방법',
        example: '06 · 실전 예제',
        troubleshooting: '07 · 오류 해결 및 진단',
        principles: '08 · 기술적 원리 및 실무 연계',
        security: '09 · 보안 및 주의사항',
        faq: '10 · 자주 묻는 질문 (FAQ)',
        resources: '11 · 관련 가이드 · 연관 도구 · 검수 이력'
      },
      fallbackHeadings: {
        capabilitiesTitle: '지원 기능 및 처리 방식',
        capabilitiesSub: '브라우저 로컬 엔진과 실무 검증 규칙을 기반으로 동작합니다.',
        howToUseTitle: '단계별 사용 방법',
        exampleTitle: '실전 입출력 예제',
        inputLabel: '입력 데이터',
        outputLabel: '처리 결과',
        troubleshootingTitle: '자주 발생하는 오류 및 해결 방법',
        troubleshootingSub: '잘못된 입력과 올바른 교정 사례, 알려진 동작 경계를 확인하세요.',
        principlesTitle: '내부 동작 원리 · 실무 사례 · 개발 환경 연계',
        principlesSub: '표준 규격, 대용량 처리 성능, CLI/SDK 실무 활용 방법을 정리했습니다.',
        securityTitle: '로컬 보안 처리 원칙 및 기술적 한계',
        securitySub: '서버 미전송 RAM 격리 원칙과 사용 시 주의사항을 안내합니다.',
        faqTitle: '자주 묻는 질문 (FAQ)',
        resourcesTitle: '관련 기술 가이드 · 연관 도구 · 검수 이력'
      },
      whenToUseSub: '실무에서 이 도구가 가장 효과적인 대표 활용 상황입니다:',
      errorAnalysisKicker: '오류 원인 분석',
      principlesKicker: '내부 동작 원리 및 표준 규격',
      productionCasesKicker: '실무 활용 사례',
      performanceKicker: '대용량 처리 및 성능 특성',
      devEnvironmentKicker: 'CLI · SDK · 개발 환경 연계',
      securityKicker: '보안 및 민감 정보 처리',
      limitationsKicker: '미지원 예외 및 기술적 한계',
      notesTitle: '실무 적용 시 핵심 체크리스트',
      knownIssue: '기능 검수 및 알려진 한계',
      statusLabels: { fixed: '수정 완료', limitation: '알려진 한계', verified: '정상 검증' },
      readGuide: '기술 심층 문서 읽기',
      guidesTitle: '연계 기술 심층 가이드',
      toolsTitle: '함께 활용하면 좋은 개발 도구',
      openTool: '도구 바로가기',
      lastFunctionalCheck: '기능 최종 검수일',
      lastDocReview: '기술 문서 검토일',
      createdAt: '최초 작성일',
      lastModified: '최종 수정일',
      lastReviewed: '최종 기술 검수일',
      testedVersion: '테스트 버전 · 검증 기준',
      reviewStatusLabel: '검수 상태',
      referencesTitle: '공식 기술 참고자료',
      knownIssuesLogTitle: '알려진 오류 및 해결 기록',
      noKnownIssues: '현재 검증 기준에서 미해결 기능 결함이 확인되지 않았습니다.',
      revisionHistoryTitle: '변경 이력',
      recentChange: '최근 개선 내역',
      reportBug: '오류 제보·피드백',
      viewChangelog: '전체 검수·변경 이력'
    },
    ja: {
      sectionTags: {
        capabilities: '04 · 機能仕様と処理方式',
        workflow: '05 · ステップ別手順',
        example: '06 · 実践サンプル',
        troubleshooting: '07 · トラブルシューティング',
        principles: '08 · 技術的原理・実務連携',
        security: '09 · セキュリティ・注意点',
        faq: '10 · よくある質問（FAQ）',
        resources: '11 · 技術ガイド・関連ツール・検証履歴'
      },
      fallbackHeadings: {
        capabilitiesTitle: '対応機能と処理モデル',
        capabilitiesSub: 'ブラウザ内完結の堅牢な処理エンジンで安全に動作します。',
        howToUseTitle: 'ステップ別使用方法',
        exampleTitle: '実践的な入力・出力サンプル',
        inputLabel: '入力データ',
        outputLabel: '出力結果',
        troubleshootingTitle: 'よくあるエラーと解決手順',
        troubleshootingSub: '無効例と正常例の比較、および既知の仕様境界を確認できます。',
        principlesTitle: '内部動作原理・実務事例・開発ワークフロー',
        principlesSub: '準拠規格、大容量データ時の性能特性、CLI/エディタ連携を解説します。',
        securityTitle: 'データ保護方針と技術的制約',
        securitySub: '非送信メモリ処理の原則と利用上の注意事項です。',
        faqTitle: 'よくある質問（FAQ）',
        resourcesTitle: '技術ガイド・関連ツール・検証履歴'
      },
      whenToUseSub: 'このツールが実務で役立つ代表的なシーン：',
      errorAnalysisKicker: 'エラー原因の解析',
      principlesKicker: '内部アルゴリズムと準拠規格',
      productionCasesKicker: '実務での活用事例',
      performanceKicker: '処理性能・スケール上限',
      devEnvironmentKicker: 'CLI・SDK・エディタ連携',
      securityKicker: 'セキュリティとプライバシー保護',
      limitationsKicker: '非対応ケース・技術的境界',
      notesTitle: '運用上の重要チェックリスト',
      knownIssue: '動作検証ステータス',
      statusLabels: { fixed: '修正済み', limitation: '既知の制約', verified: '正常確認済み' },
      readGuide: '技術記事を読む',
      guidesTitle: '関連技術深掘りガイド',
      toolsTitle: 'あわせて使える関連ツール',
      openTool: 'ツールを開く',
      lastFunctionalCheck: '機能最終確認日',
      lastDocReview: '技術文書確認日',
      createdAt: '初回公開日',
      lastModified: '最終更新日',
      lastReviewed: '最終技術検証日',
      testedVersion: '検証環境・バージョン基準',
      reviewStatusLabel: '検証ステータス',
      referencesTitle: '公式技術リファレンス・準拠規格',
      knownIssuesLogTitle: '既知の課題・修正履歴',
      noKnownIssues: '現在の検証基準において未解決の不具合は報告されていません。',
      revisionHistoryTitle: '変更・更新履歴',
      recentChange: '最近の更新内容',
      reportBug: '不具合報告・要望',
      viewChangelog: '全ツールの検証履歴'
    }
  }[lang];

  const h = profile?.headings || labels.fallbackHeadings;
  const faqs = tool.faq[lang] || [];
  const howToSteps = tool.howToUse[lang] || [];
  const detailGraph: object[] = [];
  if (faqs.length > 0) {
    detailGraph.push({
      '@type': 'FAQPage',
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.a,
        },
      })),
    });
  }
  if (howToSteps.length > 0) {
    detailGraph.push({
      '@type': 'HowTo',
      name: h.howToUseTitle,
      description: tool.meta.description[lang],
      step: howToSteps.map((s) => ({
        '@type': 'HowToStep',
        position: s.step,
        name: s.title,
        text: s.desc,
      })),
    });
  }
  const detailSchema = detailGraph.length > 0
    ? {
        '@context': 'https://schema.org',
        '@graph': detailGraph,
      }
    : null;

  return (
    <div className="mt-14 pt-10 border-t border-slate-200 dark:border-slate-700/80 max-w-5xl mx-auto space-y-14 pb-16 px-4">
      {detailSchema && (
        <Helmet>
          <script type="application/ld+json">{JSON.stringify(detailSchema)}</script>
        </Helmet>
      )}
      {/* 04 · 기능 설명 (Capabilities & Applicable Scenarios) */}
      <section aria-labelledby="tool-section-04">
        <div className="font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1.5">
          {labels.sectionTags.capabilities}
        </div>
        <h2 id="tool-section-04" className="text-2xl font-bold text-slate-900 dark:text-white [text-wrap:balance]">
          {h.capabilitiesTitle}
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
          {h.capabilitiesSub}
        </p>

        {profile?.engineBadge && (
          <p className="mt-3 font-mono text-xs text-slate-500 dark:text-slate-400 tracking-tight">
            {profile.engineBadge}
          </p>
        )}

        {profile?.capabilities && profile.capabilities.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-5">
            {profile.capabilities.map((cap, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-slate-800/80 p-5 rounded-xl border border-slate-200 dark:border-slate-700/80"
              >
                <div className="font-mono text-[11px] tabular-nums text-slate-400 dark:text-slate-500 mb-1.5">
                  0{idx + 1}
                </div>
                <h3 className="font-bold text-slate-900 dark:text-white text-sm mb-2 leading-snug">
                  {cap.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {cap.desc}
                </p>
              </div>
            ))}
          </div>
        )}

        <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-base mt-6 mb-4">
          {tool.overview[lang]}
        </p>

        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-3">
          {labels.whenToUseSub}
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {tool.whenToUse[lang].map((item, idx) => (
            <div
              key={idx}
              className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl border border-slate-200/80 dark:border-slate-700/80"
            >
              <div className="font-semibold text-slate-900 dark:text-slate-100 text-sm mb-1 flex items-center gap-2">
                <span className="font-mono text-xs tabular-nums text-blue-600 dark:text-blue-400">
                  0{idx + 1}
                </span>
                <span>{item.title}</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 05 · 사용 방법 (Step-by-Step Workflow) */}
      <section aria-labelledby="tool-section-05" className="pt-8 border-t border-slate-200 dark:border-slate-700/80">
        <div className="font-mono text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-1.5">
          {labels.sectionTags.workflow}
        </div>
        <div className="flex items-center gap-2.5 mb-6 text-slate-900 dark:text-white">
          <HelpCircle className="w-6 h-6 text-emerald-500 shrink-0" />
          <h2 id="tool-section-05" className="text-2xl font-bold [text-wrap:balance]">
            {h.howToUseTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {tool.howToUse[lang].map((item) => (
            <div
              key={item.step}
              className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 relative overflow-hidden"
            >
              <div className="text-3xl font-black text-slate-100 dark:text-slate-700/60 absolute top-2 right-3 select-none tabular-nums">
                0{item.step}
              </div>
              <div className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 font-bold text-xs flex items-center justify-center mb-3 tabular-nums">
                {item.step}
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white text-sm mb-2">
                {item.title}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 06 · 실전 예제 (Real-World Input/Policy to Output Sample) */}
      <section aria-labelledby="tool-section-06" className="pt-8 border-t border-slate-200 dark:border-slate-700/80">
        <div className="font-mono text-xs uppercase tracking-wider text-purple-600 dark:text-purple-400 mb-1.5">
          {labels.sectionTags.example}
        </div>
        <div className="flex items-center gap-2.5 mb-6 text-slate-900 dark:text-white">
          <FileCode className="w-6 h-6 text-purple-500 shrink-0" />
          <h2 id="tool-section-06" className="text-2xl font-bold [text-wrap:balance]">
            {h.exampleTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="min-w-0 bg-slate-900 text-slate-200 rounded-xl p-5 font-mono text-xs overflow-x-auto border border-slate-800">
            <div className="text-slate-400 font-semibold mb-2.5">
              {h.inputLabel}
            </div>
            <pre className="whitespace-pre-wrap break-words leading-relaxed">{tool.example.input}</pre>
          </div>

          <div className="min-w-0 bg-slate-900 text-slate-200 rounded-xl p-5 font-mono text-xs overflow-x-auto border border-slate-800">
            <div className="text-slate-400 font-semibold mb-2.5">
              {h.outputLabel}
            </div>
            <pre className="whitespace-pre-wrap break-words leading-relaxed text-emerald-400">{tool.example.output}</pre>
          </div>
        </div>
      </section>

      {/* 07 · 오류 해결 (Diagnostics, Invalid-vs-Valid Comparison & Maintenance Status) */}
      {(guide || maintenance) && (
        <section aria-labelledby="tool-section-07" className="pt-8 border-t border-slate-200 dark:border-slate-700/80">
          <div className="font-mono text-xs uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-1.5">
            {labels.sectionTags.troubleshooting}
          </div>
          <h2 id="tool-section-07" className="text-2xl font-bold text-slate-900 dark:text-white [text-wrap:balance]">
            {h.troubleshootingTitle}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 mb-6 leading-relaxed">
            {h.troubleshootingSub}
          </p>

          <div className="space-y-5">
            {guide?.errorAnalysis && (
              <GuideCard kicker={labels.errorAnalysisKicker} block={guide.errorAnalysis} />
            )}

            {guide?.comparison && (
              <div className="bg-slate-50 dark:bg-slate-800/60 p-5 rounded-xl border border-slate-200 dark:border-slate-700/80">
                <h3 className="font-bold text-slate-900 dark:text-white text-base mb-4">
                  {guide.comparison.title}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="min-w-0 rounded-lg border border-rose-200 dark:border-rose-900/60 bg-slate-900 overflow-hidden">
                    <div className="px-3.5 py-2 bg-rose-950/60 border-b border-rose-900/50 flex items-center gap-2 text-xs font-medium text-rose-300">
                      <XCircle className="w-3.5 h-3.5 shrink-0" />
                      <span className="min-w-0 break-words">{guide.comparison.invalidLabel}</span>
                    </div>
                    <pre className="p-4 text-xs font-mono text-rose-200/95 overflow-x-auto leading-relaxed whitespace-pre-wrap break-words">
                      {guide.comparison.invalidCode}
                    </pre>
                  </div>

                  <div className="min-w-0 rounded-lg border border-emerald-200 dark:border-emerald-900/60 bg-slate-900 overflow-hidden">
                    <div className="px-3.5 py-2 bg-emerald-950/60 border-b border-emerald-900/50 flex items-center gap-2 text-xs font-medium text-emerald-300">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      <span className="min-w-0 break-words">{guide.comparison.validLabel}</span>
                    </div>
                    <pre className="p-4 text-xs font-mono text-emerald-200/95 overflow-x-auto leading-relaxed whitespace-pre-wrap break-words">
                      {guide.comparison.validCode}
                    </pre>
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-3.5 break-words">
                  {guide.comparison.explanation}
                </p>
              </div>
            )}

            {maintenance && (
              <div className="bg-white dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl p-4 sm:p-5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                <strong className="text-slate-900 dark:text-white">
                  {labels.knownIssue} ({labels.statusLabels[maintenance.issueStatus]}):{' '}
                </strong>
                {maintenance.issueSummary[lang]}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 08 · 기술적 원리 (Internal Architecture, Production Cases, Performance & Dev Environment) */}
      {guide && (
        <section aria-labelledby="tool-section-08" className="pt-8 border-t border-slate-200 dark:border-slate-700/80">
          <div className="font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1.5">
            {labels.sectionTags.principles}
          </div>
          <div className="flex items-center gap-2.5 text-slate-900 dark:text-white">
            <BookOpen className="w-6 h-6 text-blue-500 shrink-0" />
            <h2 id="tool-section-08" className="text-2xl font-bold [text-wrap:balance]">
              {h.principlesTitle}
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 mb-6 leading-relaxed">
            {h.principlesSub}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <GuideCard kicker={labels.principlesKicker} block={guide.principles} />
            <GuideCard kicker={labels.productionCasesKicker} block={guide.productionCases} />
            <GuideCard kicker={labels.performanceKicker} block={guide.performance} />
            <GuideCard kicker={labels.devEnvironmentKicker} block={guide.devEnvironment} />
          </div>
        </section>
      )}

      {/* 09 · 보안 및 주의사항 (Client Isolation, Data Handling & Limitations) */}
      <section aria-labelledby="tool-section-09" className="pt-8 border-t border-slate-200 dark:border-slate-700/80">
        <div className="font-mono text-xs uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-1.5">
          {labels.sectionTags.security}
        </div>
        <div className="flex items-center gap-2.5 text-slate-900 dark:text-white">
          <ShieldCheck className="w-6 h-6 text-amber-500 shrink-0" />
          <h2 id="tool-section-09" className="text-2xl font-bold [text-wrap:balance]">
            {h.securityTitle}
          </h2>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5 mb-6 leading-relaxed">
          {h.securitySub}
        </p>

        <div className="space-y-4">
          {maintenance?.verificationScope && (
            <div className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/80 rounded-xl p-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {maintenance.verificationScope[lang]}
            </div>
          )}

          {guide && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <GuideCard kicker={labels.securityKicker} block={guide.security} />
              <GuideCard kicker={labels.limitationsKicker} block={guide.limitations} />
            </div>
          )}

          {tool.notes[lang].length > 0 && (
            <div className="bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 rounded-xl p-5">
              <div className="flex items-center gap-2 text-amber-800 dark:text-amber-400 font-bold text-sm mb-3">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <h3 className="font-bold text-sm">{labels.notesTitle}</h3>
              </div>
              <ul className="space-y-2 text-xs text-amber-900/80 dark:text-amber-300/80 leading-relaxed list-disc list-inside">
                {tool.notes[lang].map((note, idx) => (
                  <li key={idx}>{note}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* 10 · FAQ */}
      <section aria-labelledby="tool-section-10" className="pt-8 border-t border-slate-200 dark:border-slate-700/80">
        <div className="font-mono text-xs uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-1.5">
          {labels.sectionTags.faq}
        </div>
        <div className="flex items-center gap-2.5 mb-6 text-slate-900 dark:text-white">
          <Sparkles className="w-6 h-6 text-amber-500 shrink-0" />
          <h2 id="tool-section-10" className="text-2xl font-bold [text-wrap:balance]">
            {h.faqTitle}
          </h2>
        </div>

        <div className="space-y-4">
          {tool.faq[lang].map((item, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700"
            >
              <h3 className="font-bold text-slate-900 dark:text-white text-sm mb-2 flex items-start gap-2">
                <span className="text-blue-500 font-extrabold">Q.</span>
                <span>{item.q}</span>
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed pl-5">
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 11 · 관련 자료 (Technical Guides, Companion Tools & Verification Ledger) */}
      <section aria-labelledby="tool-section-11" className="pt-8 border-t border-slate-200 dark:border-slate-700/80 space-y-8">
        <div>
          <div className="font-mono text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400 mb-1.5">
            {labels.sectionTags.resources}
          </div>
          <div className="flex items-center gap-2.5 text-slate-900 dark:text-white">
            <Layers className="w-6 h-6 text-blue-500 shrink-0" />
            <h2 id="tool-section-11" className="text-2xl font-bold [text-wrap:balance]">
              {h.resourcesTitle}
            </h2>
          </div>
        </div>

        {relatedArticles.length > 0 && (
          <div>
            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-3 flex items-center gap-2">
              <Newspaper className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>{labels.guidesTitle}</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {relatedArticles.map((article) => (
                <Link
                  key={article.id}
                  to={`${langPrefix}/blog/${article.id}/`}
                  className="group p-5 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-emerald-500 dark:hover:border-emerald-500 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums mb-2">
                      {article.category[lang]} · {article.lastReviewed} · {article.readTime[lang]}
                    </div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-base group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors leading-snug">
                      {article.title[lang]}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                      {article.excerpt[lang]}
                    </p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-700/60 flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {article.standards.map((s) => s.code).join(' · ')}
                    </span>
                    <span className="inline-flex items-center font-semibold text-emerald-600 dark:text-emerald-400 shrink-0 group-hover:translate-x-0.5 transition-transform">
                      <span>{labels.readGuide}</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        <div>
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200 mb-3">
            {labels.toolsTitle}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {tool.relatedTools.map((rel) => {
              const IconComponent = iconMap[rel.icon] || Code;
              return (
                <Link
                  key={rel.id}
                  to={`${langPrefix}/${rel.id}/`}
                  className="group p-5 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-3">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {rel.name}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                      {rel.desc[lang]}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center text-xs font-semibold text-blue-600 dark:text-blue-400 group-hover:translate-x-0.5 transition-transform">
                    <span>{labels.openTool}</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {(tool.governance || maintenance) && (
          <div className="bg-slate-50/80 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl p-5 space-y-5">
            {tool.governance && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pb-4 border-b border-slate-200/80 dark:border-slate-700/80">
                  <div className="flex items-start gap-2 min-w-0">
                    <Calendar className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0 mt-0.5" />
                    <div className="text-xs text-slate-600 dark:text-slate-400 min-w-0">
                      <div>{labels.createdAt}</div>
                      <strong className="font-mono tabular-nums text-slate-900 dark:text-white">
                        {tool.governance.createdAt}
                      </strong>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 min-w-0">
                    <Wrench className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                    <div className="text-xs text-slate-600 dark:text-slate-400 min-w-0">
                      <div>{labels.lastModified}</div>
                      <strong className="font-mono tabular-nums text-slate-900 dark:text-white">
                        {tool.governance.lastModified}
                      </strong>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 min-w-0">
                    <FileCheck2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <div className="text-xs text-slate-600 dark:text-slate-400 min-w-0">
                      <div>{labels.lastReviewed}</div>
                      <strong className="font-mono tabular-nums text-slate-900 dark:text-white">
                        {tool.governance.lastReviewed}
                      </strong>
                    </div>
                  </div>
                  <div className="flex items-start gap-2 min-w-0">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <div className="text-xs text-slate-600 dark:text-slate-400 min-w-0">
                      <div>{labels.reviewStatusLabel}</div>
                      <span
                        className={`inline-flex items-center px-2 py-0.5 mt-0.5 rounded text-[11px] font-semibold ${
                          tool.governance.reviewStatus === 'fixed'
                            ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300'
                            : tool.governance.reviewStatus === 'limitation'
                            ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300'
                            : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300'
                        }`}
                      >
                        {labels.statusLabels[tool.governance.reviewStatus]}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed break-words">
                  <strong className="text-slate-900 dark:text-white">{labels.testedVersion}: </strong>
                  <span className="font-mono text-[11px] text-slate-800 dark:text-slate-200">
                    {tool.governance.testedVersion}
                  </span>
                </div>

                {tool.governance.references.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-xs font-bold text-slate-900 dark:text-white">
                      {labels.referencesTitle}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {tool.governance.references.map((ref) => (
                        <a
                          key={ref.url}
                          href={ref.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-400 text-xs text-slate-700 dark:text-slate-200 transition-colors max-w-full"
                        >
                          <span className="font-mono font-semibold text-blue-600 dark:text-blue-400 shrink-0">
                            {ref.code}
                          </span>
                          <span className="truncate">{ref.title}</span>
                          <ExternalLink className="w-3 h-3 shrink-0 text-slate-400" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <div className="text-xs font-bold text-slate-900 dark:text-white">
                    {labels.knownIssuesLogTitle}
                  </div>
                  {tool.governance.knownIssues.length > 0 ? (
                    <ul className="space-y-2">
                      {tool.governance.knownIssues.map((issue) => (
                        <li
                          key={issue.id}
                          className="p-3 rounded-lg bg-white dark:bg-slate-900/50 border border-slate-200/80 dark:border-slate-700/80 text-xs leading-relaxed"
                        >
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span className="font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                              {issue.id}
                            </span>
                            <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                              {issue.resolvedDate ? `${issue.foundDate} -> ${issue.resolvedDate}` : issue.foundDate}
                            </span>
                            <strong className="text-slate-900 dark:text-white">{issue.title[lang]}</strong>
                          </div>
                          <p className="text-slate-600 dark:text-slate-300 break-words">
                            {issue.summary[lang]}
                          </p>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-slate-600 dark:text-slate-400">{labels.noKnownIssues}</p>
                  )}
                </div>

                {tool.governance.revisionHistory.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
                      <History className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400 shrink-0" />
                      <span>{labels.revisionHistoryTitle}</span>
                    </div>
                    <ul className="space-y-1.5">
                      {tool.governance.revisionHistory.map((rev, idx) => (
                        <li
                          key={`${rev.date}-${idx}`}
                          className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 text-xs text-slate-700 dark:text-slate-300 leading-relaxed"
                        >
                          <span className="font-mono text-[11px] tabular-nums text-slate-500 dark:text-slate-400 shrink-0">
                            {rev.date}
                          </span>
                          <span className="break-words">{rev.summary[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}

            {maintenance && (
              <p className="pt-3 border-t border-slate-200/80 dark:border-slate-700/80 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                <strong className="text-slate-900 dark:text-white">{labels.recentChange}: </strong>
                {maintenance.recentChange[lang]}
              </p>
            )}

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs font-semibold">
              <Link
                to={`${langPrefix}/contact/?tool=${toolId}`}
                className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 hover:underline"
              >
                <Bug className="w-4 h-4 shrink-0" />
                <span>{labels.reportBug}</span>
              </Link>
              <Link
                to={`${langPrefix}/changelog/`}
                className="inline-flex items-center gap-1 text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 hover:underline"
              >
                <span>{labels.viewChangelog}</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </Link>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
