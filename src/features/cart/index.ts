import { Cart, CartItem } from '@/types';

export class CartService {
  /**
   * Recalculates cart totals strictly on the server to prevent client manipulation.
   */
  static calculateTotals(
    items: CartItem[],
    shippingFeeKobo: number = 0,
    discountKobo: number = 0
  ): Cart {
    const subtotalKobo = items.reduce(
      (acc, item) => acc + item.unitPriceKobo * item.quantity,
      0
    );

    const safeDiscountKobo = Math.min(discountKobo, subtotalKobo);
    const totalKobo = Math.max(0, subtotalKobo - safeDiscountKobo + shippingFeeKobo);

    return {
      items,
      subtotalKobo,
      discountKobo: safeDiscountKobo,
      shippingFeeKobo,
      totalKobo,
    };
  }
}

export * from '@/types';

