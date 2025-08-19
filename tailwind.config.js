/** @type {import('tailwindcss').Config} */
// Tailwind config for both Vite app + Storybook

export default {
  content: [
    "./index.html",                // Vite entry
    "./src/**/*.{js,ts,jsx,tsx}",  // Your React components
    "./.storybook/**/*.{js,ts,jsx,tsx}", // 👈 Storybook stories
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
