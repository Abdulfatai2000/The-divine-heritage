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
            50: '#FBF5E9', 100: '#F6EAD0', 200: '#E8CF9A', 300: '#DDB978',
            400: '#C6A15B', 500: '#B28A45', 600: '#97712F', 700: '#7C5C26',
            800: '#5F451D', 900: '#423013',
          },
          navy: {
            50: '#EEF6F1', 100: '#D9ECDF', 200: '#B3D9C2', 300: '#7FBDA0',
            400: '#3F9678', 500: '#1A7A5C', 600: '#0F5A43', 700: '#0B3D2E',
            800: '#0A2F24', 900: '#06231B', 950: '#041A13',
          },
          cream: {
            50: '#FFFDF7', 100: '#FBF5E9', 200: '#F6EAD0', 300: '#E7DCC0', 400: '#D8C69A',
          },
        },
        monochrome: {
          base: '#0f5a43',
          background: '#fbf5e9',
          card: '#fffdf7',
          border: '#e7dcc0',
          secondaryText: '#5c6b5e',
          tint: { 20: '#e8cf9a', 40: '#f0deb2', 60: '#f6ead0', 80: '#fbf5e9' },
          shade: { 20: '#0f5a43', 40: '#0b3d2e', 60: '#06231b', 80: '#041a13' },
          tone: { 20: '#c6a15b', 40: '#23483a', 60: '#5c6b5e', 80: '#71816f' },
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'Outfit', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'Marcellus', 'system-ui', 'sans-serif'],
        reading: ['var(--font-sans)', 'Outfit', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        display: ['clamp(3.4rem, 8vw, 7.5rem)', { lineHeight: '0.92', letterSpacing: '-0.01em', fontWeight: '400' }],
        h1: ['clamp(2.6rem, 5.5vw, 4.5rem)', { lineHeight: '0.98', letterSpacing: '-0.01em', fontWeight: '400' }],
        h2: ['clamp(2.1rem, 4vw, 3.4rem)', { lineHeight: '1.02', letterSpacing: '-0.005em', fontWeight: '400' }],
        h3: ['clamp(1.4rem, 2.2vw, 1.9rem)', { lineHeight: '1.12', letterSpacing: '0', fontWeight: '400' }],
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
      borderRadius: { none:'0px', DEFAULT:'20px', sm:'14px', md:'20px', lg:'28px', xl:'36px', '2xl':'44px', '3xl':'52px', full:'9999px' },
      boxShadow: {
        book: 'var(--shadow-book)',
        subtle: '0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px 0 rgba(0, 0, 0, 0.03)',
        card: '0 30px 60px -32px rgba(11, 61, 46, 0.38)',
        cinematic: '0 44px 90px -40px rgba(6, 35, 27, 0.55)',
        glow: '0 24px 60px -20px rgba(198, 161, 91, 0.55)',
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
