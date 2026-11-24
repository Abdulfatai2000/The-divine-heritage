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
          'sticky top-0 z-40 border-b bg-background/90 backdrop-blur-md transition-shadow duration-200',
          scrolled ? 'border-border shadow-subtle' : 'border-transparent'
        )}
      >
        <div className="h-[3px] bg-gold" aria-hidden="true" />
        <Container size="wide" className="flex h-[4.5rem] items-center justify-between">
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
            <MagneticButton strength={0.3}>
              <Link
                href="/cart"
                aria-label={`Cart, ${count} items`}
                className="card-link relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-primary transition-colors hover:border-primary hover:bg-muted/30 cursor-pointer"
              >
                <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
                {count > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-xs font-bold text-white font-sans shadow-sm">
                    {count}
                  </span>
                )}
              </Link>
            </MagneticButton>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border text-primary lg:hidden hover:bg-muted/30 transition-colors cursor-pointer"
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
