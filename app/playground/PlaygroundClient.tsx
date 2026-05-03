'use client';
import { useEffect, useState } from 'react';
import { Play, Copy, Loader2, Terminal, Wrench, DollarSign, Code2 } from 'lucide-react';

const PRESETS: { name: string; method: string; params?: any; desc: string; paid?: boolean }[] = [
  { name: 'initialize', method: 'initialize', desc: 'Handshake with the MCP server' },
  { name: 'tools/list', method: 'tools/list', desc: 'List available tools' },
  { name: 'scan_url(stripe.com)', method: 'tools/call', params: { name: 'scan_url', arguments: { url: 'https://stripe.com' } }, desc: 'Run a full scan' },
  { name: 'leaderboard(10)', method: 'tools/call', params: { name: 'leaderboard', arguments: { limit: 10 } }, desc: 'Top 10 sites' },
  { name: 'compare(stripe vs shopify)', method: 'tools/call', params: { name: 'compare_hosts', arguments: { a: 'stripe.com', b: 'shopify.com' } }, desc: 'Head-to-head' },
  { name: 'badge_url(github.com)', method: 'tools/call', params: { name: 'badge_url', arguments: { host: 'github.com' } }, desc: 'Get embed badge' },
  { name: 'generate_llms_txt(PAID)', method: 'tools/call', params: { name: 'generate_llms_txt', arguments: { url: 'https://example.com' } }, desc: 'Triggers PayMCP 402', paid: true },
  { name: 'enroll_monitoring(PAID)', method: 'tools/call', params: { name: 'enroll_monitoring', arguments: { host: 'example.com', frequency: 'daily' } }, desc: 'Subscription gate', paid: true }
];

export default function PlaygroundClient() {
  const [method, setMethod] = useState('tools/list');
  const [paramsText, setParamsText] = useState('{}');
  const [paymentToken, setPaymentToken] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<any[]>([]);

  const run = async () => {
    setLoading(true);
    setResponse('');
    let params: any = {};
    try { params = JSON.parse(paramsText); } catch { setResponse('Invalid JSON in params'); setLoading(false); return; }
    const body = { jsonrpc: '2.0', id: Date.now(), method, params };
    try {
      const r = await fetch('/api/mcp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(paymentToken ? { 'X-Payment-Token': paymentToken } : {})
        },
        body: JSON.stringify(body)
      });
      const data = await r.json();
      setResponse(JSON.stringify(data, null, 2));
      setHistory(h => [{ method, params, data, ts: new Date().toLocaleTimeString() }, ...h].slice(0, 8));
    } catch (e: any) {
      setResponse(`Error: ${e.message}`);
    } finally {
      setLoading(false);
    }
  };

  const loadPreset = (p: any) => {
    setMethod(p.method);
    setParamsText(JSON.stringify(p.params || {}, null, 2));
  };

  const payAndRetry = async () => {
    const r = await fetch('/api/payments/charge', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tool: 'generate_llms_txt', amount: 0.05, currency: 'USD', agent_id: 'playground-agent' })
    });
    const data = await r.json();
    setPaymentToken(data.token);
  };

  const curl = `curl -X POST https://agentrank.io/api/mcp \\
  -H "Content-Type: application/json" \\
${paymentToken ? `  -H "X-Payment-Token: ${paymentToken}" \\\n` : ''}  -d '${JSON.stringify({ jsonrpc: '2.0', id: 1, method, params: tryParse(paramsText) })}'`;

  return (
    <div className="grid lg:grid-cols-12 gap-4">
      {/* Left: presets */}
      <aside className="lg:col-span-3 space-y-3">
        <div className="card">
          <div className="flex items-center gap-2 mb-3"><Wrench className="w-4 h-4 text-brand-400"/><h3 className="font-semibold">Presets</h3></div>
          <div className="space-y-1.5">
            {PRESETS.map(p => (
              <button key={p.name} onClick={() => loadPreset(p)} className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/5 group">
                <div className="text-sm font-medium flex items-center gap-1.5">
                  {p.name}
                  {p.paid && <DollarSign className="w-3 h-3 text-yellow-400"/>}
                </div>
                <div className="text-xs text-ink-500 group-hover:text-ink-400">{p.desc}</div>
              </button>
            ))}
          </div>
        </div>
        <div className="card">
          <h3 className="font-semibold mb-2 flex items-center gap-2"><DollarSign className="w-4 h-4 text-yellow-400"/> PayMCP token</h3>
          <input value={paymentToken} onChange={e => setPaymentToken(e.target.value)} placeholder="No token" className="w-full bg-black/30 border border-white/10 rounded px-2 py-1 text-xs font-mono" />
          <button onClick={payAndRetry} className="btn btn-ghost text-xs w-full mt-2">Pay $0.05 & get token</button>
          <div className="text-[10px] text-ink-500 mt-2">Demo only — no real charge.</div>
        </div>
      </aside>

      {/* Center: editor + response */}
      <section className="lg:col-span-6 space-y-4">
        <div className="card">
          <div className="flex items-center gap-2 mb-3"><Terminal className="w-4 h-4 text-brand-400"/><h3 className="font-semibold">Request</h3></div>
          <label className="text-xs text-ink-400">Method</label>
          <input value={method} onChange={e => setMethod(e.target.value)} className="w-full bg-black/30 border border-white/10 rounded px-3 py-2 mt-1 mb-3 font-mono text-sm focus:outline-none focus:border-brand-400"/>
          <label className="text-xs text-ink-400">Params (JSON)</label>
          <textarea value={paramsText} onChange={e => setParamsText(e.target.value)} rows={8}
            className="w-full bg-black/30 border border-white/10 rounded px-3 py-2 mt-1 font-mono text-xs focus:outline-none focus:border-brand-400 scrollbar-thin"/>
          <div className="flex gap-2 mt-3">
            <button onClick={run} disabled={loading} className="btn btn-primary text-sm">
              {loading ? <Loader2 className="w-4 h-4 animate-spin"/> : <><Play className="w-4 h-4 mr-1.5"/> Run</>}
            </button>
            <button onClick={() => navigator.clipboard.writeText(curl)} className="btn btn-ghost text-sm"><Copy className="w-4 h-4 mr-1.5"/> Copy curl</button>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-2 mb-3"><Code2 className="w-4 h-4 text-brand-400"/><h3 className="font-semibold">Response</h3></div>
          <pre className="bg-black/40 border border-white/5 rounded p-3 text-xs font-mono overflow-auto max-h-[400px] scrollbar-thin">{response || '// Run a request to see the response'}</pre>
        </div>
      </section>

      {/* Right: history */}
      <aside className="lg:col-span-3 space-y-3">
        <div className="card">
          <h3 className="font-semibold mb-3">Session history</h3>
          {history.length === 0 && <div className="text-xs text-ink-500">No calls yet.</div>}
          <div className="space-y-2">
            {history.map((h, i) => (
              <div key={i} className="text-xs border-b border-white/5 pb-2">
                <div className="font-mono text-brand-400">{h.method}</div>
                <div className="text-ink-500">{h.ts}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="card text-xs">
          <h3 className="font-semibold mb-2 text-sm">Endpoints</h3>
          <div className="font-mono space-y-1 text-ink-400">
            <div>POST /api/mcp</div>
            <div>GET /api/mcp (manifest)</div>
            <div>POST /api/payments/charge</div>
            <div>GET /llms.txt</div>
            <div>GET /api/badge?host=…</div>
          </div>
        </div>
      </aside>
    </div>
  );
}

function tryParse(s: string) { try { return JSON.parse(s); } catch { return {}; } }
