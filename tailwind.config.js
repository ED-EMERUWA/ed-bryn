/** @type {import('tailwindcss').Config} */
// Colour tokens for Ed-Bryn Projects.
// Raw brand colours are fixed. The theme tokens (page, surface, ink, ...) read
// CSS variables defined in src/input.css, so they switch with [data-theme="dark"].
const themeVar = (name) => `rgb(var(--${name}) / <alpha-value>)`;

module.exports = {
  content: ["./*.html", "../*.html", "./src/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        // Brand palette (fixed)
        prussian: { DEFAULT: "#003153", light: "#0B4F7C" },
        saffron: { DEFAULT: "#F4C430", hover: "#D9A91A" },
        honey: "#E1A140",
        coffee: "#3B2A1E",
        cream: "#FBF7F0",
        sand: "#E0D6C6",

        // Theme tokens (switch between light and dark)
        page: themeVar("theme-page"),
        surface: themeVar("theme-surface"),
        ink: themeVar("theme-ink"),
        "ink-muted": themeVar("theme-ink-muted"),
        heading: themeVar("theme-heading"),
        "accent-text": themeVar("theme-accent-text"),
        line: themeVar("theme-line"),
      },
    },
  },
  plugins: [],
};
