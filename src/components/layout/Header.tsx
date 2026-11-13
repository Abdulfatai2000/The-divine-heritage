'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useCart } from '@/lib/cart';
import { cn } from '@/lib/utils';

const NAV_LINKS = [
  { href: '/about', label: 'About' },
  { href: '/books', label: 'Books' },
  { href: '/store', label: 'Store' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/writing', label: 'Writing' },
  { href: '/contact', label: 'Contact' },
] as const;

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { count } = useCart();

  // Close mobile drawer on route transition
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
          {/* Brand Logo */}
          <Link
            href="/"
            className="font-serif text-2xl tracking-wide text-primary transition-opacity hover:opacity-90"
          >
            The Divine <span className="text-gold italic">Heritage</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-10 md:flex" aria-label="Main Navigation">
            {NAV_LINKS.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== '/' && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'text-sm tracking-wide transition-colors',
                    isActive
                      ? 'font-semibold text-primary'
                      : 'text-muted-foreground hover:text-primary'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Header Actions: Cart & Mobile Toggle */}
          <div className="flex items-center gap-5">
            <Link
              href="/cart"
              aria-label={`Cart, ${count} items`}
              className="relative text-primary transition-transform hover:scale-105"
            >
              <ShoppingBag className="h-5 w-5" />
              {count > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[10px] font-bold text-accent-foreground">
                  {count}
                </span>
              )}
            </Link>

            <button
              type="button"
              className="p-1 text-primary md:hidden"
              aria-label="Open mobile menu"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Navigation Drawer (Lovable ink aesthetic) */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 flex flex-col bg-ink px-8 py-8 text-ink-foreground animate-in fade-in duration-200"
        >
          <div className="flex items-center justify-between border-b border-border/20 pb-4">
            <span className="font-serif text-2xl tracking-wide text-ink-foreground">
              The Divine <span className="text-gold italic">Heritage</span>
            </span>
            <button
              type="button"
              className="p-2 text-ink-foreground hover:text-gold"
              aria-label="Close menu"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <nav className="mt-12 flex flex-col gap-6" aria-label="Mobile Menu Links">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                'font-serif text-3xl sm:text-4xl transition-colors hover:text-gold',
                pathname === '/' ? 'text-gold italic' : 'text-ink-foreground'
              )}
            >
              Home
            </Link>
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  'font-serif text-3xl sm:text-4xl transition-colors hover:text-gold',
                  pathname.startsWith(item.href)
                    ? 'text-gold italic'
                    : 'text-ink-foreground'
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto border-t border-border/20 pt-6 text-xs text-ink-foreground/60">
            <p className="font-serif text-lg text-ink-foreground">The Divine Heritage</p>
            <p className="mt-1">Mr Emmanuel &bull; Books, Creative Projects & Ideas</p>
          </div>
        </div>
      )}
    </>
  );
}
