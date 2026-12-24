'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Menu, ShoppingBag } from 'lucide-react';
import { useCart } from '@/lib/cart';
import { cn } from '@/lib/utils';
import { MobileNav } from './MobileNav';
import { ThemeToggle } from './ThemeToggle';

const NAV_LINKS = [
  { href: '/about', label: 'About' },
  { href: '/books', label: 'Books' },
  { href: '/store', label: 'Store' },
  { href: '/programmes', label: 'Programmes' },
  { href: '/writing', label: 'Writing' },
  { href: '/contact', label: 'Contact' },
] as const;

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const pathname = usePathname();
  const { count } = useCart();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Scroll progress */}
      <div aria-hidden="true" className="fixed inset-x-0 top-0 z-50 h-1 bg-transparent">
        <div
          className="h-full rounded-r-full bg-gradient-to-r from-primary via-gold to-gold-soft transition-[width] duration-150 ease-out"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      <header className="sticky top-3 z-40 px-3 sm:px-5">
        <div
          className={cn(
            'mx-auto flex h-[68px] max-w-[90rem] items-center justify-between gap-4 rounded-full border px-4 backdrop-blur-xl transition-shadow duration-500 sm:px-6',
            scrolled
              ? 'border-gold/40 bg-card/90 shadow-card'
              : 'border-border/70 bg-card/75 shadow-subtle'
          )}
        >
          <Link href="/" className="group flex items-center gap-3" aria-label="The Divine Heritage — home">
            <span aria-hidden="true" className="medallion h-11 w-11 font-display text-sm tracking-[0.14em] transition duration-300 group-hover:-translate-y-0.5">
              DH
            </span>
            <span className="leading-none">
              <span className="block font-sans text-[0.6rem] font-bold uppercase tracking-[0.4em] text-brass">The</span>
              <span className="mt-1 block font-display text-[1.3rem] leading-none tracking-tight text-foreground">
                Divine <span className="text-gradient-dark">Heritage</span>
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 rounded-full border border-border/60 bg-secondary/50 p-1.5 lg:flex" aria-label="Main Navigation">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn('nav-link', active ? 'bg-ink text-ink-foreground shadow-subtle' : 'text-muted-foreground hover:text-foreground')}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <Link
              href="/cart"
              aria-label={`Cart, ${count} items`}
              className="card-link relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-card/70 text-foreground shadow-subtle transition duration-300 hover:-translate-y-0.5 hover:border-gold hover:text-brass cursor-pointer"
            >
              <ShoppingBag className="h-5 w-5" strokeWidth={1.6} />
              {count > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-gradient-to-r from-gold to-gold-soft px-1 font-sans text-[0.68rem] font-bold text-ink">
                  {count}
                </span>
              )}
            </Link>
            <Link href="/programmes" className="btn btn-gold hidden !min-h-[44px] !px-6 !py-3 md:inline-flex">
              Begin
              <ArrowRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            </Link>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-card/70 text-foreground shadow-subtle transition duration-300 hover:border-gold hover:text-brass lg:hidden cursor-pointer"
              aria-label="Open mobile menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="h-5 w-5" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      <MobileNav isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} pathname={pathname} links={NAV_LINKS} />
    </>
  );
}
