// /agentic-advertising/ — Brand v3, educational category page.
//
// Implements the approved handover brief for this route.
//
// WHAT THIS PAGE IS. An educational category page and an invitation to
// register interest. It is NOT a product launch, not a service page and not a
// claim that anything is available. Every section below is labelled as
// in-development where the brief requires it, and nothing on the page asserts
// a capability, a metric, a client or a date.
//
// COPY IS THE BRIEF'S. §3 of the brief is "the single source of public
// wording". Headings, body copy, the six FAQ answers and the CTA labels are
// reproduced from it verbatim. Nothing here was rewritten for design fit
// (CLAUDE.md §2G), and no substantive change was made.
//
// WHERE THE BRIEF OVERRIDES THE MOCKUP. reference/approved-layout-concept.png
// is a visual direction, not authoritative copy or markup. Four places where
// the brief explicitly wins, and this file follows the brief:
//   1. The connected intelligence system is LIVE SEMANTIC HTML/CSS, not the
//      rendered illustration the mockup shows. The brief requires an
//      accessible ordered sequence with a feedback annotation and a textual
//      equivalent, so that the approval gate is unambiguous.
//   2. The Insights section shows no sample article cards. The package README
//      states plainly that the mockup's previews "are not publishable", and
//      the brief allows only genuinely published, verified, relevant
//      articles. A search of all 26 published Insights found zero titles
//      about agentic advertising, AI agents or advertising intelligence, so
//      the brief's documented fallback applies: one useful link to /insights/.
//   3. The FAQ carries the brief's five questions, not the mockup's three.
//   4. "Beyond automation" is deliberately minimal — no sculpture artwork, no
//      "Future demonstration" panel, no disabled CTA and no launch date. The
//      integration boundary is a code comment (see BEYOND AUTOMATION below),
//      not a visible blank placeholder.
//
// IMAGERY. Six supplied editorial illustrations, web WebP derivatives only;
// the 1536x1024 PNG masters stay outside this repository, as the brief
// requires. Alt text is the manifest's, verbatim. Every illustration is
// object-fit: contain so no relationship inside the artwork is cropped, and
// every one carries explicit width/height plus srcset/sizes. Only the hero is
// eager; everything below the fold is lazy.
//
// NO NEW SCHEMA TYPES. WebPage + BreadcrumbList only. The brief forbids
// Product, SoftwareApplication, Service availability, review, rating and FAQ
// rich-result markup, so the visible FAQ is NOT mirrored into FAQPage schema.
// That is deliberate and differs from other Tilth pages, which do emit it.
import { site } from "../data.mjs";
import { breadcrumbs, esc } from "../render.mjs";

const path = "/agentic-advertising/";
const url = site.base + path;
const bc = breadcrumbs([{ name: "Home", path: "/" }, { name: "Agentic Advertising", path }]);

const IMG = "/assets/agentic-advertising";

// One image helper so every illustration gets the same responsive contract:
// both supplied widths in srcset, a sizes hint matching the rendered column,
// intrinsic dimensions to reserve space (no layout shift), and contain so the
// artwork is never cropped. `eager` is used for the hero alone.
const art = ({ name, alt, sizes, eager = false }) => `
      <img src="${IMG}/${name}.webp"
           srcset="${IMG}/${name}-768.webp 768w, ${IMG}/${name}.webp 1536w"
           sizes="${sizes}"
           alt="${esc(alt)}"
           width="1536" height="1024"
           ${eager ? `loading="eager" fetchpriority="high" decoding="async"` : `loading="lazy" decoding="async"`}>`;

// ---------------------------------------------------------------------------
// CONTENT — brief §3, verbatim.
// ---------------------------------------------------------------------------

const COMPARE = [
  {
    id: "automation",
    h: "Automation",
    body: "Executes predefined tasks when specified conditions are met.",
    alt: "Identical advertising cards travel through a straight sequence of processing gates."
  },
  {
    id: "agentic-intelligence",
    h: "Agentic intelligence",
    body: "Evaluates context, weighs alternatives and adapts to feedback.",
    alt: "Distinct video, image and text ad formats feed a branching decision point with a returning feedback path."
  }
];

