import { describe, it, expect } from 'vitest';
import { DiscountService, DiscountRule } from '@/features/discounts';

describe('DiscountService.validateAndCalculate', () => {
  const percentageDiscount: DiscountRule = {
    code: 'SAVE10',
    type: 'PERCENTAGE',
    value: 10, // 10%
    minimumOrderKobo: 500000, // ₦5,000 min order
    isActive: true,
  };

  const fixedDiscount: DiscountRule = {
    code: 'FLAT1000',
    type: 'FIXED_AMOUNT',
    value: 100000, // ₦1,000 off
    minimumOrderKobo: 300000, // ₦3,000 min order
    isActive: true,
  };

  it('calculates correct percentage discount when min order threshold is met', () => {
    const subtotal = 1000000; // ₦10,000
    const discount = DiscountService.validateAndCalculate(percentageDiscount, subtotal);
    expect(discount).toBe(100000); // ₦1,000
  });

  it('returns 0 if order does not meet minimum threshold', () => {
    const subtotal = 400000; // ₦4,000 (below ₦5,000)
    const discount = DiscountService.validateAndCalculate(percentageDiscount, subtotal);
    expect(discount).toBe(0);
  });

  it('calculates correct fixed amount discount', () => {
    const subtotal = 500000; // ₦5,000
    const discount = DiscountService.validateAndCalculate(fixedDiscount, subtotal);
    expect(discount).toBe(100000); // ₦1,000
  });

  it('returns 0 if discount rule is inactive', () => {
    const inactiveRule: DiscountRule = { ...percentageDiscount, isActive: false };
    const discount = DiscountService.validateAndCalculate(inactiveRule, 1000000);
    expect(discount).toBe(0);
  });
});

