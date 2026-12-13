import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { LOCALES, ui } from './dictionary';
import type { Locale, UiStrings } from './dictionary';

const STORAGE_KEY = 'product-hub.locale';
const SUPPORTED: Locale[] = ['zh', 'en', 'ru', 'fr'];

/** 浏览器语言 → 站点语言：只认中/英/俄/法，其余一律落到英语 */
function detectLocale(): Locale {
  // 分享链接可以显式指定语言：?lang=ru
  const fromUrl = new URLSearchParams(window.location.search).get('lang');
  if (fromUrl && SUPPORTED.includes(fromUrl as Locale)) return fromUrl as Locale;

  try {
    const saved = localStorage.getItem(STORAGE_KEY) as Locale | null;
    if (saved && SUPPORTED.includes(saved)) return saved;
  } catch {
    /* 隐私模式下 localStorage 可能不可用 */
  }

  const tags = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const tag of tags) {
    const lang = tag.toLowerCase();
    if (lang.startsWith('zh')) return 'zh';
    if (lang.startsWith('ru')) return 'ru';
    if (lang.startsWith('fr')) return 'fr';
    if (lang.startsWith('en')) return 'en';
  }
  return 'en';
}

interface I18nValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: UiStrings;
}

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(detectLocale);

  useEffect(() => {
    const htmlLang = LOCALES.find((item) => item.code === locale)?.htmlLang ?? 'en';
    document.documentElement.lang = htmlLang;
    document.documentElement.dir = 'ltr';
    try {
      localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      /* 忽略写入失败 */
    }
  }, [locale]);

  const setLocale = useCallback((next: Locale) => setLocaleState(next), []);

  const value = useMemo<I18nValue>(() => ({ locale, setLocale, t: ui[locale] }), [locale, setLocale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const value = useContext(I18nContext);
  if (!value) {
    throw new Error('useI18n must be used inside I18nProvider');
  }
  return value;
}

export { LOCALES };
export type { Locale, UiStrings };
