/**
 * THE DIVINE HERITAGE — Central Design Token System
 *
 * This file serves as the canonical source of truth for design tokens.
 * All tokens adhere to the approved brand palette, timeless typography,
 * responsive breakpoints, and accessibility standards.
 */

export const colors = {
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
  // Semantic Colors mapped to CSS variables
  semantic: {
    background: 'hsl(var(--background))',
    foreground: 'hsl(var(--foreground))',
    card: 'hsl(var(--card))',
    cardForeground: 'hsl(var(--card-foreground))',
    popover: 'hsl(var(--popover))',
    popoverForeground: 'hsl(var(--popover-foreground))',
    primary: 'hsl(var(--primary))',
    primaryForeground: 'hsl(var(--primary-foreground))',
    primaryHover: 'hsl(var(--primary-hover))',
    secondary: 'hsl(var(--secondary))',
    secondaryForeground: 'hsl(var(--secondary-foreground))',
    muted: 'hsl(var(--muted))',
    mutedForeground: 'hsl(var(--muted-foreground))',
    accent: 'hsl(var(--accent))',
    accentForeground: 'hsl(var(--accent-foreground))',
    destructive: 'hsl(var(--destructive))',
    destructiveForeground: 'hsl(var(--destructive-foreground))',
    border: 'hsl(var(--border))',
    input: 'hsl(var(--input))',
    ring: 'hsl(var(--ring))',
  },
} as const;

export const typography = {
  fonts: {
    sans: 'var(--font-sans), Manrope, system-ui, sans-serif', // Manrope: UI controls, body text
    serif: 'var(--font-serif), "Cormorant Garamond", Georgia, serif', // Cormorant Garamond: Display & Editorial
    editorial: 'var(--font-serif), "Cormorant Garamond", Georgia, serif', // Editorial hierarchy
    mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
  },
  sizes: {
    '2xs': ['0.625rem', { lineHeight: '0.875rem' }],
    xs: ['0.75rem', { lineHeight: '1rem' }],
    sm: ['0.875rem', { lineHeight: '1.25rem' }],
    base: ['1rem', { lineHeight: '1.5rem' }],
    lg: ['1.125rem', { lineHeight: '1.75rem' }],
    xl: ['1.25rem', { lineHeight: '1.75rem' }],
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
    extrabold: '800',
  },
  tracking: {
    tighter: '-0.05em',
    tight: '-0.025em',
    normal: '0',
    wide: '0.025em',
    wider: '0.05em',
    widest: '0.1em',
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

export const radii = {
  none: '0',
  sm: 'calc(var(--radius) - 4px)', // 4px
  md: 'calc(var(--radius) - 2px)', // 6px
  lg: 'var(--radius)', // 8px
  xl: 'calc(var(--radius) + 4px)', // 12px
  '2xl': 'calc(var(--radius) + 8px)', // 16px
  full: '9999px',
} as const;

export const shadows = {
  subtle: '0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px 0 rgba(0, 0, 0, 0.03)',
  card: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
  elevated: '0 10px 25px -5px rgba(0, 0, 0, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.04)',
  goldGlow: '0 0 20px -3px rgba(197, 160, 89, 0.25)',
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

export const transitions = {
  fast: '150ms cubic-bezier(0.4, 0, 0.2, 1)',
  normal: '200ms cubic-bezier(0.4, 0, 0.2, 1)',
  slow: '300ms cubic-bezier(0.4, 0, 0.2, 1)',
} as const;

