import Link from 'next/link';
import { DollarSign, Coins, CreditCard, Receipt, Zap, ArrowRight, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function PaymentsPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="text-center mb-12">
        <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-3">AgentPay</div>
        <h1 className="text-3xl md:text-5xl font-bold mb-4">Prepare your APIs and tools for agent-native payments.</h1>
        <p className="text-ink-400 max-w-2xl mx-auto">Support x402, Stripe Machine Payments Protocol, subscriptions, and traditional billing — with policy controls, idempotency, and audit logs from the first call.</p>
      </div>

      {/* Reality check */}
      <div className="card mb-8 bg-amber-500/5 border-amber-400/20">
        <div className="flex flex-col md:flex-row gap-6 items-start">
          <AlertTriangle className="w-8 h-8 text-amber-400 shrink-0"/>
          <div>
            <h2 className="text-xl font-bold mb-2">A grounded view of where this market is</h2>
            <p className="text-ink-300 text-sm leading-relaxed">Coinbase x402 ships HTTP 402 Payment Required. Cloudflare integrates x402 into its Agents docs for HTTP content and MCP tools. Stripe&apos;s Machine Payments Protocol describes how agents will plan, execute, and evaluate transactions. But most MCP clients today still don&apos;t auto-pay, and stablecoin settlement has region and account constraints. AgentPay treats this honestly: ship the rails now, behind a graceful fallback to traditional billing.</p>
          </div>
        </div>
      </div>

      {/* Pillars */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
        {[
          { i: Coins, t: 'x402 / HTTP 402', d: 'Return 402 with a payment challenge. Coinbase x402 settles in USDC on Base. Cloudflare-compatible challenge format.' },
          { i: CreditCard, t: 'Stripe MPP', d: 'Stripe Agent SDK and Machine Payments Protocol for USD card settlement. Best for known, recurring agent identities.' },
          { i: Zap, t: 'Per-call billing', d: 'Tag MCP tools with x-paymcp-price. We meter, charge, settle, and produce a receipt URL.' },
          { i: Receipt, t: 'Subscription gating', d: 'Mark certain tools as subscription-only. Verify the subscription on each call without re-charging.' },
          { i: DollarSign, t: 'Outcome-based pricing', d: 'Only charge on success. Booked-flight, sent-email, posted-job — bill the outcome, not the call.' },
          { i: AlertTriangle, t: 'Fraud & abuse controls', d: 'Velocity limits, geographic policies, agent-identity allowlists, and per-tenant spending caps.' }
        ].map(p => (
          <div key={p.t} className="card">
            <p.i className="w-5 h-5 text-brand-400 mb-2"/>
            <h3 className="font-semibold mb-1">{p.t}</h3>
            <p className="text-sm text-ink-400">{p.d}</p>
          </div>
        ))}
      </div>

      {/* The flow */}
      <div className="card mb-10">
        <h2 className="text-xl font-bold mb-4">The 402 dance, in three steps</h2>
        <pre className="bg-black/40 rounded p-4 text-xs font-mono overflow-auto leading-relaxed text-ink-200"><code>{`# 1. Agent calls a paid tool without a payment token
POST /api/mcp { "method": "tools/call", "params": { "name": "generate_report" } }
→ 402 Payment Required
   { "error":"payment_required", "amount":0.05, "currency":"USD",
     "x402":{ "network":"base", "asset":"USDC" },
     "endpoint":"/api/payments/charge" }

# 2. Agent settles
POST /api/payments/charge { "tool":"generate_report", "amount":0.05 }
→ 200 OK { "token":"pmt_...", "expires_in":300 }

# 3. Agent retries with the token
POST /api/mcp  -H "X-Payment-Token: pmt_..."
→ 200 OK { "result": { ... }, "receipt":"https://..." }`}</code></pre>
      </div>

      {/* Honest limits */}
      <div className="grid md:grid-cols-2 gap-4 mb-10">
        <div className="card">
          <h3 className="font-semibold mb-3">What works today</h3>
          <ul className="text-sm text-ink-300 space-y-2">
            <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"/>x402 challenge / response on any HTTP endpoint</li>
            <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"/>Stripe Agent SDK USD card settlement</li>
            <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"/>Per-tool metering, idempotency, retries</li>
            <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"/>Receipts, refunds, audit-log integration</li>
            <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"/>Compatibility mode for clients without auto-pay</li>
          </ul>
        </div>
        <div className="card">
          <h3 className="font-semibold mb-3">Honest limitations</h3>
          <ul className="text-sm text-ink-300 space-y-2">
            <li>• Most MCP clients today don&apos;t auto-pay. We surface a clear fallback link for human approval.</li>
            <li>• USDC settlement has region and account constraints — we route around them where possible.</li>
            <li>• Outcome-based pricing requires you to define a clear success signal per tool.</li>
            <li>• Refund policy is yours; we provide hooks, not a default.</li>
          </ul>
        </div>
      </div>

      <div className="card text-center">
        <DollarSign className="w-10 h-10 text-brand-400 mx-auto mb-3"/>
        <h2 className="text-2xl font-bold mb-2">Turn agent traffic from a cost into revenue.</h2>
        <p className="text-ink-400 mb-5">Revenue share: 90% to publisher, 10% platform fee. Volume rebates above $10k/mo.</p>
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <Link href="/playground" className="btn btn-primary">Try the 402 flow live <ArrowRight className="w-4 h-4 ml-2"/></Link>
          <Link href="/pricing" className="btn btn-ghost">See pricing</Link>
        </div>
      </div>
    </div>
  );
}
