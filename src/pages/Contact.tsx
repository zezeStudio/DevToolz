import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useParams } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { MessageSquare, ExternalLink, Mail, Bug, Lightbulb, ShieldCheck, Clock } from 'lucide-react';

const contactDetailsCopy = {
  en: {
    emailLabel: 'Direct Support Email',
    responseTime: 'Typical response time: within 2 business days',
    topicsTitle: 'How Can We Help?',
    topics: [
      {
        title: 'Bug Reports & Spec Issues',
        desc: 'Found an edge case in our JSON parser, regex highlighter, or timestamp converter? Share sample inputs and expected outputs.',
        icon: 'bug',
      },
      {
        title: 'New Utility Requests',
        desc: 'Suggest developer, security, or AI prompt utilities you would like to run locally in your browser.',
        icon: 'idea',
      },
      {
        title: 'Privacy, Security & Policy',
        desc: 'Questions about client-side execution, cookie settings, or advertising compliance.',
        icon: 'shield',
      },
    ],
    quickLinksTitle: 'Helpful Resources',
    aboutLink: 'About DevToolz & Architecture',
    privacyLink: 'Privacy Policy',
    termsLink: 'Terms of Service',
  },
  ko: {
    emailLabel: '공식 문의 이메일',
    responseTime: '평균 답변 소요 시간: 영업일 기준 2일 이내',
    topicsTitle: '문의 가능 항목 안내',
    topics: [
      {
        title: '오류 제보 및 표준 규격 피드백',
        desc: 'JSON 파서, 정규표현식 테스터, 타임스탬프 변환 등 도구의 예외 케이스나 계산 오류를 발견하셨다면 입력 예시와 함께 제보해 주세요.',
        icon: 'bug',
      },
      {
        title: '신규 개발자 도구 제안',
        desc: '브라우저에서 서버 전송 없이 바로 실행하고 싶은 개발·보안·AI 프롬프트 유틸리티 아이디어를 제안해 주세요.',
        icon: 'idea',
      },
      {
        title: '개인정보 보호 및 정책 문의',
        desc: '클라이언트 로컬 처리 방식, 쿠키 설정, 광고 정책과 관련된 확인 및 문의 사항을 접수합니다.',
        icon: 'shield',
      },
    ],
    quickLinksTitle: '관련 안내 페이지',
    aboutLink: 'DevToolz 소개 및 기술 아키텍처',
    privacyLink: '개인정보 처리방침',
    termsLink: '서비스 이용약관',
  },
  ja: {
    emailLabel: '公式サポートメール',
    responseTime: '通常のご返信目安：2営業日以内',
    topicsTitle: 'お問い合わせ内容の例',
    topics: [
      {
        title: '不具合報告・仕様フィードバック',
        desc: 'JSONパーサーや正規表現テスター、タイムスタンプ変換などで問題が見つかった場合は、再現入力とあわせてお知らせください。',
        icon: 'bug',
      },
      {
        title: '新規ツールのリクエスト',
        desc: 'ブラウザ内で安全に実行したい開発・セキュリティ・AIプロンプト関連ツールのアイデアをお待ちしています。',
        icon: 'idea',
      },
      {
        title: 'プライバシー・ポリシーに関するご質問',
        desc: 'ローカル処理の仕組み、Cookie設定、広告ポリシーに関するお問い合わせを受け付けています。',
        icon: 'shield',
      },
    ],
    quickLinksTitle: '関連ページ',
    aboutLink: 'DevToolzについて・技術方針',
    privacyLink: 'プライバシーポリシー',
    termsLink: '利用規約',
  },
} as const;

export function Contact() {
  const { t } = useTranslation();
  const { lang } = useParams();
  const currentLang = lang === 'ko' || lang === 'ja' ? lang : 'en';
  const langPrefix = currentLang === 'en' ? '' : `/${currentLang}`;
  const details = contactDetailsCopy[currentLang];

  const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSeTRGpcnf75QdJMVMtp3MQ0TlhKvPFCCVlX9pgolqlYxgVYSw/viewform?usp=publish-editor";
  const SUPPORT_EMAIL = 'support@zezelab.xyz';

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8 space-y-10">
      <SEO
        title={`${t('contact.title')} - DevToolz`}
        description={t('contact.desc')}
        url={`${langPrefix}/contact`}
      />

      <div className="text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          {t('contact.title')}
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          {t('contact.content')}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {details.topics.map((topic) => (
          <div
            key={topic.title}
            className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl p-6"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
              {topic.icon === 'bug' && <Bug className="w-5 h-5" />}
              {topic.icon === 'idea' && <Lightbulb className="w-5 h-5" />}
              {topic.icon === 'shield' && <ShieldCheck className="w-5 h-5" />}
            </div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white mb-2">
              {topic.title}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {topic.desc}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 p-8 text-center">
        <MessageSquare className="w-14 h-14 text-blue-600 dark:text-blue-400 mx-auto mb-5" />
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-3">
          {t('contact.needHelp')}
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto leading-relaxed">
          {t('contact.formDesc')}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
          <a
            href={GOOGLE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-7 py-3.5 border border-transparent text-base font-semibold rounded-xl shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
          >
            <ExternalLink className="w-5 h-5 mr-2.5" />
            {t('contact.openForm')}
          </a>

          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="inline-flex items-center px-6 py-3.5 border border-slate-300 dark:border-slate-600 text-base font-semibold rounded-xl text-slate-800 dark:text-slate-100 bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          >
            <Mail className="w-5 h-5 mr-2.5 text-blue-600 dark:text-blue-400" />
            <span>{SUPPORT_EMAIL}</span>
          </a>
        </div>

        <p className="inline-flex items-center text-xs text-slate-500 dark:text-slate-400">
          <Clock className="w-3.5 h-3.5 mr-1.5" />
          <span>{details.emailLabel}: {SUPPORT_EMAIL} · {details.responseTime}</span>
        </p>
      </div>

      <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 flex flex-wrap items-center justify-between gap-4">
        <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">
          {details.quickLinksTitle}
        </span>
        <div className="flex flex-wrap gap-4 text-sm">
          <Link to={`${langPrefix}/about/`} className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
            {details.aboutLink}
          </Link>
          <Link to={`${langPrefix}/privacy/`} className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
            {details.privacyLink}
          </Link>
          <Link to={`${langPrefix}/terms/`} className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
            {details.termsLink}
          </Link>
        </div>
      </div>
    </div>
  );
}
