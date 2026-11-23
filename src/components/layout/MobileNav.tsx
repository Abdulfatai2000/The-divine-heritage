'use client';

import React from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
  links: readonly { readonly href: string; readonly label: string }[];
}

export function MobileNav({ isOpen, onClose, pathname, links }: MobileNavProps) {
  if (!isOpen) return null;

  return (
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
          className="flex h-11 w-11 items-center justify-center rounded text-ink-foreground hover:text-gold transition-colors"
          aria-label="Close menu"
          onClick={onClose}
        >
          <X className="h-5 w-5" strokeWidth={1.5} />
        </button>
      </div>

      <nav className="mt-10 flex flex-col gap-5" aria-label="Mobile Navigation Links">
        <Link
          href="/"
          onClick={onClose}
          className={cn(
            'font-serif text-2xl sm:text-3xl transition-colors hover:text-gold py-1 min-h-[44px] flex items-center',
            pathname === '/' ? 'text-gold italic' : 'text-ink-foreground'
          )}
        >
          Home
        </Link>
        {links.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onClose}
            className={cn(
              'font-serif text-2xl sm:text-3xl transition-colors hover:text-gold py-1 min-h-[44px] flex items-center',
              pathname.startsWith(item.href)
                ? 'text-gold italic'
                : 'text-ink-foreground'
            )}
          >
            {item.label}
          </Link>
        ))}
        <Link
          href="/cart"
          onClick={onClose}
          className={cn(
            'font-serif text-2xl sm:text-3xl transition-colors hover:text-gold flex items-center justify-between py-1 min-h-[44px]',
            pathname === '/cart' ? 'text-gold italic' : 'text-ink-foreground'
          )}
        >
          <span>Cart</span>
          <span className="text-xs font-sans font-semibold text-gold uppercase tracking-wider">Selection</span>
        </Link>
      </nav>

      <div className="mt-auto border-t border-border/20 pt-6 text-xs text-ink-foreground/60 font-sans">
        <p className="font-serif text-lg text-ink-foreground">The Divine Heritage</p>
        <p className="mt-1">Mr Emmanuel &bull; Books, Creative Projects & Ideas</p>
      </div>
    </div>
  );
}
