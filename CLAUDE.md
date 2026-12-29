# TILTH — PERMANENT DESIGN & BUILD INSTRUCTIONS

Persistent for the entire Tilth website redesign. Apply automatically — the user should never need to repeat these.

---

## 1. CANONICAL REFERENCES

**Tilth Brand v3.dc.html** — approved homepage. Source of truth for brand identity, colour, typography, navigation, menu, page rhythm, motion philosophy, depth/layer concept, brand rail, industry treatment, evidence treatment, footer, timezone clocks, interactive TILTH wordmark, responsiveness. Do not redesign unless asked.

**Tilth Services.dc.html** — approved internal-page reference. Source of truth for internal-page typography, spacing, editorial rows, cards, selectable tiles, sticky rails, result layouts, CTA hierarchy, empty-space handling, responsive decisions, touch behaviour, interaction states. Never revert to earlier versions of these components.

---

## 2. KNOWN FAILURE PATTERNS — CHECK BEFORE PRESENTING

**A. Dead/empty columns.** No `content | fixed right column` where the right side is much shorter. A side rail must stay useful through the whole section (active item, context, layer, related links, metrics, CTA). Never fill space with meaningless graphics — change the composition instead.

**B. Grids that fit but look bad.** Auto-fit is not design judgment. No 3+1 orphans, no four squeezed unreadable columns, no uneven button rows. Inspect real content length, then choose deliberate states (4 → 2×2 → 1).

**C. Filtered states must be designed.** Design default, hover/focus, selected, filtered, empty and touch states. Established pattern: ALL = overview grid; selected category = full-width spotlight.

**D. Optical alignment.** `align-items:center` is not proof of centring. Check button labels, tiles, cards, nav controls, numbers, arrows, multi-line labels, AM/PM suffixes, CTA rows. Symmetrical padding where appropriate.

**E. Too many buttons.** Distinguish primary CTA / secondary action / selectable UI / filter / navigation. Hierarchy: selection interface → result → one strong primary CTA → quiet secondary action.

**F. Avoid generic boxes.** Choose the right format: editorial row, divider, sticky rail, spotlight, tile, full-width section, data treatment, accordion, tab, card. No card-in-card-in-card, no huge cards for small text.

**G. Content never changes to fit design.** Never rewrite headlines, shorten copy, invent descriptions/results/proof/claims, rename services or industries, or change SEO wording. The design adapts to the content. Minimal functional microcopy for interactions only.

---

## 3. VISUAL SYSTEM

Carbon `#101310` · Moss `#BEF54F` · Mineral White `#F3F5F1` · Stone `#A7ACA5` · Clay `#E66A3D`

Moss is the main digital accent — focus, selected state, interaction, important proof, active layer, CTA, motion moment. Do not overuse. Clay stays restrained. No purple, blue or unrelated accents.

Type: Syne (display, uppercase) · Chivo (body) · IBM Plex Mono (labels, depth readouts, metrics).

Syne must be served via explicit `@font-face` from `cdn.jsdelivr.net/fontsource/fonts/syne@latest/latin-{600,700,800}-normal.woff2` — its gstatic woff2 fails here. Long display words carry a soft hyphen (`Per&shy;formance`, `foun&shy;dations`, `mar&shy;keting`) so mobile display type is not capped by one unbreakable word; approved for any long word that needs it.

Theme: dark is primary; light is a full counterpart. Inverted sections use `--ibg/--ifg/--imut/--ibody/--iline/--ichip`. Moss-as-text uses `--mosstext` (deep moss in light mode).

---

## 4. DESIGN CHARACTER

Premium, editorial, intelligent, modern, confident, performance-oriented, alive, commercially credible. Not generic SaaS, agency template, eco/agriculture, luxury fashion, experimental Awwwards concept, dashboard, or corporate consulting.

Concept: **DEPTH BEFORE GROWTH** — layers, foundation, diagnosis, cause and effect, connections, systems, depth, structure, transformation. Never literal plants, roots, leaves or soil.

Depth is qualitative, never false-precise metres: SURFACE · SHALLOW · MID · DEEP · FOUNDATION.

---

