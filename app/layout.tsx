import type { Metadata } from 'next';
import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import PageTransition from '@/components/PageTransition';
import { I18nProvider } from '@/lib/i18n/I18nProvider';
import { BRAND } from '@/lib/brand';

export const metadata: Metadata = {
  title: `${BRAND.name} — ${BRAND.positioning}`,
  description: BRAND.heroSub,
  keywords: [
    'AI agent infrastructure',
    'agent control plane',
    'MCP server hosting',
    'OAuth for AI agents',
    'agent payments',
    'x402',
    'Stripe MPP',
    'llms.txt',
    'AGENTS.md',
    'API catalog',
    'agent readiness',
    'non-human identity',
    'agent observability'
  ],
  openGraph: {
    title: `${BRAND.name} — ${BRAND.positioning}`,
    description: BRAND.heroSub,
    type: 'website',
    url: `https://${BRAND.domain}`,
    siteName: BRAND.name
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BRAND.name} — ${BRAND.positioning}`,
    description: BRAND.tagline
  },
  other: {
    'mcp-server': '/api/mcp',
    'llms-txt': '/llms.txt',
    'agents-md': '/AGENTS.md',
    'agent-readiness-standard': BRAND.standardVersion
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="alternate" type="application/mcp" href="/api/mcp" title={`${BRAND.name} MCP Server`} />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs Txt" />
        <link rel="alternate" type="text/markdown" href="/AGENTS.md" title="AGENTS.md" />
      </head>
      <body className="bg-ink-950 text-ink-50 min-h-screen flex flex-col">
        <I18nProvider>
          <Nav />
          <main className="flex-1">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </I18nProvider>
      </body>
    </html>
  );
}
