import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/constants';
import { Container } from '@/components/ui/Container';

const explore = [
  { href: '/about', label: 'About Mr Emmanuel' },
  { href: '/books', label: 'Books' },
  { href: '/store', label: 'Store' },
  { href: '/programmes', label: 'Programmes' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/writing', label: 'Writing' },
  { href: '/contact', label: 'Contact' },
] as const;

const legal = [
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
  { href: '/policies', label: 'Policies' },
  { href: '/admin/login', label: 'Admin' },
] as const;

export function Footer() {
  return (
    <footer className="grain relative overflow-hidden bg-ink font-sans text-ink-foreground">
      <div className="fine-rule" aria-hidden="true" />
      <Container size="wide" className="relative z-[2] pb-14 pt-20 md:pt-24">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-6">
            <p className="eyebrow">Books · Programmes · Writing</p>
            <p className="mt-7 font-serif text-5xl leading-[1.02] sm:text-6xl">
              The Divine
              <br />
              <span className="italic text-gold-soft">Heritage</span>
            </p>
            <p className="mt-7 max-w-md font-reading text-lg italic leading-relaxed text-ink-foreground/70">
              A home for Mr Emmanuel&apos;s books, ideas and creative work —
              gathered with care, and built to be returned to.
            </p>
          </div>

          <nav className="md:col-span-3" aria-label="Footer">
            <span className="eyebrow">Contents</span>
            <ul className="mt-7 divide-y divide-white/10 border-y border-white/10">
              {explore.map((n, i) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className="group flex min-h-[44px] items-center justify-between gap-4 py-2.5 text-sm text-ink-foreground/80 transition-colors duration-500 hover:text-gold-soft"
                  >
                    <span>
                      <span className="mr-3 font-sans text-[0.65rem] tracking-[0.2em] text-gold">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {n.label}
                    </span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 opacity-0 transition-all duration-500 group-hover:translate-x-0.5 group-hover:opacity-100"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <span className="eyebrow">Enquiries</span>
            <p className="mt-7 text-sm leading-relaxed text-ink-foreground/70">
              For speaking, partnership and programme enquiries, please use the
              contact page.
            </p>
            <Link
              href="/contact"
              className="btn btn-line mt-7 text-ink-foreground"
            >
              Get in touch
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
            </Link>
            <ul className="mt-10 flex flex-wrap gap-x-5 gap-y-2 text-xs uppercase tracking-[0.14em]">
              {legal.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className="text-ink-foreground/55 transition-colors duration-500 hover:text-gold-soft"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/10 pt-7 text-xs text-ink-foreground/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p className="font-reading italic">Ideas that outlive the moment.</p>
        </div>
      </Container>
    </footer>
  );
}
