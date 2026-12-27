/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ["'Bricolage Grotesque'", 'sans-serif'],
        body: ["'Inter'", 'sans-serif'],
      },
      colors: {
        bg: '#f8f9fc',
        bg2: '#ffffff',
        bg3: '#f1f3f9',
        surf: '#ffffff',
        surf2: '#f4f5fb',
        t1: '#0f1117',
        t2: '#4a5068',
        t3: '#9399b2',
        a1: '#2563eb',
        a2: '#1d4ed8',
        a3: '#0ea5e9',
        gold: '#f59e0b',
      },
      boxShadow: {
        'card': '0 1px 3px rgba(0,0,0,0.08), 0 4px 16px rgba(0,0,0,0.06)',
        'card-lg': '0 8px 32px rgba(37,99,235,0.15), 0 2px 8px rgba(0,0,0,0.08)',
        'btn': '0 2px 8px rgba(37,99,235,0.25)',
        'btn-hover': '0 4px 20px rgba(37,99,235,0.4)',
      },
      animation: {
        'fadeUp': 'fadeUp 0.65s cubic-bezier(0.22,1,0.36,1) both',
        'float': 'floatY 5s ease-in-out infinite',
        'spin-slow': 'spin 2s linear infinite',
        'shimmer': 'shimmer 1.5s infinite',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(24px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        floatY: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}
