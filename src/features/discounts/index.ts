export interface DiscountRule {
  code: string;
  type: 'PERCENTAGE' | 'FIXED_AMOUNT';
  value: number; // percentage (e.g. 10 for 10%) or kobo amount
  minimumOrderKobo: number;
  isActive: boolean;
}

export class DiscountService {
  static validateAndCalculate(
    discount: DiscountRule,
    subtotalKobo: number
  ): number {
    if (!discount.isActive || subtotalKobo < discount.minimumOrderKobo) {
      return 0;
    }

    if (discount.type === 'PERCENTAGE') {
      return Math.round((subtotalKobo * discount.value) / 100);
    }

    return Math.min(discount.value, subtotalKobo);
  }
}

