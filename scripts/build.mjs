import path from "node:path";
import { fileURLToPath } from "node:url";
import { build, createServer } from "vite";
import react from "@vitejs/plugin-react";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const isDev = process.argv.includes("--dev");

/** Shared Vite configuration for dev and production builds. */
const viteConfig = {
  configFile: false,
  root: rootDir,
  publicDir: path.join(rootDir, "static"),
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.join(rootDir, "src"),
    },
  },
  build: {
    outDir: path.join(rootDir, "dist"),
    emptyOutDir: true,
  },
};

async function main() {
  if (isDev) {
    const server = await createServer(viteConfig);
    await server.listen();
    server.printUrls();
    return;
  }

  await build(viteConfig);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
