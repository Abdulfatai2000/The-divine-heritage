'use client';

import React, { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ThemeToggle({ className }: { className?: string }) {
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'));
    setMounted(true);
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('tdh-theme', next ? 'dark' : 'light');
    } catch {
      /* storage unavailable — theme still applies for this visit */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={dark}
      className={cn(
        'inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-card/70 text-foreground shadow-subtle backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-gold hover:text-brass cursor-pointer',
        className
      )}
    >
      {mounted && dark ? (
        <Sun className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
      ) : (
        <Moon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
      )}
    </button>
  );
}
