import { useEffect, useState } from 'react';
import { SEO } from '../components/SEO';
import { useTranslation } from 'react-i18next';
import { Shield, ExternalLink, CheckCircle2, ShieldAlert } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { PolicyLang, sitePolicies } from '../data/sitePolicies';
import {
  ConsentStatus,
  getConsentStatus,
  setConsentStatus,
  subscribeConsentChange,
} from '../lib/consent';

export function PrivacyPolicy() {
  const { i18n } = useTranslation();
  const { lang } = useParams();
  const currentLang: PolicyLang = lang === 'ko' || lang === 'ja' ? lang : 'en';
  const langPrefix = currentLang === 'en' ? '' : `/${currentLang}`;
  const policy = sitePolicies[currentLang].privacy;
  const contactCopy = sitePolicies[currentLang].contact;

  const [consent, setConsent] = useState<ConsentStatus>(() => getConsentStatus());

  useEffect(() => {
    if (i18n.language !== currentLang) {
      i18n.changeLanguage(currentLang);
    }
  }, [currentLang, i18n]);

  useEffect(() => {
    return subscribeConsentChange((next) => setConsent(next));
  }, []);

  const controlCopy = {
    en: {
      title: 'Live Cookie & Script Consent Control',
      acceptedDesc:
        'Analytics (GA4, Clarity, Naver) and advertising scripts (Google AdSense, Kakao AdFit) are currently enabled based on your consent.',
      blockedDesc:
        'All non-essential analytics and advertising scripts are currently blocked. Only local tool RAM execution and essential UI preferences in localStorage are active.',
      essentialBtn: 'Switch to Essential Only (Block Trackers)',
      acceptBtn: 'Enable Analytics & Ads',
      activeBadge: 'Active: Analytics & Ads Allowed',
      blockedBadge: 'Active: Essential Only (Trackers Blocked)',
    },
    ko: {
      title: '실시간 쿠키 및 외부 스크립트 제어',
      acceptedDesc:
        '현재 동의 설정에 따라 웹 분석(GA4·Clarity·네이버) 및 광고 스크립트(Google 애드센스·카카오 애드핏)가 허용되어 있습니다.',
      blockedDesc:
        '현재 모든 비필수 웹 분석 및 광고 스크립트 로드가 차단되어 있습니다. 도구 입력값의 로컬 처리와 필수 UI 설정(localStorage)만 동작합니다.',
      essentialBtn: '필수만 허용 (분석·광고 차단)',
      acceptBtn: '분석 및 광고 허용',
      activeBadge: '적용 중: 분석·광고 허용됨',
      blockedBadge: '적용 중: 필수만 허용 (추적·광고 차단)',
    },
    ja: {
      title: 'リアルタイム Cookie・外部スクリプト管理',
      acceptedDesc:
        '現在、お客様のご同意に基づきアクセス解析（GA4・Clarity・Naver）および広告スクリプト（Google AdSense・Kakao AdFit）が有効になっています。',
      blockedDesc:
        '現在、すべての必須でない解析および広告スクリプトの読み込みはブロックされています。ツールのローカル処理と必須UI設定のみが動作します。',
      essentialBtn: '必須のみ許可（解析・広告を拒否）',
      acceptBtn: '解析・広告を許可する',
      activeBadge: '現在の状態：解析・広告を許可中',
      blockedBadge: '現在の状態：必須のみ（解析・広告をブロック中）',
    },
  }[currentLang];

  const isAccepted = consent === 'accepted';

  return (
    <>
      <SEO
        title={policy.pageTitle}
        description={policy.metaDescription}
        url={`${langPrefix}/privacy`}
        pageType="WebPage"
        dateModified={policy.lastUpdatedDate}
      />

      <div className="max-w-3xl mx-auto py-8 px-4 space-y-8">
        <div className="text-center">
          <div className="inline-flex items-center justify-center p-3 bg-blue-100 dark:bg-blue-900/50 rounded-2xl mb-4">
            <Shield className="h-8 w-8 text-blue-600 dark:text-blue-400" aria-hidden="true" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100 [text-wrap:balance]">
            {policy.heading}
          </h1>
          <p className="text-slate-600 dark:text-slate-300 mt-3 text-base leading-relaxed">
            {policy.subtitle}
          </p>
          <p className="text-xs font-mono font-medium text-slate-500 dark:text-slate-400 mt-3 tabular-nums break-words">
            {policy.lastUpdatedLabel}: {policy.lastUpdatedDate} · {policy.operatorLabel}: {policy.operatorValue}
          </p>
        </div>

        {/* Live Consent Control Card */}
        <div className="bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
              {isAccepted ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" aria-hidden="true" />
              ) : (
                <ShieldAlert className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" aria-hidden="true" />
              )}
              <span>{controlCopy.title}</span>
            </h2>
            <span
              data-testid="privacy_consent_badge"
              className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
                isAccepted
                  ? 'bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300'
                  : 'bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-300'
              }`}
            >
              {isAccepted ? controlCopy.activeBadge : controlCopy.blockedBadge}
            </span>
          </div>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {isAccepted ? controlCopy.acceptedDesc : controlCopy.blockedDesc}
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              data-testid="privacy_decline_button"
              onClick={() => setConsentStatus('declined')}
              className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold border transition-colors cursor-pointer ${
                !isAccepted
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              {controlCopy.essentialBtn}
            </button>
            <button
              type="button"
              data-testid="privacy_accept_button"
              onClick={() => setConsentStatus('accepted')}
              className={`min-h-[44px] px-4 py-2 rounded-lg text-sm font-semibold border transition-colors cursor-pointer ${
                isAccepted
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              {controlCopy.acceptBtn}
            </button>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-6 sm:p-8 space-y-8">
          <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{policy.intro}</p>

          <div className="space-y-8">
            {policy.sections.map((section) => (
              <section key={section.id} className="space-y-3 border-t border-slate-100 dark:border-slate-700/70 pt-6 min-w-0">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">{section.title}</h2>
                {section.paragraphs.map((paragraph, idx) => (
                  <p key={idx} className="text-slate-700 dark:text-slate-300 leading-relaxed break-words">
                    {paragraph}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="list-disc pl-5 space-y-2 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {section.bullets.map((bullet, idx) => (
                      <li key={idx} className="break-words">{bullet}</li>
                    ))}
                  </ul>
                )}
                {section.links && section.links.length > 0 && (
                  <div className="flex flex-wrap gap-4 pt-1">
                    {section.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
                      >
                        <span>{link.label}</span>
                        <ExternalLink className="w-3.5 h-3.5 ml-1" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}
              </section>
            ))}
          </div>

          <div className="pt-6 border-t border-slate-200 dark:border-slate-700 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <Link to={`${langPrefix}/methodology/`} className="text-emerald-700 dark:text-emerald-400 hover:underline font-semibold">
              {contactCopy.methodologyLink}
            </Link>
            <Link to={`${langPrefix}/editorial-policy/`} className="text-emerald-700 dark:text-emerald-400 hover:underline font-semibold">
              {contactCopy.editorialPolicyLink}
            </Link>
            <Link to={`${langPrefix}/terms/`} className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
              {contactCopy.termsLink}
            </Link>
            <Link to={`${langPrefix}/about/`} className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
              {contactCopy.aboutLink}
            </Link>
            <Link to={`${langPrefix}/contact/`} className="text-blue-600 dark:text-blue-400 hover:underline font-medium">
              {contactCopy.heading}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
