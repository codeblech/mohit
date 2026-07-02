import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from "path";
import tailwindcss from "@tailwindcss/vite";
import { rmSync } from "fs";

function excludeOriginalAssets() {
  return {
    name: "exclude-original-assets",
    closeBundle() {
      for (const dir of ["images/original", "videos/original"]) {
        rmSync(path.resolve(__dirname, "dist", dir), { recursive: true, force: true });
      }
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), excludeOriginalAssets()],
  base: '/',
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
