#!/usr/bin/env node
/**
 * Gate for the GitHub Pages artifact.
 *
 * Production is published from an artifact rather than from the repository
 * root, so the assembly step in .github/workflows/pages.yml decides what the
 * public site contains. That step is an exclude-list: it copies the committed
 * tree and then deletes the paths that must not ship. An exclude-list can only
 * ever drop what it names -- but it still has to be right, and the site has
 * dependencies that no generic checker would notice:
 *
 *   - assets/fonts/*.woff2 are referenced only from url() inside fonts.css.
 *     Nothing in the HTML mentions them, so a check that follows only
 *     href/src attributes reports a fully working site with no typography.
 *   - tools/lib/{analytics,benchmarks,calc,format,registry}.js are loaded by
 *     the BROWSER, resolved at runtime from tools-worksheet.js / tools-hub.js.
 *     Dropping them breaks all eight calculators with no build error.
 *   - sitemap.xml, robots.txt, og-image.png and the manifest icons are
 *     referenced by nothing inside the site, or only by absolute URL.
 *   - /404.html, /thank-you/ and /ad-spend-calculator/ are live routes that do
 *     not appear in sitemap.xml.
 *
 * So this script checks both directions: everything required is present, and
 * nothing that must stay private has leaked in. It exits non-zero on any
 * failure, which fails the deploy before it reaches the public site.
 *
 * What the site should contain comes from three places outside the artifact,
 * so the artifact can never vouch for itself:
 *
 *   - publish-manifest.json lists every file that is not an Insights article.
 *     It is exact in both directions and is edited by hand.
 *   - src/insights-content.mjs lists the articles. Each one must have exactly
 *     one page, one cover, one sitemap entry and one card on /insights/.
 *     Adding an article there is all it takes; there is no count to raise.
 *   - git history lists every article that has ever been on this branch. None
 *     may disappear, even if it is removed from the source at the same time,
 *     unless its slug is added to retiredArticles in publish-manifest.json.
 *     This needs a full clone (fetch-depth: 0 in pages.yml).
 *
 * Usage: node .github/scripts/assert-publish-dir.mjs [publishDir]   (default _site)
 */

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(process.argv[2] || "_site");

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");

const EXPECTED_WOFF2 = 14;

const SITE_ORIGIN = "https://wearetilth.com";

// Browser-loaded at runtime. Never exclude tools/lib wholesale.
const TOOLS_LIB_RUNTIME = [
  "tools/lib/analytics.js",
  "tools/lib/benchmarks.js",
  "tools/lib/calc.js",
  "tools/lib/format.js",
  "tools/lib/registry.js"
];

// Required but unreferenced, or referenced only by absolute URL / the manifest.
// A reference-following check alone would not notice these going missing.
const REQUIRED_FILES = [
  "index.html",
  "404.html",
  "thank-you/index.html",
  "ad-spend-calculator/index.html",
  "sitemap.xml",
  "robots.txt",
  ".nojekyll",
  "site.webmanifest",
  "og-image.png",
  "favicon.ico",
  "favicon.svg",
  "apple-touch-icon.png",
  "web-app-manifest-192x192.png",
  "web-app-manifest-512x512.png",
  // anuja.jpg is deliberately absent: the founder portrait is no longer
  // rendered on any public page (src/data.mjs founderPortraitPublic), so it is
  // excluded from the artifact and must not be asserted as required. The file
  // stays in the repository for restoration.
  "styles.css",
  "assets/fonts/fonts.css",
  "nav.js",
  "analytics.js",
  "consent.js",
  "brand-v3.js",
  "tools-worksheet.js",
  "tools-hub.js"
];

// Must not reach the public site.
const FORBIDDEN_DIRS = ["src", ".github", ".git", "node_modules", "internal-docs", "content-drafts", "CONTENT_REFINEMENT"];
const FORBIDDEN_EXTS = [".mjs", ".md", ".py", ".cjs", ".lock"];
const FORBIDDEN_NAMES = ["package.json", "package-lock.json", "CNAME", "vercel.json", ".gitignore", ".gitattributes", "index.original.html"];
const FORBIDDEN_SUFFIXES = [".test.js"];

