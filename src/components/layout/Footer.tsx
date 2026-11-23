import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/constants';

const nav = [
  { href: '/about', label: 'About' },
  { href: '/books', label: 'Books' },
  { href: '/store', label: 'Store' },
  { href: '/programmes', label: 'Programmes' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/writing', label: 'Writing' },
  { href: '/contact', label: 'Contact' },
] as const;

export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-3">
        <div>
          <p className="font-serif text-3xl">
            The Divine <span className="italic text-gold">Heritage</span>
          </p>
          <p className="mt-4 max-w-xs text-sm text-ink-foreground/70 leading-relaxed">
            The home of Mr Emmanuel&apos;s work — books, creative projects and ideas built to last.
          </p>
        </div>
        <div className="flex flex-col gap-3 text-sm">
          <span className="eyebrow">Explore</span>
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="text-ink-foreground/80 hover:text-gold transition-colors"
            >
              {n.label}
            </Link>
          ))}
        </div>
        <div className="text-sm text-ink-foreground/70">
          <span className="eyebrow">Contact</span>
          <p className="mt-3">office@thedivineheritage.com</p>
          <p>Lagos, Nigeria</p>
          <div className="mt-4 flex gap-4 text-xs">
            <Link href="/privacy" className="hover:text-gold transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-gold transition-colors">
              Terms
            </Link>
            <Link href="/policies" className="hover:text-gold transition-colors">
              Policies
            </Link>
            <Link href="/admin/login" className="hover:text-gold transition-colors">
              Admin
            </Link>
          </div>
          <p className="mt-6 text-xs text-ink-foreground/50">
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
