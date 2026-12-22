// Fails if a t("key") is missing, or if en.json and mr.json do not match.
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..", "src");
const en = require(path.join(root, "i18n/locales/en.json"));
const mr = require(path.join(root, "i18n/locales/mr.json"));

const files = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? files(path.join(dir, entry.name)) : /\.jsx?$/.test(entry.name) ? [path.join(dir, entry.name)] : []
  );

const problems = [];
for (const key of new Set([...Object.keys(en), ...Object.keys(mr)])) {
  if (!en[key]?.trim()) problems.push(`en.json: missing "${key}"`);
  if (!mr[key]?.trim()) problems.push(`mr.json: missing "${key}"`);
}
for (const file of files(root)) {
  const source = fs.readFileSync(file, "utf8");
  for (const [, key] of source.matchAll(/(?:\bt\(|<T k=)["']([^"']+)["']/g)) {
    if (!en[key]) problems.push(`${path.relative(root, file)}: unknown key "${key}"`);
  }
}
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`i18n OK: ${Object.keys(en).length} keys`);