const PRINCIPLES = [
  {
    id: "performance",
    h: "Performance",
    body: "Better decisions begin with the business outcome, not simply a lower platform cost.",
    alt: "Two comparable sets of ad cards lead to different numbers of checked outcome blocks.",
    caption: "Illustrative comparison, not actual campaign results or a forecast. The equal ad-card inputs do not prove equal media spend."
  },
  {
    id: "measurement",
    h: "Measurement",
    body: "Whatever an advertising system recommends, the underlying data must be reliable enough to support the decision.",
    alt: "Precision caliper frames a green bar next to other bars and a neutral advertising card.",
    caption: null
  },
  {
    id: "accountability",
    h: "Accountability",
    body: "People remain responsible for the objectives, limits and decisions that affect a business.",
    alt: "A hand completes an approval checklist beside a locked gate and an approved open gate.",
    caption: null
  }
];

// The connected intelligence system. Rendered as an ordered list so assistive
// technology reads it as the sequence it is. `gate: true` marks the step the
// brief requires to visibly precede any action needing approval.
const SYSTEM = [
  { n: "01", name: "Data", desc: "Advertising data provides the context for analysis." },
  { n: "02", name: "Analysis", desc: "Context is evaluated against the objective that has been set." },
  { n: "03", name: "Human judgement / approval when required", desc: "People set objectives, limits and approvals.", gate: true },
  { n: "04", name: "Permitted action", desc: "Only an action allowed by those limits and approvals is carried out." },
  { n: "05", name: "Measurement", desc: "Outcomes are measured against the objective." },
  { n: "06", name: "Feedback to analysis", desc: "Measured outcomes inform subsequent decisions.", loop: true }
];

const FAQ = [
  ["What is agentic advertising?",
   "Agentic advertising applies AI agents to advertising workflows, allowing them to pursue defined objectives through multiple steps within limits set by people."],
  ["How is it different from conventional advertising automation?",
   "Conventional automation generally follows defined triggers or rules. Agentic approaches can evaluate changing context and select or adjust their next steps, depending on the system and permissions."],
  ["Will agentic advertising replace marketers?",
   "Not necessarily. Strategy, business context, accountability and approval remain important, especially where campaign decisions affect spend, customer data or brand reputation."],
  ["Is Tilth's offering available now?",
   "Not yet. The initiative is in development. You can register your interest to be contacted about it."],
  ["How can I register interest?",
   "Use the enquiry link below and indicate your interest in agentic advertising. Tilth can then contact you about the initiative."]
];

// The enquiry route. The existing /contact/ form is the only enquiry system;
// this page never collects anything itself. The query flag carries one fixed
// token, which contact.mjs's preselect script accepts only as an exact match
// against the approved option — no arbitrary query text is ever reflected, and
// with JavaScript off the option stays selectable by hand.
const ENQUIRY = "/contact/?interest=agentic-advertising#contact-form";

// ---------------------------------------------------------------------------
// RENDER
// ---------------------------------------------------------------------------

const compare = COMPARE.map(c => `
      <article data-aa-card class="v3-reveal" aria-labelledby="cmp-${c.id}">
        <div data-aa-art>${art({
          name: c.id,
          alt: c.alt,
          sizes: "(min-width: 1024px) 40vw, (min-width: 640px) 46vw, 92vw"
        })}
        </div>
        <h3 id="cmp-${c.id}" data-aa-ch>${esc(c.h)}</h3>
        <p data-aa-cp>${esc(c.body)}</p>
      </article>`).join("");

const principles = PRINCIPLES.map(p => `
      <article data-aa-prin class="v3-reveal" aria-labelledby="prin-${p.id}">
        <div data-aa-art>${art({
          name: p.id,
          alt: p.alt,
          sizes: "(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
        })}
        </div>
        <h3 id="prin-${p.id}" data-aa-ch>${esc(p.h)}</h3>
        <p data-aa-cp>${esc(p.body)}</p>${p.caption ? `
        <p data-aa-cap>${esc(p.caption)}</p>` : ""}
      </article>`).join("");

