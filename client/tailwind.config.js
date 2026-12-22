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
        navy: {
          950: '#0a1931',
          900: '#0f2347',
          800: '#173464',
          700: '#1e4280',
          600: '#27539e',
        },
        brass: {
          700: '#92400e',
          600: '#b45309',
          500: '#d97706',
          100: '#fef3c7',
          50: '#fffbeb',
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
