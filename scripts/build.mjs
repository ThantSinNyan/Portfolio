import { readFileSync as read, existsSync, copyFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";
import { strict as assert } from "node:assert";
import {
  periods,
  salesReport,
  sum,
  aging,
  overdue,
  outstanding,
  segment,
  accounts,
} from "../assets/examples.js";

const html = read("index.html", "utf8");
const files = new Set([
  "index.html",
  "robots.txt",
  "sitemap.xml",
  "assets/examples.js",
  "assets/preview.png",
  "assets/manrope-license.txt",
]);
const ids = Array.from(html.matchAll(/\sid="([^"]+)"/g), (m) => m[1]);
assert.equal(new Set(ids).size, ids.length, "Duplicate section ID");
assert.equal(html.match(/<h1[ >]/g).length, 1);
assert.equal(html.match(/class="case"/g).length, 9);
assert.equal(
  html.match(/Demonstration using synthetic data — no confidential company information\./g).length,
  5,
);
assert.ok(!/February 2026 - Present|Feb 2026 – Present|undefined|ICON\(/.test(html));
JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/)[1]);
for (const [, url] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
  if (url.startsWith("#")) assert.ok(ids.includes(url.slice(1)), "Missing target " + url);
  else if (!/^(https:\/\/|mailto:)/.test(url)) files.add(url);
}
for (const [, id] of html.matchAll(/aria-(?:labelledby|controls)="([^"]+)"/g))
  assert.ok(ids.includes(id), id);
for (const [image] of html.matchAll(/<img\s[^>]+>/g)) assert.match(image, / alt="/);
for (const [, path] of read("style.css", "utf8").matchAll(/url\(([^)]+)\)/g)) files.add(path);
for (const period of Object.keys(periods)) {
  const { values, labels, mix, actual } = salesReport(period);
  assert.equal(values.length, labels.length);
  assert.equal(sum(mix), actual);
}
assert.equal(sum(periods.Daily.values), salesReport("Weekly").actual);
assert.equal(outstanding - overdue, aging[0][2]);
assert.equal(new Set(accounts.map((a) => segment(a).risk)).size, 3);
assert.equal(read("Thant-Sin-Nyan-Resume.pdf").subarray(0, 5).toString(), "%PDF-");
for (const file of files) {
  assert.ok(!file.includes("..") && !file.startsWith("/") && existsSync(file), file);
  const dest = resolve("dist", file);
  mkdirSync(resolve(dest, ".."), { recursive: true });
  copyFileSync(file, dest);
}
console.log(
  "Verified 9 case studies, 5 labeled demos, internal URLs, chart totals and accessibility references. Staged " +
    files.size +
    " public files in dist/.",
);
