import React, { useEffect } from 'react';
import { SEO } from '../components/SEO';
import { useTranslation } from 'react-i18next';
import { Info, Code2, Globe, Shield, CheckCircle2, BookOpen, ArrowRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';

const editorialStandardsCopy = {
  en: {
    standardsTitle: 'Engineering & Editorial Standards',
    standards: [
      'Specification Compliance: All parsers, formatters, UUID generators, and token inspectors follow RFC 8259 (JSON), RFC 9562 (UUID), RFC 7519 (JWT), and W3C Web Crypto standards.',
      'Verifiable Local Execution: Every utility executes purely in your browser using standard Web APIs—never proxying user payloads through backend servers.',
      'Continuous Curation: We regularly audit existing tools, publish technical articles explaining underlying algorithms, and refine documentation based on developer feedback.',
    ],
    exploreBlog: 'Read Technical Articles',
    contactTeam: 'Contact Engineering Team',
  },
  ko: {
    standardsTitle: '기술 구현 및 콘텐츠 검수 원칙',
    standards: [
      '표준 규격 준수: 모든 파서, 포매터, UUID 생성기, 토큰 검사기는 RFC 8259(JSON), RFC 9562(UUID), RFC 7519(JWT) 및 W3C Web Crypto 표준을 기준으로 구현·검증합니다.',
      '검증 가능한 로컬 실행: 모든 도구는 표준 브라우저 Web API만으로 기기 내부에서 동작하며, 사용자의 입력 데이터를 백엔드 서버로 우회 전송하지 않습니다.',
      '지속적인 콘텐츠 관리: 도구별 실무 예시와 FAQ, 기술 블로그 아티클을 지속적으로 업데이트하여 단순 변환을 넘어 실무 문제 해결에 기여합니다.',
    ],
    exploreBlog: '기술 블로그 살펴보기',
    contactTeam: '운영팀에 문의하기',
  },
  ja: {
    standardsTitle: '技術実装とコンテンツ品質基準',
    standards: [
      '標準仕様への準拠：すべてのパーサー、フォーマッター、UUID生成器、トークンデコーダーはRFC 8259（JSON）、RFC 9562（UUID）、RFC 7519（JWT）、W3C Web Crypto仕様に基づいて検証しています。',
      '検証可能なローカル実行：すべてのユーティリティはブラウザ標準Web APIのみで動作し、入力データを外部サーバーへ送信することはありません。',
      '継続的なメンテナンス：各ツールの実務例・FAQおよび技術ブログ記事を継続的に更新し、実務開発で役立つ信頼性の高いリファレンスを提供します。',
    ],
    exploreBlog: '技術ブログを見る',
    contactTeam: 'チームに問い合わせる',
  },
} as const;

export function AboutUs() {
  const { t, i18n } = useTranslation();
  const { lang } = useParams();
  const currentLang = lang === 'ko' || lang === 'ja' ? lang : 'en';
  const langPrefix = currentLang === 'en' ? '' : `/${currentLang}`;
  const extraCopy = editorialStandardsCopy[currentLang];

  useEffect(() => {
    if (i18n.language !== currentLang) {
      i18n.changeLanguage(currentLang);
    }
  }, [currentLang, i18n]);

  return (
    <>
      <SEO
        title={`${t('about.title')} - DevToolz`}
        description={t('about.desc')}
        url={`${langPrefix}/about`}
      />

      <div className="max-w-3xl mx-auto py-8 px-4 space-y-8">
        <div className="mb-10 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-blue-100 dark:bg-blue-900/50 rounded-full mb-4">
            <Info className="h-8 w-8 text-blue-600 dark:text-blue-400" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">{t('about.title')}</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-3 text-lg leading-relaxed">{t('about.desc')}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl shadow-sm p-8 prose prose-blue dark:prose-invert max-w-none">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8 mt-4 not-prose">
            <div className="text-center">
              <div className="bg-emerald-100 dark:bg-emerald-900/30 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Code2 className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
              </div>
              <h2 className="font-bold text-base text-gray-900 dark:text-white mb-2">{t('about.mission.title')}</h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">{t('about.mission.desc')}</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 dark:bg-blue-900/30 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Shield className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h2 className="font-bold text-base text-gray-900 dark:text-white mb-2">{t('about.privacy.title')}</h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">{t('about.privacy.desc')}</p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 dark:bg-purple-900/30 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Globe className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
              <h2 className="font-bold text-base text-gray-900 dark:text-white mb-2">{t('about.global.title')}</h2>
              <p className="text-sm text-gray-600 dark:text-gray-400">{t('about.global.desc')}</p>
            </div>
          </div>

          <hr className="my-8 border-gray-200 dark:border-gray-700" />

          {(t('about.content', { defaultValue: '' }) as string).split('\n\n').map((paragraph, index) => {
            if (paragraph.startsWith('### ')) {
              return <h3 key={`${currentLang}-${index}`} className="text-xl font-bold text-gray-900 dark:text-white mt-8 mb-4">{paragraph.replace('### ', '')}</h3>;
            }
            return (
              <p key={`${currentLang}-${index}`} className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                {paragraph}
              </p>
            );
          })}

          <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700 not-prose">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
              {extraCopy.standardsTitle}
            </h3>
            <ul className="space-y-3 mb-6">
              {extraCopy.standards.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-1" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <Link
                to={`${langPrefix}/blog/`}
                className="inline-flex items-center px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors"
              >
                <BookOpen className="w-4 h-4 mr-2" />
                {extraCopy.exploreBlog}
              </Link>
              <Link
                to={`${langPrefix}/contact/`}
                className="inline-flex items-center px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-600 text-slate-800 dark:text-slate-100 text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
              >
                <span>{extraCopy.contactTeam}</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
