import type { Config } from 'tailwindcss';

/**
 * red / rose / amber read their RGB channels from CSS variables (--c-red-600 …).
 * The defaults in app/globals.css are Tailwind's stock values, so every page looks exactly as before;
 * a scoped theme (e.g. `.lp-theme-gla` on the GLA Online landing page) can re-colour these utilities.
 */
const SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const;
const themeable = (name: string) =>
  Object.fromEntries(SHADES.map((s) => [s, `rgb(var(--c-${name}-${s}) / <alpha-value>)`]));

const config: Config = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        inter: ['var(--font-inter)', 'sans-serif'],
        heading: ['var(--font-quicksand)', 'var(--font-inter)', 'sans-serif'],
        nunito: ['var(--font-nunito)', 'sans-serif'],
        quicksand: ['var(--font-quicksand)', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic':
          'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      colors: {
        red: themeable('red'),
        rose: themeable('rose'),
        amber: themeable('amber'),
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        // Light that sweeps across a progress bar
        shine: {
          '0%': { transform: 'translateX(0)' },
          '60%, 100%': { transform: 'translateX(300%)' },
        },
        // Moves a short dash along an SVG path drawn with pathLength=1000 and dasharray summing to 1000
        // Soft pulse for a background glow
        'glow-breathe': {
          '0%, 100%': { opacity: '0.65' },
          '50%': { opacity: '1' },
        },
        // Slanted light band that crosses a banner, then rests
        'cta-sweep': {
          '0%': { transform: 'translateX(0) skewX(-12deg)' },
          '55%, 100%': { transform: 'translateX(650%) skewX(-12deg)' },
        },
        'dash-travel': {
          from: { strokeDashoffset: '1000' },
          to: { strokeDashoffset: '0' },
        },
        // Underline that draws in from the left
        draw: {
          from: { transform: 'scaleX(0)' },
          to: { transform: 'scaleX(1)' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        // Endless left scroll for logo strips — the track holds the list twice, so -50% loops seamlessly
        marquee: 'marquee 32s linear infinite',
        // Slow up-and-down drift for small decorative pieces
        float: 'float 6s ease-in-out infinite',
      },
    },
  },
  plugins: [
    require('tailwindcss-animate'),
    // `lp:` — applies only on the polished single-university landing pages (GLA, CU, VGU), incl. their
    // popups, which render in a portal. The wrapper class is set in landing-page-template.tsx.
    require('tailwindcss/plugin')(({ addVariant }: { addVariant: (name: string, def: string[]) => void }) => {
      addVariant('lp', [':root:has(.lp-polish) &', '.lp-polish &']);
    }),
  ],
};
export default config;
