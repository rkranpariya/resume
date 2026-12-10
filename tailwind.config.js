/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        porcelain: '#FAF7F2',
        sand: '#F2ECE1',
        ink: '#161925',
        accent: {
          teal: '#0F766E',
          coral: '#EA580C',
          sky: '#0284C7',
          mint: '#14B8A6',
        },
      },
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'gradient-x': 'gradient-x 8s ease infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'gradient-x': {
          '0%, 100%': {
            'background-size': '200% 200%',
            'background-position': 'left center',
          },
          '50%': {
            'background-size': '200% 200%',
            'background-position': 'right center',
          },
        },
      },
      backgroundImage: {
        'grid-pattern':
          'linear-gradient(to right, rgba(15, 118, 110, 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(234, 88, 12, 0.06) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
}