const failures = [];
const notes = [];
const fail = (msg) => failures.push(msg);
const ok = (msg) => notes.push(msg);

if (!fs.existsSync(ROOT) || !fs.statSync(ROOT).isDirectory()) {
  console.error(`FATAL: publish directory not found: ${ROOT}`);
  process.exit(1);
}

/* -------------------------------------------- what the site should contain */

const manifest = JSON.parse(fs.readFileSync(path.join(REPO, ".github/scripts/publish-manifest.json"), "utf8"));
const { insightArticles } = await import(new URL("../../src/insights-content.mjs", import.meta.url));

const articlePage = (slug) => `insights/${slug}/index.html`;
const articleCover = (slug) => `assets/insight-cards/${slug}.webp`;
const articleUrl = (slug) => `${SITE_ORIGIN}/insights/${slug}/`;
const pageUrl = (file) => `${SITE_ORIGIN}/${file.replace(/index\.html$/, "")}`;

const slugs = insightArticles.map((a) => a.slug);
const badSlugs = slugs.filter((s) => !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(s));
if (badSlugs.length) fail(`invalid article slugs in src/insights-content.mjs: ${badSlugs.join(", ")}`);

const staticHtml = manifest.files.filter((f) => f.endsWith(".html"));
const expectedHtml = [...staticHtml, ...slugs.map(articlePage)];
const expectedSitemap = [
  ...staticHtml.filter((f) => !manifest.pagesNotInSitemap.includes(f)).map(pageUrl),
  ...slugs.map(articleUrl)
];
const expectedCovers = slugs.map(articleCover);
const expectedFiles = [...manifest.files, ...slugs.map(articlePage), ...expectedCovers];

/** Compare two lists exactly: nothing missing, nothing extra, nothing twice. */
function assertSame(label, actual, expected) {
  const a = new Set(actual), e = new Set(expected);
  const problems = [
    ...[...e].filter((x) => !a.has(x)).map((x) => `missing: ${x}`),
    ...[...a].filter((x) => !e.has(x)).map((x) => `unexpected: ${x}`),
    ...[...a].filter((x) => actual.filter((y) => y === x).length > 1).map((x) => `listed more than once: ${x}`),
    ...[...e].filter((x) => expected.filter((y) => y === x).length > 1).map((x) => `expected more than once: ${x}`)
  ];
  if (problems.length === 0) ok(`${label}: ${actual.length}`);
  else fail(`${label} -- ${actual.length} found, ${expected.length} expected:\n    ${problems.join("\n    ")}`);
}

/* ------------------------------------------------------------------ walk */

const files = [];      // paths relative to ROOT, posix separators
const symlinks = [];
const multiLink = [];

(function walk(abs) {
  for (const entry of fs.readdirSync(abs, { withFileTypes: true })) {
    const full = path.join(abs, entry.name);
    const rel = path.relative(ROOT, full).split(path.sep).join("/");
    if (entry.isSymbolicLink()) { symlinks.push(rel); continue; }
    if (entry.isDirectory()) { walk(full); continue; }
    if (!entry.isFile()) continue;
    files.push(rel);
    // GitHub rejects Pages artifacts containing links. nlink > 1 on a regular
    // file means a hard link; not detectable on every filesystem, so this is
    // reported only when the stat actually shows it.
    try {
      const st = fs.lstatSync(full);
      if (st.nlink > 1) multiLink.push(`${rel} (nlink=${st.nlink})`);
    } catch { /* stat unavailable: nothing to assert */ }
  }
})(ROOT);

const fileSet = new Set(files);
const has = (rel) => fileSet.has(rel);

