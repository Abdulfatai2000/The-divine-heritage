import { describe, it, expect } from 'vitest';
import { priceOrder, zoneForState, DELIVERY_FEES, MAX_QTY_PER_TITLE } from '@/lib/pricing';
import { books } from '@/data/catalog';

describe('Pricing Engine & Zero-Trust Verification', () => {
  it('correctly maps delivery zones by state', () => {
    expect(zoneForState('Lagos')).toBe('lagos');
    expect(zoneForState('FCT - Abuja')).toBe('nationwide');
    expect(zoneForState('Rivers')).toBe('nationwide');
    expect(zoneForState('Ogun')).toBe('nationwide');
  });

  it('calculates order total with Lagos delivery', () => {
    const flagship = books[0];
    const lines = [{ slug: flagship.slug, qty: 2 }];
    const priced = priceOrder(lines, 'Lagos', books);

    expect(priced.subtotal).toBe(flagship.price * 2);
    expect(priced.deliveryFee).toBe(DELIVERY_FEES.lagos);
    expect(priced.total).toBe(flagship.price * 2 + DELIVERY_FEES.lagos);
    expect(priced.items).toHaveLength(1);
    expect(priced.items[0].qty).toBe(2);
    expect(priced.items[0].lineTotal).toBe(flagship.price * 2);
  });

  it('calculates order total with nationwide delivery', () => {
    const flagship = books[0];
    const lines = [{ slug: flagship.slug, qty: 1 }];
    const priced = priceOrder(lines, 'Kano', books);

    expect(priced.subtotal).toBe(flagship.price);
    expect(priced.deliveryFee).toBe(DELIVERY_FEES.nationwide);
    expect(priced.total).toBe(flagship.price + DELIVERY_FEES.nationwide);
  });

  it('rejects order with invalid or uncatalogued book slug', () => {
    const lines = [{ slug: 'fictitious-nonexistent-book-slug', qty: 1 }];
    expect(() => priceOrder(lines, 'Lagos', books)).toThrow(/Unknown book/);
  });

  it('rejects order with quantity exceeding maximum permitted', () => {
    const flagship = books[0];
    const lines = [{ slug: flagship.slug, qty: MAX_QTY_PER_TITLE + 1 }];
    expect(() => priceOrder(lines, 'Lagos', books)).toThrow(/Invalid quantity/);
  });
});

