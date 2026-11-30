import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// In development, run the PHP backend with:
//   cd Backend-PHP && php -S 127.0.0.1:8000 dev-router.php
// and Vite forwards /api and /uploads to it, just like the live site.
const backend = process.env.VITE_DEV_BACKEND || "http://127.0.0.1:8000";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      "/api": backend,
      "/uploads": backend,
    },
  },
});
