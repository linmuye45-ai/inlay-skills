'use client';
import { useEffect, useRef, useState } from 'react';
import { Globe, Check } from 'lucide-react';
import { LOCALES, type LocaleCode } from '@/lib/i18n/config';
import { useI18n } from '@/lib/i18n/I18nProvider';

export default function LocaleSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale } = useI18n();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  const current = LOCALES.find(l => l.code === locale) ?? LOCALES[0];

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(o => !o)}
        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-white/10 bg-white/5 hover:bg-white/10 text-xs text-ink-200 transition"
        aria-label="Change language"
      >
        <Globe className="w-3.5 h-3.5" />
        <span className="font-medium">{current.flag}</span>
        {!compact && <span className="hidden md:inline">{current.native}</span>}
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-44 rounded-lg border border-white/10 bg-ink-900/95 backdrop-blur-xl shadow-2xl py-1.5 z-50">
          {LOCALES.map(l => (
            <button
              key={l.code}
              onClick={() => {
                setLocale(l.code as LocaleCode);
                setOpen(false);
              }}
              className="w-full flex items-center justify-between px-3 py-1.5 text-sm text-ink-200 hover:bg-white/5"
            >
              <span className="flex items-center gap-2">
                <span>{l.flag}</span>
                <span>{l.native}</span>
              </span>
              {l.code === locale && <Check className="w-3.5 h-3.5 text-brand-400" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
