// / — Brand v3 (approved design: "Tilth Brand v3.dc.html").
// Copy and structure come from the design; brands, services and contact details
// come from the existing content model. SEO, schema and the FormSubmit contact
// integration are carried over unchanged.
import { site, brandExperiencePublic, brandExperienceLabel, homeV3, team, founderPortraitPublic } from "../data.mjs"
import { globalHreflang } from "../content-regional.mjs";
import { orgSchema, websiteSchema, esc } from "../render.mjs";

const path = "/";
// Same endpoint as /contact/ — see the note in src/pages/contact.mjs
const FORM_ACTION = "https://formsubmit.co/1312a0b0464cf419c03910b58a623861";

// The rail loops by translating -50%, so the set is emitted twice. The clone is a
// purely visual duplicate and is hidden from assistive tech, so ten names are
// announced rather than twenty (same contract as the previous build).
const brandItem = (b, hidden) => `<li class="v3-brand" data-v3-brand${hidden ? ' aria-hidden="true"' : ""}>${esc(b.name)}</li>`;
const brandSet = hidden => brandExperiencePublic.map(b => brandItem(b, hidden)).join("");

// Founder plate. Stands in the column the portrait used to hold, so the
// mid-aligned split stays a two-column split rather than leaving a dead half.
//
// It deliberately does NOT restate the years, industry count or market pair:
// all three are already in the stats strip at the top of this page, and the
// section's own heading and lede say them again. Repeating them a third time
// would be filler. What is missing from the page is who she is and which
// sectors that experience covers, so the plate carries the name, the title and
// the sector list from the approved founder bio in team[] -- nothing invented.
const founder = team.find(t => t.approved && /founder/i.test(t.title || "")) || team[0];
const FOUNDER_SECTORS = ["Fintech", "SaaS", "D2C", "Edtech", "Consumer", "Fitness"];

const stat = s => `<div class="v3-stat">
      <div class="v3-stat__v${s.tone ? ` is-${s.tone}` : ""}" data-num>${esc(s.v)}${s.unit ? `<span class="unit">${esc(s.unit)}</span>` : ""}</div>
      <div class="v3-stat__l">${esc(s.label)}</div>
    </div>`;

const methodCell = (m, i) => `<div class="v3-method__cell v3-reveal">
      <div class="v3-method__n${i === 2 ? " is-clay" : ""}">${esc(m.n)}</div>
      <h3>${esc(m.name)}</h3>
      <p>${esc(m.desc)}</p>
    </div>`;

const serviceRow = s => `<a class="v3-srow" href="${s.href}">
    <span class="v3-srow__n">${esc(s.n)}</span>
    <div class="v3-srow__inner">
      <h3 class="v3-srow__title">${esc(s.title)}</h3>
      <p class="v3-srow__body">${esc(s.body)}</p>
      <span class="v3-srow__arrow" aria-hidden="true">→</span>
    </div>
  </a>`;

const indCell = i => `<li class="v3-ind" data-v3-ind>${i.href ? `<a href="${i.href}">${esc(i.label)}</a>` : esc(i.label)}</li>`;

const evCard = c => `<article class="v3-ev" data-v3-case="${c.cat}">
      <div class="v3-ev__top"><span class="v3-ev__tag">${esc(c.tag)}</span><span class="v3-ev__dur">${esc(c.dur)}</span></div>
      <div class="v3-ev__metrics">
        <div><div class="v3-ev__m" data-num>${esc(c.m1)}</div><div class="v3-ev__ml">${esc(c.l1)}</div></div>
        ${c.m2 ? `<div><div class="v3-ev__m is-moss" data-num>${esc(c.m2)}</div><div class="v3-ev__ml">${esc(c.l2)}</div></div>` : ""}
      </div>
      <h3>${esc(c.title)}</h3>
      <p>${esc(c.body)}</p>
    </article>`;

