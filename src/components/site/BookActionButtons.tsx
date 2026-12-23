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
        className="btn btn-ink cursor-pointer select-none"
      >
        Buy now
      </button>

      <button
        type="button"
        onClick={handleAddToCart}
        className="btn btn-line cursor-pointer select-none"
      >
        {added ? 'Added to your selection' : 'Add to cart'}
      </button>
    </div>
  );
}
