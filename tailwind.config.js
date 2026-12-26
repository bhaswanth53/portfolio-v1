/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{astro,html,js,jsx,ts,tsx,vue,svelte,md,mdx}",
  ],
  theme: {
    colors: {
      transparent: "transparent",
      dark: {
        DEFAULT: "#0A0C09",
        light: "#1B1F1A",
        xlight: "#BFC9D1"
      },
      light: {
        DEFAULT: "#EAECF0",
        100: "#E8E0F2",
        200: "#EEEEEE",
        300: "#DDDDDD"
      }
    },
    extend: {
      screens: {
        xs: "360px",
        "2xl": "1441px",
      },
      boxShadow: {
        card: "0 2px 10px rgba(0, 0, 0, 0.1)",
      },
      fontFamily: {
        label: ["var(--font-label)"],
        text: ["var(--font-text)"],
        heading: ["var(--font-heading)"]
      }
    },
  },
  plugins: [],
}