// AGENTIC ADVERTISING DISCOVERY BAND.
//
// A compact, subordinate discovery path to /agentic-advertising/. It is not a
// second hero and not a service: the initiative is in development, so the band
// carries the approved public wording only and asserts no capability, metric,
// client, price or date.
//
// PLACEMENT. Immediately after the commercial services overview and the
// industries rail that belongs with it, and before 04 - EVIDENCE. It is
// deliberately NOT placed between #services and .v3-indrail: those two are one
// commercial unit ("what we do" / "who for") and splitting them would break a
// deliberate pairing. Sitting between the rail and Evidence also keeps it well
// clear of the hero and of the closing conversion area, so the main commercial
// proposition still owns the top and the bottom of the page.
//
// REGISTER. The band is inverted, like 02 - THE 30-SECOND DIAGNOSTIC, which is
// the homepage's existing way of marking a change of register. Its type ramp
// sits a step below .v3-h2's section scale and its vertical rhythm is about
// 0.7 of a full .v3-sec, so it reads as an aside rather than a peer section.
//
// ARTWORK. The existing approved hero derivatives, reused unchanged with the
// manifest's alt text. Lazy here: the band is well below the fold.
const cases = homeV3.cases.filter(c => c.publishApproved);
const first = homeV3.symptoms[0];

// state the diagnostic hydrates from
const symData = {};
homeV3.symptoms.forEach(s => { symData[s.id] = { label: s.label, layer: s.layer, depth: s.depth, pct: s.pct, cause: s.cause, fix: s.fix }; });

