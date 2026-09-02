/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        base: "#0A0E13",
        surface: "#12171F",
        surface2: "#161C25",
        line: "#1E2730",
        ink: "#F3F5F2",
        muted: "#8B96A3",
        teal: {
          DEFAULT: "#4CC9C0",
          dim: "#3A9B94",
        },
        blue: {
          DEFAULT: "#3D7CF2",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'IBM Plex Sans'", "sans-serif"],
        mono: ["'IBM Plex Mono'", "monospace"],
      },
      maxWidth: {
        content: "1180px",
      },
      backgroundImage: {
        "dot-grid":
          "radial-gradient(circle, rgba(139,150,163,0.18) 1px, transparent 1px)",
      },
      backgroundSize: {
        "dot-grid": "22px 22px",
      },
    },
  },
  plugins: [],
};
