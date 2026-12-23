const flowbite = require("flowbite-react/tailwind");
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    flowbite.content(),
  ],
  theme: {
    extend: {
      colors: {
        // Primary Navy Blue (#0B3275)
        navy: {
          950: '#072252',
          900: '#0B3275',
          800: '#13418F',
          700: '#1E52A8',
          600: '#2D66C4',
          100: '#DCE6F7',
          50: '#EEF3FC',
        },
        // Primary Crimson Red (#C91D1D)
        crimson: {
          800: '#8F1212',
          700: '#A81717',
          600: '#C91D1D',
          500: '#DC3535',
          400: '#E86363',
          300: '#F29B9B',
          200: '#F9C5C5',
          100: '#FCE4E4',
          50: '#FEF3F3',
        },
        // Accent Antique Gold (#C59B27) — 700 darkened for WCAG AA text on white
        brass: {
          700: '#8A6914',
          600: '#C59B27',
          500: '#D4AE40',
          400: '#E0C264',
          300: '#EBD48B',
          100: '#F8F0D6',
          50: '#FCF8EC',
        },
        gold: {
          700: '#8A6914',
          600: '#C59B27',
          500: '#D4AE40',
          400: '#E0C264',
          300: '#EBD48B',
          100: '#F8F0D6',
          50: '#FCF8EC',
        },
        // Light Surface Neutral (#F4F6F9) & White / Pure Surface (#FFFFFF)
        surface: {
          DEFAULT: '#FFFFFF',
          muted: '#F4F6F9',
          subtle: '#E8ECF2',
        },
        // Dark Text Neutral (#1A202C)
        ink: {
          DEFAULT: '#1A202C',
          muted: '#4A5568',
        },
      },
      transitionTimingFunction: {
        'ui-out': 'cubic-bezier(0.23, 1, 0.32, 1)',
        'ui-smooth': 'cubic-bezier(0.22, 1, 0.36, 1)',
        'ui-drawer': 'cubic-bezier(0.32, 0.72, 0, 1)',
      },
      transitionDuration: {
        'exit': '150ms',
        'enter': '240ms',
        'drawer': '260ms',
      },
      animation: {
        'ripple': 'ripple 0.45s cubic-bezier(0.23, 1, 0.32, 1) forwards',
      },
      keyframes: {
        ripple: {
          '0%': { transform: 'scale(0)', opacity: '0.35' },
          '100%': { transform: 'scale(1)', opacity: '0' },
        },
      },
    },
  },
  plugins: [
    flowbite.plugin(),
  ],
};
