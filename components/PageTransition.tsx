'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

/**
 * Smooth, GPU-accelerated page transitions without external libraries.
 * Strategy: when the pathname changes, we crossfade + slight upward translate the
 * <main> children. We key the wrapper by pathname so React remounts the subtree.
 */
export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [displayedKey, setDisplayedKey] = useState(pathname);
  const [phase, setPhase] = useState<'in' | 'out'>('in');
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (pathname === displayedKey) return;
    // Phase 1: fade out current
    setPhase('out');
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setDisplayedKey(pathname);
      setPhase('in');
      // Reset scroll to top for new pages.
      if (typeof window !== 'undefined') window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }, 180);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [pathname, displayedKey]);

  return (
    <div
      key={displayedKey}
      className={`page-transition ${phase === 'in' ? 'page-in' : 'page-out'}`}
      style={{ willChange: 'opacity, transform' }}
    >
      {children}
    </div>
  );
}
