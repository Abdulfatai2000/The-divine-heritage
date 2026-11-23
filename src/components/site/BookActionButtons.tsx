'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/lib/cart';
import { Book } from '@/data/catalog';

export function BookActionButtons({ book }: { book: Book }) {
  const { add } = useCart();
  const router = useRouter();
  const [added, setAdded] = useState(false);

  function handleBuyNow() {
    add(book.slug, 1);
    router.push('/checkout');
  }

  function handleAddToCart() {
    add(book.slug, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  }

  return (
    <div className="mt-8 flex flex-wrap gap-4 items-center font-sans">
      <button
        type="button"
        onClick={handleBuyNow}
        className="inline-flex min-h-[44px] items-center justify-center rounded bg-primary px-8 py-3 text-btn font-semibold text-primary-foreground uppercase tracking-[0.08em] transition-all hover:bg-primary-hover shadow-sm cursor-pointer select-none"
      >
        Buy now
      </button>

      <button
        type="button"
        onClick={handleAddToCart}
        className="inline-flex min-h-[44px] items-center justify-center rounded border border-primary px-8 py-3 text-btn font-semibold text-primary uppercase tracking-[0.08em] transition-colors hover:bg-primary hover:text-primary-foreground cursor-pointer select-none"
      >
        {added ? 'Added to Cart ✓' : 'Add to cart'}
      </button>
    </div>
  );
}
