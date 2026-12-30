/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        alabaster: "#F8FAFC",
        sand: "#DBEAFE",
        stoneLine: "#BFDBFE",
        carbon: {
          DEFAULT: "#172554",
          card: "#1E3270",
          soft: "#29428F"
        },
        lime: {
          DEFAULT: "#C9F31D",
          deep: "#A8D00F"
        },
        cobalt: {
          DEFAULT: "#2563EB",
          bright: "#60A5FA",
          soft: "#DBEAFE",
          dark: "#172554"
        },
        vermilion: {
          DEFAULT: "#E84A27",
          soft: "#FF6B4A"
        }
      },
      fontFamily: {
        display: ['"Space Grotesk"', "system-ui", "sans-serif"],
        sans: ['"Plus Jakarta Sans"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"]
      },
      boxShadow: {
        bento: "0 24px 50px -22px rgba(23, 37, 84, 0.28)",
        carbon: "0 12px 26px -10px rgba(23, 37, 84, 0.55)"
      }
    }
  },
  plugins: []
};
