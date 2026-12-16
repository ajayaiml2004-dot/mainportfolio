import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Site is served at the repo root: https://ajayaiml2004-dot.github.io
export default defineConfig({
  base: "/",
  plugins: [react(), tailwindcss()],
  build: {
    // Three.js is the bulk of the lazy-loaded OrbScene chunk; that is expected.
    chunkSizeWarningLimit: 1000,
  },
});
