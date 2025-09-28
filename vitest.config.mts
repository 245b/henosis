import path from "node:path";
import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@/components": path.resolve(__dirname, "components"),
      "@/lib": path.resolve(__dirname, "src/lib"),
      "@/content": path.resolve(__dirname, "content"),
      "@/styles": path.resolve(__dirname, "app"),
      "@/config": path.resolve(__dirname, "src/config"),
      "@/types": path.resolve(__dirname, "src/types"),
      "@/hooks": path.resolve(__dirname, "src/hooks"),
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
    include: ["tests/unit/**/*.test.ts?(x)"],
    exclude: ["tests/e2e/**"],
  },
});
