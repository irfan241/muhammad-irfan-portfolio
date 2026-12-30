/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./lib/**/*.{js,jsx}",
  ],
  // Dark mode is switched by the data-theme attribute on <html>
  // (see components/Header.js and the theme script in app/layout.js).
  darkMode: ["selector", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        // Colours read from CSS variables in app/globals.css, so the whole
        // palette swaps automatically between light and dark themes.
        bg: "var(--bg)",
        soft: "var(--bg-soft)",
        surface: "var(--surface)",
        "surface-2": "var(--surface-2)",
        ink: "var(--ink)",
        "ink-2": "var(--ink-2)",
        muted: "var(--muted)",
        line: "var(--line)",
        accent: "var(--accent)",
        "accent-dark": "var(--accent-dark)",
        "accent-soft": "var(--accent-soft)",
        sky2: "var(--sky)",
        navy: "#0b1f3a",
      },
      fontFamily: {
        sans: ["var(--font-public-sans)", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        display: ["var(--font-sora)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "ui-monospace", "monospace"],
      },
      boxShadow: {
        card: "var(--shadow)",
        "card-sm": "var(--shadow-sm)",
        btn: "0 10px 26px rgba(37,99,235,.28)",
      },
      borderRadius: {
        card: "20px",
      },
      maxWidth: {
        site: "1160px",
      },
    },
  },
  plugins: [],
};
