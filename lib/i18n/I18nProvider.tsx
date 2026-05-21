'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { DEFAULT_LOCALE, LOCALE_COOKIE, isLocale, type LocaleCode } from './config';
import { DICTIONARIES, type Dict } from './dictionaries';

type Ctx = {
  locale: LocaleCode;
  setLocale: (l: LocaleCode) => void;
  t: (key: string, vars?: Record<string, string>) => string;
  dict: Dict;
};

const I18nContext = createContext<Ctx | null>(null);

function readCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const m = document.cookie.match(new RegExp('(^|; )' + name + '=([^;]+)'));
  return m ? decodeURIComponent(m[2]) : null;
}

function writeCookie(name: string, value: string) {
  if (typeof document === 'undefined') return;
  // 1-year cookie, lax, root path. SameSite=Lax for tab persistence.
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
}

function detectInitialLocale(): LocaleCode {
  if (typeof window === 'undefined') return DEFAULT_LOCALE;
  const cookie = readCookie(LOCALE_COOKIE);
  if (isLocale(cookie)) return cookie;
  const nav = window.navigator?.language?.split('-')[0]?.toLowerCase();
  if (isLocale(nav)) return nav;
  return DEFAULT_LOCALE;
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<LocaleCode>(DEFAULT_LOCALE);
  const [hydrated, setHydrated] = useState(false);

  // On mount, hydrate from cookie/navigator.
  useEffect(() => {
    const detected = detectInitialLocale();
    setLocaleState(detected);
    setHydrated(true);
    // Mirror to <html lang> for SEO and screen readers.
    document.documentElement.lang = detected;
  }, []);

  const setLocale = useCallback((l: LocaleCode) => {
    setLocaleState(l);
    writeCookie(LOCALE_COOKIE, l);
    if (typeof document !== 'undefined') document.documentElement.lang = l;
  }, []);

  const dict = DICTIONARIES[locale] ?? DICTIONARIES[DEFAULT_LOCALE];
  const fallback = DICTIONARIES[DEFAULT_LOCALE];

  const t = useCallback(
    (key: string, vars?: Record<string, string>) => {
      const raw = dict[key] ?? fallback[key] ?? key;
      if (!vars) return raw;
      return Object.keys(vars).reduce((s, k) => s.replace(new RegExp(`\\{${k}\\}`, 'g'), vars[k]), raw);
    },
    [dict, fallback]
  );

  const value = useMemo(() => ({ locale, setLocale, t, dict }), [locale, setLocale, t, dict]);

  // Suppress flash of wrong language on first paint by hiding text until hydrated
  // (only the body content; the layout shell still renders for instant nav).
  return (
    <I18nContext.Provider value={value}>
      <div data-locale={locale} data-hydrated={hydrated} className="contents">
        {children}
      </div>
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    // Fallback when used outside provider (e.g. server components prerender).
    const fb = DICTIONARIES[DEFAULT_LOCALE];
    return {
      locale: DEFAULT_LOCALE,
      setLocale: () => {},
      t: (k: string, vars?: Record<string, string>) => {
        const raw = fb[k] ?? k;
        if (!vars) return raw;
        return Object.keys(vars).reduce((s, kk) => s.replace(new RegExp(`\\{${kk}\\}`, 'g'), vars[kk]), raw);
      },
      dict: fb
    };
  }
  return ctx;
}
