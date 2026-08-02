/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // "crimson" is sampled directly from the real Hall-N-Sons Facebook
        // logo's red center band (pixel-picked: left edge #6E1A16, dark
        // right edge #5E0F0B).
        crimson: {
          50: '#FBEAEA',
          100: '#F3CFCE',
          200: '#E4A19E',
          300: '#CC6D68',
          400: '#A73832',
          500: '#6E1A16',
          600: '#5E0F0B',
          700: '#4A0C09',
          800: '#360806',
          900: '#240504',
        },
        // "brass" is sampled from the thin gold pinstripe that borders the
        // logo's red band, top and bottom (pixel-picked: #BF9E7B).
        brass: {
          50: '#FBF7F1',
          100: '#F0E3D0',
          200: '#E0C7A5',
          300: '#D1AD82',
          400: '#BF9E7B',
          500: '#B08A5E',
          600: '#8F6D45',
          700: '#6E5334',
          800: '#4D3A24',
          900: '#2E2215',
        },
        // "steel" is sampled from the logo's silver "HNS" wordmark and
        // wrench icon (pixel-picked: letter fill #9F9F9F, wrench highlight
        // #BEBFC4).
        steel: {
          50: '#F7F7F8',
          100: '#E9E9EB',
          200: '#D3D3D6',
          300: '#BEBFC4',
          400: '#9F9F9F',
          500: '#7C7C7F',
          600: '#5E5E61',
          700: '#444446',
          800: '#2B2B2D',
          900: '#161617',
        },
        // "ink" is the logo's own true-black background field.
        ink: {
          DEFAULT: '#0A0A0A',
          800: '#1B1B1B',
          900: '#111111',
          950: '#000000',
        },
      },
      fontFamily: {
        display: ['Oswald', 'sans-serif'],
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      backgroundImage: {
        'diamond-plate':
          'repeating-linear-gradient(45deg, rgba(255,255,255,0.025) 0, rgba(255,255,255,0.025) 1px, transparent 1px, transparent 12px)',
      },
    },
  },
  plugins: [],
}
