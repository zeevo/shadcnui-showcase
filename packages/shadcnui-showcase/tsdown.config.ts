import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.tsx"],
  outDir: "dist",
  format: "esm",
  dts: true,
  // Keep one output file per source file. Bundling would collapse the
  // "use client" module into the rest of the package, turning the whole
  // library into a client boundary and defeating tree-shaking.
  unbundle: true,
  // React is a peer dependency and must never be inlined: two copies of
  // React in one app breaks hooks.
  deps: { neverBundle: ["react", "react-dom", "react/jsx-runtime"] },
  platform: "neutral",
  sourcemap: true,
  clean: true,
});
