/**
 * THE DIVINE HERITAGE — design tokens (v2, cinematic modern luxury).
 * Midnight navy + pearl white, royal cobalt/indigo, luminous cyan/silver.
 * Legacy token names (gold/brass/ink/serif) are retained as aliases mapped
 * onto the new palette so older admin surfaces inherit the identity.
 */
export const colors = {
  monochrome: {
    base: '#0891b2',
    background: '#eef2f8',
    card: '#ffffff',
    border: '#c3d2e8',
    secondaryText: '#475a73',
    tints: { 20: '#22d3ee', 40: '#67e8f9', 60: '#a5f3fc', 80: '#e0f7ff' },
    shades: { 20: '#075985', 40: '#0b2a5b', 60: '#071633', 80: '#050b18' },
    tones: { 20: '#2563eb', 40: '#334155', 60: '#475a73', 80: '#64748b' },
  },
  heritage: {
    navy: { 50:'#eef4ff',100:'#dbe7ff',200:'#bcd2ff',300:'#8fb0ff',400:'#5b83f5',500:'#335fe8',600:'#2447e0',700:'#1b35b4',800:'#12266e',900:'#0a1838',950:'#050b18' },
    gold: { 50:'#ecfeff',100:'#cffafe',200:'#a5f3fc',300:'#67e8f9',400:'#22d3ee',500:'#06b6d4',600:'#0891b2',700:'#0e7490',800:'#155e75',900:'#164e63' },
    cream: { 50:'#ffffff',100:'#f5f8fd',200:'#eef2f8',300:'#e2eaf6',400:'#cbd9ec' },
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
    sans: 'var(--font-sans), Manrope, system-ui, sans-serif',
    display: 'var(--font-display), "Space Grotesk", system-ui, sans-serif',
    serif: 'var(--font-display), "Space Grotesk", system-ui, sans-serif',
    editorial: 'var(--font-display), "Space Grotesk", system-ui, sans-serif',
    reading: 'var(--font-sans), Manrope, system-ui, sans-serif',
    mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
  },
  sizes: {
    display: ['clamp(3.4rem, 8vw, 7.5rem)', { lineHeight: '0.92', letterSpacing: '-0.045em' }],
    h1: ['clamp(2.6rem, 5.5vw, 4.5rem)', { lineHeight: '0.98', letterSpacing: '-0.04em' }],
    h2: ['clamp(2.1rem, 4vw, 3.4rem)', { lineHeight: '1.02', letterSpacing: '-0.035em' }],
    h3: ['clamp(1.4rem, 2.2vw, 1.9rem)', { lineHeight: '1.12', letterSpacing: '-0.025em' }],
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
/** Sharp geometry: no rounded corners except pills/avatars. */
export const radii = { none:'0px', sm:'0px', md:'0px', lg:'0px', xl:'0px', '2xl':'0px', full:'9999px' } as const;
export const shadows = {
  subtle: '0 1px 2px rgba(5,11,24,.06), 0 8px 24px -16px rgba(5,11,24,.25)',
  card: '0 24px 50px -28px rgba(7,22,51,.45)',
  book: 'var(--shadow-book)',
} as const;
export const containers = { narrow:'48rem', default:'64rem', wide:'80rem', full:'90rem' } as const;
export const breakpoints = { sm:'640px', md:'768px', lg:'1024px', xl:'1280px', '2xl':'1536px' } as const;
