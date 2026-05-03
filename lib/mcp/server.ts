// AgentRank's own MCP server — eat our own dog food.
// Inspired by mcp_plexus (multi-tenant) + PayMCP (paid tool-call layer).
// JSON-RPC 2.0 over HTTP, with optional SSE streaming.

import { scan } from '@/lib/scanner/scanner';
import { leaderboard, getRecentScans, getScanByHost } from '@/lib/db/store';

export interface MCPTool {
  name: string;
  description: string;
  inputSchema: any;
  price?: { amount: number; currency: 'USD' | 'USDC' | 'free'; per: 'call' | 'token' };
  handler: (args: any, ctx: MCPContext) => Promise<any>;
}

export interface MCPContext {
  tenantId: string;
  authToken?: string;
  paymentToken?: string;
}

export const TOOLS: MCPTool[] = [
  {
    name: 'scan_url',
    description: 'Run a full Agent Readiness scan on any URL. Returns score, grade, per-category breakdown, and prioritized fixes.',
    inputSchema: {
      type: 'object',
      properties: { url: { type: 'string', description: 'Full URL or hostname' } },
      required: ['url']
    },
    price: { amount: 0, currency: 'free', per: 'call' },
    handler: async ({ url }) => scan(url)
  },
  {
    name: 'get_score',
    description: 'Fetch the most recent cached score for a host without re-scanning.',
    inputSchema: {
      type: 'object',
      properties: { host: { type: 'string' } },
      required: ['host']
    },
    price: { amount: 0, currency: 'free', per: 'call' },
    handler: async ({ host }) => {
      const s = getScanByHost(host);
      if (!s) return { error: 'no scan on file', hint: 'call scan_url first' };
      return { host: s.host, score: s.score, grade: s.grade, scannedAt: s.scannedAt };
    }
  },
  {
    name: 'leaderboard',
    description: 'Top N highest-scoring sites in the AgentRank database.',
    inputSchema: {
      type: 'object',
      properties: { limit: { type: 'integer', default: 25, maximum: 100 } }
    },
    price: { amount: 0, currency: 'free', per: 'call' },
    handler: async ({ limit = 25 }) => leaderboard(limit).map(s => ({
      host: s.host, score: s.score, grade: s.grade, scannedAt: s.scannedAt
    }))
  },
  {
    name: 'recent_scans',
    description: 'Recently scanned sites — useful for live ticker dashboards.',
    inputSchema: { type: 'object', properties: { limit: { type: 'integer', default: 20 } } },
    price: { amount: 0, currency: 'free', per: 'call' },
    handler: async ({ limit = 20 }) => getRecentScans(limit).map(s => ({
      host: s.host, score: s.score, grade: s.grade, scannedAt: s.scannedAt
    }))
  },
  {
    name: 'generate_llms_txt',
    description: 'Generate a draft llms.txt for a website based on its current content. PAID via PayMCP.',
    inputSchema: {
      type: 'object',
      properties: { url: { type: 'string' } },
      required: ['url']
    },
    price: { amount: 0.05, currency: 'USD', per: 'call' },
    handler: async ({ url }, ctx) => {
      if (!ctx.paymentToken) {
        return { error: 'payment_required', amount: 0.05, currency: 'USD', endpoint: '/api/payments/charge', x402: { network: 'base', asset: 'USDC' } };
      }
      const s = await scan(url);
      const draft = `# ${s.host}\n\n> AI-generated llms.txt draft from AgentRank.\n\n## About\nWebsite scored ${s.score}/100 (${s.grade}) on AgentRank.\n\n## Key Pages\n- [Home](${s.url})\n\n## API\n- MCP: ${s.url}/api/mcp (if available)\n\n## Compliance\n- Crawl rules: see /robots.txt\n`;
      return { draft, host: s.host };
    }
  },
  {
    name: 'compare_hosts',
    description: 'Compare two hosts head-to-head on Agent Readiness signals.',
    inputSchema: {
      type: 'object',
      properties: { a: { type: 'string' }, b: { type: 'string' } },
      required: ['a', 'b']
    },
    price: { amount: 0, currency: 'free', per: 'call' },
    handler: async ({ a, b }) => {
      const [sa, sb] = await Promise.all([scan(a), scan(b)]);
      return { a: sa, b: sb, winner: sa.score > sb.score ? sa.host : sb.host };
    }
  },
  {
    name: 'fix_plan',
    description: 'Get a step-by-step prioritized remediation plan for a scanned host.',
    inputSchema: {
      type: 'object',
      properties: { host: { type: 'string' } },
      required: ['host']
    },
    price: { amount: 0, currency: 'free', per: 'call' },
    handler: async ({ host }) => {
      const s = getScanByHost(host);
      if (!s) return { error: 'scan not found' };
      return { host, recommendations: s.topRecommendations };
    }
  },
  {
    name: 'badge_url',
    description: 'Get the SVG badge URL for embedding in your README or homepage.',
    inputSchema: {
      type: 'object',
      properties: { host: { type: 'string' } },
      required: ['host']
    },
    price: { amount: 0, currency: 'free', per: 'call' },
    handler: async ({ host }) => ({
      svg: `https://agentrank.io/api/badge?host=${encodeURIComponent(host)}`,
      markdown: `[![Agent Readiness](https://agentrank.io/api/badge?host=${encodeURIComponent(host)})](https://agentrank.io/scan?url=https://${host})`
    })
  },
  {
    name: 'enroll_monitoring',
    description: 'Enroll a host in continuous monitoring (paid: $9/mo per host).',
    inputSchema: {
      type: 'object',
      properties: { host: { type: 'string' }, frequency: { type: 'string', enum: ['hourly', 'daily', 'weekly'] } },
      required: ['host']
    },
    price: { amount: 9, currency: 'USD', per: 'call' },
    handler: async ({ host, frequency = 'daily' }, ctx) => {
      if (!ctx.paymentToken) {
        return { error: 'payment_required', amount: 9, currency: 'USD', subscription: true };
      }
      return { ok: true, host, frequency, next_run: new Date(Date.now() + 86400_000).toISOString() };
    }
  }
];

