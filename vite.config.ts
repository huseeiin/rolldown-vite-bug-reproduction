import { solidStart } from "@solidjs/start/config";
import { defineConfig } from "vite";

import solid from "vite-plugin-solid";
import path from "path";
export default defineConfig({
  plugins: [solidStart({ server: { preset: "node-server" } })],
  server: {},
  build: { rollupOptions: {} },
  resolve: {
    alias: {
      "~": path.resolve(__dirname, "./src"),
    },
  },
});
