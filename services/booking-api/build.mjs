import * as esbuild from "esbuild";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const repoRoot = join(here, "../..");
const stubDir = join(here, ".stubs");

mkdirSync(stubDir, { recursive: true });
writeFileSync(join(stubDir, "server-only.js"), "export {};\n");

await esbuild.build({
  absWorkingDir: here,
  entryPoints: ["src/handler.ts"],
  outfile: "dist/index.mjs",
  bundle: true,
  platform: "node",
  target: "node22",
  format: "esm",
  sourcemap: false,
  logLevel: "info",
  alias: {
    "server-only": join(stubDir, "server-only.js"),
    "@": join(repoRoot, "src"),
  },
});
