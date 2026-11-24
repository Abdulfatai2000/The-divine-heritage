/**
 * THE DIVINE HERITAGE — Central Design Token System
 *
 * This file serves as the canonical source of truth for design tokens.
 * All tokens adhere to the approved brand palette, timeless typography,
 * responsive breakpoints, and accessibility standards.
 */

export const colors = {
  // Monochromatic Core & Web UI Palette (#0093b1)
  monochrome: {
    base: '#0093b1',
    background: '#f2fafc',
    card: '#e1f3f7',
    border: '#b3dfe8',
    secondaryText: '#1a535e',
    tints: {
      20: '#33a9c1',
      40: '#66bed0',
      60: '#99d4e0',
      80: '#cce9ef',
    },
    shades: {
      20: '#00768e',
      40: '#00586a',
      60: '#003b47',
      80: '#001d23',
    },
    tones: {
      20: '#1a8fa7',
      40: '#338b9d',
      60: '#4d8894',
      80: '#66848a',
    },
  },
  // Brand Palette
  heritage: {
    navy: {
      50: '#F0F3F9',
      100: '#D9E0EF',
      200: '#ADC0DE',
      300: '#7B9DC9',
      400: '#4D7AB3',
      500: '#2E5C9A',
      600: '#1F4274',
      700: '#172E52',
      800: '#0F1E36',
      900: '#0B1321', // Primary brand deep navy
      950: '#060B13', // Deep ground
    },
    gold: {
      50: '#FAF7EE',
      100: '#F4ECD4',
      200: '#E9D9A9',
      300: '#DDC57E',
      400: '#D2B253',
      500: '#C5A059', // Primary brand gold
      600: '#B0883A',
      700: '#89692D',
      800: '#624B20',
      900: '#3D2F14',
    },
    cream: {
      50: '#FCFBF9', // Primary brand alabaster ground
      100: '#F8F6F1',
      200: '#F2EDE3',
      300: '#ECE3D3',
      400: '#E4D8C1',
    },
  },
  // Semantic Colors mapped to CSS variables (supports opacity modifiers)
  semantic: {
    background: 'var(--background)',
    foreground: 'var(--foreground)',
    card: 'var(--card)',
    cardForeground: 'var(--card-foreground)',
    popover: 'var(--popover)',
    popoverForeground: 'var(--popover-foreground)',
    primary: 'var(--primary)',
    primaryForeground: 'var(--primary-foreground)',
    primaryHover: 'var(--primary-hover)',
    secondary: 'var(--secondary)',
    secondaryForeground: 'var(--secondary-foreground)',
    muted: 'var(--muted)',
    mutedForeground: 'var(--muted-foreground)',
    accent: 'var(--accent)',
    accentForeground: 'var(--accent-foreground)',
    destructive: 'var(--destructive)',
    destructiveForeground: 'var(--destructive-foreground)',
    border: 'var(--border)',
    input: 'var(--input)',
    ring: 'var(--ring)',
    gold: 'var(--gold)',
    goldSoft: 'var(--gold-soft)',
    brass: 'var(--brass)', // Deep brass (#86611D): AA contrast on cream/white backgrounds
    ink: 'var(--ink)',
    inkForeground: 'var(--ink-foreground)',
  },
} as const;

