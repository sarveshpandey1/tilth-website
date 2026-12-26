#!/usr/bin/env node
/**
 * Proves that assert-publish-dir.mjs accepts the real site and a new article,
 * and rejects each kind of damage it exists to catch.
 *
 * Works in a temporary clone of HEAD, so commit first. The artifact is built by
 * running the assembly steps taken from pages.yml, not a copy of them.
 *
 * Usage: node .github/scripts/assert-publish-dir.test.mjs   (needs full history)
 */

import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SOURCE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), "publish-check-"));
process.on("exit", () => fs.rmSync(TMP, { recursive: true, force: true }));

const REPO = path.join(TMP, "repo");
const SITE = path.join(REPO, "_site");
const git = (...args) => execFileSync("git", ["-C", REPO, "-c", "user.name=test", "-c", "user.email=test@example.invalid", ...args], { encoding: "utf8" }).trim();
execFileSync("git", ["clone", "--quiet", "--no-hardlinks", SOURCE, REPO]);
const BASE = git("rev-parse", "HEAD");

const inRepo = (f) => path.join(REPO, f);
const inSite = (f) => path.join(SITE, f);
const edit = (file, fn) => {
  const before = fs.readFileSync(file, "utf8");
  const after = fn(before);
  if (after === before) throw new Error(`edit changed nothing: ${file}`);
  fs.writeFileSync(file, after);
};
const put = (file, body = "x") => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, body); };
const rm = (file) => fs.rmSync(file, { recursive: true }); // throws if absent
const commit = () => { git("add", "-A"); git("commit", "--quiet", "-m", "test"); };

const steps = ["Copy the committed tree into _site", "Remove non-production files from _site"].map((name) => {
  const yml = fs.readFileSync(path.join(SOURCE, ".github/workflows/pages.yml"), "utf8");
  const block = yml.split(`- name: ${name}\n        run: |\n`)[1].match(/^(?: {10}.*\n|\n)+/)[0];
  return block.replace(/^ {10}/gm, "");
});
const assemble = () => { for (const s of steps) execFileSync("bash", ["-c", s], { cwd: REPO, stdio: "pipe" }); };
const check = () => {
  const r = spawnSync("node", [".github/scripts/assert-publish-dir.mjs", "_site"], { cwd: REPO, encoding: "utf8" });
  return { passed: r.status === 0, output: r.stdout + r.stderr };
};

let failed = 0;
/** `source` edits and commits the repository; `site` damages the built artifact. */
function test(name, { source, site, expect }) {
  git("checkout", "--quiet", "--force", "-B", "work", BASE);
  git("clean", "-fdxq");
  if (source) { source(); commit(); }
  assemble();
  if (site) site();
  const { passed, output } = check();
  const good = expect === true ? passed : !passed && output.split("FAIL").slice(1).some((f) => f.includes(expect));
  console.log(`  ${good ? "ok  " : "FAIL"}  ${name}`);
  if (!good) { failed++; console.log(output.replace(/^/gm, "        ")); }
}

// Two published articles: one to copy or damage, and its page and cover.
const { insightArticles } = await import(new URL("../../src/insights-content.mjs", import.meta.url));
const A = insightArticles[0].slug;
const page = `insights/${A}/index.html`;
const cover = `assets/insight-cards/${A}.webp`;
const NEW = "publish-check-sample-article";

const sitemapLine = (xml, slug) => xml.split("\n").find((l) => l.includes(`/insights/${slug}/<`));
const hubEntry = (html, slug) => html.match(new RegExp(`\\s*<li data-cat="[^"]*"><a data-entry href="/insights/${slug}/">[\\s\\S]*?</li>`))[0];
const swap = (s) => s.replaceAll(A, NEW);

/** Everything a real article PR commits, for a made-up slug. */
function addArticle() {
  fs.appendFileSync(inRepo("src/insights-content.mjs"), `\ninsightArticles.push({ ...insightArticles.find((a) => a.slug === "${A}"), slug: "${NEW}" });\n`);
  put(inRepo(`insights/${NEW}/index.html`), swap(fs.readFileSync(inRepo(page), "utf8")));
  fs.copyFileSync(inRepo(cover), inRepo(`assets/insight-cards/${NEW}.webp`));
  edit(inRepo("sitemap.xml"), (x) => x.replace(sitemapLine(x, A), (l) => `${l}\n${swap(l)}`));
  edit(inRepo("insights/index.html"), (h) => h.replace(hubEntry(h, A), (e) => e + swap(e)));
}

/** An article removed consistently everywhere, so nothing in the site disagrees. */
function removeArticle() {
  fs.appendFileSync(inRepo("src/insights-content.mjs"), `\ninsightArticles.splice(insightArticles.findIndex((a) => a.slug === "${A}"), 1);\n`);
  rm(inRepo(`insights/${A}`));
  rm(inRepo(cover));
  edit(inRepo("sitemap.xml"), (x) => x.replace(`${sitemapLine(x, A)}\n`, ""));
  edit(inRepo("insights/index.html"), (h) => h.replace(hubEntry(h, A), ""));
  for (const f of git("grep", "-l", `/insights/${A}/`, "--", "*.html").split("\n")) {
    if (fs.existsSync(inRepo(f))) edit(inRepo(f), (h) => h.replaceAll(`/insights/${A}/`, "/insights/"));
  }
}

