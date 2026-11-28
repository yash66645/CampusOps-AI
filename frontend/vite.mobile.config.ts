import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import tsconfigPaths from "vite-tsconfig-paths";

const frontendDir = fileURLToPath(new URL(".", import.meta.url));

export default defineConfig({
  root: resolve(frontendDir, "mobile"),
  envDir: resolve(frontendDir, ".."),
  publicDir: resolve(frontendDir, "public"),
  plugins: [react(), tailwindcss(), tsconfigPaths()],
  build: {
    outDir: resolve(frontendDir, "dist-mobile"),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        index: resolve(frontendDir, "mobile/index.html"),
      },
    },
  },
});
