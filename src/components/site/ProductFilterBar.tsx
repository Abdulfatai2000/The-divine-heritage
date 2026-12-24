'use client';

import React from 'react';
import { cn } from '@/lib/utils';

export interface FilterOption {
  id: string;
  label: string;
}

export interface ProductFilterBarProps {
  categories: FilterOption[];
  activeCategory: string;
  onSelectCategory: (id: string) => void;
  className?: string;
}

export function ProductFilterBar({
  categories,
  activeCategory,
  onSelectCategory,
  className,
}: ProductFilterBarProps) {
  return (
    <div
      className={cn('flex flex-wrap items-center gap-3', className)}
      role="tablist"
      aria-label="Filter options"
    >
      {categories.map((cat) => {
        const isSelected = activeCategory === cat.id;
        return (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={isSelected}
            onClick={() => onSelectCategory(cat.id)}
            className={cn(
              'filter-tab',
              isSelected
                ? 'border-transparent bg-gradient-to-r from-primary to-gold text-primary-foreground shadow-glow'
                : 'border-border bg-card text-muted-foreground hover:border-gold hover:text-primary'
            )}
          >
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}

