import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="grain relative flex min-h-[72vh] items-center overflow-hidden bg-ink text-ink-foreground">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/general/heritage-study-bg.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover opacity-20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-ink/75 via-ink/88 to-ink"
      />
      <div className="rise relative z-[2] mx-auto w-full max-w-3xl px-6 py-24 text-center">
        <div
          aria-hidden="true"
          className="mx-auto flex h-16 w-16 items-center justify-center border border-gold/70 font-serif text-2xl italic text-gold-soft"
        >
          DH
        </div>
        <p className="eyebrow mt-10">404 · Not in this volume</p>
        <h1 className="mt-6 font-serif text-h1">
          This page is not on{' '}
          <em className="font-normal italic text-gold-soft">the shelf</em>
        </h1>
        <p className="mx-auto mt-6 max-w-xl font-reading text-lg italic leading-relaxed text-ink-foreground/75">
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
