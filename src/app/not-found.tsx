import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="aurora grid-overlay relative flex min-h-[72vh] items-center overflow-hidden text-ink-foreground">
      <div className="rise relative z-[2] mx-auto w-full max-w-3xl px-6 py-24 text-center">
        <div
          aria-hidden="true"
          className="clip-tag mx-auto flex h-16 w-16 items-center justify-center bg-gradient-to-br from-primary to-gold font-display text-xl font-bold tracking-[0.18em] text-white shadow-glow"
        >
          DH
        </div>
        <p className="eyebrow mt-10">404 · Not in this volume</p>
        <h1 className="mt-6 font-display text-h1 font-bold uppercase">
          This page is not on{' '}
          <span className="text-gradient">the shelf</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink-foreground/80">
          The page you are looking for may have moved, or may not have been
          published yet.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn btn-gold">
            Return home
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
          </Link>
          <Link href="/books" className="btn btn-line text-ink-foreground">
            Browse the library
          </Link>
        </div>
      </div>
    </section>
  );
}
