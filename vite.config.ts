import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base relativa: funziona su GitHub Pages con qualsiasi nome di repository
export default defineConfig({
  base: "./",
  plugins: [react()],
});