/** Resolve a site-root-relative URL path to a file in the artifact. */
function resolveSitePath(urlPath) {
  const clean = decodeURIComponent(urlPath.split("#")[0].split("?")[0]);
  if (!clean.startsWith("/")) return null;
  const rel = clean.slice(1);
  if (rel === "" || clean.endsWith("/")) {
    const idx = (rel === "" ? "" : rel) + "index.html";
    return has(idx) ? idx : null;
  }
  if (has(rel)) return rel;
  // A extensionless path may still be a directory route.
  const asDir = `${rel}/index.html`;
  return has(asDir) ? asDir : null;
}

/* --------------------------------------- 1. HTML files, then every file */

const htmlFiles = files.filter((f) => f.endsWith(".html"));
assertSame("HTML files", htmlFiles, expectedHtml);
assertSame("all published files", files, expectedFiles);

/* ------------------------------------- published articles never disappear */

try {
  const git = (...args) => execFileSync("git", ["-C", REPO, ...args], { encoding: "utf8" }).trim();
  if (git("rev-parse", "--is-shallow-repository") !== "false") throw new Error("the clone is shallow; check out with fetch-depth: 0");
  // First parent only: an article counts once it lands on this branch, so a
  // slug renamed inside a PR before merging does not.
  const added = git("log", "--first-parent", "-m", "--diff-filter=A", "--no-renames", "--name-only", "--format=", "HEAD", "--", "insights/");
  const everPublished = [...new Set([...added.matchAll(/^insights\/([^/]+)\/index\.html$/gm)].map((m) => m[1]))];
  if (everPublished.length === 0) throw new Error("no articles found in history");
  const lost = everPublished.filter((s) => !slugs.includes(s) && !manifest.retiredArticles.includes(s));
  const notRetired = manifest.retiredArticles.filter((s) => slugs.includes(s));
  if (notRetired.length) fail(`retiredArticles lists articles that are still published: ${notRetired.join(", ")}`);
  if (lost.length === 0) ok(`previously published articles still present: ${everPublished.filter((s) => slugs.includes(s)).length}`);
  else fail(`articles published before are gone (${lost.length}); if intended, add them to retiredArticles in publish-manifest.json:\n    ${lost.join("\n    ")}`);
} catch (err) {
  fail(`cannot check article history: ${err.message}`);
}

/* ------------------------------------------ 2. sitemap URLs all resolve */

if (!has("sitemap.xml")) {
  fail("sitemap.xml is missing from the artifact");
} else {
  const xml = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
  const locs = [...xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/g)].map((m) => m[1]);
  assertSame("sitemap URLs", locs, expectedSitemap);

  const unresolved = [];
  for (const loc of locs) {
    if (!loc.startsWith(SITE_ORIGIN)) { unresolved.push(`${loc} (unexpected origin)`); continue; }
    const p = loc.slice(SITE_ORIGIN.length) || "/";
    if (!resolveSitePath(p)) unresolved.push(loc);
  }
  if (unresolved.length === 0) ok(`sitemap targets resolved: ${locs.length}/${locs.length}`);
  else fail(`sitemap URLs that do not resolve in the artifact (${unresolved.length}):\n    ${unresolved.join("\n    ")}`);
}

/* ------------------- 3. internal links and images in shipped HTML */

let hrefChecked = 0;
const brokenRefs = new Map(); // target -> set of pages

for (const page of htmlFiles) {
  const html = fs.readFileSync(path.join(ROOT, page), "utf8");
  // Absolute URLs on our own origin count too: canonical, og:image and
  // twitter:image are only ever written that way.
  for (const m of html.matchAll(/(?:href|src|content)\s*=\s*"((?:https:\/\/wearetilth\.com)?(?:\/[^"]*)?)"/g)) {
    const target = m[1].startsWith(SITE_ORIGIN) ? m[1].slice(SITE_ORIGIN.length) || "/" : m[1];
    if (!target) continue;                 // empty attribute
    if (target.startsWith("//")) continue; // protocol-relative, external
    hrefChecked++;
    if (!resolveSitePath(target)) {
      if (!brokenRefs.has(target)) brokenRefs.set(target, new Set());
      brokenRefs.get(target).add(page);
    }
  }
}
if (brokenRefs.size === 0) ok(`internal href/src/content URLs: ${hrefChecked} checked, 0 broken`);
else {
  const lines = [...brokenRefs.entries()].map(([t, pages]) => `${t}  <- ${[...pages].slice(0, 3).join(", ")}${pages.size > 3 ? ` (+${pages.size - 3} more)` : ""}`);
  fail(`broken internal references (${brokenRefs.size} distinct, of ${hrefChecked} checked):\n    ${lines.join("\n    ")}`);
}

