import { copyFileSync, cpSync } from "fs";
import { defineConfig } from "tsup";

export default defineConfig([
  {
    entry: {
      index: "core/index.ts",
      "next/index": "core/next/index.ts",
      "rhf/index": "core/rhf/index.ts",
    },
    format: ["esm"],
    dts: true,
    // Not here: the two builds run at once, and one would wipe the other's
    // files. `build:lib` empties dist before both.
    clean: false,
    splitting: true,
    target: "es2020",
    outDir: "dist",
    tsconfig: "tsconfig.build.json",
    // Components use hooks/stores but carry no directive; mark the package as client-side for Next.js App Router
    banner: { js: '"use client";' },
    onSuccess: async () => {
      copyFileSync("core/styles.css", "dist/styles.css");
      cpSync("core/styles", "dist/styles", { recursive: true });
    },
  },
  {
    // Built on its own, without the "use client" banner: the server reads
    // these values, and from a client module it would get a reference instead.
    entry: { "next/config/index": "core/next/config/index.ts" },
    format: ["esm"],
    dts: true,
    clean: false,
    splitting: false,
    target: "es2020",
    outDir: "dist",
    tsconfig: "tsconfig.build.json",
  },
]);
