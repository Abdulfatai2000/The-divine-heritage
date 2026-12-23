import type { Config } from 'tailwindcss';

function withOpacity(variableName: string): string {
  return `rgb(var(${variableName}-rgb) / <alpha-value>)`;
}

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/features/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: withOpacity('--background'),
        foreground: withOpacity('--foreground'),
        card: {
          DEFAULT: withOpacity('--card'),
          foreground: withOpacity('--card-foreground'),
        },
        popover: {
          DEFAULT: withOpacity('--popover'),
          foreground: withOpacity('--popover-foreground'),
        },
        primary: {
          DEFAULT: withOpacity('--primary'),
          foreground: withOpacity('--primary-foreground'),
          hover: withOpacity('--primary-hover'),
        },
        secondary: {
          DEFAULT: withOpacity('--secondary'),
          foreground: withOpacity('--secondary-foreground'),
        },
        muted: {
          DEFAULT: withOpacity('--muted'),
          foreground: withOpacity('--muted-foreground'),
        },
        accent: {
          DEFAULT: withOpacity('--accent'),
          foreground: withOpacity('--accent-foreground'),
        },
        destructive: {
          DEFAULT: withOpacity('--destructive'),
          foreground: withOpacity('--destructive-foreground'),
        },
        border: withOpacity('--border'),
        input: withOpacity('--input'),
        ring: withOpacity('--ring'),
        gold: {
          DEFAULT: withOpacity('--gold'),
          soft: withOpacity('--gold-soft'),
        },
        brass: {
          DEFAULT: withOpacity('--brass'),
        },
        ink: {
          DEFAULT: withOpacity('--ink'),
          foreground: withOpacity('--ink-foreground'),
        },
        heritage: {
          gold: {
            50: '#ECFEFF', 100: '#CFFAFE', 200: '#A5F3FC', 300: '#67E8F9',
            400: '#22D3EE', 500: '#06B6D4', 600: '#0891B2', 700: '#0E7490',
            800: '#155E75', 900: '#164E63',
          },
          navy: {
            50: '#EEF4FF', 100: '#DBE7FF', 200: '#BCD2FF', 300: '#8FB0FF',
            400: '#5B83F5', 500: '#335FE8', 600: '#2447E0', 700: '#1B35B4',
            800: '#12266E', 900: '#0A1838', 950: '#050B18',
          },
          cream: {
            50: '#FFFFFF', 100: '#F5F8FD', 200: '#EEF2F8', 300: '#E2EAF6', 400: '#CBD9EC',
          },
        },
        monochrome: {
          base: '#0891b2',
          background: '#eef2f8',
          card: '#e2eaf6',
          border: '#c3d2e8',
          secondaryText: '#41546e',
          tint: { 20: '#22d3ee', 40: '#67e8f9', 60: '#a5f3fc', 80: '#e0f7ff' },
          shade: { 20: '#075985', 40: '#0b2a5b', 60: '#071633', 80: '#050b18' },
          tone: { 20: '#2563eb', 40: '#334155', 60: '#475a73', 80: '#64748b' },
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'Manrope', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', '"Space Grotesk"', 'system-ui', 'sans-serif'],
        serif: ['var(--font-display)', '"Space Grotesk"', 'system-ui', 'sans-serif'],
        editorial: ['var(--font-display)', '"Space Grotesk"', 'system-ui', 'sans-serif'],
        reading: ['var(--font-sans)', 'Manrope', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        display: ['clamp(3.4rem, 8vw, 7.5rem)', { lineHeight: '0.92', letterSpacing: '-0.045em', fontWeight: '700' }],
        h1: ['clamp(2.6rem, 5.5vw, 4.5rem)', { lineHeight: '0.98', letterSpacing: '-0.04em', fontWeight: '700' }],
        h2: ['clamp(2.1rem, 4vw, 3.4rem)', { lineHeight: '1.02', letterSpacing: '-0.035em', fontWeight: '700' }],
        h3: ['clamp(1.4rem, 2.2vw, 1.9rem)', { lineHeight: '1.12', letterSpacing: '-0.025em', fontWeight: '700' }],
        lead: ['clamp(1.125rem, 1.5vw, 1.25rem)', { lineHeight: '1.6', letterSpacing: '0' }],
        body: ['clamp(1rem, 0.5vw + 0.9rem, 1.0625rem)', { lineHeight: '1.65', letterSpacing: '0' }],
        'article-body': ['clamp(1.125rem, 1.2vw, 1.25rem)', { lineHeight: '1.7', letterSpacing: '0' }],
        caption: ['0.875rem', { lineHeight: '1.5', letterSpacing: '0' }],
        eyebrow: ['0.75rem', { lineHeight: '1.2', letterSpacing: '0.2em', fontWeight: '600' }],
        btn: ['0.8125rem', { lineHeight: '1', letterSpacing: '0.08em', fontWeight: '600' }],
        input: ['1rem', { lineHeight: '1.5', letterSpacing: '0' }],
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
      letterSpacing: {
        brand: '0.25em',
        eyebrow: '0.2em',
        btn: '0.08em',
      },
      borderRadius: { none:'0px', DEFAULT:'0px', sm:'0px', md:'0px', lg:'0px', xl:'0px', '2xl':'0px', '3xl':'0px', full:'9999px' },
      boxShadow: {
        book: 'var(--shadow-book)',
        subtle: '0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px 0 rgba(0, 0, 0, 0.03)',
        card: '0 24px 50px -28px rgba(7, 22, 51, 0.45)',
        editorial: '0 36px 80px -36px rgba(7, 22, 51, 0.65)',
        glow: '0 24px 60px -20px rgba(8, 145, 178, 0.55)',
      },
      transitionDuration: {
        fast: '250ms',
        DEFAULT: '400ms',
        slow: '650ms',
      },
      transitionTimingFunction: {
        DEFAULT: 'cubic-bezier(0, 0, 0.2, 1)',
      },
      keyframes: {
        rise: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'none' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-16px) rotate(1.5deg)' },
        },
        'float-reverse': {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(14px) rotate(-1.5deg)' },
        },
        'float-subtle': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        'shimmer-slide': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(200%)' },
        },
        marquee: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.08)' },
        },
      },
      animation: {
        rise: 'rise 0.9s cubic-bezier(0.16, 1, 0.3, 1) both',
        marquee: 'marquee 30s linear infinite',
        float: 'float 5s ease-in-out infinite',
        'float-slow': 'float-slow 7s ease-in-out infinite',
        'float-reverse': 'float-reverse 6s ease-in-out infinite',
        'float-subtle': 'float-subtle 4s ease-in-out infinite',
        shimmer: 'shimmer-slide 2.5s infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
