import Link from 'next/link';
import { PUBLIC_NAV_LINKS, SITE_CONFIG } from '@/lib/constants';

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="group flex flex-col">
          <span className="font-serif text-lg font-bold tracking-widest text-foreground transition-colors group-hover:text-primary sm:text-xl uppercase">
            {SITE_CONFIG.name}
          </span>
          <span className="text-[10px] tracking-widest text-muted-foreground uppercase">
            {SITE_CONFIG.tagline}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center space-x-6 md:flex lg:space-x-8">
          {PUBLIC_NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs font-medium tracking-wider text-muted-foreground transition-colors hover:text-foreground uppercase"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Quick Actions */}
        <div className="flex items-center space-x-4">
          <Link
            href="/cart"
            className="flex items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
            aria-label="Shopping Cart"
          >
            <span>Cart</span>
            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">
              0
            </span>
          </Link>
          <Link
            href="/admin/login"
            className="hidden text-xs text-muted-foreground transition-colors hover:text-foreground sm:inline-block"
          >
            Portal
          </Link>
        </div>
      </div>
    </header>
  );
}
