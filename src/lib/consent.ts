export type ConsentStatus = 'accepted' | 'declined' | null;

export const COOKIE_CONSENT_KEY = 'devtoolz-cookie-consent';
export const CONSENT_CHANGED_EVENT = 'devtoolz:consent-changed';
export const OPEN_COOKIE_SETTINGS_EVENT = 'devtoolz:open-cookie-settings';

const GA_MEASUREMENT_ID = 'G-0VN8XRP6LC';
const CLARITY_PROJECT_ID = 'w8jq8k3kcn';
const ADSENSE_CLIENT_ID = 'ca-pub-6665469928782647';
const NAVER_SITE_ID = '17482c5ed82af50';

let thirdPartyScriptsInjected = false;
let gaConfigured = false;
let naverInitialLoaded = false;
let lastSentGaPath: string | null = null;
let pendingGaPath: string | null = null;
let pendingGaTitle: string | null = null;
let pendingCookieSettingsOpen = false;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
    clarity?: ((...args: unknown[]) => void) & { q?: unknown[] };
    wcs_add?: Record<string, string>;
    wcs?: unknown;
    wcs_do?: () => void;
    [key: string]: unknown;
  }
}

export function getConsentStatus(): ConsentStatus {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(COOKIE_CONSENT_KEY);
    if (raw === 'accepted' || raw === 'declined') {
      return raw;
    }
    return null;
  } catch {
    return null;
  }
}

function clearNonEssentialAnalyticsCookies() {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  const knownPrefixes = ['_ga', '_gid', '_gat', '_clck', '_clsk', '_gcl_au', '__gads', '__gpi', '__eoi', 'wcs'];
  const existingCookies = document.cookie ? document.cookie.split(';') : [];
  const hostname = window.location.hostname;
  const domainParts = hostname.split('.');
  const candidateDomains = ['', hostname];
  if (domainParts.length >= 2) {
    candidateDomains.push(`.${domainParts.slice(-2).join('.')}`);
  }

  for (const rawCookie of existingCookies) {
    const eqIndex = rawCookie.indexOf('=');
    const name = (eqIndex >= 0 ? rawCookie.slice(0, eqIndex) : rawCookie).trim();
    if (!name) continue;
    if (!knownPrefixes.some((prefix) => name === prefix || name.startsWith(prefix))) {
      continue;
    }
    for (const domain of candidateDomains) {
      const domainAttr = domain ? `; domain=${domain}` : '';
      document.cookie = `${name}=; Max-Age=0; path=/${domainAttr}`;
    }
  }
}

function removeInjectedConsentScripts() {
  if (typeof document === 'undefined') return;
  const gatedScripts = document.querySelectorAll('script[data-consent-gated="true"]');
  gatedScripts.forEach((node) => node.remove());
  const kakaoScripts = document.querySelectorAll('script[data-kakao-adfit="true"]');
  kakaoScripts.forEach((node) => node.remove());
}

function sendGaPageView(pathname: string, pageTitle?: string): void {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  if (getConsentStatus() !== 'accepted') return;
  if (lastSentGaPath === pathname) return;
  const resolvedTitle = pageTitle || pendingGaTitle || document.title;
  lastSentGaPath = pathname;
  pendingGaPath = null;
  pendingGaTitle = null;
  window.gtag('event', 'page_view', {
    page_path: pathname,
    page_location: `${window.location.origin}${pathname}`,
    page_title: resolvedTitle,
  });
}

