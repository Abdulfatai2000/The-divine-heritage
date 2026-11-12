import { describe, it, expect } from 'vitest';
import { CartService } from '@/features/cart';
import { CartItem } from '@/types';

describe('CartService.calculateTotals', () => {
  const sampleItems: CartItem[] = [
    {
      productId: 'p1',
      variantId: 'v1',
      title: 'Final Year Chronicles',
      variantTitle: 'Hardcover',
      sku: 'FYC-HC',
      unitPriceKobo: 500000, // ₦5,000
      quantity: 2,
      isDigital: false,
    },
    {
      productId: 'p1',
      variantId: 'v2',
      title: 'Final Year Chronicles',
      variantTitle: 'Digital Edition (PDF)',
      sku: 'FYC-DIG',
      unitPriceKobo: 300000, // ₦3,000
      quantity: 1,
      isDigital: true,
    },
  ];

  it('calculates correct subtotal and total without discount or shipping', () => {
    const result = CartService.calculateTotals(sampleItems);
    // (2 * 5000) + (1 * 3000) = 13000 Naira = 1,300,000 Kobo
    expect(result.subtotalKobo).toBe(1300000);
    expect(result.shippingFeeKobo).toBe(0);
    expect(result.discountKobo).toBe(0);
    expect(result.totalKobo).toBe(1300000);
  });

  it('correctly applies shipping fees', () => {
    const shippingKobo = 250000; // ₦2,500
    const result = CartService.calculateTotals(sampleItems, shippingKobo);
    expect(result.shippingFeeKobo).toBe(250000);
    expect(result.totalKobo).toBe(1300000 + 250000);
  });

  it('caps discount amount to subtotal to prevent negative totals', () => {
    const excessDiscountKobo = 2000000; // ₦20,000 (exceeds subtotal)
    const result = CartService.calculateTotals(sampleItems, 0, excessDiscountKobo);
    expect(result.discountKobo).toBe(1300000);
    expect(result.totalKobo).toBe(0);
  });
});

