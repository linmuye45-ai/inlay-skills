import type { Metadata } from 'next';
import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { BRAND } from '@/lib/brand';

export const metadata: Metadata = {
  title: `${BRAND.name} — ${BRAND.tagline}`,
  description: BRAND.narrative,
  keywords: ['AI Agent', 'MCP', 'Agent Gateway', 'OAuth for agents', 'x402', 'Machine Payments Protocol', 'llms.txt', 'AGENTS.md', 'API Catalog', 'Agent Readiness'],
  openGraph: {
    title: `${BRAND.name} — ${BRAND.hero}`,
    description: BRAND.heroSub,
    type: 'website'
  },
  other: {
    'mcp-server': '/api/mcp',
    'llms-txt': '/llms.txt',
    'agent-readiness-standard': BRAND.standardVersion
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="alternate" type="application/mcp" href="/api/mcp" title={`${BRAND.name} MCP Server`} />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLMs Txt" />
      </head>
      <body className="bg-ink-950 text-ink-50 min-h-screen flex flex-col">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
