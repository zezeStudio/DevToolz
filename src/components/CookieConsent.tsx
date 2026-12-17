import { useState, useEffect } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import {
  ConsentStatus,
  consumePendingCookieSettingsOpen,
  getConsentStatus,
  OPEN_COOKIE_SETTINGS_EVENT,
  setConsentStatus,
  subscribeConsentChange,
} from '../lib/consent';

export function CookieConsent() {
  const [status, setStatus] = useState<ConsentStatus>(() => getConsentStatus());
  const [isVisible, setIsVisible] = useState<boolean>(
    () => getConsentStatus() === null || consumePendingCookieSettingsOpen()
  );
  const { lang } = useParams();
  const currentLang = lang === 'ko' || lang === 'ja' ? lang : 'en';
  const langPrefix = currentLang === 'en' ? '' : `/${currentLang}`;

  const copy = {
    en: {
      title: 'Privacy & Cookie Preferences',
      msg: 'Your 28 tool inputs always stay 100% local in your browser and never leave your device. Optional analytics (GA4, Clarity, Naver) and ad scripts (AdSense, Kakao AdFit) remain blocked until you accept.',
      policy: 'Privacy Policy',
      statusAccepted: 'Current setting: Analytics & Ads enabled',
      statusDeclined: 'Current setting: Essential storage only',
      decline: 'Essential Only',
      accept: 'Accept All',
      closeLabel: 'Close cookie preferences without enabling tracking',
    },
    ko: {
      title: '개인정보 및 쿠키 동의 설정',
      msg: '28개 도구의 입력 데이터는 항상 브라우저 내부에서만 처리되며 외부로 전송되지 않습니다. 웹 분석(GA4·Clarity·네이버) 및 광고 스크립트(애드센스·카카오 애드핏)는 동의하신 경우에만 로드됩니다.',
      policy: '개인정보 처리방침',
      statusAccepted: '현재 설정: 분석 및 광고 쿠키 허용됨',
      statusDeclined: '현재 설정: 필수 로컬 저장소만 사용 (분석·광고 차단)',
      decline: '필수만 허용 (거부)',
      accept: '모두 허용',
      closeLabel: '추적 스크립트를 허용하지 않고 배너 닫기',
    },
    ja: {
      title: 'プライバシーおよびCookie設定',
      msg: '全28ツールの入力データは常にブラウザ内でローカル処理され外部送信されません。アクセス解析（GA4・Clarity・Naver）および広告スクリプト（AdSense・Kakao AdFit）は同意された場合のみ読み込まれます。',
      policy: 'プライバシーポリシー',
      statusAccepted: '現在の設定：解析・広告Cookieを許可中',
      statusDeclined: '現在の設定：必須ストレージのみ（解析・広告を拒否）',
      decline: '必須のみ許可',
      accept: 'すべて同意',
      closeLabel: 'トラッキングを有効にせず閉じる',
    },
  }[currentLang];

  useEffect(() => {
    const sync = () => {
      const current = getConsentStatus();
      setStatus(current);
      if (current === null) {
        setIsVisible(true);
      }
    };
    const unsubscribe = subscribeConsentChange(sync);
    const handleOpen = () => {
      consumePendingCookieSettingsOpen();
      setStatus(getConsentStatus());
      setIsVisible(true);
    };
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpen);
    return () => {
      unsubscribe();
      window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpen);
    };
  }, []);

  const handleAccept = () => {
    setConsentStatus('accepted');
    setStatus('accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    setConsentStatus('declined');
    setStatus('declined');
    setIsVisible(false);
  };

  const handleDismiss = () => {
    if (getConsentStatus() === null) {
      setConsentStatus('declined');
      setStatus('declined');
    }
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div
      role="dialog"
      aria-label={copy.title}
      className="fixed bottom-0 inset-x-0 pb-3 sm:pb-5 z-50 px-3 sm:px-6 lg:px-8"
    >
      <div className="max-w-6xl mx-auto">
        <div className="p-4 sm:p-5 rounded-2xl bg-slate-900 dark:bg-slate-800 border border-slate-700 shadow-2xl text-white">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-start gap-3 flex-1 min-w-0">
              <span className="hidden sm:flex p-2 rounded-xl bg-emerald-500/15 text-emerald-400 shrink-0 mt-0.5">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-sm font-bold text-white">{copy.title}</p>
                  {status !== null && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-slate-800 dark:bg-slate-700 text-emerald-300 border border-slate-700">
                      {status === 'accepted' ? copy.statusAccepted : copy.statusDeclined}
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  <span>{copy.msg} </span>
                  <Link
                    to={`${langPrefix}/privacy/`}
                    className="underline text-emerald-300 hover:text-emerald-200 font-medium"
                  >
                    {copy.policy}
                  </Link>
                </p>
              </div>
            </div>

            <div className="flex items-center flex-wrap sm:flex-nowrap gap-2 shrink-0">
              <button
                type="button"
                data-testid="cookie_decline_button"
                onClick={handleDecline}
                className="min-h-[44px] px-4 py-2 rounded-lg border border-slate-600 bg-slate-800 hover:bg-slate-700 text-xs sm:text-sm font-semibold text-slate-100 transition-colors cursor-pointer"
              >
                {copy.decline}
              </button>
              <button
                type="button"
                data-testid="cookie_accept_button"
                onClick={handleAccept}
                className="min-h-[44px] px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-xs sm:text-sm font-bold text-slate-950 transition-colors cursor-pointer"
              >
                {copy.accept}
              </button>
              <button
                type="button"
                data-testid="cookie_dismiss_button"
                onClick={handleDismiss}
                aria-label={copy.closeLabel}
                title={copy.closeLabel}
                className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
