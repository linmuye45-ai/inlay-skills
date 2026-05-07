'use client';
import Link from 'next/link';
import { Zap, Github, Twitter, Linkedin } from 'lucide-react';
import { BRAND } from '@/lib/brand';
import { useI18n } from '@/lib/i18n/I18nProvider';

export default function Footer() {
  const { t } = useI18n();

  const COLS: Array<{ title: string; links: Array<{ href: string; label: string }> }> = [
    {
      title: t('footer.product'),
      links: [
        { href: '/platform', label: 'Platform' },
        { href: '/scan', label: 'AgentRank' },
        { href: '/gateway', label: 'AgentGateway' },
        { href: '/security', label: 'AgentAuth' },
        { href: '/payments', label: 'AgentPay' },
        { href: '/agentcert', label: 'AgentCert' },
        { href: '/index-board', label: 'AgentRank Index' }
      ]
    },
    {
      title: t('footer.developers'),
      links: [
        { href: '/docs', label: 'Documentation' },
        { href: '/docs/quickstart', label: 'Quickstart' },
        { href: '/docs/openapi-import', label: 'OpenAPI → MCP' },
        { href: '/docs/oauth', label: 'OAuth setup' },
        { href: '/docs/audit-logs', label: 'Audit log export' },
        { href: '/playground', label: 'Playground' },
        { href: '/changelog', label: 'Changelog' },
        { href: '/status', label: 'Status' }
      ]
    },
    {
      title: t('footer.company'),
      links: [
        { href: '/about', label: 'About' },
        { href: '/use-cases', label: 'Use cases' },
        { href: '/compare', label: 'Compare' },
        { href: '/enterprise', label: 'Enterprise' },
        { href: '/blog', label: 'Blog' },
        { href: '/benchmarks', label: 'Benchmarks' },
        { href: '/careers', label: 'Careers' },
        { href: '/contact', label: 'Contact' }
      ]
    },
    {
      title: t('footer.legal'),
      links: [
        { href: '/trust', label: 'Trust Center' },
        { href: '/security', label: 'Security' },
        { href: '/privacy', label: 'Privacy' },
        { href: '/terms', label: 'Terms' },
        { href: '/dpa', label: 'DPA' },
        { href: '/subprocessors', label: 'Subprocessors' },
        { href: '/responsible-disclosure', label: 'Responsible disclosure' }
      ]
    }
  ];

  return (
    <footer className="border-t border-white/5 bg-ink-950 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid lg:grid-cols-12 gap-10">
          {/* Brand + newsletter */}
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-2 font-bold text-lg mb-3">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-400 to-cyan-500 flex items-center justify-center">
                <Zap className="w-5 h-5 text-ink-950" />
              </span>
              <span>{BRAND.name}</span>
            </Link>
            <p className="text-sm text-ink-400 leading-relaxed mb-5 max-w-sm">
              {BRAND.tagline}
            </p>
            <form
              onSubmit={e => {
                e.preventDefault();
                alert('Subscribed (demo).');
              }}
              className="flex gap-2 max-w-md"
            >
              <input
                type="email"
                required
                placeholder={t('footer.subscribe.placeholder')}
                className="flex-1 bg-white/5 border border-white/10 rounded-md px-3 py-2 text-sm placeholder:text-ink-500 focus:outline-none focus:border-brand-400/50"
              />
              <button type="submit" className="btn btn-primary text-sm whitespace-nowrap">
                {t('footer.subscribe.button')}
              </button>
            </form>
            <p className="text-xs text-ink-500 mt-2">{t('footer.subscribe')}</p>
            <div className="flex items-center gap-3 mt-6 text-ink-500">
              <a href="https://github.com" aria-label="GitHub" className="hover:text-white">
                <Github className="w-4 h-4" />
              </a>
              <a href="https://twitter.com" aria-label="Twitter" className="hover:text-white">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com" aria-label="LinkedIn" className="hover:text-white">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Link columns */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-6">
            {COLS.map(col => (
              <div key={col.title}>
                <div className="text-xs font-semibold tracking-wider text-ink-300 uppercase mb-3">{col.title}</div>
                <ul className="space-y-2">
                  {col.links.map(l => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-sm text-ink-400 hover:text-white transition">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 mt-10 pt-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs text-ink-500">
          <div>{t('footer.copyright')}</div>
          <div className="flex items-center gap-3">
            <span className="font-mono">Standard {BRAND.standardVersion}</span>
            <span>·</span>
            <a href="/llms.txt" className="hover:text-white">/llms.txt</a>
            <span>·</span>
            <a href="/AGENTS.md" className="hover:text-white">/AGENTS.md</a>
            <span>·</span>
            <a href="/api/mcp" className="hover:text-white">MCP endpoint</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
