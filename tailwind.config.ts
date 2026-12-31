import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        accent: '#FF6A13',
        accent2: '#FF8A3D',
      },
    },
  },
  plugins: [],
};
export default config;
