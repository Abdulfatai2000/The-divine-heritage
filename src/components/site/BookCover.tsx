'use client';

import React from 'react';
import { cn } from '@/lib/utils';
import { Tilt3D } from '@/components/motion/Tilt3D';

export interface BookCoverProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  floatIndex?: number;
}

const FLOAT_DURATIONS = ['5.2s', '6.4s', '5.8s', '6.9s', '5.5s', '6.2s'];
const FLOAT_DELAYS = ['0s', '1.2s', '2.5s', '0.8s', '1.8s', '2.7s'];

export function BookCover({
  src,
  alt,
  className = '',
  priority = false,
  floatIndex = 0,
}: BookCoverProps) {
  const duration = FLOAT_DURATIONS[floatIndex % FLOAT_DURATIONS.length];
  const delay = FLOAT_DELAYS[floatIndex % FLOAT_DELAYS.length];

  return (
    <div className="relative pt-1 pb-4 flex flex-col items-center">
      {/* Ambient Levitating Book Frame */}
      <div
        className="book-float-container w-full"
        style={{
          animationDuration: duration,
          animationDelay: delay,
        }}
      >
        <Tilt3D
          maxTilt={7}
          scale={1.04}
          className={cn(
            'book-cover overflow-hidden bg-muted shadow-[var(--shadow-book)]',
            className
          )}
        >
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            className="h-full w-full object-cover"
          />
        </Tilt3D>
      </div>

      {/* Synchronized Levitating Ground Shadow */}
      <div
        aria-hidden="true"
        className="book-float-shadow pointer-events-none -mt-2 h-3.5 w-[82%] rounded-full bg-black/40 dark:bg-black/70"
        style={{
          animationDuration: duration,
          animationDelay: delay,
        }}
      />
    </div>
  );
}
