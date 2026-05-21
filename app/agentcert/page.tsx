import Link from 'next/link';
import { Award, FileCheck, Building2, Shield, CheckCircle2, ArrowRight } from 'lucide-react';
import { BRAND } from '@/lib/brand';

export default function AgentCertPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="text-center mb-12">
        <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-3">AgentCert</div>
        <h1 className="text-3xl md:text-5xl font-bold mb-4">A signed Agent Readiness certificate for procurement and security review.</h1>
        <p className="text-ink-400 max-w-2xl mx-auto">A versioned PDF that maps your site&apos;s agent-readiness against the public AGS standard. Designed for vendor security questionnaires, RFPs, and internal compliance.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-10">
        <div className="card">
          <FileCheck className="w-7 h-7 text-brand-400 mb-3"/>
          <h2 className="text-xl font-bold mb-3">What&apos;s in a certificate</h2>
          <ul className="text-sm text-ink-300 space-y-2">
            <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"/>Score, grade, and per-dimension breakdown</li>
            <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"/>Evidence for every signal (URL probed, response excerpt)</li>
            <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"/>Standard version (e.g. <span className="font-mono text-brand-400">{BRAND.standardVersion}</span>) and methodology link</li>
            <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"/>Owner-verification status (DNS TXT or .well-known)</li>
            <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"/>Validity window (90 days, then re-issued automatically)</li>
            <li className="flex gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"/>Ed25519 signature plus a public verification URL</li>
          </ul>
        </div>
        <div className="card">
          <Shield className="w-7 h-7 text-brand-400 mb-3"/>
          <h2 className="text-xl font-bold mb-3">Who uses it</h2>
          <ul className="text-sm text-ink-300 space-y-2">
            <li>• <b>Procurement teams</b> attach it to vendor evaluations.</li>
            <li>• <b>Security reviewers</b> use it to short-circuit the AI section of vendor questionnaires.</li>
            <li>• <b>Sales engineers</b> include it in RFP responses.</li>
            <li>• <b>Partners</b> verify before listing you in agent marketplaces.</li>
          </ul>
        </div>
      </div>

      <div className="card mb-10">
        <h2 className="text-xl font-bold mb-3">Sample certificate header</h2>
        <pre className="bg-black/40 rounded p-4 text-xs font-mono overflow-auto leading-relaxed text-ink-200"><code>{`AGENT READINESS CERTIFICATE
─────────────────────────────────
Subject       acme.com  (verified)
Score         87 / 100
Grade         A
Standard      ${BRAND.standardVersion}
Issued        2026-05-03
Valid until   2026-08-01
Issuer        AgentGateway Inc.
Verify at     https://agentgateway.io/cert/c_8a3f...
Signature     ed25519:5b4f9c2e...`}</code></pre>
      </div>

      <div className="card text-center">
        <Award className="w-10 h-10 text-brand-400 mx-auto mb-3"/>
        <h2 className="text-2xl font-bold mb-2">Hand procurement a single PDF.</h2>
        <p className="text-ink-400 mb-5">AgentCert is included on Business and Enterprise plans, with white-label issuer branding available on Enterprise.</p>
        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <Link href="/enterprise" className="btn btn-primary">Talk to enterprise <ArrowRight className="w-4 h-4 ml-2"/></Link>
          <Link href="/pricing" className="btn btn-ghost">See pricing</Link>
        </div>
      </div>
    </div>
  );
}
