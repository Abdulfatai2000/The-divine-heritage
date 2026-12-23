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
            50: '#FAF7EE',
            100: '#F4ECD4',
            200: '#E9D9A9',
            300: '#DDC57E',
            400: '#D2B253',
            500: '#C5A059',
            600: '#B0883A',
            700: '#89692D',
            800: '#624B20',
            900: '#3D2F14',
          },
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
            900: '#0B1321',
            950: '#060B13',
          },
          cream: {
            50: '#FCFBF9',
            100: '#F8F6F1',
            200: '#F2EDE3',
            300: '#ECE3D3',
            400: '#E4D8C1',
          },
        },
        monochrome: {
          base: '#b08d4f',
          background: '#f4efe4',
          card: '#ece4d2',
          border: '#d8cdb4',
          secondaryText: '#665c4b',
          tint: {
            20: '#c6a15b',
            40: '#d8c08a',
            60: '#e3cf9d',
            80: '#efe6d0',
          },
          shade: {
            20: '#8a6d35',
            40: '#5c4a26',
            60: '#2b2418',
            80: '#0d0f12',
          },
          tone: {
            20: '#a07f45',
            40: '#8a7350',
            60: '#77664c',
            80: '#665c4b',
          },
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'Inter', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', '"Playfair Display"', 'Georgia', 'serif'],
        editorial: ['var(--font-editorial, var(--font-serif))', '"Playfair Display"', 'Georgia', 'serif'],
        reading: ['var(--font-reading)', 'Lora', 'Georgia', 'serif'],
      },
      fontSize: {
        display: ['clamp(3.1rem, 7.2vw, 6.4rem)', { lineHeight: '0.98', letterSpacing: '-0.028em', fontWeight: '520' }],
        h1: ['clamp(2.25rem, 4.5vw, 3.5rem)', { lineHeight: '1.12', letterSpacing: '-0.02em', fontWeight: '600' }],
        h2: ['clamp(1.875rem, 3.5vw, 2.75rem)', { lineHeight: '1.18', letterSpacing: '-0.015em', fontWeight: '600' }],
        h3: ['clamp(1.375rem, 2vw, 1.75rem)', { lineHeight: '1.25', letterSpacing: '-0.01em', fontWeight: '600' }],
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
      borderRadius: {
        none: '0px',
        DEFAULT: '2px',
        sm: '2px',
        md: '3px',
        lg: '4px',
        xl: '6px',
        '2xl': '8px',
        '3xl': '12px',
        full: '9999px',
      },
      boxShadow: {
        book: 'var(--shadow-book)',
        subtle: '0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px 0 rgba(0, 0, 0, 0.03)',
        card: '0 18px 40px -28px rgba(13, 15, 18, 0.45)',
        editorial: '0 32px 70px -38px rgba(13, 15, 18, 0.6)',
      },
      transitionDuration: {
        fast: '300ms',
        DEFAULT: '450ms',
        slow: '700ms',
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
        'pulse-glow': {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '0.8', transform: 'scale(1.08)' },
        },
      },
      animation: {
        rise: 'rise 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) both',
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
