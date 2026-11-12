import React from 'react';
import { cn } from '@/lib/utils';

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: 'narrow' | 'default' | 'wide' | 'full';
}

export function Container({
  className,
  size = 'default',
  children,
  ...props
}: ContainerProps) {
  const sizes = {
    narrow: 'max-w-3xl', // 768px (prose & focused forms)
    default: 'max-w-5xl', // 1024px (standard reading / grids)
    wide: 'max-w-7xl', // 1280px (full-bleed marketing sections)
    full: 'max-w-[90rem]', // 1440px (maximal containment)
  };

  return (
    <div
      className={cn('mx-auto w-full px-4 sm:px-6 lg:px-8', sizes[size], className)}
      {...props}
    >
      {children}
    </div>
  );
}

