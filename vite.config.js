import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages project site: https://tashrif128.github.io/portfolio/
export default defineConfig({
  plugins: [react()],
  base: "/portfolio/",
});