console.log("accepts");
test("the site as committed", { expect: true });
test("a new article, with no change to the check", { source: addArticle, expect: true });
test("an article deliberately retired", {
  source: () => {
    removeArticle();
    edit(inRepo(".github/scripts/publish-manifest.json"), (m) => m.replace('"retiredArticles": []', `"retiredArticles": ["${A}"]`));
  },
  expect: true
});

console.log("rejects missing pages");
test("article page", { site: () => rm(inSite(page)), expect: `missing: ${page}` });
test("non-article page", { site: () => rm(inSite("work/index.html")), expect: "missing: work/index.html" });
test("article removed from source and site together", { source: removeArticle, expect: "articles published before are gone" });
test("one page swapped for another, count unchanged", {
  site: () => { rm(inSite("404.html")); put(inSite("other/index.html")); }, expect: "unexpected: other/index.html"
});
test("article in source but never built", {
  source: () => { addArticle(); rm(inRepo(`insights/${NEW}`)); }, expect: `missing: insights/${NEW}/index.html`
});

console.log("rejects unexpected files");
test("page for an article not in the source", { site: () => put(inSite("insights/draft/index.html")), expect: "unexpected: insights/draft/index.html" });
test("extra file beside an article", { site: () => put(inSite(`insights/${A}/notes.txt`)), expect: `unexpected: insights/${A}/notes.txt` });
test("extra cover", { site: () => put(inSite("assets/insight-cards/x.webp")), expect: "unexpected: assets/insight-cards/x.webp" });

console.log("rejects broken routes");
test("article missing from the sitemap", { site: () => edit(inSite("sitemap.xml"), (x) => x.replace(sitemapLine(x, A), "")), expect: `missing: https://wearetilth.com/insights/${A}/` });
test("sitemap URL listed twice", { site: () => edit(inSite("sitemap.xml"), (x) => x.replace(sitemapLine(x, A), (l) => l + l)), expect: "listed more than once" });
test("article missing from /insights/", { site: () => edit(inSite("insights/index.html"), (h) => h.replace(hubEntry(h, A), "")), expect: `missing: /insights/${A}/` });
test("link to a page that does not exist", { site: () => edit(inSite(page), (h) => h.replace('href="/contact/"', 'href="/no-such-page/"')), expect: "/no-such-page/" });
test("canonical pointing at another page", { site: () => edit(inSite(page), (h) => h.replace(/(rel="canonical" href=")[^"]*/, "$1https://wearetilth.com/insights/")), expect: "canonical is not its own URL" });
test("article marked noindex", { site: () => edit(inSite(page), (h) => h.replace('content="index, follow"', 'content="noindex, follow"')), expect: "marked noindex" });

console.log("rejects missing images");
test("cover missing", { site: () => rm(inSite(cover)), expect: `missing: ${cover}` });
test("cover empty", { site: () => put(inSite(cover), ""), expect: "not WebP" });
test("og:image pointing at a missing file", { site: () => edit(inSite(page), (h) => h.replace(/(og:image" content=")[^"]*/, "$1https://wearetilth.com/assets/gone.webp")), expect: "/assets/gone.webp" });
test("article using another article's cover", {
  site: () => edit(inSite("insights/index.html"), (h) => h.replace(`/${cover}`, `/assets/insight-cards/${insightArticles[1].slug}.webp`)), expect: "without their own cover"
});

console.log("rejects private files");
for (const f of [".env", "editorial_register.csv", "analytics/report.xlsx", "notes.json"]) {
  test(f, { source: () => put(inRepo(f)), expect: `unexpected: ${f}` });
}
test("source directory", { site: () => put(inSite("src/data.mjs")), expect: 'forbidden directory "src/"' });
test("markdown file, even if listed in the manifest", {
  source: () => {
    put(inRepo("draft.md"));
    edit(inRepo(".github/scripts/publish-manifest.json"), (m) => m.replace('"files": [', '"files": ["draft.md",'));
  },
  expect: 'forbidden "*.md" files'
});

console.log("rejects running without history");
git("checkout", "--quiet", "--force", "-B", "work", BASE);
fs.writeFileSync(inRepo(".git/shallow"), `${BASE}\n`);
assemble();
{
  const { passed, output } = check();
  const good = !passed && output.includes("the clone is shallow");
  console.log(`  ${good ? "ok  " : "FAIL"}  shallow clone`);
  if (!good) { failed++; console.log(output); }
}

console.log(failed ? `\n${failed} test(s) failed.` : "\nAll tests passed.");
process.exit(failed ? 1 : 0);
