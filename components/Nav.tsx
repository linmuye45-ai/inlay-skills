'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Zap, ChevronDown } from 'lucide-react';
import { BRAND, NAV_LINKS, PLATFORM_MENU } from '@/lib/brand';
import LocaleSwitcher from './LocaleSwitcher';
import { useI18n } from '@/lib/i18n/I18nProvider';

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [platformOpen, setPlatformOpen] = useState(false);
  const { t } = useI18n();

  // Map nav hrefs to translated labels.
  const labelKey: Record<string, string> = {
    '/platform': 'nav.platform',
    '/use-cases': 'nav.useCases',
    '/scan': 'nav.scan',
    '/docs': 'nav.docs',
    '/pricing': 'nav.pricing',
    '/compare': 'nav.compare',
    '/trust': 'nav.trust',
    '/enterprise': 'nav.enterprise'
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-ink-950/80 border-b border-white/5">
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg shrink-0">
          <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-400 to-cyan-500 flex items-center justify-center">
            <Zap className="w-5 h-5 text-ink-950" />
          </span>
          <span>{BRAND.name}</span>
          <span className="text-[10px] font-mono text-brand-400 border border-brand-400/30 px-1.5 py-0.5 rounded">
            {t('nav.beta')}
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-0.5 i18n-fade">
          {/* Platform mega-menu */}
          <div
            className="relative"
            onMouseEnter={() => setPlatformOpen(true)}
            onMouseLeave={() => setPlatformOpen(false)}
          >
            <Link
              href="/platform"
              className="px-2.5 py-2 text-sm text-ink-300 hover:text-white transition flex items-center gap-1"
            >
              {t('nav.platform')} <ChevronDown className="w-3 h-3" />
            </Link>
            {platformOpen && (
              <div className="absolute top-full left-0 pt-2">
                <div className="w-80 rounded-lg border border-white/10 bg-ink-900/95 backdrop-blur-xl shadow-2xl p-2">
                  {PLATFORM_MENU.map(p => (
                    <Link
                      key={p.href}
                      href={p.href}
                      className="block px-3 py-2 rounded hover:bg-white/5 transition"
                    >
                      <div className="text-sm font-medium text-white">{p.name}</div>
                      <div className="text-xs text-ink-400">{p.desc}</div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {NAV_LINKS.filter(l => l.href !== '/platform').map(l => (
            <Link
              key={l.href}
              href={l.href}
              className="px-2.5 py-2 text-sm text-ink-300 hover:text-white transition"
            >
              {t(labelKey[l.href] ?? l.label)}
            </Link>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-2">
          <LocaleSwitcher />
          <Link href="/scan" className="btn btn-primary text-sm">
            {t('nav.cta')}
          </Link>
        </div>

        <div className="lg:hidden flex items-center gap-2">
          <LocaleSwitcher compact />
          <button onClick={() => setOpen(!open)} className="p-2" aria-label="Toggle menu">
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="lg:hidden border-t border-white/5 bg-ink-900 px-6 py-4 flex flex-col gap-1">
          {NAV_LINKS.map(l => (
            <Link
              key={l.href}
              href={l.href}
              className="py-2 text-ink-200"
              onClick={() => setOpen(false)}
            >
              {t(labelKey[l.href] ?? l.label)}
            </Link>
          ))}
          <Link href="/scan" className="btn btn-primary mt-2" onClick={() => setOpen(false)}>
            {t('nav.cta')}
          </Link>
        </div>
      )}
    </header>
  );
}
