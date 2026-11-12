import React from 'react';
import { cn } from '@/lib/utils';

export interface SectionHeadingProps
  extends React.HTMLAttributes<HTMLDivElement> {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center' | 'right';
  size?: 'sm' | 'md' | 'lg';
  as?: 'h1' | 'h2' | 'h3';
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  size = 'md',
  as: Component = 'h2',
  className,
  ...props
}: SectionHeadingProps) {
  const alignments = {
    left: 'text-left items-start',
    center: 'text-center items-center mx-auto',
    right: 'text-right items-end ml-auto',
  };

  const titleSizes = {
    sm: 'text-xl sm:text-2xl font-serif font-bold',
    md: 'text-2xl sm:text-4xl font-serif font-bold',
    lg: 'text-3xl sm:text-5xl lg:text-6xl font-serif font-extrabold',
  };

  const maxContentWidths = {
    left: 'max-w-2xl',
    center: 'max-w-3xl',
    right: 'max-w-2xl',
  };

  return (
    <div
      className={cn(
        'flex flex-col space-y-2',
        alignments[align],
        maxContentWidths[align],
        className
      )}
      {...props}
    >
      {eyebrow && (
        <span className="font-serif text-xs font-semibold tracking-brand text-primary uppercase">
          {eyebrow}
        </span>
      )}
      <Component
        className={cn(
          'tracking-tight text-foreground text-balance',
          titleSizes[size]
        )}
      >
        {title}
      </Component>
      {description && (
        <p className="text-sm leading-relaxed text-muted-foreground sm:text-base text-pretty mt-2">
          {description}
        </p>
      )}
    </div>
  );
}

