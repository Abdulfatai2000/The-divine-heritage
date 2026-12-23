'use client';

import React, { useEffect } from 'react';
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
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const allLinks = [
    { href: '/', label: 'Home' },
    ...links,
    { href: '/cart', label: 'Your selection' },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="aurora grid-overlay fixed inset-0 z-50 flex flex-col overflow-y-auto px-7 py-7 text-ink-foreground sm:px-10"
    >
      <div className="relative z-[2] flex items-center justify-between border-b border-ink-foreground/15 pb-6">
        <span className="flex items-center gap-4">
          <span
            aria-hidden="true"
            className="clip-tag flex h-11 w-11 items-center justify-center bg-gradient-to-br from-primary to-gold font-display text-sm font-bold tracking-[0.14em] text-white shadow-glow"
          >
            DH
          </span>
          <span className="font-display text-xl font-bold uppercase tracking-tight">
            The Divine <span className="text-gradient">Heritage</span>
          </span>
        </span>
        <button
          type="button"
          className="clip-tag flex h-11 w-11 shrink-0 items-center justify-center border border-ink-foreground/25 bg-white/5 transition duration-300 hover:border-gold hover:text-gold-soft"
          aria-label="Close menu"
          onClick={onClose}
        >
          <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
        </button>
      </div>

      <nav className="relative z-[2] mt-4" aria-label="Menu">
        <ol>
          {allLinks.map((item, i) => {
            const isActive =
              item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
            return (
              <li key={item.href} className="border-b border-ink-foreground/12">
                <Link
                  href={item.href}
                  onClick={onClose}
                  aria-current={isActive ? 'page' : undefined}
                  className={cn(
                    'group grid min-h-[64px] grid-cols-[2.75rem_1fr] items-center gap-2 py-3 transition duration-300 hover:translate-x-2 hover:text-gold-soft',
                    isActive ? 'text-gold-soft' : 'text-ink-foreground'
                  )}
                >
                  <span className="font-display text-sm font-bold text-gold-soft">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="font-display text-3xl font-bold uppercase tracking-tight">
                    {item.label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </nav>

      <p className="relative z-[2] mt-auto pt-10 text-xs font-bold uppercase tracking-[0.22em] text-ink-foreground/60">
        Mr Emmanuel · Books, programmes &amp; writing
      </p>
    </div>
  );
}
