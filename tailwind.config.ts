import type { Config } from 'tailwindcss';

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
        background: 'var(--background)',
        foreground: 'var(--foreground)',
        card: {
          DEFAULT: 'var(--card)',
          foreground: 'var(--card-foreground)',
        },
        popover: {
          DEFAULT: 'var(--popover)',
          foreground: 'var(--popover-foreground)',
        },
        primary: {
          DEFAULT: 'var(--primary)',
          foreground: 'var(--primary-foreground)',
          hover: 'var(--primary-hover)',
        },
        secondary: {
          DEFAULT: 'var(--secondary)',
          foreground: 'var(--secondary-foreground)',
        },
        muted: {
          DEFAULT: 'var(--muted)',
          foreground: 'var(--muted-foreground)',
        },
        accent: {
          DEFAULT: 'var(--accent)',
          foreground: 'var(--accent-foreground)',
        },
        destructive: {
          DEFAULT: 'var(--destructive)',
          foreground: 'var(--destructive-foreground)',
        },
        border: 'var(--border)',
        input: 'var(--input)',
        ring: 'var(--ring)',
        gold: {
          DEFAULT: 'var(--gold)',
          soft: 'var(--gold-soft)',
        },
        ink: {
          DEFAULT: 'var(--ink)',
          foreground: 'var(--ink-foreground)',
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
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'Manrope', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', '"Cormorant Garamond"', 'Georgia', 'serif'],
        editorial: ['var(--font-serif)', '"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      letterSpacing: {
        brand: '0.25em',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      boxShadow: {
        book: 'var(--shadow-book)',
        subtle: '0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px 0 rgba(0, 0, 0, 0.03)',
        card: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
        elevated: '0 10px 25px -5px rgba(0, 0, 0, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.04)',
        goldGlow: '0 0 20px -3px rgba(197, 160, 89, 0.25)',
      },
      keyframes: {
        rise: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'none' },
        },
      },
      animation: {
        rise: 'rise 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) both',
      },
    },
  },
  plugins: [],
};

export default config;
