import Link from 'next/link';
import { FileText, Download, Mail } from 'lucide-react';
import { BRAND } from '@/lib/brand';

export const metadata = { title: 'DPA · AgentGateway' };

export default function DpaPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-14 text-sm text-ink-300 leading-relaxed">
      <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-2">Data Processing Addendum</div>
      <h1 className="text-4xl font-bold mb-3">DPA</h1>
      <p className="text-ink-400 mb-8">
        Our Data Processing Addendum incorporates the EU Standard Contractual Clauses (2021/914) and is
        ready to sign as part of any Business or Enterprise contract. The latest version is dated
        2026-04-01.
      </p>

      <div className="rounded-2xl border border-white/10 bg-ink-900/40 p-5 mb-8 flex items-start gap-3">
        <FileText className="w-6 h-6 text-brand-400 shrink-0" />
        <div className="flex-1">
          <div className="font-semibold text-white mb-1">Pre-signed DPA — v2026.04</div>
          <p className="text-ink-400 mb-3">
            Includes SCCs (Module 2 + Module 3), UK IDTA, Swiss DPA addendum, and a defined
            subprocessor list.
          </p>
          <div className="flex flex-wrap gap-2">
            <Link href="/contact?topic=dpa" className="btn btn-primary text-xs">
              <Download className="w-3 h-3 mr-1.5" /> Request signed copy
            </Link>
            <Link href="/subprocessors" className="btn btn-ghost text-xs">
              View subprocessors
            </Link>
          </div>
        </div>
      </div>

      <Section title="Scope">
        AgentGateway acts as data processor for customer data routed through MCP, AgentAuth, and AgentPay.
        For marketing-site analytics and account administration, AgentGateway acts as data controller.
      </Section>
      <Section title="Categories of data subjects">
        Customer end-users whose actions are delegated to agents; customer staff administering the
        service; agent identities (machine principals).
      </Section>
      <Section title="Categories of personal data">
        Identifiers, authentication metadata, scoped delegation tokens, audit log entries, transaction
        receipts. We do not process special-category data unless explicitly contracted under a BAA-equivalent
        arrangement (not currently offered).
      </Section>
      <Section title="Sub-processors">
        Listed in the <Link href="/subprocessors" className="underline text-ink-200">Subprocessors</Link> page.
        30-day prior notice for additions or replacements.
      </Section>
      <Section title="Security measures">
        Tenant isolation, KMS-backed secret vault, append-only Merkle-chained audit log, TLS 1.3 in
        transit, AES-256 at rest, role-based access control, third-party pen testing annually plus after
        major releases. Full posture in <Link href="/trust" className="underline text-ink-200">Trust Center</Link>.
      </Section>
      <Section title="International transfers">
        EU/UK/CH transfers governed by SCCs/IDTA/Swiss addendum. EU customers can pin processing to
        eu-west-1.
      </Section>
      <Section title="Audit rights">
        Once per 12-month period during business hours, with 30 days notice, subject to confidentiality.
        Third-party audit reports (SOC 2 once issued) satisfy this obligation.
      </Section>

      <div className="text-center mt-10">
        <Mail className="w-6 h-6 text-brand-400 mx-auto mb-2" />
        <p>
          DPA & legal: <a className="underline" href={`mailto:${BRAND.email}`}>{BRAND.email}</a>
        </p>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-6">
      <h2 className="text-lg font-bold text-white mb-2">{title}</h2>
      <p>{children}</p>
    </section>
  );
}
