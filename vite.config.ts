import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // GitHub Pages serves the site at /wjood-soap/, not at the domain root.
  base: "/wjood-soap/",
  plugins: [react(), tailwindcss()],
});
