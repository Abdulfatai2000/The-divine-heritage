import React from 'react';
import { cn } from '@/lib/utils';
import { Tilt3D } from '@/components/motion/Tilt3D';

export interface BookCoverProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function BookCover({ src, alt, className = '', priority = false }: BookCoverProps) {
  return (
    <Tilt3D maxTilt={6} scale={1.03} className={cn('book-cover overflow-hidden bg-muted shadow-[var(--shadow-book)]', className)}>
      <img src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} className="h-full w-full object-cover" />
    </Tilt3D>
  );
}
