import { Marcellus, Outfit } from 'next/font/google';

/**
 * THE DIVINE HERITAGE — Emerald & Champagne typography.
 * Marcellus carries refined display headlines (the approved sample
 * pairing — no handwriting/script feel); Outfit carries body/UI/reading.
 */
export const fontDisplay = Marcellus({
  subsets: ['latin'],
  weight: ['400'],
  display: 'swap',
  variable: '--font-display',
});

export const fontSans = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-sans',
});

/** Long-form reading uses the clean humanist sans at a larger size. */
export const fontReading = fontSans;
