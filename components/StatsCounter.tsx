'use client';
import { useEffect, useState, useRef } from 'react';

export default function StatsCounter({ value, suffix = '', label, color = 'text-brand-400' }: { value: number; suffix?: string; label: string; color?: string; }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const seen = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver(es => {
      es.forEach(e => {
        if (e.isIntersecting && !seen.current) {
          seen.current = true;
          let start = 0;
          const dur = 1400;
          const t0 = performance.now();
          const tick = (t: number) => {
            const p = Math.min(1, (t - t0) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            setN(Math.round(eased * value));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      });
    }, { threshold: 0.4 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="card text-center">
      <div className={`text-4xl md:text-5xl font-bold font-mono mb-2 ${color}`}>{n}{suffix}</div>
      <div className="text-xs text-ink-400 leading-snug">{label}</div>
    </div>
  );
}
