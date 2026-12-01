// Node resolve hooks so plain `node` can import the site's TypeScript content
// modules: maps `@/` to `src/` and adds the missing `.ts` / `/index.ts` suffix.
import { existsSync, statSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

function candidate(base) {
  for (const suffix of ["", ".ts", ".tsx", "/index.ts"]) {
    const file = base + suffix;
    if (existsSync(file) && statSync(file).isFile()) return file;
  }
  return null;
}

export async function resolve(specifier, context, next) {
  let base = null;
  if (specifier.startsWith("@/")) base = path.join(root, "src", specifier.slice(2));
  else if ((specifier.startsWith("./") || specifier.startsWith("../")) && context.parentURL) {
    base = path.resolve(path.dirname(fileURLToPath(context.parentURL)), specifier);
  }
  if (base) {
    const file = candidate(base);
    if (file) {
      const attributes = file.endsWith(".json") ? { type: "json" } : context.importAttributes;
      return next(pathToFileURL(file).href, { ...context, importAttributes: attributes });
    }
  }
  return next(specifier, context);
}