## 5. TYPOGRAPHY

Homepage hero = largest moment. Internal hero strong but smaller. Section headings clearly below hero. Cards/UI controlled. Body readable (16–17px). Labels small mono (10–12px).

Never allow type to overlap, collide with forms, push buttons out, make cards excessively tall, or orphan words. Fix width, composition, breakpoint, line-height, max-width and layout before shrinking text.

---

## 6. RESPONSIVE

Render and visually inspect at 1440 / 1280 / 1180 / 1024 / 768 / 700 / 390. Never infer from CSS alone. Tablet is not scaled desktop; mobile is not stacked desktop.

Use explicit breakpoint states driven by a layout controller, not clamp/auto-fit guesswork. Reusable patterns: evidence 1200+ → 4 col, 768–1199 → 2×2, mobile → 1. Diagnostic tiles 4×2 → 2×4 → 1. Industry strip evenly distributed ≥700, non-repeating horizontal scroll below.

---

## 6b. CSS-FIRST RESPONSIVE SAFETY

Core responsive layout and typography must be safe **before JavaScript executes**. JS may enhance interaction, but must never be relied on to fix grid structure, heading overlap or breakpoint composition after first paint. Major component layouts must not visibly jump after mount.

Grid columns, gaps, flex direction, nav show/hide and the type scale all live in `<helmet>` media queries, mobile-first. The logic class does only what CSS cannot: measure-and-fit, height equalisation, and interaction.

Two traps that caused real failures here:
- **Unbreakable display type.** Syne cannot break mid-word, so a long word overruns its grid track and paints over the neighbour while staying inside the viewport. Size display type against its **column**, and test with a text-range ink measurement — `getBoundingClientRect()` returns the clamped box and cannot see the overflow.
- **`max-width` in `ch`** scales with font-size, so a shrink-to-fit loop never converges and collapses to its floor. Use px caps. Any fit loop is a safeguard only: shrink solely on a real overrun (>4px), never below ~78% of the authored size, and measure real painted ink via text ranges — `scrollWidth` over-reports on a wrapping block and shrinks type that already fits.
- **Assert the display font actually loaded before trusting any measurement.** Syne's woff2 on `fonts.gstatic.com` fails in this environment (Chivo and IBM Plex Mono from the same stylesheet are fine), so serve Syne from explicit `@font-face` rules pointing at `cdn.jsdelivr.net/fontsource/fonts/syne@latest/latin-{600,700,800}-normal.woff2` and confirm `document.fonts.check('800 1em Syne')` before sizing. A fallback sans is ~55% narrower than Syne, so measuring pre-load silently certifies a broken layout — gate every fit pass on the real face.
- **Derive authored display sizes from the longest word, per breakpoint.** In Syne 800 uppercase "PERFORMANCE" is ~13.26em, so any heading containing it is capped at `columnWidth / 13.26`. Author at or below that and the safeguard stays idle; author above it and it fires on every load — and it cannot rescue a value more than ~22% too large.

When moving sizing out of JS into CSS, confirm every property the JS used to set has a CSS replacement — a missing `font-size` rule silently falls back to the browser default.

---

## 7. SELECTABLE TILE SYSTEM

Separate tiles · ~8px radius · individual borders · ~11px gaps · equal heights · vertically centred, left-aligned labels · controlled line-height · symmetrical padding.

Default: surface fill, restrained border, 1px inset top highlight + faint lower edge. Hover: 1px lift, clearer border. Selected: moss background, carbon text, subtle pressed inset, no lift. Avoid spreadsheet grids, pill shapes, heavy shadows, gloss, neumorphism.

---

## 8. STICKY SIDE RAIL

Must earn its space and update with the active content (visualization → active item → layer → connections → explore link). Cap height with `max-height: calc(100vh - 140px); overflow-y:auto` and hidden scrollbar so its CTA is always reachable. Below the breakpoint, translate the information into an inline/touch component — never just hide it.

**Sticky gotcha:** `overflow-x:hidden` on an ancestor computes `overflow-y:auto` and breaks `position:sticky`. Use `overflow-x:clip`.

---

## 9. MOTION

