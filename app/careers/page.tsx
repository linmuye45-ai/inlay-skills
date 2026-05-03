import Link from 'next/link';
import { MapPin } from 'lucide-react';

const ROLES = [
  { title: 'Founding Engineer · MCP Protocol', loc: 'SF / Remote', team: 'Engineering', salary: '$220-320k + 0.4-1.2%' },
  { title: 'Founding Engineer · PayMCP & Settlement', loc: 'Remote (Americas)', team: 'Engineering', salary: '$200-300k + 0.3-1.0%' },
  { title: 'Senior Applied Researcher · Agent Behaviour', loc: 'Toronto / Remote', team: 'Research', salary: '$240-340k + 0.2-0.8%' },
  { title: 'Founding GTM · Procurement & Enterprise', loc: 'NYC / SF', team: 'Sales', salary: '$160-220k base + 1.5x OTE' },
  { title: 'Senior Designer · Brand & Product', loc: 'Remote (EU)', team: 'Design', salary: '$140-200k + 0.1-0.3%' },
  { title: 'Developer Relations · Open Source', loc: 'Remote (anywhere)', team: 'DevRel', salary: '$140-200k + 0.1-0.3%' }
];

export default function CareersPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="text-center mb-10">
        <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-3">Careers</div>
        <h1 className="text-4xl md:text-5xl font-bold mb-3">Build the rails for a billion AI agents.</h1>
        <p className="text-ink-400 max-w-2xl mx-auto">We are hiring 6 founding-track roles. Generous equity, candid culture, and the chance to shape a category before it has a name.</p>
      </div>
      <div className="space-y-3">
        {ROLES.map(r => (
          <Link key={r.title} href="/contact" className="card flex flex-col md:flex-row md:items-center md:justify-between gap-3 hover:border-brand-400/40">
            <div>
              <div className="text-xs text-brand-400 font-semibold mb-0.5">{r.team}</div>
              <h3 className="text-lg font-semibold">{r.title}</h3>
              <div className="text-sm text-ink-400 flex items-center gap-1 mt-1"><MapPin className="w-3 h-3"/> {r.loc}</div>
            </div>
            <div className="text-right">
              <div className="font-mono text-sm text-ink-300">{r.salary}</div>
              <div className="text-xs text-brand-400 mt-1">Apply →</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
