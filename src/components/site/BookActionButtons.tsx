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
    <div className="mt-8 flex flex-wrap gap-4 items-center">
      <button
        type="button"
        onClick={handleBuyNow}
        className="bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 cursor-pointer"
      >
        Buy now
      </button>

      <button
        type="button"
        onClick={handleAddToCart}
        className="border border-primary px-8 py-4 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground cursor-pointer"
      >
        {added ? 'Added to Cart ✓' : 'Add to cart'}
      </button>
    </div>
  );
}

