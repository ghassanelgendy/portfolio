import typography from "@tailwindcss/typography";

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Archivo", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "ui-monospace", "SFMono-Regular", "monospace"],
        serif: ["\"Source Serif 4\"", "Georgia", "Cambria", "serif"],
      },
      colors: {
        // Public site palette: warm near-black, bone text, one signal accent
        canvas: "#11110f",
        raised: "#181815",
        line: "#2b2a26",
        fg: "#ecebe4",
        dim: "#a3a094",
        faint: "#7d7a70",
        signal: "#ff6b2c",
        // Activity kinds in the hero feed
        "tone-blue": "#5cc8ff",
        "tone-yellow": "#ffc53d",
        "tone-green": "#3ddc97",
        // Legacy tokens still used by the admin area
        "ink-900": "#050b16",
        "ink-800": "#0b1224",
        "sky-500": "#0ea5e9",
        "sky-600": "#0284c7",
        "ice-400": "#7dd3fc",
      },
      boxShadow: {
        "glow-sky": "0 10px 50px -20px rgba(14,165,233,0.6)",
      },
    },
  },
  plugins: [typography],
};
