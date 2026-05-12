import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          main: '#2F80ED',
          dark: '#1C4E80',
          light: '#56CCF2',
          DEFAULT: '#2F80ED', // دا اضافه کړئ
        },
        white: '#FFFFFF',
        background: '#F5F9FF',
        card: '#EEF3F9',
        text: {
          main: '#1A1A1A',
          secondary: '#6B7280',
          DEFAULT: '#1A1A1A', // دا اضافه کړئ
        },
        success: '#27AE60',
        warning: '#F2C94C',
        error: '#EB5757',
      },
    },
  },
  plugins: [],
};

export default config;