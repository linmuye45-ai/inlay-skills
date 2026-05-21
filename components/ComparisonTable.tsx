import { Check, X } from 'lucide-react';

const rows = [
  ['Agent-readiness scoring', true, 'partial', false, false],
  ['llms.txt generation', true, false, false, false],
  ['MCP server hosting', true, false, false, 'partial'],
  ['Multi-tenant teams (SOC 2 path)', true, false, true, false],
  ['Pay-per-call (PayMCP)', true, false, false, true],
  ['Continuous monitoring + alerts', true, false, false, false],
  ['Public verifiable badge', true, false, false, false],
  ['Procurement-grade audit reports', true, false, false, false],
  ['Agent traffic analytics', true, false, false, false]
];

const Cell = ({ v }: { v: any }) =>
  v === true ? <Check className="w-5 h-5 text-emerald-400 mx-auto"/> :
  v === 'partial' ? <span className="text-yellow-400 text-xs font-mono">partial</span> :
  <X className="w-5 h-5 text-ink-600 mx-auto"/>;

export default function ComparisonTable() {
  return (
    <div className="card overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-white/10">
            <th className="text-left py-4 px-4 text-ink-400 font-medium">Capability</th>
            <th className="py-4 px-4 text-brand-400">AgentRank</th>
            <th className="py-4 px-4 text-ink-300">Inlay alone</th>
            <th className="py-4 px-4 text-ink-300">MCP Plexus</th>
            <th className="py-4 px-4 text-ink-300">PayMCP</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-white/5">
              <td className="py-3 px-4 text-ink-200">{r[0]}</td>
              <td className="py-3 px-4 text-center bg-brand-500/5"><Cell v={r[1]}/></td>
              <td className="py-3 px-4 text-center"><Cell v={r[2]}/></td>
              <td className="py-3 px-4 text-center"><Cell v={r[3]}/></td>
              <td className="py-3 px-4 text-center"><Cell v={r[4]}/></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
