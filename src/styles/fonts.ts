import { Playfair_Display, Inter, Lora } from 'next/font/google';

/**
 * THE DIVINE HERITAGE — Central Font Configuration
 *
 * All typography is unified behind these three font variables.
 * To change or swap fonts across the entire application, edit this file only:
 *
 * FONT ALTERNATIVES:
 * - Headings (--font-serif):
 *     * Current: Playfair Display (dignified, editorial, high-contrast serif).
 *     * Alternative 1: Fraunces (warm, softer, contemporary editorial).
 *     * Alternative 2: Lora (gentle, literary, balanced cadence).
 *     * Alternative 3: EB Garamond (classical, scholarly, timeless heritage).
 *
 * - UI & Body (--font-sans):
 *     * Current: Inter (replaces Manrope: high x-height, robust legibility in UI, forms, buttons, nav).
 *
 * - Long-Form Reading (--font-reading):
 *     * Current: Lora (applied strictly to long-form reading on /writing/[slug] body).
 */

export const fontSerif = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-serif',
});

export const fontSans = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-sans',
});

export const fontReading = Lora({
  subsets: ['latin'],
  weight: ['400', '500'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-reading',
});

