/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Fredoka"', '"Baloo 2"', 'cursive', 'sans-serif'],
        heading: ['"Baloo 2"', '"Fredoka"', 'sans-serif'],
        body: ['"Nunito"', 'sans-serif'],
      },
      colors: {
        sky: {
          soft: '#E6F6FF',
          pastel: '#AEE2FF',
          bright: '#59C3F7',
        },
        leaf: {
          soft: '#E9F9EE',
          pastel: '#9CE5B4',
          bright: '#38B86D',
          deep: '#1E6F4E',
        },
        sun: {
          soft: '#FFF9DE',
          pastel: '#FFE47A',
          bright: '#FFC93C',
        },
        coral: {
          soft: '#FFF0EC',
          pastel: '#FFB5A7',
          bright: '#FF7E67',
        },
        orange: {
          soft: '#FFF3E4',
          pastel: '#FFC88A',
          bright: '#FF9A3C',
        },
        lavender: {
          soft: '#F3EEFF',
          pastel: '#D2C2FF',
          bright: '#9676F6',
        },
        ink: {
          deep: '#1E3A34',
          muted: '#4A665F',
        },
      },
      boxShadow: {
        storybook: '0 14px 36px -10px rgba(30, 58, 52, 0.12), 0 4px 12px -4px rgba(30, 58, 52, 0.06)',
        pill: '0 8px 20px -4px rgba(56, 184, 109, 0.35)',
        'pill-orange': '0 8px 20px -4px rgba(255, 126, 103, 0.38)',
        card: '0 12px 30px -8px rgba(30, 58, 52, 0.1)',
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem',
      },
    },
  },
  plugins: [],
}
