import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import coreEn from './locales/core-en';

export type SupportedLang = 'en' | 'ko' | 'ja';

export function getInitialLanguage(): SupportedLang {
  if (typeof window !== 'undefined') {
    const firstSegment = window.location.pathname.split('/').filter(Boolean)[0];
    if (firstSegment === 'ko' || firstSegment === 'ja') {
      return firstSegment;
    }
  }
  return 'en';
}

const loadedCore = new Set<SupportedLang>(['en']);
const loadedExtra = new Set<SupportedLang>();
const pendingCore = new Map<SupportedLang, Promise<void>>();
const pendingExtra = new Map<SupportedLang, Promise<void>>();

const coreLoaders: Record<SupportedLang, () => Promise<{ default: Record<string, string> }>> = {
  en: () => Promise.resolve({ default: coreEn }),
  ko: () => import('./locales/core-ko'),
  ja: () => import('./locales/core-ja'),
};

const extraLoaders: Record<SupportedLang, () => Promise<{ default: Record<string, string> }>> = {
  en: () => import('./locales/extra-en'),
  ko: () => import('./locales/extra-ko'),
  ja: () => import('./locales/extra-ja'),
};

export async function ensureCoreLocale(lang: SupportedLang): Promise<void> {
  if (loadedCore.has(lang)) return;
  const existing = pendingCore.get(lang);
  if (existing) return existing;

  const task = coreLoaders[lang]()
    .then((mod) => {
      i18n.addResourceBundle(lang, 'translation', mod.default, true, true);
      loadedCore.add(lang);
    })
    .finally(() => {
      pendingCore.delete(lang);
    });

  pendingCore.set(lang, task);
  return task;
}

export async function ensureFullLocale(lang: SupportedLang): Promise<void> {
  await ensureCoreLocale(lang);

  // Ensure English fallback extra keys exist if non-English page hits a fallback key
  if (lang !== 'en' && !loadedExtra.has('en')) {
    void ensureFullLocale('en');
  }

  if (loadedExtra.has(lang)) return;
  const existing = pendingExtra.get(lang);
  if (existing) return existing;

  const task = extraLoaders[lang]()
    .then((mod) => {
      i18n.addResourceBundle(lang, 'translation', mod.default, true, true);
      loadedExtra.add(lang);
    })
    .finally(() => {
      pendingExtra.delete(lang);
    });

  pendingExtra.set(lang, task);
  return task;
}

let initPromise: Promise<typeof i18n> | null = null;

export function initI18n(): Promise<typeof i18n> {
  if (initPromise) return initPromise;

  const initialLang = getInitialLanguage();

  initPromise = (async () => {
    const resources: Record<string, { translation: Record<string, string> }> = {
      en: { translation: coreEn },
    };

    if (initialLang !== 'en') {
      const mod = await coreLoaders[initialLang]();
      resources[initialLang] = { translation: mod.default };
      loadedCore.add(initialLang);
    }

    await i18n.use(initReactI18next).init({
      resources,
      lng: initialLang,
      fallbackLng: 'en',
      keySeparator: false,
      interpolation: {
        escapeValue: false,
      },
    });

    return i18n;
  })();

  return initPromise;
}

export default i18n;
