// Lists string fields a localized getter still returns in English.
// `$locale` in the arguments is replaced by en and by the target locale:
//   node scripts/i18n/compare.mjs th content/products-data getProduct agentic-waf '$locale'
import { register } from "node:module";

register("./ts-hooks.mjs", import.meta.url);

const [locale, modulePath, exportName, ...args] = process.argv.slice(2);
const mod = await import(`@/${modulePath}`);
const call = (target) => {
  const value = mod[exportName];
  return typeof value === "function"
    ? value(...args.map((arg) => (arg === "$locale" ? target : arg)))
    : value;
};

const english = call("en");
const localized = call(locale);
const same = [];
let total = 0;

function walk(en, loc, path) {
  if (typeof en === "string") {
    if (!/[A-Za-z]{2}/.test(en)) return;
    total += 1;
    if (en === loc) same.push(`${path}: ${en}`);
    return;
  }
  if (Array.isArray(en)) {
    if (!Array.isArray(loc) || loc.length !== en.length) {
      same.push(`${path}: array length changed`);
      return;
    }
    en.forEach((item, index) => walk(item, loc[index], `${path}[${index}]`));
    return;
  }
  if (en && typeof en === "object") {
    for (const key of Object.keys(en)) walk(en[key], loc?.[key], path ? `${path}.${key}` : key);
  }
}

walk(english, localized, "");
console.log(`${total - same.length}/${total} strings differ from English. Unchanged:`);
for (const line of same) console.log(`  ${line}`);
