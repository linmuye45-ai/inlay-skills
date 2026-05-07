'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, Search } from 'lucide-react';
import { useI18n } from '@/lib/i18n/I18nProvider';

export default function HeroScanInput() {
  const router = useRouter();
  const { t } = useI18n();
  const [url, setUrl] = useState('');
  const [busy, setBusy] = useState(false);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!url.trim()) return;
    setBusy(true);
    // Hand off to the scan page with prefilled URL.
    const target = `/scan?url=${encodeURIComponent(url.trim())}`;
    router.push(target);
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto max-w-xl flex items-stretch gap-2 bg-ink-900/70 border border-white/10 rounded-xl p-1.5 shadow-2xl"
    >
      <div className="flex items-center gap-2 px-3 text-ink-500">
        <Search className="w-4 h-4" />
      </div>
      <input
        value={url}
        onChange={e => setUrl(e.target.value)}
        type="url"
        required
        placeholder={t('hero.scan.placeholder')}
        className="flex-1 bg-transparent text-sm text-white placeholder:text-ink-500 focus:outline-none py-2"
      />
      <button
        type="submit"
        disabled={busy}
        className="btn btn-primary text-sm px-4"
      >
        {busy ? '…' : t('hero.scan.button')} <ArrowRight className="w-4 h-4 ml-1.5" />
      </button>
    </form>
  );
}
