import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The homepage is served from the domain root, so assets are absolute.
export default defineConfig({
  plugins: [react()],
  base: "/",
  build: { outDir: "dist", assetsDir: "assets", emptyOutDir: true },
});
