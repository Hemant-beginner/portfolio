import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Static React build. The cinematic 3D layer is intentionally absent here:
// this bundle is the professional portfolio only.
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: "dist",
    sourcemap: false
  }
});
