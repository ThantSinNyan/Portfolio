import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve("out");
const pages = [
  "index.html",
  "projects/splitsafe/index.html",
  "projects/ai-reporting/index.html",
  "projects/traco-eco/index.html",
  "404.html",
];
let checked = 0;
for (const page of pages) {
  const html = readFileSync(resolve(root, page), "utf8");
  assert.match(html, /<html[^>]+lang="en"/, `${page}: page language`);
  assert.match(html, /id="main-content"/, `${page}: skip link target`);
  assert.equal(
    (html.match(/<h1[\s>]/g) || []).length,
    1,
    `${page}: one main heading`,
  );
  for (const match of html.matchAll(
    /(?:href|src)="(\/(?!\/)[^"?#]*)(?:[?#][^"]*)?"/g,
  )) {
    const path = decodeURIComponent(match[1]);
    const local = resolve(root, `.${path}`);
    assert.ok(local.startsWith(root), "Asset stays inside output directory");
    assert.ok(
      existsSync(local) || existsSync(`${local}.html`),
      `${page}: missing local URL ${path}`,
    );
    checked++;
  }
  for (const match of html.matchAll(/href="#([^"\s]+)"/g))
    assert.ok(
      html.includes(`id="${match[1]}"`),
      `${page}: broken section anchor #${match[1]}`,
    );
  assert.ok(
    !html.includes("thantsin.nyan@email.com"),
    `${page}: outdated email removed`,
  );
  assert.ok(!html.includes("646a781b6"), `${page}: outdated LinkedIn removed`);
}
const home = readFileSync(resolve(root, "index.html"), "utf8");
assert.match(home, /mailto:thantsinnyan@gmail.com/);
assert.match(home, /application\/ld\+json/);
assert.match(
  home,
  /rel="canonical" href="https:\/\/thantsinnyan.vercel.app\/?"/,
);
assert.ok(
  !home.includes("Download CV"),
  "No resume button without a reviewed PDF",
);
for (const id of [
  "home",
  "about",
  "projects",
  "experience",
  "skills",
  "education",
  "contact",
])
  assert.ok(home.includes(`id="${id}"`), `Missing ${id} section`);
assert.ok(existsSync(resolve(root, "sitemap.xml")));
assert.ok(existsSync(resolve(root, "robots.txt")));
assert.ok(
  !existsSync(resolve(root, "docs")),
  "Archived site and working notes are not published",
);
assert.ok(
  !existsSync(resolve(root, ".research")),
  "Research checkouts are not published",
);
console.log(
  `PASS: ${pages.length} HTML routes, ${checked} local references, navigation anchors, contact details, SEO files, and private-file exclusions.`,
);
