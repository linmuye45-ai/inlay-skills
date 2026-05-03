'use client';
import { useState } from 'react';
import { Send, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [done, setDone] = useState(false);
  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      <div className="text-center mb-8">
        <div className="text-xs font-semibold tracking-wider text-brand-400 uppercase mb-3">Contact</div>
        <h1 className="text-4xl font-bold mb-3">Let&apos;s talk.</h1>
        <p className="text-ink-400">Sales, security, partnerships, or just nerding out about MCP — we read every message.</p>
      </div>

      {done ? (
        <div className="card text-center">
          <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-3"/>
          <h2 className="text-2xl font-bold mb-2">Got it.</h2>
          <p className="text-ink-400">We&apos;ll respond within one business day. Thanks!</p>
        </div>
      ) : (
        <form onSubmit={e => { e.preventDefault(); setDone(true); }} className="card space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-ink-400 block mb-1">Name</label>
              <input required className="w-full bg-black/30 border border-white/10 rounded px-3 py-2 focus:outline-none focus:border-brand-400"/>
            </div>
            <div>
              <label className="text-xs text-ink-400 block mb-1">Email</label>
              <input required type="email" className="w-full bg-black/30 border border-white/10 rounded px-3 py-2 focus:outline-none focus:border-brand-400"/>
            </div>
          </div>
          <div>
            <label className="text-xs text-ink-400 block mb-1">Company</label>
            <input className="w-full bg-black/30 border border-white/10 rounded px-3 py-2 focus:outline-none focus:border-brand-400"/>
          </div>
          <div>
            <label className="text-xs text-ink-400 block mb-1">Topic</label>
            <select className="w-full bg-black/30 border border-white/10 rounded px-3 py-2 focus:outline-none focus:border-brand-400">
              <option>Sales · Pro / Business</option>
              <option>Sales · Enterprise</option>
              <option>Partnership</option>
              <option>Security</option>
              <option>Press</option>
              <option>Careers</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <label className="text-xs text-ink-400 block mb-1">Message</label>
            <textarea required rows={6} className="w-full bg-black/30 border border-white/10 rounded px-3 py-2 focus:outline-none focus:border-brand-400"/>
          </div>
          <button className="btn btn-primary w-full">Send <Send className="w-4 h-4 ml-2"/></button>
        </form>
      )}
    </div>
  );
}
