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
      fontFamily: {
        sans: ['var(--font-inter)', '"Noto Sans Devanagari"', 'Inter Fallback', 'system-ui', 'sans-serif'],
        serif: ['var(--font-playfair)', 'var(--font-noto-serif-devanagari)', '"Tiro Devanagari Marathi"', 'Georgia', 'serif'],
        devanagari: ['"Noto Sans Devanagari"', 'var(--font-noto-serif-devanagari)', 'sans-serif'],
      },
      colors: (() => {
        // Values live in src/app/globals.css.
        const token = (name) => `rgb(var(--rgb-${name}) / <alpha-value>)`;
        const scale = (name, shades) => Object.fromEntries(shades.map((s) => [s, token(`${name}-${s}`)]));
        return {
          navy: scale("navy", [950, 900, 800, 700, 600, 100, 50]),
          gold: scale("gold", [700, 600, 500, 50]),
          crimson: scale("crimson", [800, 700, 600, 500, 400, 300, 200, 100, 50]),
          // Kept for older class names.
          brass: {
            700: token("crimson-700"),
            600: token("crimson-600"),
            500: token("crimson-500"),
            100: token("crimson-100"),
            50: token("crimson-50"),
          },
          surface: {
            DEFAULT: token("surface"),
            muted: token("surface-muted"),
            subtle: token("surface-subtle"),
          },
          border: token("border"),
          ink: { DEFAULT: token("ink"), muted: token("ink-muted") },
        };
      })(),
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
