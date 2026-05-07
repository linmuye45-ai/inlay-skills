import Link from 'next/link';
import { CheckCircle2, Mail } from 'lucide-react';
import { BRAND } from '@/lib/brand';

export const metadata = { title: 'Subprocessors · AgentGateway' };

const SUBPROCESSORS = [
  { name: 'Amazon Web Services', purpose: 'Primary compute, storage, KMS, networking', region: 'us-east-1, eu-west-1', dpa: true, since: '2025-09' },
  { name: 'Cloudflare', purpose: 'Edge, WAF, DNS, x402 settlement helper', region: 'Global', dpa: true, since: '2025-09' },
  { name: 'Stripe', purpose: 'Card billing and Machine Payments Protocol settlement', region: 'US / EU', dpa: true, since: '2025-10' },
  { name: 'Postmark', purpose: 'Transactional and security notification email', region: 'US', dpa: true, since: '2025-10' },
  { name: 'PostgreSQL on AWS RDS', purpose: 'Tenant data store', region: 'us-east-1, eu-west-1', dpa: true, since: '2025-09' },
  { name: 'Vercel', purpose: 'Marketing website hosting only (no customer data)', region: 'Global edge', dpa: true, since: '2025-09' },
  { name: 'Datadog', purpose: 'Internal observability (AgentGateway operations)', region: 'US / EU', dpa: true, since: '2025-11' },
  { name: 'Okta (Auth0)', purpose: 'Internal SSO for AgentGateway employees', region: 'US', dpa: true, since: '2025-09' }
];

export default function SubprocessorsPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-14">
      <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-2">Subprocessors</div>
      <h1 className="text-4xl font-bold mb-3">Who we use to deliver the service.</h1>
      <p className="text-ink-400 text-sm mb-8 max-w-2xl">
        We notify customers at least 30 days before adding or replacing any subprocessor. Email{' '}
        <a className="underline" href={`mailto:${BRAND.securityEmail}`}>{BRAND.securityEmail}</a> to subscribe
        to the change list.
      </p>

      <div className="rounded-2xl border border-white/10 bg-ink-900/40 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-left text-[11px] uppercase tracking-wider text-ink-500 border-b border-white/5">
            <tr>
              <th className="py-3 px-4 font-medium">Provider</th>
              <th className="py-3 px-4 font-medium">Purpose</th>
              <th className="py-3 px-4 font-medium">Region</th>
              <th className="py-3 px-4 font-medium">DPA</th>
              <th className="py-3 px-4 font-medium">Since</th>
            </tr>
          </thead>
          <tbody>
            {SUBPROCESSORS.map(s => (
              <tr key={s.name} className="border-b border-white/5 last:border-b-0">
                <td className="py-3 px-4 font-semibold">{s.name}</td>
                <td className="py-3 px-4 text-ink-300">{s.purpose}</td>
                <td className="py-3 px-4 font-mono text-xs text-ink-400">{s.region}</td>
                <td className="py-3 px-4">{s.dpa ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : '—'}</td>
                <td className="py-3 px-4 font-mono text-xs text-ink-400">{s.since}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 text-center text-sm text-ink-400 flex items-center justify-center gap-2">
        <Mail className="w-4 h-4 text-brand-400" />
        Subscribe to changes:{' '}
        <Link href="/contact?topic=subprocessors" className="underline text-ink-200">
          contact us
        </Link>
      </div>
    </div>
  );
}
