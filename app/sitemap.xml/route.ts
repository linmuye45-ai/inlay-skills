export const runtime = 'nodejs';

export async function GET() {
  const base = 'https://agentrank.io';
  const urls = [
    '/', '/scan', '/leaderboard', '/playground', '/pricing', '/dashboard',
    '/docs', '/docs/quickstart', '/docs/methodology', '/docs/llms-txt', '/docs/mcp',
    '/docs/paymcp', '/docs/security', '/docs/agent-api',
    '/blog', '/blog/pagerank-is-dead', '/blog/34-percent-lie',
    '/blog/paymcp-economics', '/blog/unicorn-thesis', '/blog/auth-is-the-wall'
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${base}${u}</loc></url>`).join('\n')}
</urlset>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
