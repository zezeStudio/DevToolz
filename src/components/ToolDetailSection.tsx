import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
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
  History,
  FileCheck2,
  Wrench,
  Bug,
  type LucideIcon
} from 'lucide-react';
import { getToolContent, SupportedLang, ToolGuideBlock } from '../data/toolsContent';
import { toolMaintenanceMap } from '../data/toolMaintenance';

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

function GuideCard({
  index,
  kicker,
  block
}: {
  index: string;
  kicker: string;
  block: ToolGuideBlock;
}) {
  return (
    <div className="bg-white dark:bg-slate-800/80 p-5 rounded-xl border border-slate-200 dark:border-slate-700/80 flex flex-col">
      <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
        {index} · {kicker}
      </div>
      <h3 className="font-bold text-slate-900 dark:text-white text-base mb-2.5 leading-snug">
        {block.title}
      </h3>
      <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
        {block.body}
      </p>
      {block.points && block.points.length > 0 && (
        <ul className="mt-auto pt-3 border-t border-slate-100 dark:border-slate-700/60 space-y-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
          {block.points.map((point, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="font-mono text-slate-400 dark:text-slate-500 select-none mt-0.5">-</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function ToolDetailSection({ toolId }: ToolDetailSectionProps) {
  const { i18n } = useTranslation();
  const lang = (['en', 'ko', 'ja'].includes(i18n.language) ? i18n.language : 'en') as SupportedLang;
  const tool = getToolContent(toolId);

  if (!tool) {
    return null;
  }

  const currentLang = i18n.language;
  const langPrefix = currentLang === 'en' ? '' : `/${currentLang}`;
  const guide = tool.technicalGuide?.[lang];
  const maintenance = toolMaintenanceMap[toolId];

  const labels = {
    en: {
      whenToUse: 'When to Use This Tool',
      howToUse: 'How to Use',
      example: 'Input & Output Example',
      technicalGuide: 'Engineering Deep Dive & Technical Reference',
      technicalGuideSub: 'Architecture notes, failure diagnostics, security boundaries, and environment workflows.',
      kickers: {
        principles: 'Core Specification',
        errorAnalysis: 'Error Diagnostics',
        productionCases: 'Production Use Cases',
        comparison: 'Invalid vs. Valid Comparison',
        performance: 'Performance & Scale',
        security: 'Security & Privacy',
        devEnvironment: 'Dev Environment',
        limitations: 'Technical Limits'
      },
      faq: 'Frequently Asked Questions',
      notes: 'Engineering & Privacy Notes',
      maintenanceTitle: 'Verification, Changelog & Bug Reports',
      lastFunctionalCheck: 'Last Functional Check',
      lastDocReview: 'Last Doc Review',
      recentChange: 'Recent Update',
      knownIssue: 'Status & Known Boundaries',
      statusLabels: {
        fixed: 'Fixed',
        limitation: 'Known Limitation',
        verified: 'Verified'
      },
      reportBug: 'Report Bug or Feedback',
      viewChangelog: 'Full Audit & Changelog',
      related: 'Related Developer Tools',
      openTool: 'Open tool'
    },
    ko: {
      whenToUse: '이런 상황에서 사용하세요',
      howToUse: '사용 방법 및 실무 가이드',
      example: '입출력 실무 예시',
      technicalGuide: '기술 심층 가이드 및 실무 레퍼런스',
      technicalGuideSub: '내부 동작 원리, 오류 원인 분석, 대용량 성능, 보안 주의사항 및 개발 환경 연계 가이드를 정리했습니다.',
      kickers: {
        principles: '핵심 원리 및 규격',
        errorAnalysis: '오류 원인 분석',
        productionCases: '실무 적용 사례',
        comparison: '잘못된 예 vs 올바른 예',
        performance: '성능 및 대용량 처리',
        security: '보안 및 민감 정보',
        devEnvironment: '개발 환경 연계',
        limitations: '기술적 한계 및 예외'
      },
      faq: '자주 묻는 질문 (FAQ)',
      notes: '기술 및 보안 유의사항',
      maintenanceTitle: '기능 검수 이력 · 변경 내역 · 오류 제보',
      lastFunctionalCheck: '기능 최종 검수일',
      lastDocReview: '기술 문서 검토일',
      recentChange: '최근 변경 사항',
      knownIssue: '오류 해결 및 알려진 한계',
      statusLabels: {
        fixed: '수정 완료',
        limitation: '알려진 한계',
        verified: '정상 검증'
      },
      reportBug: '이 도구 오류 제보·피드백',
      viewChangelog: '전체 검수·업데이트 기록',
      related: '함께 사용하면 좋은 관련 도구',
      openTool: '도구 바로가기'
    },
    ja: {
      whenToUse: 'このような場面で活用できます',
      howToUse: '使い方と実務ガイド',
      example: '入出力の実務例',
      technicalGuide: '技術詳細ガイド・実務リファレンス',
      technicalGuideSub: '内部仕様・エラー解析・大容量パフォーマンス・セキュリティ・開発環境連携の実践知識をまとめています。',
      kickers: {
        principles: '基本仕様・原理',
        errorAnalysis: 'エラー原因解析',
        productionCases: '実務活用事例',
        comparison: '誤った例 vs 正しい例',
        performance: '性能・大容量処理',
        security: 'セキュリティ対策',
        devEnvironment: '開発環境連携',
        limitations: '技術的制約・例外'
      },
      faq: 'よくある質問（FAQ）',
      notes: '技術・セキュリティ上の注意事項',
      maintenanceTitle: '機能検証履歴・更新内容・バグ報告',
      lastFunctionalCheck: '機能最終確認日',
      lastDocReview: '技術文書確認日',
      recentChange: '最近の変更点',
      knownIssue: '検証ステータス・既知の制約',
      statusLabels: {
        fixed: '修正済み',
        limitation: '既知の制約',
        verified: '正常確認済み'
      },
      reportBug: 'このツールの不具合報告・要望',
      viewChangelog: '全ツールの検証・更新履歴',
      related: 'あわせて使える関連ツール',
      openTool: 'ツールを開く'
    }
  }[lang];

  return (
    <div className="mt-16 pt-10 border-t border-slate-200 dark:border-slate-700 max-w-5xl mx-auto space-y-14 pb-16 px-4">
      {/* 1. 이런 상황에서 사용하세요 (When to Use) */}
      <section>
        <div className="flex items-center gap-2.5 mb-4 text-slate-900 dark:text-white">
          <Sparkles className="w-6 h-6 text-blue-500 shrink-0" />
          <h2 className="text-2xl font-bold">{labels.whenToUse}</h2>
        </div>

        <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-base mb-6">
          {tool.overview[lang]}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {tool.whenToUse[lang].map((item, idx) => (
            <div
              key={idx}
              className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200/80 dark:border-slate-700/80 hover:border-blue-500/50 transition-colors"
            >
              <div className="font-semibold text-slate-900 dark:text-slate-100 text-sm mb-1 flex items-center gap-2">
                <span className="font-mono text-xs text-blue-600 dark:text-blue-400">0{idx + 1}</span>
                <span>{item.title}</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. 사용 방법 (How to Use) */}
      <section className="pt-4 border-t border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-2.5 mb-6 text-slate-900 dark:text-white">
          <HelpCircle className="w-6 h-6 text-emerald-500 shrink-0" />
          <h2 className="text-2xl font-bold">{labels.howToUse}</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {tool.howToUse[lang].map((item) => (
            <div
              key={item.step}
              className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm relative overflow-hidden"
            >
              <div className="text-3xl font-black text-slate-100 dark:text-slate-700/60 absolute top-2 right-3 select-none">
                0{item.step}
              </div>
              <div className="w-7 h-7 rounded-lg bg-emerald-50 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 font-bold text-xs flex items-center justify-center mb-3">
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

      {/* 3. 입출력 예시 (Example) */}
      <section className="pt-4 border-t border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-2.5 mb-6 text-slate-900 dark:text-white">
          <FileCode className="w-6 h-6 text-purple-500 shrink-0" />
          <h2 className="text-2xl font-bold">{labels.example}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-900 text-slate-200 rounded-xl p-5 font-mono text-xs overflow-x-auto shadow-sm border border-slate-800">
            <div className="text-slate-400 font-semibold mb-2 flex items-center justify-between">
              <span>INPUT</span>
            </div>
            <pre className="whitespace-pre-wrap leading-relaxed">{tool.example.input}</pre>
          </div>

          <div className="bg-slate-900 text-slate-200 rounded-xl p-5 font-mono text-xs overflow-x-auto shadow-sm border border-slate-800">
            <div className="text-slate-400 font-semibold mb-2 flex items-center justify-between">
              <span>OUTPUT</span>
            </div>
            <pre className="whitespace-pre-wrap leading-relaxed text-emerald-400">{tool.example.output}</pre>
          </div>
        </div>
      </section>

      {/* 4. 기술 심층 가이드 (8-Part Technical Engineering Reference) */}
      {guide && (
        <section className="pt-6 border-t border-slate-200 dark:border-slate-700">
          <div className="mb-6">
            <div className="flex items-center gap-2.5 text-slate-900 dark:text-white">
              <BookOpen className="w-6 h-6 text-blue-500 shrink-0" />
              <h2 className="text-2xl font-bold">{labels.technicalGuide}</h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1.5">
              {labels.technicalGuideSub}
            </p>
          </div>

          <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <GuideCard index="01" kicker={labels.kickers.principles} block={guide.principles} />
              <GuideCard index="02" kicker={labels.kickers.errorAnalysis} block={guide.errorAnalysis} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <GuideCard index="03" kicker={labels.kickers.productionCases} block={guide.productionCases} />
              <GuideCard index="05" kicker={labels.kickers.performance} block={guide.performance} />
            </div>

            {/* 04 Comparison Card */}
            <div className="bg-slate-50 dark:bg-slate-800/60 p-5 rounded-xl border border-slate-200 dark:border-slate-700/80">
              <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                04 · {labels.kickers.comparison}
              </div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base mb-4">
                {guide.comparison.title}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-lg border border-rose-200 dark:border-rose-900/60 bg-slate-900 overflow-hidden">
                  <div className="px-3.5 py-2 bg-rose-950/60 border-b border-rose-900/50 flex items-center gap-2 text-xs font-medium text-rose-300">
                    <XCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{guide.comparison.invalidLabel}</span>
                  </div>
                  <pre className="p-4 text-xs font-mono text-rose-200/95 overflow-x-auto leading-relaxed whitespace-pre-wrap">
                    {guide.comparison.invalidCode}
                  </pre>
                </div>

                <div className="rounded-lg border border-emerald-200 dark:border-emerald-900/60 bg-slate-900 overflow-hidden">
                  <div className="px-3.5 py-2 bg-emerald-950/60 border-b border-emerald-900/50 flex items-center gap-2 text-xs font-medium text-emerald-300">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{guide.comparison.validLabel}</span>
                  </div>
                  <pre className="p-4 text-xs font-mono text-emerald-200/95 overflow-x-auto leading-relaxed whitespace-pre-wrap">
                    {guide.comparison.validCode}
                  </pre>
                </div>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mt-3.5">
                {guide.comparison.explanation}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <GuideCard index="06" kicker={labels.kickers.security} block={guide.security} />
              <GuideCard index="07" kicker={labels.kickers.devEnvironment} block={guide.devEnvironment} />
              <GuideCard index="08" kicker={labels.kickers.limitations} block={guide.limitations} />
            </div>
          </div>
        </section>
      )}

      {/* 5. 자주 묻는 질문 (FAQ) */}
      <section className="pt-4 border-t border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-2.5 mb-6 text-slate-900 dark:text-white">
          <ShieldCheck className="w-6 h-6 text-amber-500 shrink-0" />
          <h2 className="text-2xl font-bold">{labels.faq}</h2>
        </div>

        <div className="space-y-4">
          {tool.faq[lang].map((item, idx) => (
            <div
              key={idx}
              className="bg-white dark:bg-slate-800 p-5 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm"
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

      {/* 6. 기술 및 보안 유의사항 (Notes) */}
      <section className="pt-4 border-t border-slate-200 dark:border-slate-700">
        <div className="bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 rounded-xl p-5">
          <div className="flex items-center gap-2 text-amber-800 dark:text-amber-400 font-bold text-sm mb-3">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <h2 className="font-bold text-sm">{labels.notes}</h2>
          </div>
          <ul className="space-y-2 text-xs text-amber-900/80 dark:text-amber-300/80 leading-relaxed list-disc list-inside">
            {tool.notes[lang].map((note, idx) => (
              <li key={idx}>{note}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. 도구별 기능 검수 · 변경 이력 · 오류 제보 */}
      {maintenance && (
        <section className="pt-4 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-center gap-2.5 mb-5 text-slate-900 dark:text-white">
            <History className="w-6 h-6 text-slate-600 dark:text-slate-300 shrink-0" />
            <h2 className="text-2xl font-bold">{labels.maintenanceTitle}</h2>
          </div>

          <div className="bg-slate-50/80 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-slate-200/80 dark:border-slate-700/80">
              <div className="flex items-center gap-3">
                <Wrench className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{labels.lastFunctionalCheck}</div>
                  <div className="text-sm font-mono font-bold tabular-nums text-slate-900 dark:text-white">
                    {maintenance.lastFunctionalCheck}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <FileCheck2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">{labels.lastDocReview}</div>
                  <div className="text-sm font-mono font-bold tabular-nums text-slate-900 dark:text-white">
                    {maintenance.lastDocReview}
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              <p>{maintenance.verificationScope[lang]}</p>
              <p>
                <strong className="text-slate-900 dark:text-white">{labels.recentChange}: </strong>
                {maintenance.recentChange[lang]}
              </p>
              <p>
                <strong className="text-slate-900 dark:text-white">
                  {labels.knownIssue} ({labels.statusLabels[maintenance.issueStatus]}):{' '}
                </strong>
                {maintenance.issueSummary[lang]}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-200/80 dark:border-slate-700/80 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm font-semibold">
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
        </section>
      )}

      {/* 8. 관련 도구 추천 (Related Developer Tools) */}
      <section className="pt-4 border-t border-slate-200 dark:border-slate-700">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2.5 text-slate-900 dark:text-white">
            <Layers className="w-6 h-6 text-blue-500 shrink-0" />
            <h2 className="text-2xl font-bold">{labels.related}</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {tool.relatedTools.map((rel) => {
            const IconComponent = iconMap[rel.icon] || Code;
            return (
              <Link
                key={rel.id}
                to={`${langPrefix}/${rel.id}/`}
                className="group p-5 bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 shadow-sm transition-all hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-3">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 dark:text-white text-sm group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {rel.name}
                  </h3>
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
      </section>
    </div>
  );
}
