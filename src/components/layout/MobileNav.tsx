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
      className="grain fixed inset-0 z-50 flex flex-col overflow-y-auto bg-ink px-7 py-7 text-ink-foreground animate-in fade-in duration-700 sm:px-10"
    >
      <div className="relative z-[2] flex items-center justify-between border-b border-ink-foreground/15 pb-6">
        <span className="flex items-center gap-4">
          <span
            aria-hidden="true"
            className="flex h-11 w-11 items-center justify-center border border-gold/70 font-serif text-lg italic text-gold-soft"
          >
            DH
          </span>
          <span className="font-serif text-2xl">
            The Divine <em className="font-normal italic text-gold-soft">Heritage</em>
          </span>
        </span>
        <button
          type="button"
          className="flex h-11 w-11 shrink-0 items-center justify-center border border-ink-foreground/25 transition-colors duration-500 hover:border-gold hover:text-gold-soft"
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
                    'grid min-h-[64px] grid-cols-[2.75rem_1fr] items-center gap-2 py-3 transition-colors duration-500 hover:text-gold-soft',
                    isActive ? 'text-gold-soft' : 'text-ink-foreground'
                  )}
                >
                  <span className="font-serif text-base italic text-gold">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className={cn('font-serif text-3xl', isActive && 'italic')}>
                    {item.label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ol>
      </nav>

      <p className="relative z-[2] mt-auto pt-10 font-reading italic text-ink-foreground/60">
        Mr Emmanuel · Books, programmes &amp; writing
      </p>
    </div>
  );
}
