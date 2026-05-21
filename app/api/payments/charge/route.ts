// PayMCP-style x402 payment endpoint.
// In production: integrate Stripe Agent SDK + Coinbase x402 + USDC settlement.

import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const { tool, amount, currency = 'USD', agent_id } = body;

  if (!tool || !amount) {
    return NextResponse.json({ error: 'tool and amount are required' }, { status: 400 });
  }

  // Demo: mint a 1-time-use payment token
  const token = `pmt_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;

  return NextResponse.json({
    ok: true,
    token,
    expires_in: 300,
    tool,
    amount,
    currency,
    agent_id: agent_id || 'anonymous',
    receipt: `https://agentrank.io/receipts/${token}`,
    x402: {
      protocol: 'x402',
      version: '1.0',
      network: 'base',
      asset: 'USDC',
      tx_hash: `0x${'a'.repeat(8)}${Math.random().toString(16).slice(2, 10)}...`,
    }
  });
}

export async function GET() {
  return NextResponse.json({
    name: 'AgentRank PayMCP Endpoint',
    protocol: 'x402',
    description: 'Agent-native pay-per-call billing for premium MCP tools.',
    accepted: [
      { currency: 'USD', via: 'Stripe Agent SDK' },
      { currency: 'USDC', via: 'x402 / Base L2' }
    ],
    pricing_metadata_field: 'x-paymcp-price'
  });
}
