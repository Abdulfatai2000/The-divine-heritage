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
    sm: 'text-h3 font-display font-bold uppercase',
    md: 'text-h2 font-display font-bold uppercase',
    lg: 'text-h1 font-display font-bold uppercase',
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
        <span className="eyebrow">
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
        <p className="mt-3 text-lead text-muted-foreground leading-relaxed text-balance">
          {description}
        </p>
      )}
    </div>
  );
}
