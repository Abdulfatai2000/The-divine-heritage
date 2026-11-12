'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { getVisiblePublicNavLinks, SITE_CONFIG } from '@/lib/constants';
import { NavLink } from '@/components/ui/NavLink';
import { cn } from '@/lib/utils';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const navLinks = getVisiblePublicNavLinks();

  // Close mobile drawer when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  // Handle Escape key and body scroll lock
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };

    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/80 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Placement */}
        <Link href="/" className="group flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-sm p-1">
          <span className="font-serif text-lg font-bold tracking-widest text-foreground transition-colors group-hover:text-primary sm:text-xl uppercase">
            {SITE_CONFIG.name}
          </span>
          <span className="text-[10px] tracking-widest text-muted-foreground uppercase">
            {SITE_CONFIG.tagline}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main Navigation"
          className="hidden items-center space-x-6 md:flex lg:space-x-8"
        >
          {navLinks.map((link) => (
            <NavLink key={link.href} href={link.href}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Quick Actions & Mobile Menu Toggle */}
        <div className="flex items-center space-x-3 sm:space-x-4">
          <Link
            href="/cart"
            className="flex items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            aria-label="Shopping Cart (0 items)"
          >
            <span>Cart</span>
            <span
              className="flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground"
              aria-hidden="true"
            >
              0
            </span>
          </Link>

          <Link
            href="/admin/login"
            className="hidden text-xs text-muted-foreground transition-colors hover:text-foreground sm:inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm py-1 px-1.5"
          >
            Portal
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-md border border-border text-foreground md:hidden hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
          >
            {mobileMenuOpen ? (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation"
        className={cn(
          'fixed inset-x-0 top-20 bottom-0 z-50 bg-background/98 backdrop-blur-md md:hidden transition-all duration-300 ease-in-out flex flex-col',
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
        aria-hidden={!mobileMenuOpen}
      >
        <div className="container mx-auto flex flex-col px-6 py-8 overflow-y-auto space-y-6">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'font-serif text-lg tracking-wider uppercase transition-colors py-2 border-b border-border/40',
                  pathname === link.href ? 'text-primary font-bold' : 'text-foreground hover:text-primary'
                )}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="pt-4 border-t border-border flex flex-col space-y-3">
            <Link
              href="/admin/login"
              className="text-xs uppercase tracking-wider text-muted-foreground hover:text-foreground py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Executive Portal Login
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
