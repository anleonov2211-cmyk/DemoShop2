import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// base: "./" — собранный dist/ открывается даже с file://, удобно для демо у клиента
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss()],
});
