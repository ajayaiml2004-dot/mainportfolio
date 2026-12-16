import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Site is served as a project site: https://ajayaiml2004-dot.github.io/mainportfolio/
export default defineConfig({
  base: "/mainportfolio/",
  plugins: [react(), tailwindcss()],
  build: {
    // Three.js is the bulk of the lazy-loaded OrbScene chunk; that is expected.
    chunkSizeWarningLimit: 1000,
  },
});
