import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// In dev, requests to /User and /Product are forwarded to FastAPI,
// so the browser never makes a cross-origin call (no CORS setup needed locally).
const BACKEND = process.env.VITE_API_URL || "http://127.0.0.1:8000";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/User": BACKEND,
      "/Product": BACKEND,
    },
  },
});