const main = `
<section class="v3-hero v3-sec--grid" id="top" data-depth-label="SURFACE">
  <div class="v3-hero__kicker v3-mono">
    <span class="is-moss">${esc(homeV3.kicker.left)}</span>
    <span>${esc(homeV3.kicker.right)}</span>
  </div>

  <h1 class="v3-h1" data-v3-h1>Depth<br>before<br><span class="is-moss">growth</span></h1>

  <div class="v3-strata" data-v3-strata aria-hidden="true">
    ${homeV3.strata.map((l, i) => `<div class="v3-stratum" data-v3-stratum="${i}">
      <span class="v3-stratum__bar"${i === 4 ? " data-v3-deep-bar" : ""}></span>
      <span class="v3-stratum__label"${i === 4 ? " data-v3-deep-label" : ""}>${esc(l)}</span>
    </div>`).join("\n    ")}
  </div>

  <div class="v3-hero__foot">
    <p class="v3-hero__lede">${esc(homeV3.heroLede)}</p>
    <div class="v3-hero__cta">
      <a class="v3-btn" href="/contact/">Discuss your growth project</a>
      <a class="v3-btn v3-btn--ghost" href="#depth">Find your depth →</a>
    </div>
  </div>

  <div class="v3-stats">
    ${homeV3.stats.map(stat).join("\n    ")}
  </div>
  <p class="v3-evnote">${esc(homeV3.statsCaption)}</p>
</section>

<section class="v3-brandsec" id="brand-experience" data-depth-label="EXPERIENCE">
  <div class="v3-brandsec__head">
    <h2 class="v3-mono" style="color:var(--mosstext);margin:0">SELECTED BRAND EXPERIENCE</h2>
    <div class="v3-brandsec__note">${esc(brandExperienceLabel)}</div>
  </div>
  <div class="v3-brandrail" data-v3-brandrail>
    <ul class="v3-brandtrack" data-v3-brandtrack>
      ${brandSet(false)}${brandSet(true)}
    </ul>
  </div>
</section>

<section class="v3-sec" id="problem" data-depth-label="THE PATTERN">
  <div class="v3-split">
    <div>
      <div class="v3-mono v3-eyebrow v3-reveal">01 — THE PATTERN WE KEPT SEEING</div>
      <h2 class="v3-h2 v3-reveal" style="max-width:15ch">Growth doesn't stall on budget. It stalls on the <span data-acc>foundation</span></h2>
      <p class="v3-lede v3-reveal">Teams push more budget through broken tracking, unclear positioning and sites that don't convert. Spend climbs, efficiency drops, and no one can say which part actually worked. More budget just makes the leak more expensive.</p>
    </div>
    <div class="v3-bands" data-v3-bands>
      <div class="v3-band" data-v3-band="0"><span class="v3-band__name">Paid media</span><span class="v3-band__d">SURFACE</span></div>
      <div class="v3-band" data-v3-band="1"><span class="v3-band__name">Creative</span><span class="v3-band__d">SHALLOW</span></div>
      <div class="v3-band" data-v3-band="2"><span class="v3-band__name">Funnel &amp; positioning</span><span class="v3-band__d">MID</span></div>
      <div class="v3-band v3-band--deep" data-v3-band="3">
        <div class="v3-band__row"><span class="v3-band__name">Measurement</span><span class="v3-band__d">DEEP — CONSTRAINT</span></div>
        <p>Most often, the constraint sits here — and every layer above it inherits the error.</p>
      </div>
    </div>
  </div>
</section>

<section class="v3-sec v3-sec--inv" id="depth" data-depth-label="DIAGNOSE">
  <div class="v3-headrow">
    <div>
      <div class="v3-mono" style="color:var(--imut);margin-bottom:20px">02 — THE 30-SECOND DIAGNOSTIC</div>
      <h2 class="v3-h2" style="max-width:16ch">Tell us the symptom. We'll tell you the depth.</h2>
    </div>
    <p class="v3-headrow__note" style="color:var(--imut)">The same answer we'd give on the first call — no form, no wait.</p>
  </div>

  <div class="v3-symrow">
    ${homeV3.symptoms.map((s, i) => `<button class="v3-sym" type="button" data-v3-sym="${s.id}" aria-pressed="${i === 0 ? "true" : "false"}">${esc(s.label)}</button>`).join("\n    ")}
  </div>

  <div class="v3-dxgrid">
    <div class="v3-dx">
      <div class="v3-dx__k">LIKELY DEPTH</div>
      <div class="v3-dx__layer" data-v3-dx-layer>${esc(first.layer)}</div>
      <div class="v3-dx__meter">
        <span class="v3-dx__track"><span class="v3-dx__bar" data-v3-dx-bar style="width:${first.pct}%"></span></span>
        <span class="v3-dx__depth" data-v3-dx-depth>${esc(first.depth)}</span>
      </div>
    </div>
    <div class="v3-dx">
      <div class="v3-dx__k">WHAT'S ACTUALLY HAPPENING</div>
      <p data-v3-dx-cause>${esc(first.cause)}</p>
    </div>
    <div class="v3-dx v3-dx--cta">
      <div class="v3-dx__k">WHERE WE'D START</div>
      <p data-v3-dx-fix>${esc(first.fix)}</p>
      <a class="v3-dx__cta" href="/contact/"><span>Discuss this symptom →</span></a>
    </div>
  </div>
</section>

<section class="v3-sec" id="method" data-depth-label="METHOD">
  <div class="v3-mono v3-eyebrow">03 — HOW WE WORK</div>
  <h2 class="v3-h2" style="max-width:18ch;margin-bottom:48px">Diagnose before you prescribe. Scale only what the system can carry.</h2>
  <div class="v3-method">
    ${homeV3.method.map(methodCell).join("\n    ")}
  </div>
</section>

<section id="services" data-depth-label="SERVICES" style="padding:0 var(--pad) var(--sy)">
  <div class="v3-srow-head">
    <h2 class="v3-h2">One partner. Whole system.</h2>
    <a class="v3-srow-head__all" href="/services/">ALL SERVICES →</a>
  </div>
  ${homeV3.services.map(serviceRow).join("\n  ")}
</section>

<div class="v3-indrail">
  <ul class="v3-indgrid">
    ${homeV3.industries.map(indCell).join("\n    ")}
  </ul>
</div>

<section class="v3-sec v3-sec--inv v3-aaband" id="agentic-advertising" data-depth-label="IN DEVELOPMENT">
  <div class="v3-aaband__grid">
    <div class="v3-aaband__text v3-reveal">
      <p class="v3-mono v3-aaband__k" id="aaband-status"><span class="v3-aaband__dot" aria-hidden="true"></span>In development</p>
      <h2 class="v3-h2">Beyond automation.</h2>
      <p class="v3-aaband__p">A new direction for advertising intelligence, grounded in reliable measurement and human judgement.</p>
      <a class="v3-aaband__cta" href="/agentic-advertising/" aria-describedby="aaband-status">Explore Agentic Advertising <span aria-hidden="true">&rarr;</span></a>
    </div>
    <div class="v3-aaband__art v3-reveal">
      <img src="/assets/agentic-advertising/hero.webp"
           srcset="/assets/agentic-advertising/hero-768.webp 768w, /assets/agentic-advertising/hero.webp 1536w"
           sizes="(min-width: 1024px) 37vw, (min-width: 768px) 440px, 92vw"
           alt="Charcoal architectural structure linking abstract digital ad formats around a green core."
           width="1536" height="1024" loading="lazy" decoding="async">
    </div>
  </div>
</section>

<section class="v3-sec v3-sec--raise" id="evidence" data-depth-label="EVIDENCE">
  <div class="v3-headrow">
    <div>
      <div class="v3-mono v3-eyebrow">04 — EVIDENCE</div>
      <h2 class="v3-h2" style="max-width:15ch">Outcomes over vanity metrics</h2>
    </div>
    <div class="v3-filters">
      ${homeV3.filters.map((f, i) => `<button class="v3-filt" type="button" data-v3-filt="${f.id}" aria-pressed="${i === 0 ? "true" : "false"}">${esc(f.label)}</button>`).join("\n      ")}
    </div>
  </div>
  <div class="v3-evgrid" data-v3-evgrid>
    ${cases.map(evCard).join("\n    ")}
  </div>
  <!-- CLAUDE.md §2C: ALL renders the overview grid, a selected category renders a
       full-width spotlight. Server-rendered so the markup exists without JS; the
       grid is the no-JS default and this stays hidden. -->
  <div class="v3-spot" data-v3-spot hidden>
    <div class="v3-spot__side">
      <div class="v3-spot__top">
        <span class="v3-spot__tag" data-v3-spot-tag></span>
        <span class="v3-spot__rule" aria-hidden="true"></span>
        <span class="v3-spot__dur" data-v3-spot-dur></span>
      </div>
      <h3 class="v3-spot__title" data-v3-spot-title></h3>
      <p class="v3-spot__body" data-v3-spot-body></p>
    </div>
    <div class="v3-spot__metrics">
      <div class="v3-spot__m">
        <div class="v3-spot__mv" data-v3-spot-m1 data-num></div>
        <div class="v3-spot__ml" data-v3-spot-l1></div>
      </div>
      <div class="v3-spot__m is-second">
        <div class="v3-spot__mv is-moss" data-v3-spot-m2 data-num></div>
        <div class="v3-spot__ml" data-v3-spot-l2></div>
      </div>
    </div>
  </div>
  <p class="v3-evnote">SELECTED EXPERIENCE FROM OUR FOUNDER AND CORE TEAM · ANONYMISED UNLESS NAMED WITH PERMISSION</p>
  <script type="application/json" data-v3-casedata>${JSON.stringify(
    Object.fromEntries(cases.map(c => [c.cat, { tag: c.tag, dur: c.dur, title: c.title, body: c.body, m1: c.m1, l1: c.l1, m2: c.m2, l2: c.l2 }]))
  )}</script>
</section>

<section class="v3-sec" id="tools" data-depth-label="TOOLS">
  <div class="v3-split v3-split--mid">
    <div>
      <div class="v3-mono v3-eyebrow">05 — THE TOOLS LAYER</div>
      <h2 class="v3-h2" style="max-width:14ch">The same diagnostics we run, free to use</h2>
      <p class="v3-lede" style="max-width:42ch;margin-top:24px">Free marketing tools and benchmarks, built out of real engagements — unit economics, funnel maths, ad-spend profitability. No signup, no gated PDF.</p>
      <a class="v3-toolslink" href="/tools/">OPEN THE TOOLS HUB →</a>
    </div>
    <div class="v3-calc" data-v3-calc>
      <div class="v3-calc__top"><span style="color:var(--mosstext)">LIVE / UNIT ECONOMICS</span><span style="color:var(--stone)">01</span></div>
      <div class="v3-calc__fields">
        <label>
          <span class="v3-calc__row">Monthly ad spend<output data-v3-out="spend" data-num>₹5,00,000</output></span>
          <input type="range" min="50000" max="3000000" step="50000" value="500000" data-v3-calc-in="spend" aria-label="Monthly ad spend">
        </label>
        <label>
          <span class="v3-calc__row">New customers / month<output data-v3-out="cust" data-num>250</output></span>
          <input type="range" min="10" max="2000" step="10" value="250" data-v3-calc-in="cust" aria-label="New customers per month">
        </label>
        <label>
          <span class="v3-calc__row">Lifetime value per customer<output data-v3-out="ltv" data-num>₹8,000</output></span>
          <input type="range" min="500" max="60000" step="500" value="8000" data-v3-calc-in="ltv" aria-label="Lifetime value per customer">
        </label>
      </div>
      <div class="v3-calc__out">
        <div><div class="v3-calc__k">CAC</div><div class="v3-calc__v" data-v3-out="cac" data-num>₹2,000</div></div>
        <div><div class="v3-calc__k">LTV : CAC</div><div class="v3-calc__v is-moss" data-v3-out="ratio" data-num>4.0×</div></div>
        <div style="min-width:0"><div class="v3-calc__k">VERDICT</div><div class="v3-calc__verdict" data-v3-out="verdict">Healthy. There's room to scale — if tracking can prove it.</div></div>
      </div>
    </div>
  </div>
</section>

<section id="founder" data-depth-label="FOUNDER" style="padding:0 var(--pad) var(--sy)">
  <div class="v3-split v3-split--mid">
    ${founderPortraitPublic
      ? `<div class="v3-portrait v3-reveal"><img src="${esc(founder.photo)}" alt="${esc(founder.name)}, founder of Tilth" width="400" height="500" loading="lazy" decoding="async"></div>`
      : `<div class="v3-fcard v3-reveal">
      <div class="v3-fcard__name" data-num>${esc(founder.name)}</div>
      <div class="v3-mono v3-fcard__role">${esc(founder.title)}</div>
      <div class="v3-mono v3-fcard__label">Selected sectors</div>
      <ul class="v3-fcard__sectors">${FOUNDER_SECTORS.map(s => `
        <li>${esc(s)}</li>`).join("")}
      </ul>
    </div>`}
    <div>
      <div class="v3-mono v3-eyebrow v3-reveal">06 — FOUNDER-LED</div>
      <h2 class="v3-h2 v3-reveal" style="max-width:15ch">10+ years. 10+ industries. Patterns repeat. <span data-acc>Foundations matter</span>.</h2>
      <p class="v3-lede v3-reveal">Tilth is founder-led. Anuja brings 10+ years of hands-on growth experience — running paid media, building affiliate programs and rebuilding the measurement underneath growth, for brands in India and the US. Senior strategy stays on every engagement; you're not handed to a junior team after the pitch.</p>
      <a class="v3-textlink v3-reveal" href="/about/">MEET THE TEAM →</a>
    </div>
  </div>
</section>

<section class="v3-contact" id="contact" data-depth-label="CONTACT">
  <div class="v3-contact__grid">
    <div>
      <div class="v3-mono v3-contact__eyebrow">07 — NEXT STEP</div>
      <h2 class="v3-contact__h">Let's talk about your growth</h2>
      <p class="v3-contact__p">Tell us what you're trying to grow. We'll review the foundations before recommending the work.</p>
      <div class="v3-contact__links">
        <a href="mailto:${esc(site.email)}">${esc(site.email)}</a>
        <a href="tel:${site.phoneHref}">${esc(site.phone)}</a>
      </div>
    </div>
    <form class="v3-form" data-lead-form action="${FORM_ACTION}" method="POST">
      <input type="hidden" name="_subject" value="New growth enquiry — wearetilth.com (homepage)">
      <input type="hidden" name="_template" value="table">
      <input type="hidden" name="_captcha" value="false">
      <input type="hidden" name="_next" value="${site.base}/thank-you/">
      <input type="hidden" name="constraint" data-v3-constraint value="">
      <input type="text" name="_honey" class="v3-hp" tabindex="-1" autocomplete="off" aria-hidden="true">
      <div class="v3-form__inner">
        <label class="v3-field">NAME<input required name="name" type="text" autocomplete="name"></label>
        <label class="v3-field">WORK EMAIL<input required type="email" name="email" autocomplete="email"></label>
        <fieldset class="v3-field" style="border:0;padding:0;margin:0">
          <legend style="padding:0">WHAT'S THE CONSTRAINT?</legend>
          <div class="v3-fsyms">
            ${homeV3.symptoms.map(s => `<button class="v3-fsym" type="button" data-v3-fsym="${s.id}" aria-pressed="false">${esc(s.label)}</button>`).join("\n            ")}
          </div>
        </fieldset>
        <label class="v3-field">ANYTHING ELSE<textarea name="note" rows="3"></textarea></label>
        <button class="v3-submit" type="submit">Send it →</button>
      </div>
    </form>
  </div>
</section>

<script type="application/json" data-v3-symdata>${JSON.stringify(symData)}</script>
`;

export default {
  path,
  shell: "v3",
  shellClass: "v3-home",
  navCta: "Discuss your growth",
  title: "Growth Marketing Agency for India & US Brands | Tilth",
  description: "Tilth is a founder-led growth marketing agency. We strengthen the foundations beneath growth — measurement, funnel, positioning and creative — then scale performance against verified return.",
  ogTitle: "Depth before growth",
  ogDescription: "A growth marketing agency built on stronger foundations. Diagnose before you prescribe; scale only what the system can carry.",
  // Return link for the /india/ + /us/ hub cluster that names this page as
  // x-default. Without it Google ignores the annotation on both hubs.
  hreflang: globalHreflang(site.base, path),
  schema: [websiteSchema(), orgSchema()],
  main
};
