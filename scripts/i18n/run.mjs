// Prints a content export as JSON. Function exports are called with the
// remaining arguments.
//   node scripts/i18n/run.mjs content/solution-pages solutionPages
//   node scripts/i18n/run.mjs content/products-data getProduct agentic-waf th
import { register } from "node:module";

register("./ts-hooks.mjs", import.meta.url);

const [modulePath, exportName, ...args] = process.argv.slice(2);
const mod = await import(`@/${modulePath}`);
const value = exportName ? mod[exportName] : mod;
console.log(JSON.stringify(typeof value === "function" ? value(...args) : value, null, 2));
