import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// base: "/" for waqqad.sa. Build a relocatable preview with `vite build --base=./`.
export default defineConfig({
  server: { host: "127.0.0.1", port: 8080 },
  plugins: [react()],
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
  build: { target: "es2020", sourcemap: false },
});
