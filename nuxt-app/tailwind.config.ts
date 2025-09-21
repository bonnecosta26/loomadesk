import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/components/**/*.{vue,js,ts}",
    "./src/layouts/**/*.vue",
    "./src/pages/**/*.vue",
    "./src/composables/**/*.{js,ts}",
    "./src/app.vue"
  ],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "var(--font-sans)", "system-ui", "sans-serif"],
        display: ["Playfair Display", "serif"],
      },
      boxShadow: {
        brand: "0 20px 45px -18px rgba(15, 23, 42, 0.25)",
      },
      backgroundImage: {
        "card-overlay": "linear-gradient(135deg, rgba(15,23,42,0.65) 0%, rgba(15,23,42,0.15) 60%, transparent 100%)"
      }
    },
  },
  plugins: [],
} satisfies Config;
