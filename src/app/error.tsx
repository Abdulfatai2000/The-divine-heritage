'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function RootError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error securely for diagnostics
    console.error('Unhandled Root Error:', error);

    // Auto-recover from transient Webpack chunk loading mismatches
    const isChunkError =
      error.name === 'ChunkLoadError' ||
      error.message?.includes('ChunkLoadError') ||
      error.message?.includes('Loading chunk');

    if (isChunkError && typeof window !== 'undefined') {
      const storageKey = `chunk_reload_${window.location.pathname}`;
      const lastReload = sessionStorage.getItem(storageKey);
      const now = Date.now();
      // Prevent reload loops (max once per 10 seconds per path)
      if (!lastReload || now - parseInt(lastReload, 10) > 10000) {
        sessionStorage.setItem(storageKey, String(now));
        window.location.reload();
      }
    }
  }, [error]);

  return (
    <section className="aurora grid-overlay relative flex min-h-[72vh] items-center overflow-hidden text-ink-foreground">
      <div className="rise relative z-[2] mx-auto w-full max-w-3xl px-6 py-24 text-center">
        <div aria-hidden="true" className="rounded-full mx-auto flex h-16 w-16 items-center justify-center bg-gradient-to-br from-primary to-gold font-display text-xl font-bold tracking-[0.18em] text-white shadow-glow">
          DH
        </div>
        <p className="eyebrow mt-10">Something interrupted us</p>
        <h1 className="mt-6 font-display text-h1 font-bold uppercase">
          A page failed to <span className="text-gradient">open</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-foreground/80">
          Please try again. If it keeps happening, return home and find your
          way from there.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button type="button" onClick={() => reset()} className="btn btn-gold">
            Try again
          </button>
          <Link href="/" className="btn btn-line text-ink-foreground">
            Return home
          </Link>
        </div>
      </div>
    </section>
  );
}
