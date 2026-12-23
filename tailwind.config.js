/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{astro,html,js,jsx,ts,tsx,vue,svelte,md,mdx}",
  ],
  theme: {
    colors: {
      transparent: "transparent",
      dark: {
        DEFAULT: "#0a192f",
        100: "#030d1c",
        200: "#020c1b"
      },
      light: {
        DEFAULT: "#ccd6f6",
        100: "#8892b0"
      },
      primary: {
        DEFAULT: "#11d9b8"
      },
      wp: {
        navy: "#1d2327",
        "navy-hover": "#2c3338",
        blue: "#2271b1",
        "blue-hover": "#135e96",
        content: "#f0f0f1",
        border: "#c3c4c7",
        field: "#8c8f94",
        text: "#2c3338",
        subtle: "#646970",
        "menu-text": "#b4b9be",
        "menu-section": "#7f97a8"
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

