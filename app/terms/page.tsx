import { BRAND } from '@/lib/brand';

export const metadata = { title: 'Terms · AgentGateway' };

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-14 text-sm text-ink-300 leading-relaxed">
      <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-2">Terms</div>
      <h1 className="text-4xl font-bold mb-3">Terms of service</h1>
      <p className="text-ink-400 mb-8">
        Last updated 2026-05-06. Standard SaaS terms for {BRAND.name}. Enterprise customers operate under a
        signed Master Services Agreement that supersedes this document.
      </p>

      {[
        ['1. Service', 'AgentGateway provides a hosted control plane for AI agent traffic, including scanning, hosted MCP, OAuth, audit, and payments. The service is delivered as described on this site and your order form.'],
        ['2. Account', 'You are responsible for maintaining the confidentiality of your account credentials and for all activity under your account. Notify us immediately at security@agentgateway.io of unauthorized use.'],
        ['3. Acceptable use', 'No reverse-engineering of the platform, no use to enable abusive scraping or attacks against third parties, no use that violates applicable law or sanctions. We will suspend service for confirmed abuse with notice.'],
        ['4. Data ownership', 'You retain all rights to data you upload or route through the service. You grant AgentGateway a limited license to process that data solely to deliver the service.'],
        ['5. Confidentiality', 'Each party will treat the other party\'s confidential information with the same care it uses for its own confidential information, and at minimum a reasonable standard of care.'],
        ['6. Fees', 'Fees are as listed on /pricing or your order form. Usage-based fees are metered monthly and billed in arrears. Late payments accrue interest at 1.5% per month or the maximum permitted by law.'],
        ['7. Term and termination', 'Month-to-month for self-serve plans. Annual for Business and Enterprise. Either party may terminate for material breach with 30 days written notice and an opportunity to cure.'],
        ['8. Service level', 'Production tiers (Business, Enterprise) carry a 99.9% monthly uptime SLO. Service credits per the order form. Free Scan and Developer tiers are best-effort.'],
        ['9. Warranties', 'We warrant the service will materially conform to the documentation. Otherwise the service is provided "as is" to the maximum extent permitted by law.'],
        ['10. Liability', 'Each party\'s aggregate liability is limited to the fees paid by the customer in the 12 months preceding the claim, except for breaches of confidentiality, indemnification, or willful misconduct.'],
        ['11. Indemnification', 'AgentGateway will defend customers against third-party IP infringement claims based on the service. Customer will defend AgentGateway against claims arising from customer data or misuse.'],
        ['12. Governing law', 'Delaware, USA, exclusive jurisdiction in Wilmington unless otherwise required by local law for European or APAC customers.'],
        ['13. Changes', 'We will email account admins at least 30 days before any material change to these terms.']
      ].map(([t, body]) => (
        <section key={t} className="mb-6">
          <h2 className="text-lg font-bold text-white mb-2">{t}</h2>
          <p>{body}</p>
        </section>
      ))}

      <p className="text-ink-400 mt-10">
        Questions: <a className="underline" href={`mailto:${BRAND.email}`}>{BRAND.email}</a>.
      </p>
    </div>
  );
}
