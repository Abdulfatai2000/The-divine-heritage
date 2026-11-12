import Link from 'next/link';
import { SITE_CONFIG, getVisiblePublicNavLinks } from '@/lib/constants';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const navLinks = getVisiblePublicNavLinks();

  return (
    <footer className="mt-auto border-t border-border bg-card">
      <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="space-y-4 md:col-span-2">
            <Link href="/" className="inline-block">
              <span className="font-serif text-lg font-bold tracking-widest text-foreground uppercase">
                {SITE_CONFIG.name}
              </span>
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              {SITE_CONFIG.description}
            </p>
            <p className="text-xs text-muted-foreground">
              Official platform of {SITE_CONFIG.author}
            </p>
          </div>

          <div>
            <h4 className="font-serif text-xs font-semibold tracking-wider text-foreground uppercase">
              Navigation
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xs font-semibold tracking-wider text-foreground uppercase">
              Legal & Policy
            </h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link
                  href="/policies#terms"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/policies#privacy"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/policies#shipping"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Shipping & Digital Delivery
                </Link>
              </li>
              <li>
                <Link
                  href="/policies#returns"
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  Return Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-border/60 pt-6 text-center text-xs text-muted-foreground">
          <p>
            &copy; {currentYear} {SITE_CONFIG.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