Three levels: **signature** (one memorable interaction per page type), **narrative** (explains relationship, diagnosis, depth, cause/effect, system behaviour), **ambient** (hover, transition, reveal, micro-interaction).

Avoid fade-up on everything, blobs, particles, floating shapes, unnecessary WebGL, marquees everywhere, movement without purpose. Never repeat another page's signature motion. Respect `prefers-reduced-motion`. Transforms/opacity only, 60fps.

**Scroll reveals must fail safe.** Never animate `clip-path` on a reveal — if the hide/show state desyncs, the content is permanently cut off; opacity + translateY carry the motion with no such risk. The shown state must be idempotent: record it in a `WeakSet` on the instance *and* a `data-shown` attribute, re-show on re-entry rather than re-hiding, and repair at rest (mount rAF + delayed timers + `componentDidUpdate`) — never rely on a scroll event alone, since a page at rest fires none.

---

## 10. GLOBAL COMPONENTS

Navigation: floating pill, transparent at top, moss fill on scroll with everything inverting to carbon. MENU/CLOSE never wrap, stable hit area, real routes, current-page styling. Links ≥1120px, CTA ≥900px, else MENU.

Footer: WORKING ACROSS TIME ZONES — BENGALURU, DUBAI, LONDON, NEW YORK; 12-hour with visible AM/PM via real IANA zones. Interactive TILTH wordmark: visible neutral base (~16%), broad diffused moss pointer reveal, no pinpoint spotlight, no custom cursor, no instant full-green, smooth exit, touch fallback, reduced-motion handling.

Do not redesign global components per page.

---

## 11. BRAND EXPERIENCE

Never imply every listed company is a Tilth client. Qualifier: "Experience from the founder and core team." Do not invent logos.

---

## 12. ROUTES / SEO

Preserve existing routes. Never `#` where a route exists; never link production UI to `.dc.html`. Preserve one H1, heading hierarchy, SEO copy, crawlability, semantic HTML, internal links, accessibility, Core Web Vitals. Never hide essential copy behind JS-only interactions.

---

## 13. WORKFLOW FOR A NEW PAGE

1. Read this file, the homepage, the Services page, the target page's repo content and routes.
2. Inventory the content (H1, sections, CTAs, links, proof, SEO) — do not rewrite it.
3. Decide what this page uniquely must accomplish.
4. Reuse approved patterns; invent only when the system doesn't solve the need.
5. Decide whether it needs one signature interaction.

---

## 14. MANDATORY PRE-SUBMISSION QA

Do not use the user's review as the first QA pass. Render, inspect and refine first. Audit: layout (empty columns, dead areas, orphans, unfinished sections) · typography (overlap, wrapping, optical centring, heading scale) · CTA (hierarchy, alignment, wrapping, hit areas) · interaction states (default, hover, focus, selected, filtered, expanded, touch) · responsive (all seven widths) · empty space · content fidelity vs source copy · motion purpose.

Score internally 1–10 on: Tilth distinctiveness, hierarchy, layout balance, typography, spacing, interaction quality, responsive behaviour, motion, CTA clarity, content fidelity, accessibility. Anything below 8 gets another pass before showing.

---

## 15. DESIGN SYSTEM EVOLUTION

New reusable components are documented as approved patterns only after user approval. Never let an unapproved experiment silently redefine the system.

---

## FINAL PRINCIPLE

Arrive for review already balanced, responsive, content-faithful, motion-considered and recognisably Tilth. Act as designer *and* design QA reviewer.

---

## PAGE SEQUENCE

1. Homepage — approved
2. Services index — approved
3. One representative service-detail page ← next
4. Remaining service details → Industries index → industry detail → Work → Approach → Tools hub → tool → Insights hub → article → About → Contact → US regional → global QA

---

## INSIGHTS PUBLISHING (blog work only)

Applies to work on `/insights/`. The design rules above still govern everything else.

**Scope.** An article change touches only: `src/insights-content.mjs`, `src/insights.mjs`, `tools/generate-insight-cards.py` (one registry row), `assets/insight-cards/<slug>.webp`, and the generated article, hub and `sitemap.xml`. No shared CSS, navigation, footer, tracking, consent, URL or architecture changes. If another file seems necessary, get the owner's approval first.

