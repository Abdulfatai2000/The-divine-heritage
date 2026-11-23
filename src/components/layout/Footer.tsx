import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/constants';

const explore = [
  { href: '/about', label: 'About' },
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

const linkCls = 'opacity-80 transition hover:text-gold hover:opacity-100';

export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="h-px bg-gold" aria-hidden="true" />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="font-serif text-4xl leading-tight">
            The Divine <span className="italic text-gold">Heritage</span>
          </p>
          <p className="mt-5 max-w-sm text-sm leading-relaxed opacity-70">
            The home of Mr Emmanuel&apos;s work: books, creative projects and ideas built to last.
          </p>
        </div>

        <div className="md:col-span-3">
          <span className="eyebrow">Explore</span>
          <ul className="mt-6 grid gap-3 text-sm">
            {explore.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className={linkCls}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <span className="eyebrow">Contact</span>
          <p className="mt-6 text-sm opacity-80">office@thedivineheritage.com</p>
          <p className="text-sm opacity-80">Lagos, Nigeria</p>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-xs">
            {legal.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className={linkCls}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-gold/20">
        <p className="mx-auto max-w-7xl px-6 py-6 text-xs opacity-50">
          &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
