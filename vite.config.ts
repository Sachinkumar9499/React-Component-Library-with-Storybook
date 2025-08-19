// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

// Export Vite configuration
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173, // you can change if needed
  },
});