**Release.** Default is REVIEW for unscheduled work; open a draft PR and do not merge without owner authorization. The owner has granted standing authorization for the scheduled Tilth editorial publishing routine only, after the publishing guard is operational on `main` and GitHub enforces the required `Tilth publish validation` check on up-to-date PRs with no bypass. A push to `main` deploys through GitHub Pages, so a merge is a publish. Never push directly to `main`. For the authorized routine, merge only an eligible PR after all editorial, technical and required CI checks pass. At most one planned new article or substantive refresh per day (IST) and at most six per calendar week (Monday to Sunday, IST), targeting five to six; the cap is never a quota and there is no catch-up publishing. Count releases from merged PRs before starting: each article whose content was substantively updated counts once per release, even when one PR covers several, and changes limited to metadata, byline, category or links do not count. The weekly count resets every Monday. An urgent factual correction may be released separately without using a slot, limited to the wrong passages and anything that depends on them, and must be recorded. Prioritize existing drafts, retain blocked drafts, and do not create duplicates. The routine may merge only when its own prompt contains the line `Publishing mode: LIVE`, which only the owner sets; without it, prepare drafts and publish nothing. Standing authorization does not cover unrelated website, workflow, permission, credential, billing, or security changes. If the guard or required check is unavailable, hold the PR, continue permitted draft work, and report the specific blocker.

**Topic selection.** Before choosing a topic, check the published articles, open and recent PRs, and the owner's approved topic queue in the private editorial tracker, and compare search intent to prevent duplication and keyword cannibalization. If the tracker is inaccessible, report it and hold any publication whose eligibility cannot be verified. Never create another tracker.

**Sources.** In the same run as the release, open and read every primary source behind a material factual, numerical or pricing claim, including claims carried over from an earlier draft. Read the actual page, in a browser where the page needs one, not a page reader's summary of it, and check the source's other relevant pages for contradictions. Search snippets, cached copies, summaries and AI-generated answers are not evidence. For prices, verify unit, billing period, service scope, currency, tax and date. If a source cannot be opened, remove or qualify the claim; if that does not resolve it, hold publication.

**Editorial.** Byline, bio and schema author: Sarvesh Pandey, Co-Founder | Growth & Strategy. Never state years of experience. British/Indian English, answer early, no filler, no unnecessary em dashes. Never invent statistics, keyword volumes, clients, results or sources. Label hypothetical figures, recompute all arithmetic and link primary sources in the text. Check existing articles for the same intent before writing.

**Before review.** The aim is a draft that deserves to pass its first review. The writer completes these steps in order, in the same run. They are not a score or an approval, and they replace none of the gates below.
1. *Brief.* State the reader's problem, the one search intent and what the reader will be able to do afterwards. Cut any section that does not serve it.
2. *Evidence before prose.* Open the source, note its exact words, scope, limits and date, then write the claim. Never draft a claim from memory to check later.
3. *Method test.* Carry out each recommended step as the reader would, on the real platform's documented behaviour. Check that it can be done, that it can give the answer promised at a small reader's volume, and that it does not conflict with the platform's own guidance.
4. *Numbers.* Recompute every figure by code from its stated inputs. Then change the inputs: smaller volume, a result either side of the threshold, a zero, a counterexample.
5. *Validation pass.* Read the built article from start to finish once, as a reviewer looking for reasons to reject it. Tie every claim, instruction, figure and conclusion to its support, apply every lesson below, and fix everything in one batch. Start the first independent review only when nothing is open.
6. *After a HOLD.* Find the cause of each defect and look for the same cause elsewhere in the article. New or changed text is a new draft: repeat steps 2 to 5 on it and on everything that depends on it. Prefer removing or simplifying to adding another condition. If the core method fails, rebuild it or take it out.

