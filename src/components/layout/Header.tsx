'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, ShoppingBag } from 'lucide-react';
import { useCart } from '@/lib/cart';
import { cn } from '@/lib/utils';
import { MobileNav } from './MobileNav';

const NAV_LINKS = [
  { href: '/about', label: 'About' },
  { href: '/books', label: 'Books' },
  { href: '/store', label: 'Store' },
  { href: '/programmes', label: 'Programmes' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/writing', label: 'Writing' },
  { href: '/contact', label: 'Contact' },
] as const;

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { count } = useCart();

  useEffect(() => setMobileMenuOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-40 border-b bg-background transition-shadow',
          scrolled ? 'border-border shadow-[0_8px_24px_-16px_rgba(13,19,31,0.35)]' : 'border-transparent'
        )}
      >
        <div className="h-[3px] bg-gold" aria-hidden="true" />
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-6">
          <Link href="/" className="font-serif text-[1.65rem] leading-none tracking-wide text-primary">
            The Divine <span className="brass italic">Heritage</span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main Navigation">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn('nav-link', active ? 'text-primary' : 'text-muted-foreground hover:text-primary')}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/cart"
              aria-label={`Cart, ${count} items`}
              className="card-link relative inline-flex h-11 w-11 items-center justify-center border border-border text-primary transition-colors hover:border-primary"
            >
              <ShoppingBag className="h-[1.15rem] w-[1.15rem]" />
              {count > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-bold text-accent-foreground">
                  {count}
                </span>
              )}
            </Link>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center border border-border text-primary lg:hidden"
              aria-label="Open mobile menu"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileNav isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} pathname={pathname} links={NAV_LINKS} />
    </>
  );
}
