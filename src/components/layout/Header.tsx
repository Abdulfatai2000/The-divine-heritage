'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, ShoppingBag } from 'lucide-react';
import { useCart } from '@/lib/cart';
import { cn } from '@/lib/utils';
import { Container } from '@/components/ui/Container';
import { MobileNav } from './MobileNav';
import { MagneticButton } from '@/components/motion/MagneticButton';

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
  const pathname = usePathname();
  const { count } = useCart();

  // Close mobile drawer on route transition
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Track scroll for subtle header border/shadow
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
      <header
        className={cn(
          'sticky top-0 z-40 border-b bg-ink/95 text-ink-foreground backdrop-blur-md transition-shadow duration-700',
          scrolled ? 'border-gold/30 shadow-editorial' : 'border-white/10'
        )}
      >
        <div className="h-px bg-gradient-to-r from-transparent via-gold to-transparent" aria-hidden="true" />
        <Container size="wide" className="flex h-20 items-center justify-between gap-6">
          <Link href="/" className="group flex items-center gap-3.5" aria-label="The Divine Heritage — home">
            <span aria-hidden="true" className="hidden h-11 w-11 items-center justify-center border border-gold/60 font-serif text-sm tracking-[0.18em] text-gold-soft transition-colors duration-500 group-hover:bg-gold group-hover:text-ink sm:flex">
              DH
            </span>
            <span className="leading-none">
              <span className="block font-sans text-[0.62rem] font-semibold uppercase tracking-[0.34em] text-gold-soft">The</span>
              <span className="mt-1 block font-serif text-[1.45rem] leading-none tracking-wide text-ink-foreground">
                Divine <span className="italic text-gold-soft">Heritage</span>
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Main Navigation">
            {NAV_LINKS.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  className={cn('nav-link', active ? 'text-gold-soft' : 'text-ink-foreground/70 hover:text-ink-foreground')}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <MagneticButton strength={0.3}>
              <Link
                href="/cart"
                aria-label={`Cart, ${count} items`}
                className="card-link relative inline-flex h-11 w-11 items-center justify-center border border-white/20 text-ink-foreground transition-colors duration-500 hover:border-gold hover:text-gold-soft cursor-pointer"
              >
                <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
                {count > 0 && (
                  <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center bg-gold px-1 font-sans text-[0.68rem] font-bold text-ink">
                    {count}
                  </span>
                )}
              </Link>
            </MagneticButton>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center border border-white/20 text-ink-foreground lg:hidden hover:border-gold hover:text-gold-soft transition-colors duration-500 cursor-pointer"
              aria-label="Open mobile menu"
              onClick={() => setMobileMenuOpen(true)}
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </Container>
      </header>

      <MobileNav isOpen={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} pathname={pathname} links={NAV_LINKS} />
    </>
  );
}
