import { Manrope, Space_Grotesk } from 'next/font/google';

/**
 * THE DIVINE HERITAGE — cinematic modern typography.
 * Space Grotesk carries display headlines; Manrope carries body/UI/reading.
 * No serif or script faces anywhere in the identity.
 */
export const fontDisplay = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-display',
});

export const fontSans = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
  variable: '--font-sans',
});

/** Long-form reading uses the same humanist grotesque at a larger size. */
export const fontReading = fontSans;
