import Link from 'next/link';
import { Building2, ShieldCheck, FileCheck, Server, Users, Award, ArrowRight } from 'lucide-react';

export default function EnterprisePage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <div className="text-center mb-10">
        <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-3">Enterprise</div>
        <h1 className="text-3xl md:text-5xl font-bold mb-3">Built for the agent-native enterprise.</h1>
        <p className="text-ink-400 max-w-2xl mx-auto">Multi-property portfolios, security-reviewed deployments, and procurement-grade reporting. We support DPAs, BAAs, and on-premise installs.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-10">
        {[
          { i: Building2, t: 'Multi-property management', d: 'Manage 100s of hosts under one workspace, with cross-property analytics, tagging, and SSO.' },
          { i: ShieldCheck, t: 'Security-first deployments', d: 'Dedicated infrastructure, BYO cloud, on-premise, or fully air-gapped via container distribution.' },
          { i: Server, t: 'Hosted MCP at scale', d: 'Per-tenant MCP servers with custom domains, custom rate limits, and SLA-backed uptime.' },
          { i: FileCheck, t: 'Procurement reporting', d: 'White-labeled AgentCert PDFs, custom scoring weights, and CSV/Splunk/Datadog audit exports.' },
          { i: Users, t: 'SSO + SAML + SCIM', d: 'Okta, Azure AD, Google Workspace, JumpCloud. SCIM 2.0 user provisioning.' },
          { i: Award, t: 'Compliance package', d: 'SOC 2 Type II report, GDPR DPA, HIPAA BAA, security questionnaire fast-track.' }
        ].map(c => (
          <div key={c.t} className="card">
            <c.i className="w-6 h-6 text-brand-400 mb-3"/>
            <h3 className="font-semibold mb-1">{c.t}</h3>
            <p className="text-sm text-ink-400">{c.d}</p>
          </div>
        ))}
      </div>

      <div className="card mb-10">
        <h2 className="text-xl font-bold mb-3">Reference deployment shapes</h2>
        <div className="grid md:grid-cols-3 gap-4 text-sm">
          <div>
            <div className="text-brand-400 font-semibold mb-1">Cloud</div>
            <p className="text-ink-400">Fully managed in our SOC 2 environment. Fastest time-to-value. Default for most enterprise customers.</p>
          </div>
          <div>
            <div className="text-brand-400 font-semibold mb-1">Bring-your-own cloud</div>
            <p className="text-ink-400">Run AgentGateway in your AWS / GCP / Azure account. We push signed container updates; data never leaves your perimeter.</p>
          </div>
          <div>
            <div className="text-brand-400 font-semibold mb-1">On-premise</div>
            <p className="text-ink-400">Air-gapped Helm chart for regulated industries. Full audit-log export to your SIEM. Includes dedicated support engineer.</p>
          </div>
        </div>
      </div>

      <div className="card text-center">
        <h2 className="text-2xl font-bold mb-2">Let&apos;s scope a pilot.</h2>
        <p className="text-ink-400 mb-5">Most enterprise pilots take 4-6 weeks: scan, audit, deploy hosted MCP, integrate AgentAuth, ship a signed AgentCert.</p>
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <Link href="/contact" className="btn btn-primary">Talk to sales <ArrowRight className="w-4 h-4 ml-2"/></Link>
          <Link href="/security" className="btn btn-ghost">Security overview</Link>
        </div>
      </div>
    </div>
  );
}
