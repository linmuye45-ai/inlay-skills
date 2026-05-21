import { NextRequest, NextResponse } from 'next/server';
import { handleRPC, TOOLS, RESOURCES, PROMPTS } from '@/lib/mcp/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

// Manifest for discovery
export async function GET(req: NextRequest) {
  return NextResponse.json({
    name: 'agentrank-mcp',
    version: '1.0.0',
    protocol: 'mcp/2024-11-05',
    transport: ['http+jsonrpc', 'sse'],
    capabilities: { tools: true, resources: true, prompts: true, streaming: true },
    auth: { schemes: ['bearer', 'oauth2.1+pkce'], oauth_metadata: '/.well-known/oauth-authorization-server' },
    payments: { protocol: 'x402', network: 'base', asset: 'USDC', endpoint: '/api/payments/charge' },
    tools: TOOLS.map(t => ({ name: t.name, description: t.description, inputSchema: t.inputSchema, price: t.price })),
    resources: RESOURCES,
    prompts: PROMPTS,
    documentation: '/docs/mcp'
  }, {
    headers: {
      'Content-Type': 'application/json',
      'X-MCP-Version': '2024-11-05',
      'Access-Control-Allow-Origin': '*'
    }
  });
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  if (!body) return NextResponse.json({ jsonrpc: '2.0', error: { code: -32700, message: 'Parse error' } }, { status: 400 });

  const tenantId = req.headers.get('x-tenant-id') || 'public';
  const authToken = req.headers.get('authorization')?.replace(/^Bearer\s+/i, '');
  const paymentToken = req.headers.get('x-payment-token') || req.headers.get('x-payment') || undefined;

  // Batch requests
  if (Array.isArray(body)) {
    const results = await Promise.all(body.map(r => handleRPC(r, { tenantId, authToken, paymentToken })));
    return NextResponse.json(results);
  }
  const result = await handleRPC(body, { tenantId, authToken, paymentToken });
  return NextResponse.json(result);
}

export async function OPTIONS() {
  return new NextResponse(null, {
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Tenant-Id, X-Payment-Token'
    }
  });
}
