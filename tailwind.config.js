/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",],
  theme: {
    extend: {
      keyframes: {
        bounceOnce: {
          '0%, 100%': { transform: 'translateY(0)' },
          '30%': { transform: 'translateY(-20px)' },
          '50%': { transform: 'translateY(0)' },
          '70%': { transform: 'translateY(-10px)' },
          '90%': { transform: 'translateY(0)' },
        },
      },
      animation: {
        'bounce-once': 'bounceOnce 0.6s ease-out forwards',
      },
    },
  },
  plugins: [],
}

