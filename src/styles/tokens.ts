/**
 * THE DIVINE HERITAGE — design tokens (Emerald & Champagne, approved sample).
 * Warm cream light mode, deep emerald dark mode, champagne gold glow.
 * Legacy token names (gold/brass/ink/navy) are retained as aliases mapped
 * onto the emerald palette so older admin surfaces inherit the identity.
 */
export const colors = {
  monochrome: {
    base: '#0f5a43',
    background: '#fbf5e9',
    card: '#fffdf7',
    border: '#e7dcc0',
    secondaryText: '#5c6b5e',
    tints: { 20: '#e8cf9a', 40: '#f0deb2', 60: '#f6ead0', 80: '#fbf5e9' },
    shades: { 20: '#0f5a43', 40: '#0b3d2e', 60: '#06231b', 80: '#041a13' },
    tones: { 20: '#c6a15b', 40: '#23483a', 60: '#5c6b5e', 80: '#71816f' },
  },
  heritage: {
    navy: { 50:'#eef6f1',100:'#d9ecdf',200:'#b3d9c2',300:'#7fbda0',400:'#3f9678',500:'#1a7a5c',600:'#0f5a43',700:'#0b3d2e',800:'#0a2f24',900:'#06231b',950:'#041a13' },
    gold: { 50:'#fbf5e9',100:'#f6ead0',200:'#e8cf9a',300:'#ddb978',400:'#c6a15b',500:'#b28a45',600:'#97712f',700:'#7c5c26',800:'#5f451d',900:'#423013' },
    cream: { 50:'#fffdf7',100:'#fbf5e9',200:'#f6ead0',300:'#e7dcc0',400:'#d8c69a' },
  },
  semantic: {
    background:'var(--background)', foreground:'var(--foreground)', card:'var(--card)',
    cardForeground:'var(--card-foreground)', popover:'var(--popover)', popoverForeground:'var(--popover-foreground)',
    primary:'var(--primary)', primaryForeground:'var(--primary-foreground)', primaryHover:'var(--primary-hover)',
    secondary:'var(--secondary)', secondaryForeground:'var(--secondary-foreground)', muted:'var(--muted)',
    mutedForeground:'var(--muted-foreground)', accent:'var(--accent)', accentForeground:'var(--accent-foreground)',
    destructive:'var(--destructive)', destructiveForeground:'var(--destructive-foreground)', border:'var(--border)',
    input:'var(--input)', ring:'var(--ring)', gold:'var(--gold)', goldSoft:'var(--gold-soft)',
    brass:'var(--brass)', ink:'var(--ink)', inkForeground:'var(--ink-foreground)',
  },
} as const;

export const typography = {
  fonts: {
    sans: 'var(--font-sans), Outfit, system-ui, sans-serif',
    display: 'var(--font-display), Marcellus, system-ui, sans-serif',
    reading: 'var(--font-sans), Outfit, system-ui, sans-serif',
    mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
  },
  sizes: {
    display: ['clamp(3.4rem, 8vw, 7.5rem)', { lineHeight: '0.92', letterSpacing: '-0.01em' }],
    h1: ['clamp(2.6rem, 5.5vw, 4.5rem)', { lineHeight: '0.98', letterSpacing: '-0.01em' }],
    h2: ['clamp(2.1rem, 4vw, 3.4rem)', { lineHeight: '1.02', letterSpacing: '-0.005em' }],
    h3: ['clamp(1.4rem, 2.2vw, 1.9rem)', { lineHeight: '1.12', letterSpacing: '0' }],
    lead: ['clamp(1.125rem, 1.5vw, 1.3rem)', { lineHeight: '1.55', letterSpacing: '-0.01em' }],
    body: ['clamp(1rem, 0.5vw + 0.9rem, 1.0625rem)', { lineHeight: '1.65', letterSpacing: '0' }],
    'article-body': ['clamp(1.125rem, 1.2vw, 1.25rem)', { lineHeight: '1.75', letterSpacing: '-0.005em' }],
    caption: ['0.875rem', { lineHeight: '1.5', letterSpacing: '0' }],
    eyebrow: ['0.72rem', { lineHeight: '1.2', letterSpacing: '0.24em' }],
    btn: ['0.8rem', { lineHeight: '1', letterSpacing: '0.1em' }],
    input: ['1rem', { lineHeight: '1.5', letterSpacing: '0' }],
    xs: ['0.75rem', { lineHeight: '1rem' }], sm: ['0.875rem', { lineHeight: '1.25rem' }],
    base: ['1rem', { lineHeight: '1.65rem' }], lg: ['1.125rem', { lineHeight: '1.75rem' }],
    xl: ['1.25rem', { lineHeight: '1.75rem' }], '2xl': ['1.5rem', { lineHeight: '2rem' }],
    '3xl': ['1.875rem', { lineHeight: '2.25rem' }], '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
    '5xl': ['3rem', { lineHeight: '1.05' }], '6xl': ['3.75rem', { lineHeight: '1' }],
  },
  weights: { normal:'400', medium:'500', semibold:'600', bold:'700' },
  tracking: { tighter:'-0.04em', tight:'-0.025em', normal:'0', wide:'0.025em', wider:'0.1em', widest:'0.24em', brand:'0.18em' },
} as const;

export const spacing = { xs:'0.5rem', sm:'0.75rem', md:'1rem', lg:'1.5rem', xl:'2rem', '2xl':'3rem', '3xl':'4rem', '4xl':'6rem' } as const;
/** Rounded everywhere: pill controls, 36–52px panels. */
export const radii = { none:'0px', sm:'14px', md:'20px', lg:'28px', xl:'36px', '2xl':'44px', '3xl':'52px', full:'9999px' } as const;
export const shadows = {
  subtle: '0 2px 10px rgba(11,61,46,.05), 0 18px 40px -24px rgba(11,61,46,.28)',
  card: '0 30px 60px -32px rgba(11,61,46,.38)',
  book: 'var(--shadow-book)',
} as const;
export const containers = { narrow:'48rem', default:'64rem', wide:'80rem', full:'90rem' } as const;
export const breakpoints = { sm:'640px', md:'768px', lg:'1024px', xl:'1280px', '2xl':'1536px' } as const;