export const RESOURCES = [
  { uri: 'agentrank://categories', name: 'Scoring categories', mimeType: 'application/json' },
  { uri: 'agentrank://leaderboard', name: 'Live leaderboard', mimeType: 'application/json' },
  { uri: 'agentrank://methodology', name: 'Methodology paper', mimeType: 'text/markdown' }
];

export const PROMPTS = [
  {
    name: 'audit_my_site',
    description: 'Run a complete Agent Readiness audit and produce a remediation roadmap.',
    arguments: [{ name: 'url', required: true }]
  },
  {
    name: 'compare_competitors',
    description: 'Compare your site against 3 competitors on agent readiness.',
    arguments: [{ name: 'me', required: true }, { name: 'competitors', required: true }]
  }
];

export interface JSONRPCRequest {
  jsonrpc: '2.0';
  id: number | string;
  method: string;
  params?: any;
}

export async function handleRPC(req: JSONRPCRequest, ctx: MCPContext): Promise<any> {
  const { id, method, params } = req;
  try {
    switch (method) {
      case 'initialize':
        return jsonrpcOk(id, {
          protocolVersion: '2024-11-05',
          capabilities: { tools: {}, resources: {}, prompts: {}, logging: {} },
          serverInfo: { name: 'agentrank-mcp', version: '1.0.0' }
        });
      case 'tools/list':
        return jsonrpcOk(id, {
          tools: TOOLS.map(t => ({
            name: t.name,
            description: t.description,
            inputSchema: t.inputSchema,
            ...(t.price && t.price.currency !== 'free' ? { 'x-paymcp-price': t.price } : {})
          }))
        });
      case 'tools/call': {
        const tool = TOOLS.find(t => t.name === params?.name);
        if (!tool) return jsonrpcErr(id, -32601, `Unknown tool: ${params?.name}`);
        const out = await tool.handler(params?.arguments || {}, ctx);
        return jsonrpcOk(id, { content: [{ type: 'text', text: JSON.stringify(out, null, 2) }], structured: out });
      }
      case 'resources/list':
        return jsonrpcOk(id, { resources: RESOURCES });
      case 'prompts/list':
        return jsonrpcOk(id, { prompts: PROMPTS });
      case 'ping':
        return jsonrpcOk(id, { ok: true, ts: Date.now() });
      default:
        return jsonrpcErr(id, -32601, `Method not found: ${method}`);
    }
  } catch (e: any) {
    return jsonrpcErr(id, -32603, e?.message || 'internal error');
  }
}

export function jsonrpcOk(id: any, result: any) { return { jsonrpc: '2.0', id, result }; }
export function jsonrpcErr(id: any, code: number, message: string) { return { jsonrpc: '2.0', id, error: { code, message } }; }
