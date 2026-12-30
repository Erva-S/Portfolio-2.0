import { defineConfig } from "vite";
import { portfolioPreview } from "./scripts/portfolio-preview.js";

export default defineConfig({
  plugins: [portfolioPreview()],
  esbuild: { jsx: "automatic" },
  build: {
    rollupOptions: { input: ["index.html", "contact.html"] }
  }
});
