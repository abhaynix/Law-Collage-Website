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
        // Official SSNLC Logo Blue (#002589)
        navy: {
          950: '#001858',
          900: '#002589',
          800: '#0a35a3',
          700: '#1a47bd',
          600: '#2d5bd1',
          100: '#e0e7ff',
          50: '#eef2ff',
        },
        // Official SSNLC Logo Red (#ea1a14)
        crimson: {
          800: '#990f0b',
          700: '#b9120d',
          600: '#ea1a14',
          500: '#ef3b36',
          400: '#f87171',
          300: '#fca5a5',
          200: '#fecaca',
          100: '#fee2e2',
          50: '#fef2f2',
        },
        gold: {
          600: "var(--color-gold-600)",
          500: "var(--color-gold-500)",
        },
        // Mapped to logo crimson for backwards compatibility across components
        brass: {
          700: '#b9120d',
          600: '#ea1a14',
          500: '#ef3b36',
          100: '#fee2e2',
          50: '#fef2f2',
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
