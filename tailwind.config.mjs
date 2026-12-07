/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Roboto', 'Segoe UI', 'Arial', 'sans-serif'],
      },
      colors: {
        jubel: {
          primary: '#49B7E6', // Warna Primer
          blue: '#4968E6',    // Variasi Analog 1
          mint: '#49E6C7',    // Variasi Analog 2
          orange: '#E67849',  // Komplementer 1
          gray: '#545454',    // Komplementer 2 (Teks utama)
          red: '#ED1C24',     // Komplementer ID1 (Solid 100%, tanpa opasitas)
          white: '#FFFFFF',   // Komplementer ID2 (Solid 100%, tanpa opasitas)
          green: '#69E649',   // Variasi Tetradic (label positif)
        },
      },
    },
  },
  plugins: [],
};
