'use client';

import React, { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface KineticTextProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export function KineticText({
  children,
  className,
  delayMs = 0,
}: KineticTextProps) {
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsRevealed(true);
    }, delayMs);
    return () => clearTimeout(timer);
  }, [delayMs]);

  return (
    <span
      className={cn(
        'inline-block transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]',
        isRevealed
          ? 'opacity-100 translate-y-0 filter-none'
          : 'opacity-0 translate-y-4 filter blur-[2px]',
        className
      )}
    >
      {children}
    </span>
  );
}

