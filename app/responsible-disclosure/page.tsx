import Link from 'next/link';
import { ShieldCheck, Mail, AlertTriangle, CheckCircle2, Clock } from 'lucide-react';
import { BRAND } from '@/lib/brand';

export const metadata = { title: 'Responsible disclosure · AgentGateway' };

export default function ResponsibleDisclosurePage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-14">
      <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-2">Responsible disclosure</div>
      <h1 className="text-4xl font-bold mb-3">Find a vulnerability? Tell us first.</h1>
      <p className="text-ink-400 text-sm mb-8 max-w-2xl">
        AgentGateway runs on the public internet and exposes MCP, OAuth, and payment surfaces. We welcome
        good-faith security research and commit to working with you. This policy is binding on
        AgentGateway.
      </p>

      <div className="rounded-2xl border border-amber-400/30 bg-amber-400/[0.04] p-5 mb-8 flex items-start gap-3">
        <AlertTriangle className="w-6 h-6 text-amber-300 shrink-0" />
        <div>
          <div className="font-semibold text-amber-200 mb-1">Email <a href={`mailto:${BRAND.securityEmail}`} className="underline text-white">{BRAND.securityEmail}</a></div>
          <div className="text-sm text-ink-300">PGP key fingerprint published on /security. Encrypted reports preferred but not required.</div>
        </div>
      </div>

      <Section icon={CheckCircle2} title="Safe harbor">
        <p>
          We will not pursue or support legal action against researchers who:
        </p>
        <ul className="list-disc pl-5 mt-2 space-y-1">
          <li>Make a good-faith effort to avoid privacy violations, data destruction, and service disruption.</li>
          <li>Only interact with accounts they own or have explicit permission to test.</li>
          <li>Do not exfiltrate more data than is necessary to demonstrate the vulnerability.</li>
          <li>Give us a reasonable time to remediate before public disclosure (90 days target, faster for critical).</li>
        </ul>
      </Section>

      <Section icon={Clock} title="Our SLAs">
        <ul className="list-disc pl-5 space-y-1">
          <li><b>Initial acknowledgement:</b> within 1 business day.</li>
          <li><b>Triage and severity:</b> within 5 business days.</li>
          <li><b>Critical fix target:</b> 14 days.</li>
          <li><b>Public disclosure:</b> coordinated with reporter, default 90 days from confirmation.</li>
        </ul>
      </Section>

      <Section icon={ShieldCheck} title="In scope">
        <ul className="list-disc pl-5 space-y-1">
          <li>agentgateway.io and *.agentgateway.io</li>
          <li>mcp.agentgateway.io and tenant subdomains</li>
          <li>AgentRank Scanner API</li>
          <li>AgentAuth OAuth & DCR endpoints</li>
          <li>AgentPay x402 / MPP flows</li>
          <li>Audit log signing and SIEM export</li>
        </ul>
      </Section>

      <Section icon={ShieldCheck} title="Out of scope">
        <ul className="list-disc pl-5 space-y-1">
          <li>Issues already known and tracked publicly.</li>
          <li>Volumetric DDoS, automated scanner output without exploitability.</li>
          <li>Email spoofing without a working SPF/DKIM/DMARC bypass.</li>
          <li>Theoretical attacks without a proof of concept.</li>
          <li>Findings on third-party services we use (please report to them; copy us).</li>
        </ul>
      </Section>

      <Section icon={Mail} title="Recognition">
        <p>
          We maintain a public hall of fame at <Link href="/security" className="underline">/security</Link>. A
          private bounty program is in beta — invite-only as of 2026-05.
        </p>
      </Section>
    </div>
  );
}

function Section({ icon: I, title, children }: { icon: any; title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border border-white/10 bg-ink-900/40 p-5 mb-4 text-sm text-ink-300 leading-relaxed">
      <div className="flex items-center gap-2 mb-2">
        <I className="w-5 h-5 text-brand-400" />
        <h2 className="text-lg font-bold text-white">{title}</h2>
      </div>
      {children}
    </section>
  );
}