/* ------------------------------ 4. CSS url() in stylesheets AND in HTML */

// HTML is scanned as well as *.css. The pages carry large inline <style>
// blocks (CLAUDE.md 6b), so an asset reference can legitimately appear there;
// today none does, and this keeps that from becoming a blind spot later.
const cssSources = [...files.filter((f) => f.endsWith(".css")), ...htmlFiles];
let urlChecked = 0;
const brokenUrls = new Map();

for (const src of cssSources) {
  const text = fs.readFileSync(path.join(ROOT, src), "utf8");
  for (const m of text.matchAll(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g)) {
    const raw = m[2].trim();
    if (/^(data:|https?:|\/\/|#)/i.test(raw)) continue; // inline, external, fragment
    if (!raw.startsWith("/")) continue;                 // relative: out of scope here
    urlChecked++;
    if (!resolveSitePath(raw)) {
      if (!brokenUrls.has(raw)) brokenUrls.set(raw, new Set());
      brokenUrls.get(raw).add(src);
    }
  }
}
if (brokenUrls.size === 0) ok(`CSS url() references: ${urlChecked} checked, 0 broken`);
else {
  const lines = [...brokenUrls.entries()].map(([t, s]) => `${t}  <- ${[...s].slice(0, 3).join(", ")}`);
  fail(`broken CSS url() references (${brokenUrls.size} distinct, of ${urlChecked} checked):\n    ${lines.join("\n    ")}`);
}

/* ----------------------------------------------- 5-7, 18. required files */

const missingRequired = REQUIRED_FILES.filter((f) => !has(f));
if (missingRequired.length === 0) ok(`required production files present: ${REQUIRED_FILES.length}/${REQUIRED_FILES.length}`);
else fail(`required files missing from the artifact (${missingRequired.length}):\n    ${missingRequired.join("\n    ")}`);

/* ------------------------------------------------------ asset families */

const woff2 = files.filter((f) => f.startsWith("assets/fonts/") && f.endsWith(".woff2"));
if (woff2.length === EXPECTED_WOFF2) ok(`self-hosted fonts: ${woff2.length} woff2`);
else fail(`found ${woff2.length} woff2 files under assets/fonts/, expected ${EXPECTED_WOFF2}`);

assertSame("insight covers", files.filter((f) => f.startsWith("assets/insight-cards/")), expectedCovers);

const badCovers = expectedCovers.filter(has).filter((f) => {
  const head = fs.readFileSync(path.join(ROOT, f)).subarray(0, 12).toString("latin1");
  return !/^RIFF[\s\S]{4}WEBP$/.test(head);
});
if (badCovers.length) fail(`insight covers that are empty or not WebP images: ${badCovers.join(", ")}`);

/* ------------------------------------------------- the /insights/ listing */

if (has("insights/index.html")) {
  const hub = fs.readFileSync(path.join(ROOT, "insights/index.html"), "utf8");
  const entries = [...hub.matchAll(/<a data-entry href="([^"]*)">([\s\S]*?)<\/a>/g)];
  assertSame("articles listed on /insights/", entries.map((m) => m[1]), slugs.map((s) => `/insights/${s}/`));
  const wrongCover = entries.filter(([, href, body]) => !body.includes(`src="/${articleCover(href.split("/")[2])}"`));
  if (wrongCover.length) fail(`/insights/ entries without their own cover: ${wrongCover.map((m) => m[1]).join(", ")}`);
}

/* ---------------------------------------- each article page's own metadata */

const badMeta = [];
for (const slug of slugs.filter((s) => has(articlePage(s)))) {
  const html = fs.readFileSync(path.join(ROOT, articlePage(slug)), "utf8");
  if (!html.includes(`<link rel="canonical" href="${articleUrl(slug)}">`)) badMeta.push(`${slug}: canonical is not its own URL`);
  if (!html.includes(`<meta property="og:image" content="${SITE_ORIGIN}/${articleCover(slug)}">`)) badMeta.push(`${slug}: og:image is not its own cover`);
  if (/<meta name="robots" content="[^"]*noindex/i.test(html)) badMeta.push(`${slug}: marked noindex`);
}
if (badMeta.length === 0) ok(`article canonical, og:image and robots: ${slugs.length}`);
else fail(`article metadata problems:\n    ${badMeta.join("\n    ")}`);

/* ------------------------------------ 8. tools/lib browser runtime modules */

const missingRuntime = TOOLS_LIB_RUNTIME.filter((f) => !has(f));
if (missingRuntime.length === 0) ok(`tools/lib browser runtime modules: ${TOOLS_LIB_RUNTIME.length}/${TOOLS_LIB_RUNTIME.length}`);
else fail(`tools/lib runtime modules missing -- the calculators would break silently (${missingRuntime.length}):\n    ${missingRuntime.join("\n    ")}`);

/* ------------------------------------------------- 9-15. leak assertions */

for (const dir of FORBIDDEN_DIRS) {
  const hit = files.filter((f) => f === dir || f.startsWith(`${dir}/`));
  if (hit.length) fail(`forbidden directory "${dir}/" is in the artifact (${hit.length} files, e.g. ${hit.slice(0, 3).join(", ")})`);
}
if (!FORBIDDEN_DIRS.some((d) => files.some((f) => f.startsWith(`${d}/`)))) ok(`forbidden directories absent: ${FORBIDDEN_DIRS.join(", ")}`);

for (const ext of FORBIDDEN_EXTS) {
  const hit = files.filter((f) => f.toLowerCase().endsWith(ext));
  if (hit.length) fail(`forbidden "*${ext}" files in the artifact (${hit.length}): ${hit.slice(0, 5).join(", ")}`);
  else ok(`no *${ext} files`);
}

for (const suffix of FORBIDDEN_SUFFIXES) {
  const hit = files.filter((f) => f.endsWith(suffix));
  if (hit.length) fail(`forbidden "*${suffix}" files in the artifact (${hit.length}): ${hit.slice(0, 5).join(", ")}`);
  else ok(`no *${suffix} files`);
}

for (const name of FORBIDDEN_NAMES) {
  const hit = files.filter((f) => f === name || f.endsWith(`/${name}`));
  if (hit.length) fail(`forbidden file "${name}" in the artifact (${hit.length}): ${hit.slice(0, 5).join(", ")}`);
}
if (!FORBIDDEN_NAMES.some((n) => files.some((f) => f === n || f.endsWith(`/${n}`)))) ok(`forbidden filenames absent: ${FORBIDDEN_NAMES.join(", ")}`);

/* ------------------------------------------------------- 16-17. links */

if (symlinks.length === 0) ok("no symbolic links");
else fail(`symbolic links in the artifact -- GitHub rejects these (${symlinks.length}): ${symlinks.slice(0, 5).join(", ")}`);

if (multiLink.length === 0) ok("no hard links detected");
else fail(`hard links in the artifact -- GitHub rejects these (${multiLink.length}): ${multiLink.slice(0, 5).join(", ")}`);

/* -------------------------------------------------------------- report */

console.log(`publish directory: ${ROOT}`);
console.log(`total files: ${files.length}\n`);
for (const n of notes) console.log(`  PASS  ${n}`);

if (failures.length) {
  console.error(`\n${"=".repeat(70)}`);
  for (const f of failures) console.error(`  FAIL  ${f}`);
  console.error(`${"=".repeat(70)}`);
  console.error(`\n${failures.length} assertion(s) failed -- not deploying.`);
  process.exit(1);
}

console.log(`\nAll ${notes.length} assertions passed. Artifact is safe to publish.`);