export function loadConsentedThirdPartyScripts(): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (getConsentStatus() !== 'accepted') return;

  window[`ga-disable-${GA_MEASUREMENT_ID}`] = false;

  if (thirdPartyScriptsInjected) {
    if (gaConfigured && pendingGaPath) {
      sendGaPageView(pendingGaPath, pendingGaTitle || undefined);
    }
    return;
  }
  thirdPartyScriptsInjected = true;

  const appendScript = (
    src: string,
    attrs: Record<string, string> = {},
    onLoad?: () => void
  ) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      if (onLoad) onLoad();
      return;
    }
    const script = document.createElement('script');
    script.async = true;
    script.src = src;
    script.dataset.consentGated = 'true';
    for (const [key, value] of Object.entries(attrs)) {
      script.setAttribute(key, value);
    }
    if (onLoad) {
      script.addEventListener('load', onLoad, { once: true });
    }
    document.head.appendChild(script);
  };

  // Google Analytics 4 (loaded only after explicit consent)
  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };
  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID, { anonymize_ip: true, send_page_view: false });
  gaConfigured = true;
  appendScript(`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`);

  // Flush the queued initial page view (or current location) right after GA4 config
  sendGaPageView(pendingGaPath || window.location.pathname, pendingGaTitle || undefined);

  // Microsoft Clarity (loaded only after explicit consent)
  window.clarity =
    window.clarity ||
    function clarity(...args: unknown[]) {
      (window.clarity!.q = window.clarity!.q || []).push(args);
    };
  appendScript(`https://www.clarity.ms/tag/${CLARITY_PROJECT_ID}`);

  // Naver Analytics (loaded only after explicit consent)
  window.wcs_add = window.wcs_add || {};
  window.wcs_add.wa = NAVER_SITE_ID;
  appendScript('https://wcs.pstatic.net/wcslog.js', {}, () => {
    if (!naverInitialLoaded && typeof window.wcs_do === 'function') {
      naverInitialLoaded = true;
      window.wcs_do();
    }
  });

  // Google AdSense (loaded only after explicit consent)
  appendScript(
    `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT_ID}`,
    { crossorigin: 'anonymous' }
  );
}

export function setConsentStatus(status: 'accepted' | 'declined'): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(COOKIE_CONSENT_KEY, status);
  } catch {
    // Ignore storage quota or private browsing errors
  }

  if (status === 'accepted') {
    window[`ga-disable-${GA_MEASUREMENT_ID}`] = false;
    pendingGaPath = window.location.pathname;
    pendingGaTitle = document.title;
    loadConsentedThirdPartyScripts();
  } else {
    window[`ga-disable-${GA_MEASUREMENT_ID}`] = true;
    gaConfigured = false;
    naverInitialLoaded = false;
    lastSentGaPath = null;
    pendingGaPath = null;
    pendingGaTitle = null;
    clearNonEssentialAnalyticsCookies();
    removeInjectedConsentScripts();
    if (thirdPartyScriptsInjected) {
      thirdPartyScriptsInjected = false;
      window.dispatchEvent(new CustomEvent(CONSENT_CHANGED_EVENT, { detail: status }));
      // Ensure already-initialized third-party runtime timers/listeners cannot persist in memory
      window.location.reload();
      return;
    }
  }

  window.dispatchEvent(new CustomEvent(CONSENT_CHANGED_EVENT, { detail: status }));
}

export function trackConsentedPageView(pathname: string, pageTitle?: string): void {
  if (typeof window === 'undefined') return;
  if (getConsentStatus() !== 'accepted') return;

  if (!gaConfigured || typeof window.gtag !== 'function') {
    pendingGaPath = pathname;
    if (pageTitle) pendingGaTitle = pageTitle;
    return;
  }

  if (lastSentGaPath === pathname) return;
  if (naverInitialLoaded && typeof window.wcs === 'object' && window.wcs !== null && typeof window.wcs_do === 'function') {
    window.wcs_do();
  }
  sendGaPageView(pathname, pageTitle);
}

export function openCookiePreferences(): void {
  if (typeof window === 'undefined') return;
  pendingCookieSettingsOpen = true;
  window.dispatchEvent(new CustomEvent(OPEN_COOKIE_SETTINGS_EVENT));
}

export function consumePendingCookieSettingsOpen(): boolean {
  const wasPending = pendingCookieSettingsOpen;
  pendingCookieSettingsOpen = false;
  return wasPending;
}

export function subscribeConsentChange(callback: (status: ConsentStatus) => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const handler = () => callback(getConsentStatus());
  const storageHandler = (event: StorageEvent) => {
    if (event.key === null || event.key === COOKIE_CONSENT_KEY) {
      callback(getConsentStatus());
    }
  };
  window.addEventListener(CONSENT_CHANGED_EVENT, handler);
  window.addEventListener('storage', storageHandler);
  return () => {
    window.removeEventListener(CONSENT_CHANGED_EVENT, handler);
    window.removeEventListener('storage', storageHandler);
  };
}
