import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import * as path from "path";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "./",
  server: {
    port: 3000,
  },
  build: {
    outDir: "build",
    target: "esnext",
    // SolRP: the release fxmanifest.lua only serves *.html, assets/*.js, assets/*.css and
    // fonts/*.ttf. Our woff2 fonts (~30 kB each) are inlined into the CSS so they load in game.
    assetsInlineLimit: 64 * 1024,
  },
  esbuild: {
    logOverride: { "this-is-undefined-in-esm": "silent" },
  },
});
