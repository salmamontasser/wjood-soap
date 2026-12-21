import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Relative paths, so the site works at any address (GitHub Pages serves it at /wjood-soap/).
  base: "./",
  plugins: [react(), tailwindcss()],
  build: {
    // The built site goes to the repo's root folder, which GitHub Pages publishes as is.
    outDir: "..",
    emptyOutDir: false,
  },
});
