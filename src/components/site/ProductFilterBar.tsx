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
              'border px-4 py-2 text-sm font-medium transition-all cursor-pointer',
              isSelected
                ? 'border-primary bg-primary text-primary-foreground font-semibold shadow-sm'
                : 'border-border text-muted-foreground hover:border-primary hover:text-foreground'
            )}
          >
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}