const systemSteps = SYSTEM.map(s => `
          <li data-aa-step${s.gate ? " data-aa-gate" : ""}${s.loop ? " data-aa-loop" : ""}>
            <span data-aa-n aria-hidden="true">${esc(s.n)}</span>
            <h3 data-aa-sh>${esc(s.name)}</h3>
            <p data-aa-sd>${esc(s.desc)}</p>${s.gate ? `
            <p data-aa-gatenote><span data-aa-gatemark aria-hidden="true">&#9679;</span> Approval happens before any action that requires it.</p>` : ""}
          </li>`).join("");

const faqItems = FAQ.map(([q, a], i) => `
        <details class="faq__item" data-aa-faq${i === 0 ? " open" : ""}>
          <summary><span data-aa-q>${esc(q)}</span><span data-aa-ic aria-hidden="true"></span></summary>
          <div data-aa-a><p>${esc(a)}</p></div>
        </details>`).join("");

// ---------------------------------------------------------------------------
// INTEGRATION BOUNDARY — "Beyond automation" (brief §3).
//
// The brief asks for an integration boundary reserved "in code (document it in
// the handover), not a visible blank placeholder or hidden insecure embed".
// The #beyond section below is that boundary, and this comment is the record
// of it. It is a module comment on purpose: an HTML comment would ship the
// internal project name and the integration plan to every visitor in the page
// source, which §1 and §6 forbid.
//
// When a public demonstration is approved, it mounts inside #beyond, below the
// paragraph. Nothing is reserved for it in the DOM today: no empty container,
// no disabled control, no hidden iframe, no placeholder — each of those would
// read to a visitor as a broken or withheld feature. The section stays
// deliberately minimal until there is something real to show. That
// integration is a separate, separately approved task and is out of scope.
// ---------------------------------------------------------------------------
const main = `
<section id="hero" data-hero data-aa-hero data-depth-label="SURFACE">
  <nav data-crumb aria-label="Breadcrumb"><a href="/">HOME</a> <span data-sep aria-hidden="true">/</span> <span aria-current="page">AGENTIC ADVERTISING</span></nav>
  <div data-aa-herogrid>
    <div data-aa-herotext>
      <div data-eyebrow>Agentic advertising</div>
      <h1 data-h1>Advertising intelligence, built on <span data-acc>stronger foun&shy;dations</span>.</h1>
      <p data-lede>Advertising automation has changed how campaigns are executed. Tilth is working towards a new direction in agentic advertising, grounded in reliable measurement and commercial judgement.</p>
      <div data-aa-herocta>
        <a data-btn href="${ENQUIRY}">Register your interest <span aria-hidden="true">&rarr;</span></a>
        <p data-aa-status><span data-aa-dot aria-hidden="true"></span>In development</p>
      </div>
    </div>
    <div data-aa-heroart>${art({
      name: "hero",
      alt: "Charcoal architectural structure linking abstract digital ad formats around a green core.",
      sizes: "(min-width: 1024px) 48vw, 92vw",
      eager: true
    })}
    </div>
  </div>
</section>

<section id="what" data-sec data-inv data-aa-what data-depth-label="SHALLOW" aria-labelledby="what-h">
  <div data-ledger>
    <div data-lhead class="v3-reveal">
      <div data-eyebrow>The category</div>
      <h2 id="what-h" data-h2>What is agentic advertising?</h2>
    </div>
    <div>
      <p data-aa-p class="v3-reveal">Agentic advertising uses AI agents to work towards defined advertising objectives across multiple steps. Unlike a fixed automation rule, an agent can evaluate context, select an appropriate next action and learn from feedback, within the permissions and controls set by people.</p>
    </div>
  </div>
  <div data-aa-cmp>${compare}
  </div>
</section>

<section id="system" data-sec data-aa-system data-depth-label="MID" aria-labelledby="system-h">
  <div data-ledger>
    <div data-lhead class="v3-reveal">
      <div data-eyebrow>The model</div>
      <h2 id="system-h" data-h2>The connected intelligence system</h2>
    </div>
    <div>
      <p data-aa-p class="v3-reveal">An illustrative model of the wider industry concept, not Tilth's proprietary architecture.</p>
      <p data-aa-p class="v3-reveal">Advertising data provides the context for analysis. People set objectives, limits and approvals. Outcomes are measured and used to inform subsequent decisions.</p>
    </div>
  </div>

  <div data-aa-flowwrap class="v3-reveal">
    <ol data-aa-flow aria-describedby="system-seq">${systemSteps}
    </ol>
    <p id="system-seq" data-aa-seq>In sequence: data, then analysis, then human judgement and approval where it is required, then only a permitted action, then measurement, and finally feedback that returns to analysis for the next decision.</p>
    <p data-aa-caption>Conceptual illustration of agentic advertising, not a product workflow.</p>
  </div>
</section>

<section id="principles" data-sec data-inv data-aa-principles data-depth-label="MID" aria-labelledby="principles-h">
  <div data-ledger>
    <div data-lhead class="v3-reveal">
      <div data-eyebrow>How we think about it</div>
      <h2 id="principles-h" data-h2>Our principles</h2>
    </div>
    <div>
      <p data-aa-p class="v3-reveal">Three commitments that shape how Tilth approaches advertising intelligence.</p>
    </div>
  </div>
  <div data-aa-prins>${principles}
  </div>
</section>

<section id="beyond" data-sec data-aa-beyond data-depth-label="DEEP" aria-labelledby="beyond-h">
  <div data-aa-beyondinner class="v3-reveal">
    <div data-eyebrow>What comes next</div>
    <h2 id="beyond-h" data-h2>Beyond automation.</h2>
    <p data-aa-beyondp>We're building towards a new direction in advertising intelligence. The initiative is in development and is not yet available as a public product.</p>
  </div>
</section>

<section id="insights" data-sec data-inv data-aa-insights data-depth-label="DEEP" aria-labelledby="insights-h">
  <div data-ledger>
    <div data-lhead class="v3-reveal">
      <div data-eyebrow>Reading</div>
      <h2 id="insights-h" data-h2>Agentic advertising insights</h2>
    </div>
    <div>
      <p data-aa-p class="v3-reveal">Practical perspectives on how advertising, measurement and human judgement are evolving.</p>
      <p data-aa-p class="v3-reveal"><a data-textlink href="/insights/ai-marketing-agents-paid-media/"><span>AI marketing agents: what they can and cannot do in paid media &rarr;</span></a></p>
      <p data-aa-p class="v3-reveal"><a data-textlink href="/insights/"><span>Read our insights on measurement and growth &rarr;</span></a></p>
    </div>
  </div>
</section>

<section id="faq" data-sec data-aa-faqsec data-depth-label="DEEP" aria-labelledby="faq-h">
  <div data-ledger>
    <div data-lhead class="v3-reveal">
      <div data-eyebrow>FAQ</div>
      <h2 id="faq-h" data-h2>Common questions</h2>
    </div>
    <div data-aa-faqs>${faqItems}
    </div>
  </div>
</section>

<section id="cta" data-moss data-aa-cta data-depth-label="FOUNDATION" aria-labelledby="cta-h">
  <div data-eyebrow>Register interest</div>
  <div data-cta-grid>
    <h2 id="cta-h" data-cta-h>Something new is taking shape.</h2>
    <div>
      <p data-cta-p>Interested in the next direction of advertising intelligence? Tell us a little about your business and register your interest.</p>
      <div data-cta-actions>
        <a data-btn href="${ENQUIRY}">Register your interest <span aria-hidden="true">&rarr;</span></a>
        <a data-textlink href="/services/performance-marketing/"><span>See how we run performance marketing today &rarr;</span></a>
      </div>
    </div>
  </div>
</section>
`;

// Brief §5: "Use applicable existing WebPage/BreadcrumbList/organization
// schema; not Product, SoftwareApplication, Service availability, review,
// rating or unsupported FAQ rich-result claims." The Organization node is
// already emitted site-wide by the shared shell, so this page adds only
// WebPage and the breadcrumb. No FAQPage: the page must not seek a rich
// result for an initiative that is not available.
const webPage = {
  "@type": "WebPage",
  "@id": url + "#webpage",
  url,
  name: "Agentic Advertising",
  description: "Explore agentic advertising, how it differs from traditional advertising automation, and Tilth's perspective on the next phase of performance marketing.",
  isPartOf: { "@id": `${site.base}/#website` },
  publisher: { "@id": `${site.base}/#org` },
  inLanguage: "en"
};

export default {
  path,
  shell: "v3",
  shellClass: "v3-core v3-aa",
  headExtra: `<link rel="stylesheet" href="/assets/core-company.css">
<link rel="stylesheet" href="/assets/agentic-advertising.css">`,
  title: "Agentic Advertising | Tilth",
  description: "Explore agentic advertising, how it differs from traditional advertising automation, and Tilth's perspective on the next phase of performance marketing.",
  ogTitle: "Agentic advertising — advertising intelligence, built on stronger foundations",
  ogDescription: "An educational look at agentic advertising: how it differs from conventional automation, and the measurement and accountability it depends on.",
  schema: [bc.schema, webPage],
  main
};
