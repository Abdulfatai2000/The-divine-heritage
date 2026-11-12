import { describe, it, expect } from 'vitest';
import { formatPrice, slugify, cn } from '@/lib/utils';

describe('Utility Functions', () => {
  it('formats kobo to NGN currency correctly', () => {
    expect(formatPrice(1500000)).toMatch(/15,000/);
    expect(formatPrice(0)).toMatch(/0/);
  });

  it('slugifies strings cleanly', () => {
    expect(slugify('The Divine Heritage Platform')).toBe('the-divine-heritage-platform');
    expect(slugify('Leadership & Ministry 2026!')).toBe('leadership-ministry-2026');
  });

  it('merges tailwind classes safely', () => {
    expect(cn('px-2 py-1', 'px-4')).toBe('py-1 px-4');
  });
});
