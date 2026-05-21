import { BRAND } from '@/lib/brand';

export const metadata = { title: 'Privacy · AgentGateway' };

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-14">
      <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-2">Privacy</div>
      <h1 className="text-4xl font-bold mb-3">Privacy policy</h1>
      <p className="text-ink-400 text-sm mb-8">Last updated 2026-05-06. Plain-English summary at the top, full terms below.</p>

      <div className="rounded-2xl border border-brand-400/30 bg-brand-400/[0.04] p-5 mb-10 text-sm text-ink-200 space-y-2">
        <div className="font-semibold text-white mb-1">In one paragraph</div>
        <p className="leading-relaxed">
          We collect the minimum data needed to run AgentGateway: the URLs you scan, your account profile,
          tenant configuration, and audit logs of agent traffic you route through us. We do not sell or share
          your data with advertisers. Your customer data inside MCP tool calls belongs to you; we process
          it only to deliver the service. EU customers can pin all processing to <code className="font-mono">eu-west-1</code>.
        </p>
      </div>

      <Section title="1. What we collect">
        <ul className="list-disc pl-5 space-y-1.5">
          <li><b>Public scan inputs.</b> The URL you submit, plus public response data we fetch from it.</li>
          <li><b>Account.</b> Email, name, organization, billing address (Stripe-tokenized — we never store card numbers).</li>
          <li><b>Tenant configuration.</b> Tools, scopes, approval policies, custom domains, integration credentials in a KMS-backed vault.</li>
          <li><b>Agent traffic metadata.</b> Tool call name, timestamps, latency, status, attributed agent identity, scopes used.</li>
          <li><b>Tool call payloads.</b> Required to execute the call; encrypted in transit and at rest.</li>
          <li><b>Audit log.</b> Append-only Merkle-chained per tenant; retained per your plan.</li>
        </ul>
      </Section>

      <Section title="2. What we do not do">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>We do not sell or rent personal data to third parties.</li>
          <li>We do not use customer tool-call payloads to train shared models.</li>
          <li>We do not share unaggregated customer data with anyone outside the subprocessors listed in our Trust Center.</li>
        </ul>
      </Section>

      <Section title="3. Data flow">
        <p>
          Inbound agent traffic terminates at our edge, is authenticated against AgentAuth, and is routed
          to your upstream services. Tool-call telemetry is written to your tenant store. Audit log copies
          can be exported to your SIEM. Marketing site analytics are aggregated and IP-truncated.
        </p>
      </Section>

      <Section title="4. Subprocessors">
        <p>The current subprocessor list and 30-day change notification policy live in our <a className="underline" href="/subprocessors">Subprocessors</a> page.</p>
      </Section>

      <Section title="5. Region and residency">
        <p>
          Default processing in <code className="font-mono">us-east-1</code>. Business and Enterprise plans can
          pin to <code className="font-mono">eu-west-1</code>. Air-gapped on-prem is on the Q3 2026 roadmap.
        </p>
      </Section>

      <Section title="6. Your rights">
        <p>
          GDPR/CCPA rights (access, deletion, correction, portability) honored within 30 days. Email{' '}
          <a className="underline" href={`mailto:${BRAND.email}`}>{BRAND.email}</a>.
        </p>
      </Section>

      <Section title="7. Retention">
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Account data: while your account exists, plus 30 days after closure.</li>
          <li>Audit log: 90 days on Business, configurable up to 7 years on Enterprise.</li>
          <li>Public scan results: indefinitely (used to compute the AgentRank Index aggregate).</li>
        </ul>
      </Section>

      <Section title="8. Contact">
        <p>Privacy questions: <a className="underline" href={`mailto:${BRAND.email}`}>{BRAND.email}</a>. Security: <a className="underline" href={`mailto:${BRAND.securityEmail}`}>{BRAND.securityEmail}</a>.</p>
      </Section>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-7 text-sm text-ink-300 leading-relaxed">
      <h2 className="text-lg font-bold text-white mb-2">{title}</h2>
      <div>{children}</div>
    </section>
  );
}
