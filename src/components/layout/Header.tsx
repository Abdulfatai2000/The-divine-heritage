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
          'sticky top-0 z-40 border-b bg-ink/90 text-ink-foreground backdrop-blur-xl transition-shadow duration-500',
          scrolled ? 'border-gold/40 shadow-glow' : 'border-white/10'
        )}
      >
        <div className="h-[3px] bg-gradient-to-r from-primary via-gold to-gold-soft" aria-hidden="true" />
        <Container size="wide" className="flex h-20 items-center justify-between gap-6">
          <Link href="/" className="group flex items-center gap-3.5" aria-label="The Divine Heritage — home">
            <span aria-hidden="true" className="clip-tag hidden h-11 w-11 items-center justify-center bg-gradient-to-br from-primary to-gold font-display text-sm font-bold tracking-[0.14em] text-white shadow-glow transition duration-300 group-hover:-translate-y-0.5 sm:flex">
              DH
            </span>
            <span className="leading-none">
              <span className="block font-sans text-[0.62rem] font-bold uppercase tracking-[0.4em] text-gold-soft">The</span>
              <span className="mt-1 block font-display text-[1.35rem] font-bold uppercase leading-none tracking-tight text-ink-foreground">
                Divine <span className="text-gradient">Heritage</span>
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
                className="card-link clip-tag relative inline-flex h-11 w-11 items-center justify-center border border-white/25 bg-white/5 text-ink-foreground transition duration-300 hover:border-gold hover:bg-gold/15 hover:text-gold-soft cursor-pointer"
              >
                <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
                {count > 0 && (
                  <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center bg-gradient-to-r from-gold to-gold-soft px-1 font-sans text-[0.68rem] font-bold text-ink">
                    {count}
                  </span>
                )}
              </Link>
            </MagneticButton>
            <button
              type="button"
              className="clip-tag inline-flex h-11 w-11 items-center justify-center border border-white/25 bg-white/5 text-ink-foreground lg:hidden hover:border-gold hover:text-gold-soft transition duration-300 cursor-pointer"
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