export const typography = {
  fonts: {
    sans: 'var(--font-sans), Inter, system-ui, sans-serif', // Inter: UI controls, body text, forms, buttons
    serif: 'var(--font-serif), "Playfair Display", Georgia, serif', // Playfair Display: Headings, pull-quotes, prices
    editorial: 'var(--font-editorial, var(--font-serif)), "Playfair Display", Georgia, serif',
    reading: 'var(--font-reading), Lora, Georgia, serif', // Lora: Long-form article reading (/writing/[slug])
    mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
  },
  sizes: {
    display: ['clamp(2.5rem, 5.5vw, 4.5rem)', { lineHeight: '1.08', letterSpacing: '-0.02em' }], // Hero only, max 72px
    h1: ['clamp(2.25rem, 4.5vw, 3.5rem)', { lineHeight: '1.12', letterSpacing: '-0.02em' }], // Page titles
    h2: ['clamp(1.875rem, 3.5vw, 2.75rem)', { lineHeight: '1.18', letterSpacing: '-0.015em' }], // Section titles
    h3: ['clamp(1.375rem, 2vw, 1.75rem)', { lineHeight: '1.25', letterSpacing: '-0.01em' }], // Card titles
    lead: ['clamp(1.125rem, 1.5vw, 1.25rem)', { lineHeight: '1.6', letterSpacing: '0' }],
    body: ['clamp(1rem, 0.5vw + 0.9rem, 1.0625rem)', { lineHeight: '1.65', letterSpacing: '0' }], // 16px mobile, 17px desktop
    'article-body': ['clamp(1.125rem, 1.2vw, 1.25rem)', { lineHeight: '1.7', letterSpacing: '0' }], // Max 65ch
    caption: ['0.875rem', { lineHeight: '1.5', letterSpacing: '0' }], // Minimum 14px for any readable text
    eyebrow: ['0.75rem', { lineHeight: '1.2', letterSpacing: '0.2em' }], // 12px uppercase
    btn: ['0.8125rem', { lineHeight: '1', letterSpacing: '0.08em' }], // 13px uppercase button text
    input: ['1rem', { lineHeight: '1.5', letterSpacing: '0' }], // 16px minimum to prevent iOS zoom
    // Backward-compatible scale entries
    xs: ['0.75rem', { lineHeight: '1rem' }], // 12px minimum
    sm: ['0.875rem', { lineHeight: '1.25rem' }], // 14px
    base: ['1rem', { lineHeight: '1.65rem' }], // 16px
    lg: ['1.125rem', { lineHeight: '1.75rem' }], // 18px
    xl: ['1.25rem', { lineHeight: '1.75rem' }], // 20px
    '2xl': ['1.5rem', { lineHeight: '2rem' }],
    '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
    '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
    '5xl': ['3rem', { lineHeight: '1.16' }],
    '6xl': ['3.75rem', { lineHeight: '1.1' }],
  },
  weights: {
    normal: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
  },
  tracking: {
    tighter: '-0.02em',
    tight: '-0.015em',
    normal: '0',
    wide: '0.025em',
    wider: '0.08em',
    widest: '0.2em',
    brand: '0.25em',
  },
} as const;

export const spacing = {
  xs: '0.5rem', // 8px
  sm: '0.75rem', // 12px
  md: '1rem', // 16px
  lg: '1.5rem', // 24px
  xl: '2rem', // 32px
  '2xl': '3rem', // 48px
  '3xl': '4rem', // 64px
  '4xl': '6rem', // 96px
} as const;

/**
 * BORDER RADIUS TOKENS
 * Single rule across the application:
 * - Base radius is strictly 2px for all buttons, inputs, selects, textareas, cards, modals, alerts, and dropdowns.
 * - 0px for book covers, photos, portfolio images.
 * - 9999px (full) strictly for badges/pills, cart count bubbles, and avatars.
 */
export const radii = {
  none: '0px',
  sm: 'var(--radius)', // 2px
  md: 'var(--radius)', // 2px
  lg: 'var(--radius)', // 2px
  xl: 'var(--radius)', // 2px
  '2xl': 'var(--radius)', // 2px
  full: '9999px',
} as const;

export const shadows = {
  subtle: '0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px 0 rgba(0, 0, 0, 0.03)',
  card: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
  book: 'var(--shadow-book)',
} as const;

export const containers = {
  narrow: '48rem', // 768px (prose & focused forms)
  default: '64rem', // 1024px (standard reading / grids)
  wide: '80rem', // 1280px (full-bleed marketing sections)
  full: '90rem', // 1440px (maximal containment)
} as const;

export const breakpoints = {
  sm: '640px', // Mobile landscape / small tablets
  md: '768px', // Tablets portrait
  lg: '1024px', // Tablets landscape / small laptops
  xl: '1280px', // Desktops
  '2xl': '1536px', // Large screens
} as const;
