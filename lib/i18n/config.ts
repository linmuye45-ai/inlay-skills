// i18n configuration. Eight languages, English as default.
// We use a lightweight client-side dictionary lookup plus a cookie-backed locale.
// This avoids Next.js middleware-based routing (no path prefixes) so every page
// keeps its existing /pricing, /scan, etc. URL while text swaps in place.

export const LOCALES = [
  { code: 'en', label: 'English', flag: '🇺🇸', native: 'English' },
  { code: 'zh', label: 'Chinese', flag: '🇨🇳', native: '中文' },
  { code: 'ja', label: 'Japanese', flag: '🇯🇵', native: '日本語' },
  { code: 'ko', label: 'Korean', flag: '🇰🇷', native: '한국어' },
  { code: 'es', label: 'Spanish', flag: '🇪🇸', native: 'Español' },
  { code: 'de', label: 'German', flag: '🇩🇪', native: 'Deutsch' },
  { code: 'fr', label: 'French', flag: '🇫🇷', native: 'Français' },
  { code: 'pt', label: 'Portuguese', flag: '🇧🇷', native: 'Português' }
] as const;

export type LocaleCode = typeof LOCALES[number]['code'];
export const DEFAULT_LOCALE: LocaleCode = 'en';
export const LOCALE_COOKIE = 'ag_locale';

export function isLocale(v: string | undefined | null): v is LocaleCode {
  return !!v && LOCALES.some(l => l.code === v);
}
