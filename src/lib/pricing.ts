import { books, Book } from '@/data/catalog';

export const DELIVERY_FEES = { lagos: 2000, nationwide: 4500 } as const;
export type DeliveryZone = keyof typeof DELIVERY_FEES;
export const MAX_QTY_PER_TITLE = 20;

export const NIGERIAN_STATES = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno', 'Cross River', 'Delta',
  'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'FCT - Abuja', 'Gombe', 'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina',
  'Kebbi', 'Kogi', 'Kwara', 'Lagos', 'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers',
  'Sokoto', 'Taraba', 'Yobe', 'Zamfara',
] as const;

export const zoneForState = (state: string): DeliveryZone =>
  state === 'Lagos' ? 'lagos' : 'nationwide';

export type CartLine = { slug: string; qty: number };
export type PricedLine = {
  slug: string;
  title: string;
  unitPrice: number;
  qty: number;
  lineTotal: number;
};

/**
 * Prices an order strictly from verified catalogue records on the server.
 * Never trusts prices submitted by client requests.
 */
export function priceOrder(
  lines: CartLine[],
  state: string | null,
  catalog: Book[] = books
) {
  const merged = new Map<string, number>();
  for (const l of lines) {
    merged.set(l.slug, (merged.get(l.slug) ?? 0) + l.qty);
  }

  const items: PricedLine[] = [];
  for (const [slug, qty] of merged) {
    const book = catalog.find((b) => b.slug === slug);
    if (!book) throw new Error(`Unknown book: ${slug}`);
    if (!Number.isInteger(qty) || qty < 1 || qty > MAX_QTY_PER_TITLE) {
      throw new Error(`Invalid quantity for ${book.title}`);
    }
    items.push({
      slug,
      title: book.title,
      unitPrice: book.price,
      qty,
      lineTotal: book.price * qty,
    });
  }

  if (items.length === 0) throw new Error('Your cart is empty');

  const subtotal = items.reduce((s, i) => s + i.lineTotal, 0);
  const zone = state ? zoneForState(state) : null;
  const deliveryFee = zone ? DELIVERY_FEES[zone] : 0;
  return { items, subtotal, zone, deliveryFee, total: subtotal + deliveryFee };
}

