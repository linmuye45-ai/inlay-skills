import type { Metadata } from 'next';
import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'AgentRank — The PageRank for the AI Agent Era',
  description: 'Measure, monitor, and monetize your Agent Readiness Score. The infrastructure layer that makes the 99% of websites usable for AI agents.',
  keywords: ['AI Agent', 'MCP', 'Agent Readiness', 'llms.txt', 'AI SEO', 'Agentic Web'],
  openGraph: {
    title: 'AgentRank — Agent Readiness for the AI Era',
    description: '99% of the internet is broken for AI agents. We fix that.',
    type: 'website'
  },
  // Tell agents we are agent-friendly
  other: {
    'mcp-server': '/api/mcp',
    'llms-txt': '/llms.txt',
    'agent-readiness-score': '98',
    'agent-readiness-grade': 'A+'
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="alternate" type="application/mcp" href="/api/mcp" title="AgentRank MCP Server" />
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