**Lessons from earlier reviews.** Apply each one in step 5.
- *Superlatives and absences.* "Lowest", "highest", "all", "only", "none" and "not stated" need a check of the whole source, including collapsed sections and its other pages on the subject.
- *Prices.* Say what each plan includes, including bundled services, its minimum fee or spend limits, and whether tax is added. If a provider's own pages disagree, say so or leave the price out.
- *Similar names, different controls.* For each crawler, setting, tag or report, state which product it affects, what it controls, its default, and any rollout, beta or start date. Never carry one vendor's rule over to another's.
- *Findable instructions.* Confirm that what the reader is told to look for exists in the place named, and say what it means if it is missing.
- *Complete coverage.* Every platform or case the introduction promises has a step in the method. Every problem raised ends in an action, including the platform's own correction route.
- *Differences.* A gap between two measured totals carries the uncertainty of both. Never treat it as if it had been counted directly.
- *Power.* State how likely a recommended test is to give a clear answer, set its decision date in advance, and say what to do if the answer stays unclear.
- *Retests.* Items chosen for poor results tend to improve on a second try. Compare them with untouched items that started equally badly.
- *Pooling.* Do not combine platforms, segments or successive steps where the total can hide one that is failing. Keep unequal extra samples out of group totals.
- *Decision tables.* Run every combination of results through the table, at small and large volumes. Each must reach one sensible action, and none may keep a losing choice running.
- *Strength of wording.* "Clearly", "will", "absent" and "because" must be no firmer than the evidence. Qualify or cut them.

**Learning.** When an independent reviewer reports a material defect, or the same lesser defect recurs, name its root cause in the run report. If a lesson already covers it, sharpen that lesson; add one only for a new, reusable cause. Wording preferences and optional suggestions never become lessons. Keep the list to 15 at most by merging. Lessons are general: no article names, PR numbers, scores or review records. A scheduled run may propose a change to the list in a draft PR titled "Insights rule:" that touches nothing else, but must never merge a change to this file or include one in an article PR.

**Review log.** Every run report lists each independent review: version, score, verdict, material defects with their category, whether each defect came from an earlier correction, and any lesson that should have prevented it. It is private and stays out of this repository.

**Quality gate.** Score at least 9.5/10 with no critical failure and no unresolved critical check. Never raise a score to reach the gate; hold the article and state the blocker. Any material factual error or unsupported claim blocks publication, whatever the overall score.

**Independent review.** Before every merge, two separate agents with fresh context must review the built article, one after the other. The owner requires these agents; do not substitute the writer's own review or a fork of the writer's session. Give each the article, the source links and the review criteria, never the writer's score or reasoning, and never tell the second about the first. Each opens the sources, recomputes the figures and returns a score, defects, and PASS or HOLD. Their verdicts decide; the writer's score is never the final approval. Publish only when both have returned PASS, at 9.5 or above, on the same unchanged commit. Any HOLD or substantive correction resets the count to zero, and both reviews start again with new agents. Never repeat a review on an unchanged version to get a better result. If two separate reviews cannot be run, hold publication.

**Build and check.**
1. Edit the source files, never generated HTML, then run `node build.mjs` twice and confirm identical output.
2. Confirm no unrelated generated page changed.
3. Assemble the publish directory as `.github/workflows/pages.yml` does and run `node .github/scripts/assert-publish-dir.mjs <dir>`. It verifies the expected article slugs, page and cover paths, sitemap, hub, metadata, and permitted published files. New articles must update the source, generated pages, cover and sitemap, not edit the guard to pass. Confirm the `Tilth publish validation` check on the latest up-to-date PR has passed; never bypass failed or missing checks.
4. Render the article and hub at 1440, 768, 390 and 375px in both themes. Check overflow, tables, contrast, focus, fonts and images.
5. Use the actual publication date in the article, schema, index and sitemap. Set `dateModified` and the sitemap `lastmod` to the release date of the last substantive content change; the page shows it as "Last updated". Never move it for a cosmetic or technical change, including link, layout, image, byline or category edits.

**Done means verified live.** After an authorized merge, check the production article, hub card, sitemap, canonical, schema, byline, date and cover. A merge or successful build is not proof of publication.

**Private records.** This repository is public. Keep registers, QA records, source ledgers, tracker content, analytics and credentials out of it, including commit messages and PR text.
