/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    serverComponentsExternalPackages: ['cheerio']
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**' }
    ]
  },
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Access-Control-Allow-Methods', value: 'GET,POST,OPTIONS' },
          { key: 'Access-Control-Allow-Headers', value: 'Content-Type, Authorization' }
        ]
      },
      {
        // Agent-friendly headers — eat your own dog food
        source: '/(.*)',
        headers: [
          { key: 'X-Agent-Friendly', value: 'true' },
          { key: 'X-MCP-Endpoint', value: '/api/mcp' },
          { key: 'X-LLMs-Txt', value: '/llms.txt' }
        ]
      }
    ];
  }
};
module.exports = nextConfig;
