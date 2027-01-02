// Insights content — the authoritative article source.
//
// The /insights/ pages were hand-authored HTML with no other source, so this
// file is that content lifted into one structured module: titles, standfirsts,
// body markup, FAQ text, bios, CTAs, post-meta, hub card copy and the JSON-LD
// graphs, exactly as published. src/pages/insights-index.mjs and
// src/templates/insightArticle.mjs render from here.
//
// NOTHING IS REWRITTEN. No paragraph was shortened, no intro reworded, no
// statistic, example or price figure changed, no caveat removed and no heading
// rewritten for visual fit. The only transformation applied to body markup is
// the frozen design's own structural hook: each <table> (plus its caveat note)
// is wrapped in <div data-tbl> and every cell carries data-th taken from that
// table's own <thead>, so rows can stack below 768px without horizontal page
// scroll. Cell text is untouched.
//
// TAXONOMY (brief SS7, report SS9): three signals exist and are kept separate —
// the hub's 6 category buckets with their published counts, each article's own
// articleSection (9 distinct values, used for the post-meta line and the
// crumb), and src/insights.mjs which deliberately has no taxonomy. None is
// normalised and no article category is renamed. DEFERRED - LATER IA.
//
// FAQ/schema divergence is recorded, not resolved: see the report in the
// implementation notes. Both the visible FAQ and the FAQPage graph are
// preserved exactly as published.

export const insightHub = {
  label: `Insights`,
  h1: `Field notes from the soil.`,
  standfirst: `Practical thinking on tracking, attribution, targeting, and the foundations most marketing skips — written for people who own the numbers.`,
  note: `More field notes are being prepared. Want one on a specific channel? Tell us at <a href="/contact/" style="color:var(--glow);border-bottom:1px solid var(--glow)">contact</a>.`,
  emptyText: `No field notes in this category yet.`,
  meta: {
    "title": "Insights — Field notes on foundation-first marketing | Tilth",
    "description": "Practical thinking on tracking, attribution, targeting, and the marketing foundations most agencies skip. Field notes from Tilth, Bengaluru.",
    "ogTitle": "Insights — Field notes on foundation-first marketing",
    "ogDescription": "Practical thinking on tracking, attribution, targeting, and the foundations most marketing skips.",
    "ogType": "website",
    "ogImage": "https://wearetilth.com/og-image.png",
    "ogLocale": "en_IN",
    "robots": "index, follow"
},
  schema: [
    {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "BreadcrumbList",
                "itemListElement": [
                    {
                        "@type": "ListItem",
                        "position": 1,
                        "name": "Home",
                        "item": "https://wearetilth.com/"
                    },
                    {
                        "@type": "ListItem",
                        "position": 2,
                        "name": "Insights",
                        "item": "https://wearetilth.com/insights/"
                    }
                ]
            },
            {
                "@type": "Blog",
                "@id": "https://wearetilth.com/insights/#blog",
                "name": "Tilth Insights",
                "description": "Field notes on foundation-first marketing — tracking, attribution, targeting, and the work most marketing skips.",
                "url": "https://wearetilth.com/insights/",
                "publisher": {
                    "@type": "Organization",
                    "name": "Tilth",
                    "url": "https://wearetilth.com/"
                },
                "blogPost": [
                    {
                        "@type": "BlogPosting",
                        "headline": "Your startup's first marketing hire: who to hire first",
                        "url": "https://wearetilth.com/insights/first-marketing-hire-startup/",
                        "datePublished": "2026-07-12",
                        "author": {
                            "@type": "Person",
                            "name": "Sarvesh Pandey"
                        }
                    },
                    {
                        "@type": "BlogPosting",
                        "headline": "Marketing budget for an early-stage startup in India: how to set it",
                        "url": "https://wearetilth.com/insights/startup-marketing-budget-india/",
                        "datePublished": "2026-06-28",
                        "author": {
                            "@type": "Person",
                            "name": "Sarvesh Pandey"
                        }
                    },
                    {
                        "@type": "BlogPosting",
                        "headline": "How to choose a marketing agency for your D2C brand in India",
                        "url": "https://wearetilth.com/insights/marketing-agency-for-d2c-brands/",
                        "datePublished": "2026-06-27",
                        "author": {
                            "@type": "Person",
                            "name": "Sarvesh Pandey"
                        }
                    },
                    {
                        "@type": "BlogPosting",
                        "headline": "12 questions to ask before hiring a marketing agency (and the red-flag answers)",
                        "url": "https://wearetilth.com/insights/questions-before-hiring-marketing-agency/",
                        "datePublished": "2026-06-23",
                        "author": {
                            "@type": "Person",
                            "name": "Sarvesh Pandey"
                        }
                    },
                    {
                        "@type": "BlogPosting",
                        "headline": "Marketing agency vs freelancer vs in-house: which is right for your startup?",
                        "url": "https://wearetilth.com/insights/agency-vs-freelancer-vs-inhouse/",
                        "datePublished": "2026-06-23",
                        "author": {
                            "@type": "Person",
                            "name": "Sarvesh Pandey"
                        }
                    },
                    {
                        "@type": "BlogPosting",
                        "headline": "How much does a digital marketing agency cost in India?",
                        "url": "https://wearetilth.com/insights/marketing-agency-cost-india/",
                        "datePublished": "2026-06-23",
                        "author": {
                            "@type": "Person",
                            "name": "Sarvesh Pandey"
                        }
                    },
                    {
                        "@type": "BlogPosting",
                        "headline": "What a marketing foundation audit actually checks (and why it comes first)",
                        "url": "https://wearetilth.com/insights/marketing-foundation-audit/",
                        "datePublished": "2026-06-22",
                        "author": {
                            "@type": "Person",
                            "name": "Sarvesh Pandey"
                        }
                    },
                    {
                        "@type": "BlogPosting",
                        "headline": "How to tell if your ad spend is actually profitable (a 5-minute self-audit)",
                        "url": "https://wearetilth.com/insights/audit-your-ad-spend/",
                        "datePublished": "2026-06-17",
                        "author": {
                            "@type": "Person",
                            "name": "Sarvesh Pandey"
                        }
                    },
                    {
                        "@type": "BlogPosting",
                        "headline": "GA4 conversion tracking: the setup checklist before you scale ads",
                        "url": "https://wearetilth.com/insights/ga4-conversion-tracking/",
                        "datePublished": "2026-06-17",
                        "author": {
                            "@type": "Person",
                            "name": "Sarvesh Pandey"
                        }
                    },
                    {
                        "@type": "BlogPosting",
                        "headline": "Meta Ads not converting? A 7-point tracking audit",
                        "url": "https://wearetilth.com/insights/meta-ads-not-converting/",
                        "datePublished": "2026-06-17",
                        "author": {
                            "@type": "Person",
                            "name": "Sarvesh Pandey"
                        }
                    },
                    {
                        "@type": "BlogPosting",
                        "headline": "Why your affiliate program isn't driving revenue (and how to fix it)",
                        "url": "https://wearetilth.com/insights/affiliate-program-not-converting/",
                        "datePublished": "2026-06-17",
                        "author": {
                            "@type": "Person",
                            "name": "Sarvesh Pandey"
                        }
                    },
                    {
                        "@type": "BlogPosting",
                        "headline": "How to set up conversion tracking on Shopify (GA4 + Meta Pixel)",
                        "url": "https://wearetilth.com/insights/shopify-conversion-tracking-ga4-meta-pixel/",
                        "datePublished": "2026-06-12",
                        "author": {
                            "@type": "Person",
                            "name": "Sarvesh Pandey"
                        }
                    },
                    {
                        "@type": "BlogPosting",
                        "headline": "How much should you spend on Google Ads in India to start?",
                        "url": "https://wearetilth.com/insights/google-ads-budget-india-startups/",
                        "datePublished": "2026-06-07",
                        "author": {
                            "@type": "Person",
                            "name": "Sarvesh Pandey"
                        }
                    },
                    {
                        "@type": "BlogPosting",
                        "headline": "Google Ads vs Meta Ads: which should a startup start with?",
                        "url": "https://wearetilth.com/insights/google-ads-vs-meta-ads-startup/",
                        "datePublished": "2026-06-02",
                        "author": {
                            "@type": "Person",
                            "name": "Sarvesh Pandey"
                        }
                    },
                    {
                        "@type": "BlogPosting",
                        "headline": "Why your SEO isn't bringing leads (and how to fix it)",
                        "url": "https://wearetilth.com/insights/seo-not-bringing-leads/",
                        "datePublished": "2026-05-28",
                        "author": {
                            "@type": "Person",
                            "name": "Sarvesh Pandey"
                        }
                    },
                    {
                        "@type": "BlogPosting",
                        "headline": "How to measure influencer marketing ROI properly",
                        "url": "https://wearetilth.com/insights/measure-influencer-marketing-roi/",
                        "datePublished": "2026-05-23",
                        "author": {
                            "@type": "Person",
                            "name": "Sarvesh Pandey"
                        }
                    },
                    {
                        "@type": "BlogPosting",
                        "headline": "Marketing attribution for small businesses, explained simply",
                        "url": "https://wearetilth.com/insights/marketing-attribution-explained-simply/",
                        "datePublished": "2026-05-18",
                        "author": {
                            "@type": "Person",
                            "name": "Sarvesh Pandey"
                        }
                    },
                    {
                        "@type": "BlogPosting",
                        "headline": "What is performance marketing (and how it differs from digital marketing)?",
                        "url": "https://wearetilth.com/insights/what-is-performance-marketing/",
                        "datePublished": "2026-05-13",
                        "author": {
                            "@type": "Person",
                            "name": "Sarvesh Pandey"
                        }
                    }
                ]
            }
        ]
    }
],
  cats: [
    { id: "all", label: `All`, count: "26" },
    { id: "paid-ads", label: `Paid Ads`, count: "8" },
    { id: "tracking", label: `Tracking &amp; Attribution`, count: "6" },
    { id: "seo-growth", label: `SEO &amp; Growth`, count: "5" },
    { id: "hiring", label: `Hiring &amp; Agencies`, count: "4" },
    { id: "strategy", label: `Strategy`, count: "6" },
  ],
  cards: [
    {
      slug: "edtech-enquiry-to-paid-enrolment", href: "/insights/edtech-enquiry-to-paid-enrolment/", cat: "strategy",
      catLabel: `Strategy`,
      title: "From enquiry to paid enrolment: where edtech marketing loses students",
      excerpt: "Count the students who pay and stay, work out what an enquiry is worth, and check counsellor capacity before you buy more.",
      meta: `13 min read &middot; 2 Jan 2027`,
      read: `Read the article &rarr;`,
      img: `<img class="blog-card__media" src="/assets/insight-cards/edtech-enquiry-to-paid-enrolment.webp" alt="" loading="lazy" width="1200" height="630">`
    },
    {
      slug: "demo-volume-pipeline-problem", href: "/insights/demo-volume-pipeline-problem/", cat: "strategy",
      catLabel: `Strategy`,
      title: "Why demo volume can hide a pipeline problem",
      excerpt: "Bookings up, pipeline flat. How to follow demos to qualified opportunities, work out the rate each campaign needs and decide what to fix, hold or stop.",
      meta: `14 min read &middot; 1 Jan 2027`,
      read: `Read the article &rarr;`,
      img: `<img class="blog-card__media" src="/assets/insight-cards/demo-volume-pipeline-problem.webp" alt="" loading="lazy" width="1200" height="630">`
    },
    {
      slug: "ai-marketing-agents-paid-media", href: "/insights/ai-marketing-agents-paid-media/", cat: "paid-ads",
      catLabel: `Paid Ads`,
      title: "AI marketing agents: what they can and cannot do in paid media",
      excerpt: "Agents can investigate, draft and make narrow changes. They may not notice when they are chasing the wrong number. What to hand over, what to approve and how to test one first.",
      meta: `10 min read &middot; 31 Dec 2026`,
      read: `Read the article &rarr;`,
      img: `<img class="blog-card__media" src="/assets/insight-cards/ai-marketing-agents-paid-media.webp" alt="" loading="lazy" width="1200" height="630">`
    },
    {
      slug: "ai-visibility-audit-b2b", href: "/insights/ai-visibility-audit-b2b/", cat: "seo-growth",
      catLabel: `SEO &amp; Growth`,
      title: "AI visibility audit for B2B websites: a five-step check",
      excerpt: "Do AI assistants name your company when a buyer asks for options, and do they get it right? How to choose the questions, repeat the answers, read the official reports and decide what to fix first.",
      meta: `12 min read &middot; 30 Dec 2026`,
      read: `Read the article &rarr;`,
      img: `<img class="blog-card__media" src="/assets/insight-cards/ai-visibility-audit-b2b.webp" alt="" loading="lazy" width="1200" height="630">`
    },
    {
      slug: "app-user-acquisition-metrics", href: "/insights/app-user-acquisition-metrics/", cat: "tracking",
      catLabel: `Tracking &amp; Attribution`,
      title: "App user acquisition metrics: when cheap installs cost more",
      excerpt: "The campaign with the cheapest installs can have the most expensive customers. How to compare app campaigns on paying users, set a break-even CPI and spot when scaling stops paying.",
      meta: `8 min read &middot; 28 Dec 2026`,
      read: `Read the article &rarr;`,
      img: `<img class="blog-card__media" src="/assets/insight-cards/app-user-acquisition-metrics.webp" alt="" loading="lazy" width="1200" height="630">`
    },
    {
      slug: "paid-media-testing-budget", href: "/insights/paid-media-testing-budget/", cat: "paid-ads",
      catLabel: `Paid Ads`,
      title: `How to build a paid-media testing budget`,
      excerpt: `A testing budget is not a percentage of media spend. It is the money you can deliberately risk to answer a decision that matters &mdash; and the amount depends far more on your conversion volume than on your budget size.`,
      meta: `9 min read &middot; 22 Nov 2026`,
      read: `Read the article &rarr;`,
      img: `<img class="blog-card__media" src="/assets/insight-cards/paid-media-testing-budget.webp" alt="" loading="lazy" width="1200" height="630">`
    },
    {
      slug: "server-side-tracking-worth-it", href: "/insights/server-side-tracking-worth-it/", cat: "tracking",
      catLabel: `Tracking &amp; Attribution`,
      title: `Server-side tracking: when it's worth it and when it isn't`,
      excerpt: `Server-side tracking is an infrastructure choice, not better tracking. A decision framework for whether it solves a real measurement problem for you &mdash; or just adds a system to maintain.`,
      meta: `9 min read &middot; 22 Nov 2026`,
      read: `Read the article &rarr;`,
      img: `<img class="blog-card__media" src="/assets/insight-cards/server-side-tracking-worth-it.webp" alt="" loading="lazy" width="1200" height="630">`
    },
    {
      slug: "paid-social-creative-testing-framework", href: "/insights/paid-social-creative-testing-framework/", cat: "paid-ads",
      catLabel: `Paid Ads`,
      title: `Creative testing for paid social: a system, not random variants`,
      excerpt: `Uploading more ads is not a testing strategy. A practical system for turning customer hypotheses into creative concepts, reading the right signals, and deciding what deserves the next iteration.`,
      meta: `9 min read &middot; 21 Nov 2026`,
      read: `Read the article &rarr;`,
      img: `<img class="blog-card__media" src="/assets/insight-cards/paid-social-creative-testing-framework.webp" alt="" loading="lazy" width="1200" height="630">`
    },
    {
      slug: "first-90-days-new-ad-account", href: "/insights/first-90-days-new-ad-account/", cat: "paid-ads",
      catLabel: `Paid Ads`,
      title: `What to do in the first 90 days of a new ad account`,
      excerpt: `A new account has no history, no baseline CAC and no creative evidence &mdash; which means it is an evidence-building system before it is an optimisation system. A practical operating framework for the first 90 days.`,
      meta: `9 min read &middot; 21 Nov 2026`,
      read: `Read the article &rarr;`,
      img: `<img class="blog-card__media" src="/assets/insight-cards/first-90-days-new-ad-account.webp" alt="" loading="lazy" width="1200" height="630">`
    },
    {
      slug: "geo-holdout-test-marketing", href: "/insights/geo-holdout-test-marketing/", cat: "tracking",
      catLabel: `Tracking &amp; Attribution`,
      title: `How to run a geo holdout test without a data team`,
      excerpt: `Attribution tells you which touchpoint got credit. It can't tell you what would have happened anyway. How to design a geo holdout you can actually trust &mdash; and how to recognise when the answer isn't trustworthy.`,
      meta: `11 min read &middot; 17 Nov 2026`,
      read: `Read the article &rarr;`,
      img: `<img class="blog-card__media" src="/assets/insight-cards/geo-holdout-test-marketing.webp" alt="" loading="lazy" width="1200" height="630">`
    },
    {
      slug: "fintech-marketing-compliance-india", href: "/insights/fintech-marketing-compliance-india/", cat: "strategy",
      catLabel: `Strategy`,
      title: `Marketing for fintech in India: how compliance changes the playbook`,
      excerpt: `Compliance isn't a legal review bolted onto the end of a campaign — it changes what you can promise, who can say it and how fast you ship. How to build the operating system around that.`,
      meta: `9 min read · 12 Nov 2026`,
      read: `Read the article →`,
      img: `<img class="blog-card__media" src="/assets/insight-cards/fintech-marketing-compliance-india.webp" alt="" loading="lazy" width="1200" height="630">`
    },
    {
      slug: "b2b-saas-marketing-india", href: "/insights/b2b-saas-marketing-india/", cat: "strategy",
      catLabel: `Strategy`,
      title: `Marketing for Indian SaaS: why the B2C playbook breaks`,
      excerpt: `The tactics that work in D2C fail in SaaS for structural reasons — the user isn't the buyer, a demo isn't revenue, and the signal arrives months after the click. What to measure instead.`,
      meta: `9 min read · 11 Nov 2026`,
      read: `Read the article →`,
      img: `<img class="blog-card__media" src="/assets/insight-cards/b2b-saas-marketing-india.webp" alt="" loading="lazy" width="1200" height="630">`
    },
    {
      slug: "break-even-roas", href: "/insights/break-even-roas/", cat: "paid-ads",
      catLabel: `Paid Ads`,
      title: `Break-even ROAS: the ROAS your ads actually need`,
      excerpt: `ROAS above break-even isn't the same as a profitable business. How to calculate the figure from contribution margin, why gross margin misleads, and where the number stops being useful.`,
      meta: `8 min read · 11 Nov 2026`,
      read: `Read the article →`,
      img: `<img class="blog-card__media" src="/assets/insight-cards/break-even-roas.webp" alt="" loading="lazy" width="1200" height="630">`
    },
    {
      slug: "first-marketing-hire-startup", href: "/insights/first-marketing-hire-startup/", cat: "strategy",
      catLabel: `Strategy`,
      title: `Your startup's first marketing hire: who to hire first`,
      excerpt: `Founders usually ask "SEO or paid ads person?" — the wrong first question. Who your first marketing hire should actually be, how to benchmark compensation in India in 2026, and how to set them up to succeed.`,
      meta: `8 min read · 12 Jul 2026`,
      read: `Read the article →`,
      img: `<img class="blog-card__media" src="/assets/insight-cards/first-marketing-hire-startup.webp" alt="" loading="lazy" width="1200" height="630">`
    },
    {
      slug: "startup-marketing-budget-india", href: "/insights/startup-marketing-budget-india/", cat: "strategy",
      catLabel: `Strategy`,
      title: `Marketing budget for an early-stage startup in India`,
      excerpt: `"What percentage should we spend?" is the wrong first question. How to set a startup marketing budget tied to your CAC, not a rule of thumb — and why tracking has to come before the spend.`,
      meta: `8 min read · 28 Jun 2026`,
      read: `Read the article →`,
      img: `<img class="blog-card__media" src="/assets/insight-cards/startup-marketing-budget-india.webp" alt="" loading="lazy" width="1200" height="630">`
    },
    {
      slug: "marketing-agency-for-d2c-brands", href: "/insights/marketing-agency-for-d2c-brands/", cat: "hiring",
      catLabel: `Hiring &amp; Agencies`,
      title: `How to choose a marketing agency for your D2C brand in India`,
      excerpt: `D2C fails differently — and most agencies pitch the same generic deck. What actually matters when choosing a D2C marketing agency: D2C experience, retention, honest tracking, and the red flags to walk from.`,
      meta: `8 min read · 27 Jun 2026`,
      read: `Read the article →`,
      img: `<img class="blog-card__media" src="/assets/insight-cards/marketing-agency-for-d2c-brands.webp" alt="" loading="lazy" width="1200" height="630">`
    },
    {
      slug: "questions-before-hiring-marketing-agency", href: "/insights/questions-before-hiring-marketing-agency/", cat: "hiring",
      catLabel: `Hiring &amp; Agencies`,
      title: `12 questions to ask before hiring a marketing agency`,
      excerpt: `The pitch always sounds good. These twelve questions — on strategy, reporting, team, and terms — and their red-flag answers tell you what's really underneath it before you sign.`,
      meta: `9 min read · 23 Jun 2026`,
      read: `Read the article →`,
      img: `<img class="blog-card__media" src="/assets/insight-cards/questions-before-hiring-marketing-agency.webp" alt="" loading="lazy" width="1200" height="630">`
    },
    {
      slug: "agency-vs-freelancer-vs-inhouse", href: "/insights/agency-vs-freelancer-vs-inhouse/", cat: "hiring",
      catLabel: `Hiring &amp; Agencies`,
      title: `Marketing agency vs freelancer vs in-house: which is right for your startup?`,
      excerpt: `Hire an agency, bring on a freelancer, or build in-house? An honest comparison of costs and trade-offs for early-stage startups — plus the one thing that matters more than who you hire.`,
      meta: `8 min read · 23 Jun 2026`,
      read: `Read the article →`,
      img: `<img class="blog-card__media" src="/assets/insight-cards/agency-vs-freelancer-vs-inhouse.webp" alt="" loading="lazy" width="1200" height="630">`
    },
    {
      slug: "marketing-agency-cost-india", href: "/insights/marketing-agency-cost-india/", cat: "hiring",
      catLabel: `Hiring &amp; Agencies`,
      title: `How much does a digital marketing agency cost in India?`,
      excerpt: `Published monthly fees from named Indian providers, what they leave out, and how to compare two quotes.`,
      meta: `8 min read · 23 Jun 2026`,
      read: `Read the article →`,
      img: `<img class="blog-card__media" src="/assets/insight-cards/marketing-agency-cost-india.webp" alt="" loading="lazy" width="1200" height="630">`
    },
    {
      slug: "marketing-foundation-audit", href: "/insights/marketing-foundation-audit/", cat: "tracking",
      catLabel: `Tracking &amp; Attribution`,
      title: `What a marketing foundation audit actually checks`,
      excerpt: `Most budgets are scaled on numbers nobody has checked. Here's exactly what a marketing foundation audit reviews — tracking, attribution, targeting, partnerships — and why it comes before you spend more.`,
      meta: `7 min read · 22 Jun 2026`,
      read: `Read the article →`,
      img: `<img class="blog-card__media" src="/assets/insight-cards/marketing-foundation-audit.webp" alt="" loading="lazy" width="1200" height="630">`
    },
    {
      slug: "audit-your-ad-spend", href: "/insights/audit-your-ad-spend/", cat: "paid-ads",
      catLabel: `Paid Ads`,
      title: `How to tell if your ad spend is actually profitable (a 5-minute self-audit)`,
      excerpt: `Busy dashboards are not the same as profit. Here are five checks you can run today to find out whether your ad budget is building the business — or quietly leaking out the bottom.`,
      meta: `5 min read · 17 Jun 2026`,
      read: `Read the article →`,
      img: `<img class="blog-card__media" src="/assets/insight-cards/audit-your-ad-spend.webp" alt="" loading="lazy" width="1200" height="630">`
    },
    {
      slug: "ga4-conversion-tracking", href: "/insights/ga4-conversion-tracking/", cat: "tracking",
      catLabel: `Tracking &amp; Attribution`,
      title: `GA4 conversion tracking: the setup checklist before you scale ads`,
      excerpt: `If GA4 is reporting the wrong conversions, every ad decision downstream is built on a lie. A practical checklist to get it right before you spend more.`,
      meta: `6 min read · 17 Jun 2026`,
      read: `Read the article →`,
      img: `<img class="blog-card__media" src="/assets/insight-cards/ga4-conversion-tracking.webp" alt="" loading="lazy" width="1200" height="630">`
    },
    {
      slug: "meta-ads-not-converting", href: "/insights/meta-ads-not-converting/", cat: "paid-ads",
      catLabel: `Paid Ads`,
      title: `Meta Ads not converting? A 7-point tracking audit`,
      excerpt: `Before you blame the creative or the audience, rule out tracking. Seven checks — pixel, Conversions API, events, attribution — that catch the real culprit.`,
      meta: `6 min read · 17 Jun 2026`,
      read: `Read the article →`,
      img: `<img class="blog-card__media" src="/assets/insight-cards/meta-ads-not-converting.webp" alt="" loading="lazy" width="1200" height="630">`
    },
    {
      slug: "affiliate-program-not-converting", href: "/insights/affiliate-program-not-converting/", cat: "seo-growth",
      catLabel: `SEO &amp; Growth`,
      title: `Why your affiliate program isn't driving revenue (and how to fix it)`,
      excerpt: `Plenty of partners, plenty of clicks, almost no revenue. Seven reasons your affiliate channel looks busy but contributes nothing — and how to rebuild it.`,
      meta: `6 min read · 17 Jun 2026`,
      read: `Read the article →`,
      img: `<img class="blog-card__media" src="/assets/insight-cards/affiliate-program-not-converting.webp" alt="" loading="lazy" width="1200" height="630">`
    },
    {
      slug: "shopify-conversion-tracking-ga4-meta-pixel", href: "/insights/shopify-conversion-tracking-ga4-meta-pixel/", cat: "tracking",
      catLabel: `Tracking &amp; Attribution`,
      title: `How to set up conversion tracking on Shopify (GA4 + Meta Pixel)`,
      excerpt: `Most Shopify stores have "tracking installed" and still can't trust the numbers. A step-by-step guide to setting up GA4 and Meta Pixel — with Conversions API — correctly, including the checkout tracking trap most setups miss.`,
      meta: `8 min read · 12 Jun 2026`,
      read: `Read the article →`,
      img: `<img class="blog-card__media" src="/assets/insight-cards/shopify-conversion-tracking-ga4-meta-pixel.webp" alt="" loading="lazy" width="1200" height="630">`
    },
    {
      slug: "google-ads-budget-india-startups", href: "/insights/google-ads-budget-india-startups/", cat: "paid-ads",
      catLabel: `Paid Ads`,
      title: `How much should you spend on Google Ads in India to start?`,
      excerpt: `"What's the minimum budget?" is the wrong first question. How to calculate a starting Google Ads budget from your target CAC, expected cost-per-click, conversion rate and the evidence you need before judging the test.`,
      meta: `8 min read · 7 Jun 2026`,
      read: `Read the article →`,
      img: `<img class="blog-card__media" src="/assets/insight-cards/google-ads-budget-india-startups.webp" alt="" loading="lazy" width="1200" height="630">`
    },
    {
      slug: "google-ads-vs-meta-ads-startup", href: "/insights/google-ads-vs-meta-ads-startup/", cat: "paid-ads",
      catLabel: `Paid Ads`,
      title: `Google Ads vs Meta Ads: which should a startup start with?`,
      excerpt: `You can't run both channels well on a limited budget. The real difference between Google Ads and Meta Ads — intent versus discovery — and a straightforward way to decide which one earns your first rupee.`,
      meta: `8 min read · 2 Jun 2026`,
      read: `Read the article →`,
      img: `<img class="blog-card__media" src="/assets/insight-cards/google-ads-vs-meta-ads-startup.webp" alt="" loading="lazy" width="1200" height="630">`
    },
    {
      slug: "seo-not-bringing-leads", href: "/insights/seo-not-bringing-leads/", cat: "seo-growth",
      catLabel: `SEO &amp; Growth`,
      title: `Why your SEO isn't bringing leads (and how to fix it)`,
      excerpt: `Traffic is climbing and leads aren't. This is almost never "SEO doesn't work" — it's usually one of five specific, fixable problems. Here's how to find which one you have.`,
      meta: `7 min read · 28 May 2026`,
      read: `Read the article →`,
      img: `<img class="blog-card__media" src="/assets/insight-cards/seo-not-bringing-leads.webp" alt="" loading="lazy" width="1200" height="630">`
    },
    {
      slug: "measure-influencer-marketing-roi", href: "/insights/measure-influencer-marketing-roi/", cat: "seo-growth",
      catLabel: `SEO &amp; Growth`,
      title: `How to measure influencer marketing ROI properly`,
      excerpt: `"It got a lot of engagement" is not an ROI number. The metrics that actually predict revenue, the tracking setup that has to happen before you brief anyone, and a simple formula to calculate real return.`,
      meta: `7 min read · 23 May 2026`,
      read: `Read the article →`,
      img: `<img class="blog-card__media" src="/assets/insight-cards/measure-influencer-marketing-roi.webp" alt="" loading="lazy" width="1200" height="630">`
    },
    {
      slug: "marketing-attribution-explained-simply", href: "/insights/marketing-attribution-explained-simply/", cat: "tracking",
      catLabel: `Tracking &amp; Attribution`,
      title: `Marketing attribution for small businesses, explained simply`,
      excerpt: `"Attribution" sounds built to confuse founders into hiring someone. It's a simple idea: which touchpoint gets credit for a sale? What that means in plain English, and which model actually makes sense for a small business.`,
      meta: `7 min read · 18 May 2026`,
      read: `Read the article →`,
      img: `<img class="blog-card__media" src="/assets/insight-cards/marketing-attribution-explained-simply.webp" alt="" loading="lazy" width="1200" height="630">`
    },
    {
      slug: "what-is-performance-marketing", href: "/insights/what-is-performance-marketing/", cat: "seo-growth",
      catLabel: `SEO &amp; Growth`,
      title: `What is performance marketing (and how it differs from digital marketing)?`,
      excerpt: `The two terms get used interchangeably, and that mix-up leads to real budgeting mistakes. A plain definition of performance marketing, and why the whole approach depends on tracking you can actually trust.`,
      meta: `6 min read · 13 May 2026`,
      read: `Read the article →`,
      img: `<img class="blog-card__media" src="/assets/insight-cards/what-is-performance-marketing.webp" alt="" loading="lazy" width="1200" height="630">`
    },
  ]
};

export const insightArticles = [
{
  "slug": "edtech-enquiry-to-paid-enrolment",
  "section": "Strategy",
  "readTime": "13 min read",
  "date": "2 Jan 2027",
  "h1": "From enquiry to paid enrolment: where edtech marketing loses students",
  "standfirst": "Cheap enquiries can fill a call list without filling a course. Here is how to count the students who pay and stay, decide what an enquiry is worth, and find the stage to fix first.",
  "bylineImg": "",
  "bylineWho": "Sarvesh Pandey &middot; Co-Founder | Growth &amp; Strategy",
  "meta": {
    "title": "Edtech Marketing: Enquiry to Paid Enrolment | Tilth",
    "description": "Plenty of course enquiries, too few paying students? Count enrolments after refunds, work out what an enquiry is worth and find the stage to fix first.",
    "canonical": "https://wearetilth.com/insights/edtech-enquiry-to-paid-enrolment/",
    "robots": "index, follow",
    "ogTitle": "From enquiry to paid enrolment: where edtech marketing loses students",
    "ogDescription": "Plenty of course enquiries, too few paying students? Count enrolments after refunds, work out what an enquiry is worth and find the stage to fix first.",
    "ogType": "article",
    "ogImage": "https://wearetilth.com/assets/insight-cards/edtech-enquiry-to-paid-enrolment.webp",
    "ogLocale": "en_IN",
    "twTitle": "From enquiry to paid enrolment: where edtech marketing loses students",
    "twDescription": "Plenty of course enquiries, too few paying students? Count enrolments after refunds, work out what an enquiry is worth and find the stage to fix first.",
    "twImage": "https://wearetilth.com/assets/insight-cards/edtech-enquiry-to-paid-enrolment.webp"
  },
  "schema": [
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://wearetilth.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Insights",
              "item": "https://wearetilth.com/insights/"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "From enquiry to paid enrolment: where edtech marketing loses students",
              "item": "https://wearetilth.com/insights/edtech-enquiry-to-paid-enrolment/"
            }
          ]
        },
        {
          "@type": "BlogPosting",
          "headline": "From enquiry to paid enrolment: where edtech marketing loses students",
          "description": "Plenty of course enquiries, too few paying students? Count enrolments after refunds, work out what an enquiry is worth and find the stage to fix first.",
          "image": "https://wearetilth.com/assets/insight-cards/edtech-enquiry-to-paid-enrolment.webp",
          "datePublished": "2027-01-02",
          "dateModified": "2027-01-02",
          "inLanguage": "en-IN",
          "url": "https://wearetilth.com/insights/edtech-enquiry-to-paid-enrolment/",
          "mainEntityOfPage": "https://wearetilth.com/insights/edtech-enquiry-to-paid-enrolment/",
          "articleSection": "Strategy",
          "keywords": [
            "edtech marketing",
            "enquiry to enrolment conversion",
            "cost per enrolment",
            "student acquisition cost",
            "counsellor capacity",
            "course refunds"
          ],
          "author": {
            "@type": "Person",
            "name": "Sarvesh Pandey",
            "jobTitle": "Co-Founder | Growth & Strategy"
          },
          "publisher": {
            "@type": "Organization",
            "name": "Tilth",
            "url": "https://wearetilth.com/",
            "logo": {
              "@type": "ImageObject",
              "url": "https://wearetilth.com/assets/brand/logo-carbon.png"
            }
          },
          "wordCount": 3140
        }
      ]
    }
  ],
  "faqHeading": "",
  "faq": [],
  "bio": {
    "img": "",
    "html": "<strong>Sarvesh Pandey</strong> is Co-Founder | Growth &amp; Strategy at <a href=\"/\">Tilth</a>. He writes about acquisition, growth strategy and marketing measurement."
  },
  "cta": {
    "heading": "See which campaigns bring students who stay",
    "body": "If your reports stop at enquiries, start by linking spend to paid and kept enrolments. Our <a href=\"/services/growth-strategy-measurement/\">growth strategy and measurement</a> work sets up the stages and checks that the data holds together. We also do <a href=\"/industries/edtech/\">growth marketing for edtech companies</a>.",
    "href": "/contact/",
    "label": "Discuss your growth project"
  },
  "bodyHtml": "<p>If your course gets plenty of enquiries but too few paying students, start by changing what you count. An enrolment is a student who has paid and is still enrolled after your refund window closes. Work back from that number for each campaign and you can answer three questions: what an enquiry is worth, which stage is losing people, and whether your counsellors can handle any more.</p>\n\n    <p>This guide is for courses sold through a conversation, where someone enquires, a counsellor calls and payment follows. If people buy straight from your website, you need a checkout review instead.</p>\n\n    <h2 id=\"count-enrolments\">Count an enrolment when the money stays</h2>\n\n    <p>Marketing may report form fills, counsellors may report verbal yeses and finance may report money received. All three can be right while the business misses its target. Agree one definition for each stage.</p>\n\n    <div data-tbl=\"\"><table data-stack=\"\" class=\"price-table\">\n<thead>\n<tr><th scope=\"col\">Stage</th><th scope=\"col\">Count it when</th><th scope=\"col\">Watch out for</th></tr>\n</thead>\n<tbody>\n<tr>\n<td data-th=\"Stage\">Enquiry</td>\n<td data-th=\"Count it when\">A person asks about a course for the first time</td>\n<td data-th=\"Watch out for\">The same family enquiring twice, test entries and existing students</td>\n</tr>\n<tr>\n<td data-th=\"Stage\">Reached</td>\n<td data-th=\"Count it when\">A counsellor has spoken to the learner, or to the person who will pay</td>\n<td data-th=\"Watch out for\">Unanswered calls and messages with no reply</td>\n</tr>\n<tr>\n<td data-th=\"Stage\">Eligible</td>\n<td data-th=\"Count it when\">They meet the entry requirements, can attend the schedule and know the fee</td>\n<td data-th=\"Watch out for\">Polite interest with no start date</td>\n</tr>\n<tr>\n<td data-th=\"Stage\">Paid</td>\n<td data-th=\"Count it when\">The first payment has reached your account</td>\n<td data-th=\"Watch out for\">Payment links sent, and loans approved but not yet paid out to you</td>\n</tr>\n<tr>\n<td data-th=\"Stage\">Kept</td>\n<td data-th=\"Count it when\">The refund window has closed, the student has not withdrawn and nothing is overdue</td>\n<td data-th=\"Watch out for\">Students marked as enrolled on the day they paid</td>\n</tr>\n</tbody>\n</table></div>\n\n    <p>Record who you spoke to as well. For school-age courses, the learner and the payer are usually different people, and a call with only one of them may not settle anything.</p>\n\n    <p>Then group people by the date they enquired, and give every group the same time to pay and pass the refund window. Dividing this month's enrolments by this month's enquiries mixes two sets of people. Compare like with like on season too: an exam-season intake against the previous one, not against a quiet month.</p>\n\n    <h2 id=\"worked-example\">An example: cheaper enquiries, fewer students who stay</h2>\n\n    <p>These figures are hypothetical, not a Tilth client result or a benchmark. An online course costs ₹40,000 before tax. Teaching and supporting one student costs ₹16,000, which leaves a contribution of ₹24,000. Two campaigns ran in the same month. Every enquiry has since had 60 days to pay, and every payment has passed a 14-day refund window.</p>\n\n    <div data-tbl=\"\"><table data-stack=\"\" class=\"price-table\">\n<thead>\n<tr><th scope=\"col\">Measure</th><th scope=\"col\">Search campaign</th><th scope=\"col\">Social campaign</th></tr>\n</thead>\n<tbody>\n<tr>\n<td data-th=\"Measure\">Media spend</td>\n<td data-th=\"Search campaign\">₹3,00,000</td>\n<td data-th=\"Social campaign\">₹3,00,000</td>\n</tr>\n<tr>\n<td data-th=\"Measure\">Enquiries</td>\n<td data-th=\"Search campaign\">500</td>\n<td data-th=\"Social campaign\">1,500</td>\n</tr>\n<tr>\n<td data-th=\"Measure\">Cost per enquiry</td>\n<td data-th=\"Search campaign\">₹600</td>\n<td data-th=\"Social campaign\">₹200</td>\n</tr>\n<tr>\n<td data-th=\"Measure\">Reached</td>\n<td data-th=\"Search campaign\">400 (80% of enquiries)</td>\n<td data-th=\"Social campaign\">750 (50% of enquiries)</td>\n</tr>\n<tr>\n<td data-th=\"Measure\">Eligible</td>\n<td data-th=\"Search campaign\">240 (60% of reached)</td>\n<td data-th=\"Social campaign\">225 (30% of reached)</td>\n</tr>\n<tr>\n<td data-th=\"Measure\">Paid</td>\n<td data-th=\"Search campaign\">48 (20% of eligible)</td>\n<td data-th=\"Social campaign\">45 (20% of eligible)</td>\n</tr>\n<tr>\n<td data-th=\"Measure\">Kept</td>\n<td data-th=\"Search campaign\">42 (88% of paid)</td>\n<td data-th=\"Social campaign\">27 (60% of paid)</td>\n</tr>\n<tr>\n<td data-th=\"Measure\">Media cost per paid enrolment</td>\n<td data-th=\"Search campaign\">₹6,250</td>\n<td data-th=\"Social campaign\">₹6,667</td>\n</tr>\n<tr>\n<td data-th=\"Measure\">Media cost per kept enrolment</td>\n<td data-th=\"Search campaign\">₹7,143</td>\n<td data-th=\"Social campaign\">₹11,111</td>\n</tr>\n</tbody>\n</table></div>\n\n    <p>On cost per enquiry, social is three times as good. On paid enrolments, the two look almost level. Only the last row shows that a kept student from social costs 56% more in media.</p>\n\n    <p>Media is not the whole cost either. Suppose each enquiry takes about 20 minutes of a counsellor's time, including failed calls, and that time costs ₹450 an hour. That adds ₹150 to every enquiry, good or bad.</p>\n\n    <div data-tbl=\"\"><table data-stack=\"\" class=\"price-table\">\n<thead>\n<tr><th scope=\"col\">After counselling time</th><th scope=\"col\">Search campaign</th><th scope=\"col\">Social campaign</th></tr>\n</thead>\n<tbody>\n<tr>\n<td data-th=\"After counselling time\">Counselling hours</td>\n<td data-th=\"Search campaign\">167</td>\n<td data-th=\"Social campaign\">500</td>\n</tr>\n<tr>\n<td data-th=\"After counselling time\">Counselling cost</td>\n<td data-th=\"Search campaign\">₹75,000</td>\n<td data-th=\"Social campaign\">₹2,25,000</td>\n</tr>\n<tr>\n<td data-th=\"After counselling time\">Media and counselling cost per kept enrolment</td>\n<td data-th=\"Search campaign\">₹8,929</td>\n<td data-th=\"Social campaign\">₹19,444</td>\n</tr>\n<tr>\n<td data-th=\"After counselling time\">Contribution from kept students</td>\n<td data-th=\"Search campaign\">₹10,08,000</td>\n<td data-th=\"Social campaign\">₹6,48,000</td>\n</tr>\n<tr>\n<td data-th=\"After counselling time\">Left after media and counselling</td>\n<td data-th=\"Search campaign\">₹6,33,000</td>\n<td data-th=\"Social campaign\">₹1,23,000</td>\n</tr>\n</tbody>\n</table></div>\n\n    <p>Social still makes money here, so \"switch it off\" would be the wrong conclusion. It makes much less, and it uses three times the counselling hours to do it. To keep the sums short, the example assumes that students who leave get a full refund and cost nothing to teach. If yours start classes before they leave, subtract that cost too.</p>\n\n    <h2 id=\"enquiry-value\">Work out what an enquiry is worth</h2>\n\n    <p>You can turn this into a limit for each campaign:</p>\n\n    <p><strong>Break-even media cost per enquiry = (kept enrolments ÷ enquiries × contribution per kept enrolment) − counselling cost per enquiry</strong></p>\n\n    <ul>\n<li><strong>Search:</strong> 42 ÷ 500 × ₹24,000 − ₹150 = ₹1,866. It pays ₹600.</li>\n<li><strong>Social:</strong> 27 ÷ 1,500 × ₹24,000 − ₹150 = ₹282. It pays ₹200.</li>\n</ul>\n\n    <p>This is why one cost-per-lead target for every channel does harm. A ₹500 target would stop the search campaign, which is the better one, and approve social enquiries that lose money at anything above ₹282.</p>\n\n    <p>Break-even leaves nothing for salaries outside counselling, software, rent or profit. Take those out of the contribution first if you want a target and not just a limit. If students pay in instalments, use the amount that earlier groups actually went on to pay, not the full fee.</p>\n\n    <h2 id=\"decide\">Decide what to do with each campaign</h2>\n\n    <p>Small numbers of enrolments move around by chance. Before you act on the limit, compare the kept enrolments you have with the number you needed:</p>\n\n    <p><strong>Kept enrolments needed = (media spend + counselling cost) ÷ contribution per kept enrolment</strong></p>\n\n    <p>Search needed 15.6 and got 42. Social needed 21.9 and got 27.</p>\n\n    <div data-tbl=\"\"><table data-stack=\"\" class=\"price-table\">\n<thead>\n<tr><th scope=\"col\">Once the group has had its full time</th><th scope=\"col\">What to do</th></tr>\n</thead>\n<tbody>\n<tr>\n<td data-th=\"Once the group has had its full time\">You needed fewer than 10</td>\n<td data-th=\"What to do\">Too early to say, whatever the result. Keep spend level and add the next intake to this one until you have needed 10, then use the rows below. Stop sooner if you have needed 5 or more and nobody has stayed.</td>\n</tr>\n<tr>\n<td data-th=\"Once the group has had its full time\">You needed 10 or more, and kept at least 20 and at least one and a half times the number needed</td>\n<td data-th=\"What to do\">Keep it. Add budget in steps if counsellors have free hours.</td>\n</tr>\n<tr>\n<td data-th=\"Once the group has had its full time\">You needed 10 or more, and kept at least that number but short of the row above</td>\n<td data-th=\"What to do\">Hold the budget and fix the weakest stage.</td>\n</tr>\n<tr>\n<td data-th=\"Once the group has had its full time\">You needed 10 or more, and kept fewer</td>\n<td data-th=\"What to do\">Pause it. Restart only with a specific fix, as a new test.</td>\n</tr>\n</tbody>\n</table></div>\n\n    <p>After a decision to keep or hold, start a fresh count with the next intake and use the table again. In the example, needing 10 means spending ₹2,40,000 on media and counselling together.</p>\n\n    <p>Search earns a \"keep\". Social gets a \"hold\": six fewer students would have turned its surplus into a loss, and a swing of that size can easily happen by chance.</p>\n\n    <p>These cut-offs are a working rule, not a law. On each pass, a campaign that is really only breaking even has about a 5% chance at most of being told to grow, and one converting at half the rate it needs has about a 3% chance at most of escaping a pause. </p>\n\n    <p>One sitting exactly at break-even will be paused about half the time, which costs you little because it was adding nothing. The price of these limits is that a good campaign, converting at one and a half times the rate it needs, can still be paused up to about 12% of the time. At these small numbers it will also often get a \"hold\" and not a \"keep\", so a \"hold\" is not proof that something is wrong. A campaign only slightly below break-even will often escape, which is why you keep checking. If you cannot afford to lose what it costs to need 10, set a lower cap before you start and accept that you may stop without a clear answer. For a closer calculation, see <a href=\"/insights/demo-volume-pipeline-problem/#how-many-bookings\">how many results to wait for before you judge a campaign</a>.</p>\n\n    <p>The table also trusts your attribution. Before you pause anything, check whether students credited to another channel first enquired through this one.</p>\n\n    <h2 id=\"find-the-leak\">Find the stage that is losing students</h2>\n\n    <p>Compare the same stage across campaigns, and with the same campaign in earlier intakes. If you have nothing to compare, start with the stage where you lose the most people and work through its checks in the second table below. In the example, eligible people paid at the same rate, 20%, whichever campaign they came from. So there is no sign that closing the sale is what separates the two, and sales training is not the first thing to try. Social falls behind at three other points: reaching people, eligibility and keeping them.</p>\n\n    <p>Next, see what each fix might be worth. This table raises one social rate at a time to the search level and leaves the rest alone.</p>\n\n    <div data-tbl=\"\"><table data-stack=\"\" class=\"price-table\">\n<thead>\n<tr><th scope=\"col\">If social matched search on</th><th scope=\"col\">Kept enrolments</th><th scope=\"col\">Left after media and counselling</th></tr>\n</thead>\n<tbody>\n<tr>\n<td data-th=\"If social matched search on\">Nothing (today)</td>\n<td data-th=\"Kept enrolments\">27</td>\n<td data-th=\"Left after media and counselling\">₹1,23,000</td>\n</tr>\n<tr>\n<td data-th=\"If social matched search on\">Students kept after paying (60% to 87.5%)</td>\n<td data-th=\"Kept enrolments\">About 39</td>\n<td data-th=\"Left after media and counselling\">About ₹4,20,000</td>\n</tr>\n<tr>\n<td data-th=\"If social matched search on\">People reached (50% to 80%)</td>\n<td data-th=\"Kept enrolments\">About 43</td>\n<td data-th=\"Left after media and counselling\">About ₹5,12,000</td>\n</tr>\n<tr>\n<td data-th=\"If social matched search on\">Eligibility (30% to 60% of those reached)</td>\n<td data-th=\"Kept enrolments\">54</td>\n<td data-th=\"Left after media and counselling\">₹7,71,000</td>\n</tr>\n</tbody>\n</table></div>\n\n    <p>Treat these as upper estimates. People who never answered may be less keen than those who did, and a stricter form that improves eligibility will usually bring fewer enquiries at a higher price. The table tells you where to look first, not what you will get.</p>\n\n    <div data-tbl=\"\"><table data-stack=\"\" class=\"price-table\">\n<thead>\n<tr><th scope=\"col\">Where you lose them</th><th scope=\"col\">Check first</th><th scope=\"col\">Then try</th></tr>\n</thead>\n<tbody>\n<tr>\n<td data-th=\"Where you lose them\">Enquiry to reached</td>\n<td data-th=\"Check first\">Hours before the first call, number of attempts, and the share of wrong numbers</td>\n<td data-th=\"Then try\">Call sooner, call at the time people ask for, and confirm the number on the form</td>\n</tr>\n<tr>\n<td data-th=\"Where you lose them\">Reached to eligible</td>\n<td data-th=\"Check first\">The reasons counsellors record, by campaign</td>\n<td data-th=\"Then try\">Put the fee, schedule, language and entry requirements in the advert and on the page</td>\n</tr>\n<tr>\n<td data-th=\"Where you lose them\">Eligible to paid</td>\n<td data-th=\"Check first\">Ten call recordings or sets of notes from people who did not pay</td>\n<td data-th=\"Then try\">Include the person who pays, answer the objection that keeps coming up and make the payment steps simpler</td>\n</tr>\n<tr>\n<td data-th=\"Where you lose them\">Paid to kept</td>\n<td data-th=\"Check first\">Refund reasons, by campaign and by counsellor</td>\n<td data-th=\"Then try\">Compare what the advert and the call promised with the first two weeks of the course</td>\n</tr>\n<tr>\n<td data-th=\"Where you lose them\">No stage is worse than elsewhere or than before</td>\n<td data-th=\"Check first\">Cost per enquiry against its break-even limit</td>\n<td data-th=\"Then try\">Work on the cost of the enquiry, the fee or the cost of teaching</td>\n</tr>\n</tbody>\n</table></div>\n\n    <h2 id=\"counsellor-capacity\">Check counsellor capacity before you buy more enquiries</h2>\n\n    <p>A low \"reached\" figure is often blamed on lead quality. It can also mean nobody had time to call.</p>\n\n    <p>In the example, 2,000 enquiries at 20 minutes each need 667 hours. Six counsellors who each spend five hours a day on calls for 22 days have 660. The team is already full. Raise the social budget by half and, at the same cost per enquiry, another 750 enquiries need 250 more hours that do not exist.</p>\n\n    <p>When hours are the limit, compare campaigns on what each counselling hour brings in. After media, search leaves ₹7,08,000 from 167 hours, or about ₹4,250 an hour. Social leaves ₹3,48,000 from 500 hours, or about ₹700. Search enquiries should be called first. If the team stays full, move budget in steps from the campaign that earns least per hour to the one that earns most, as long as the second can still find good enquiries. A new counsellor for social has to cost less than about ₹700 an hour, and even that assumes the extra enquiries convert as well as today's.</p>\n\n    <p>To see whether slow calls are the cause, do not just compare fast calls with slow ones. Counsellors often ring the keenest people first, so fast calls will look better whatever the delay does. Run a small test:</p>\n\n    <ol>\n<li>Take the next 400 enquiries from one campaign. As each one arrives, let a random number decide whether it goes to the front of the queue or joins it as usual, until each group has 200. Take the time for the faster calls from other campaigns, so that the second group waits no longer than usual. If its wait grows, the test will overstate the gain.</li>\n<li>Give every enquiry 14 days and the same number of call attempts.</li>\n<li>Compare the share reached in each group. Decide now that a gap of 10 percentage points or more in favour of the faster group counts as a result.</li>\n</ol>\n\n    <p>If faster calls really raise the reached rate from 50% to 65%, this test will show it about 86% of the time. If the true gain is 10 points, it is close to a coin toss. So a smaller gap does not prove that speed is irrelevant, only that you have no case yet for hiring on that basis. Look at phone number quality and call times next. If 400 enquiries would take you more than two or three months, skip the test: shorten any obvious delay, which costs little, and do not hire on the strength of a guess. If the gap is there, move quick calls into the normal routine, then check that the extra people reached go on to pay and stay before you add staff.</p>\n\n    <h2 id=\"advert-promises\">Check what the advert promised</h2>\n\n    <p>Refunds and poor eligibility can both begin with the advert. In India, the Advertising Standards Council of India (ASCI), a self-regulatory body, has published <a href=\"https://www.ascionline.in/wp-content/uploads/2023/05/ASCI-GUIDELINES-FOR-EDUCATIONAL-INSTITUTIONS-PROGRAMMES-AND-PLATFORMS.pdf\">guidelines for education advertising that name edtech platforms</a>. Four points matter most for enquiry campaigns:</p>\n\n    <ul>\n<li>Do not suggest that enrolling guarantees a job, rank, admission or salary rise unless you can substantiate it. The advert must also say \"past record is no guarantee of future prospects\", in type no smaller than the claim.</li>\n<li>Do not use 100% for claims that cannot be measured. \"100% placement assistance\" is one of ASCI's own examples.</li>\n<li>If you state how many students were placed, also state how many passed out of that class. Use the latest completed academic year and keep the evidence.</li>\n<li>Do not create false urgency or fear of missing out that could make school students or their parents anxious.</li>\n</ul>\n\n    <p>There is government regulation as well. <a href=\"https://www.ascionline.in/wp-content/uploads/2026/03/The-AdLaw-Compendium.pdf\">ASCI's 2026 legal compendium</a> says the Central Consumer Protection Authority's coaching guidelines cover false claims about fees, guarantees and success rates, as well as limited-seat pressure. It also says they require a student's written consent, given after selection and not at enrolment, before you use their name or photo. That is a summary, so read the official text or ask a lawyer whether it applies to your courses. If you recruit in the UAE, the US or elsewhere, check the local rules before you reuse an Indian advert.</p>\n\n    <p>Give counsellors the same list. A careful advert does not help if the phone call promises a job.</p>\n\n    <h2 id=\"ad-platform-signal\">Send a better signal to Google and Meta</h2>\n\n    <p>If a campaign is told to find enquiries, a wrong number and a future student count the same. Both platforms can take later stages from your CRM, but their rules differ.</p>\n\n    <h3>Google Ads</h3>\n\n    <ul>\n<li><strong>Set the conversion window first.</strong> Each conversion action has a click-through window, and <a href=\"https://support.google.com/google-ads/answer/3123169\">the default is 30 days</a>. Conversions after that are not recorded, so lengthen it to cover your payment period before the campaign starts.</li>\n<li><strong>Know the outer limits.</strong> Google accepts an imported conversion <a href=\"https://support.google.com/google-ads/answer/10029210\">up to 90 days after the click if you send its click ID (GCLID), and up to 63 days if you rely on customer details</a> such as an email address. For the first, save the GCLID with each enquiry in your CRM. For the second, set up <a href=\"https://support.google.com/google-ads/answer/15713840\">enhanced conversions for leads</a> on your website. In the example, a day-60 payment fits both limits if the window is long enough. \"Kept\", on day 74, is too late for the second route.</li>\n<li><strong>Send payments, but do not rely on corrections.</strong> Import \"paid\" when it happens, with an order ID. If the student is refunded, you can <a href=\"https://support.google.com/google-ads/answer/7686447\">retract the conversion, or restate its value for a part refund</a>, for about 55 days. Google's instructions add that automated bidding can use the change only in the <a href=\"https://support.google.com/google-ads/answer/7686280\">first 7 days after the conversion is recorded</a>, although <a href=\"https://support.google.com/google-ads/answer/7686447\">its overview page</a> gives that limit under hotel ads only. So a refund in the second week may correct your reports but not your bids.</li>\n<li><strong>Keep stages apart.</strong> Google advises a separate conversion action for each stage and says you would usually bid to only one. If payments are few or slow, bid to \"eligible\" and keep \"paid\" for reporting.</li>\n</ul>\n\n    <h3>Meta</h3>\n\n    <ul>\n<li><strong>Check that you qualify.</strong> Meta's conversion leads goal <a href=\"https://developers.facebook.com/documentation/ads-commerce/conversions-api/conversion-leads-integration\">works only with its instant forms</a>, not with leads from your own website. If yours come from a landing page, judge those campaigns on your own records. Its guidelines suggest at least 200 leads a month and uploads at least once a day. Store the Meta lead ID with each enquiry in your CRM, so that later stages can be matched to it.</li>\n<li><strong>Choose a stage that happens in time.</strong> The stage should occur within 28 days of the lead and convert between 1% and 40% of leads. If the social campaign in the example used instant forms, both later stages would fit that range: 15% of its enquiries became eligible and 3% paid. If many payments arrive after day 28, \"eligible\" is the safer choice.</li>\n</ul>\n\n    <p>On either platform, the \"paid\" count can include students who later leave. Use the platforms to find people, and use the kept enrolments in your own records to judge the result. If a campaign has a target cost, do not copy the break-even limit into it, because the platform is counting a different stage. Start from what the campaign pays now for the stage you bid to, raise it in steps only after a \"keep\", and leave it alone during a \"hold\".</p>\n\n    <p>If you bid to \"eligible\", have someone other than the counsellor check a sample every month. A loose definition teaches the platform to find more of the wrong people. Many learners are under 18, so also take privacy advice and read each platform's data terms before you upload anyone's details. Our guide to <a href=\"/insights/ga4-conversion-tracking/\">GA4 conversion tracking</a> covers the website side.</p>\n\n    <h2 id=\"first-steps\">What to do first</h2>\n\n    <ol>\n<li>Agree the five stages with the counselling and finance teams.</li>\n<li>Take the latest intake that has passed its refund window, and fill in the first table for each campaign.</li>\n<li>Add counselling time, then work out each campaign's break-even cost per enquiry and the kept enrolments it needed.</li>\n<li>Use the decision table to keep, hold or pause.</li>\n<li>Find the weakest stage and compare the hours you need with the hours you have.</li>\n<li>Fix one stage, then judge the next group the same way.</li>\n</ol>\n\n    <p>If your records cannot link a refund to the campaign that brought the student, do that first. Until then, you can see what an enquiry costs but not what it is worth.</p>"
},
{
  "slug": "demo-volume-pipeline-problem",
  "section": "Strategy",
  "readTime": "14 min read",
  "date": "1 Jan 2027",
  "h1": "Why demo volume can hide a pipeline problem",
  "standfirst": "Bookings are up, cost per demo is down, and sales still has nothing new to close. Here is how to find where the demos are going, and how to decide which campaigns deserve the money.",
  "bylineImg": "",
  "bylineWho": "Sarvesh Pandey &middot; Co-Founder | Growth &amp; Strategy",
  "meta": {
    "title": "Demo Volume Up, Pipeline Flat? Find the Leak | Tilth",
    "description": "More demos but no more pipeline? Follow bookings to qualified opportunities, set the rate each campaign needs, then decide what to fix, hold or stop.",
    "canonical": "https://wearetilth.com/insights/demo-volume-pipeline-problem/",
    "robots": "index, follow",
    "ogTitle": "Why demo volume can hide a pipeline problem",
    "ogDescription": "More demos but no more pipeline? Follow bookings to qualified opportunities, set the rate each campaign needs, then decide what to fix, hold or stop.",
    "ogType": "article",
    "ogImage": "https://wearetilth.com/assets/insight-cards/demo-volume-pipeline-problem.webp",
    "ogLocale": "en_IN",
    "twTitle": "Why demo volume can hide a pipeline problem",
    "twDescription": "More demos but no more pipeline? Follow bookings to qualified opportunities, set the rate each campaign needs, then decide what to fix, hold or stop.",
    "twImage": "https://wearetilth.com/assets/insight-cards/demo-volume-pipeline-problem.webp"
  },
  "schema": [
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://wearetilth.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Insights",
              "item": "https://wearetilth.com/insights/"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Why demo volume can hide a pipeline problem",
              "item": "https://wearetilth.com/insights/demo-volume-pipeline-problem/"
            }
          ]
        },
        {
          "@type": "BlogPosting",
          "headline": "Why demo volume can hide a pipeline problem",
          "description": "More demos but no more pipeline? Follow bookings to qualified opportunities, set the rate each campaign needs, then decide what to fix, hold or stop.",
          "image": "https://wearetilth.com/assets/insight-cards/demo-volume-pipeline-problem.webp",
          "datePublished": "2027-01-01",
          "dateModified": "2027-01-01",
          "inLanguage": "en-IN",
          "url": "https://wearetilth.com/insights/demo-volume-pipeline-problem/",
          "mainEntityOfPage": "https://wearetilth.com/insights/demo-volume-pipeline-problem/",
          "articleSection": "Strategy",
          "keywords": [
            "demo to opportunity conversion rate",
            "demo volume",
            "qualified opportunities",
            "cost per qualified opportunity",
            "demo no-show rate",
            "B2B pipeline"
          ],
          "author": {
            "@type": "Person",
            "name": "Sarvesh Pandey",
            "jobTitle": "Co-Founder | Growth & Strategy"
          },
          "publisher": {
            "@type": "Organization",
            "name": "Tilth",
            "url": "https://wearetilth.com/",
            "logo": {
              "@type": "ImageObject",
              "url": "https://wearetilth.com/assets/brand/logo-carbon.png"
            }
          }
        }
      ]
    }
  ],
  "faqHeading": "",
  "faq": [],
  "bio": {
    "img": "",
    "html": "<strong>Sarvesh Pandey</strong> is Co-Founder | Growth &amp; Strategy at <a href=\"/\">Tilth</a>. He writes about acquisition, growth strategy and marketing measurement."
  },
  "cta": {
    "heading": "Find out which campaigns are really filling your pipeline",
    "body": "If your reporting stops at demos booked, start by connecting spend to qualified opportunities. Our <a href=\"/services/growth-strategy-measurement/\">growth strategy and measurement</a> work agrees the stages with sales and checks that the data holds up. We also work on <a href=\"/industries/saas/\">growth marketing for SaaS companies</a>.",
    "href": "/contact/",
    "label": "Discuss your growth project"
  },
  "bodyHtml": "<p>Demo bookings are easy to count, and they can rise for months while the number of real sales opportunities stays where it was. To see whether that is happening to you, follow each group of bookings through four stages: booked, held, good fit and qualified opportunity. Then do the same for each campaign, because a healthy total can hide one campaign that produces almost nothing.</p>\n\n    <p>When bookings go up and pipeline does not, check five explanations:</p>\n\n    <ul>\n<li><strong>People do not turn up.</strong> The booking counts, but no demo takes place.</li>\n<li><strong>The wrong people turn up.</strong> They are too small, in the wrong market or only researching.</li>\n<li><strong>Good prospects do not move forward.</strong> The demo ends without an agreed next step.</li>\n<li><strong>The opportunities are smaller.</strong> The count holds up while the value falls.</li>\n<li><strong>It is too early to tell.</strong> Recent bookings have not had time to become anything.</li>\n</ul>\n\n    <p>The first four need different fixes, and the last needs patience. The rest of this guide separates them.</p>\n\n    <h2 id=\"define-the-stages\">Agree what each stage means</h2>\n\n    <p>Marketing and sales often use the same word for different things. Write down one test for each stage before you count anything.</p>\n\n    <div data-tbl=\"\"><table data-stack=\"\" class=\"price-table\">\n<thead>\n<tr><th scope=\"col\">Stage</th><th scope=\"col\">Count it when</th><th scope=\"col\">Do not count</th></tr>\n</thead>\n<tbody>\n<tr>\n<td data-th=\"Stage\">Booked</td>\n<td data-th=\"Count it when\">A company picks a time for a sales demo</td>\n<td data-th=\"Do not count\">Test bookings, suppliers, job seekers, or the same company rebooking</td>\n</tr>\n<tr>\n<td data-th=\"Stage\">Held</td>\n<td data-th=\"Count it when\">Someone from that company attended</td>\n<td data-th=\"Do not count\">No-shows and cancellations</td>\n</tr>\n<tr>\n<td data-th=\"Stage\">Good fit</td>\n<td data-th=\"Count it when\">The company meets your written criteria, such as size, market and use case</td>\n<td data-th=\"Do not count\">Interest alone</td>\n</tr>\n<tr>\n<td data-th=\"Stage\">Qualified opportunity</td>\n<td data-th=\"Count it when\">There is a confirmed problem, and a dated next step the buyer has agreed to</td>\n<td data-th=\"Do not count\">Deals opened automatically after every demo</td>\n</tr>\n</tbody>\n</table></div>\n\n    <p>The last row matters most. If sales opens an opportunity after every demo, your pipeline report will rise with bookings and hide the problem too. To check, take 20 recent opportunities and ask two people to apply the written test separately. Where they disagree, tighten the wording.</p>\n\n    <p>If the test has changed during the period you are studying, apply the current version to the older records as well. Otherwise you may be measuring the new definition and not the market.</p>\n\n    <h2 id=\"build-the-view\">Build the view from your CRM</h2>\n\n    <p>A spreadsheet is enough. Use one row per company, with the booking date, campaign, date held, fit (yes or no, with a reason), date the opportunity was created and its value.</p>\n\n    <p>Most of this may already be in your CRM. HubSpot, for example, lets the host mark a meeting, by default, as <a href=\"https://knowledge.hubspot.com/meetings-tool/schedule-a-meeting-on-a-record\">Scheduled, Completed, Rescheduled, No show or Canceled</a>. Filter for past meetings still marked Scheduled before you trust the no-show figure, because nobody has recorded what happened to them.</p>\n\n    <p>Check the campaign field too. HubSpot has a meeting property called Meeting source, but it records <a href=\"https://knowledge.hubspot.com/properties/hubspots-default-activity-properties\">where the meeting was booked</a>, so do not read it as the campaign that brought the visitor. Click through one of your own tagged links, make a test booking and see whether the campaign name reaches the CRM. Delete the test afterwards. If it does not arrive, fix that first and put older bookings in an \"unknown\" row instead of guessing.</p>\n\n    <h2 id=\"worked-example\">An example: 50% more bookings, no more opportunities</h2>\n\n    <p>The figures below are hypothetical, not a Tilth client result or a benchmark. A software company compares two quarters. It gives every booking 45 days to become a qualified opportunity, and the average opportunity is worth ₹5,00,000 in both.</p>\n\n    <div data-tbl=\"\"><table data-stack=\"\" class=\"price-table\">\n<thead>\n<tr><th scope=\"col\">Measure</th><th scope=\"col\">Quarter 1</th><th scope=\"col\">Quarter 2</th></tr>\n</thead>\n<tbody>\n<tr>\n<td data-th=\"Measure\">Media spend</td>\n<td data-th=\"Quarter 1\">₹12,00,000</td>\n<td data-th=\"Quarter 2\">₹14,40,000</td>\n</tr>\n<tr>\n<td data-th=\"Measure\">Demos booked</td>\n<td data-th=\"Quarter 1\">120</td>\n<td data-th=\"Quarter 2\">180</td>\n</tr>\n<tr>\n<td data-th=\"Measure\">Cost per booking</td>\n<td data-th=\"Quarter 1\">₹10,000</td>\n<td data-th=\"Quarter 2\">₹8,000</td>\n</tr>\n<tr>\n<td data-th=\"Measure\">Demos held</td>\n<td data-th=\"Quarter 1\">96 (80% of booked)</td>\n<td data-th=\"Quarter 2\">117 (65% of booked)</td>\n</tr>\n<tr>\n<td data-th=\"Measure\">Good fit</td>\n<td data-th=\"Quarter 1\">60 (63% of held)</td>\n<td data-th=\"Quarter 2\">63 (54% of held)</td>\n</tr>\n<tr>\n<td data-th=\"Measure\">Qualified opportunities</td>\n<td data-th=\"Quarter 1\">30 (25% of booked)</td>\n<td data-th=\"Quarter 2\">28 (16% of booked)</td>\n</tr>\n<tr>\n<td data-th=\"Measure\">Pipeline created</td>\n<td data-th=\"Quarter 1\">₹1,50,00,000</td>\n<td data-th=\"Quarter 2\">₹1,40,00,000</td>\n</tr>\n<tr>\n<td data-th=\"Measure\">Media cost per qualified opportunity</td>\n<td data-th=\"Quarter 1\">₹40,000</td>\n<td data-th=\"Quarter 2\">₹51,429</td>\n</tr>\n</tbody>\n</table></div>\n\n    <p>A report that stops at the third row shows a very good quarter: 50% more demos at a 20% lower cost. The last row shows the company paying 29% more for each real opportunity.</p>\n\n    <p>Do not read much into 30 falling to 28. Counts that small move by more than two without any cause. The real question is why 60 extra bookings added no opportunities, and the total cannot answer it. Splitting Quarter 2 by campaign can.</p>\n\n    <div data-tbl=\"\"><table data-stack=\"\" class=\"price-table\">\n<thead>\n<tr><th scope=\"col\">Quarter 2</th><th scope=\"col\">Established campaigns</th><th scope=\"col\">New paid social campaign</th></tr>\n</thead>\n<tbody>\n<tr>\n<td data-th=\"Quarter 2\">Media spend</td>\n<td data-th=\"Established campaigns\">₹11,50,000</td>\n<td data-th=\"New paid social campaign\">₹2,90,000</td>\n</tr>\n<tr>\n<td data-th=\"Quarter 2\">Demos booked</td>\n<td data-th=\"Established campaigns\">115</td>\n<td data-th=\"New paid social campaign\">65</td>\n</tr>\n<tr>\n<td data-th=\"Quarter 2\">Cost per booking</td>\n<td data-th=\"Established campaigns\">₹10,000</td>\n<td data-th=\"New paid social campaign\">₹4,462</td>\n</tr>\n<tr>\n<td data-th=\"Quarter 2\">Demos held</td>\n<td data-th=\"Established campaigns\">92 (80% of booked)</td>\n<td data-th=\"New paid social campaign\">25 (38% of booked)</td>\n</tr>\n<tr>\n<td data-th=\"Quarter 2\">Good fit</td>\n<td data-th=\"Established campaigns\">57 (62% of held)</td>\n<td data-th=\"New paid social campaign\">6 (24% of held)</td>\n</tr>\n<tr>\n<td data-th=\"Quarter 2\">Qualified opportunities</td>\n<td data-th=\"Established campaigns\">27 (23% of booked)</td>\n<td data-th=\"New paid social campaign\">1 (2% of booked)</td>\n</tr>\n<tr>\n<td data-th=\"Quarter 2\">Media cost per qualified opportunity</td>\n<td data-th=\"Established campaigns\">₹42,593</td>\n<td data-th=\"New paid social campaign\">₹2,90,000</td>\n</tr>\n</tbody>\n</table></div>\n\n    <p>The established campaigns performed much as they did before. Most of the change came from the new one, which had the cheapest bookings and by far the most expensive opportunity. Someone working only from cost per booking would have given it more money.</p>\n\n    <p>If you sell courses and not software, the same split applies, with refunds and counsellor time added. See <a href=\"/insights/edtech-enquiry-to-paid-enrolment/\">how to follow an enquiry to a paid enrolment</a>.</p>\n\n    <p>That leaves two decisions: whether the new campaign is bad enough to stop, and what to change if so. Both need a target to measure against. First, though, make sure the figures themselves are not misleading you.</p>\n\n    <h2 id=\"time-lag\">Why this month's ratio can mislead you</h2>\n\n    <p>If your dashboard divides this month's opportunities by this month's demos, and opportunities take a few weeks to appear, it is comparing two different groups of companies.</p>\n\n    <p>Here is a simple hypothetical case. Exactly 25% of bookings become opportunities, always in the following month. The month before this table also had 40 bookings.</p>\n\n    <div data-tbl=\"\"><table data-stack=\"\" class=\"price-table\">\n<thead>\n<tr><th scope=\"col\">Month</th><th scope=\"col\">Bookings</th><th scope=\"col\">Opportunities created that month</th><th scope=\"col\">Same-month ratio</th><th scope=\"col\">True rate for that month's bookings</th></tr>\n</thead>\n<tbody>\n<tr>\n<td data-th=\"Month\">1</td>\n<td data-th=\"Bookings\">40</td>\n<td data-th=\"Opportunities created that month\">10</td>\n<td data-th=\"Same-month ratio\">25%</td>\n<td data-th=\"True rate for that month's bookings\">25%</td>\n</tr>\n<tr>\n<td data-th=\"Month\">2</td>\n<td data-th=\"Bookings\">60</td>\n<td data-th=\"Opportunities created that month\">10</td>\n<td data-th=\"Same-month ratio\">17%</td>\n<td data-th=\"True rate for that month's bookings\">25%</td>\n</tr>\n<tr>\n<td data-th=\"Month\">3</td>\n<td data-th=\"Bookings\">80</td>\n<td data-th=\"Opportunities created that month\">15</td>\n<td data-th=\"Same-month ratio\">19%</td>\n<td data-th=\"True rate for that month's bookings\">25%</td>\n</tr>\n<tr>\n<td data-th=\"Month\">4</td>\n<td data-th=\"Bookings\">40</td>\n<td data-th=\"Opportunities created that month\">20</td>\n<td data-th=\"Same-month ratio\">50%</td>\n<td data-th=\"True rate for that month's bookings\">25%, but not visible until month 5</td>\n</tr>\n</tbody>\n</table></div>\n\n    <p>Nothing about quality changed. The ratio fell when bookings grew, then jumped to 50% when they halved. A team using it would worry in month two and celebrate in month four, and be wrong both times.</p>\n\n    <p>Group companies by the month they booked, and give every group the same number of days. To choose that number, look at qualified opportunities from bookings made at least six months ago and find how many days it took for about 95% of them to be created. Use a longer look-back if your sales cycle needs it. Leave out any group that has not reached the limit, and label it \"too early\".</p>\n\n    <h2 id=\"needed-rate\">What is a good demo-to-opportunity rate?</h2>\n\n    <p>One that pays for the bookings. Published averages use different definitions of a demo and an opportunity, and they know nothing about your costs. You can work out the rate you need in two steps.</p>\n\n    <ol>\n<li><strong>Set the most you will pay in media for a qualified opportunity.</strong> Multiply your win rate by the contribution from a new customer, meaning revenue less the cost of serving them, over the period you are willing to wait. With a 20% win rate and ₹4,00,000 of contribution, an opportunity is worth ₹80,000. Sales time, other acquisition costs and profit must also come out of that, so this company sets its limit at ₹50,000.</li>\n<li><strong>Divide the campaign's cost per booking by that limit.</strong> The result is the share of bookings that must become qualified opportunities. If it comes to more than 100%, the bookings cost too much to pay back at any conversion rate.</li>\n</ol>\n\n    <p><strong>Needed rate = cost per booking ÷ the most you will pay per qualified opportunity</strong></p>\n\n    <div data-tbl=\"\"><table data-stack=\"\" class=\"price-table\">\n<thead>\n<tr><th scope=\"col\">Quarter 2</th><th scope=\"col\">Cost per booking</th><th scope=\"col\">Needed rate</th><th scope=\"col\">Actual rate</th></tr>\n</thead>\n<tbody>\n<tr>\n<td data-th=\"Quarter 2\">Established campaigns</td>\n<td data-th=\"Cost per booking\">₹10,000</td>\n<td data-th=\"Needed rate\">20%</td>\n<td data-th=\"Actual rate\">23%</td>\n</tr>\n<tr>\n<td data-th=\"Quarter 2\">New paid social campaign</td>\n<td data-th=\"Cost per booking\">₹4,462</td>\n<td data-th=\"Needed rate\">9%</td>\n<td data-th=\"Actual rate\">2%</td>\n</tr>\n</tbody>\n</table></div>\n\n    <p>This is fairer than holding every campaign to one rate. Cheaper bookings are allowed to convert less often, and the new campaign still falls well short of its own lower bar.</p>\n\n    <p>Take the win rate only from opportunities old enough to have been won or lost. If one campaign brings smaller deals, or its opportunities close less often, give it its own limit. That is how the fourth problem, smaller opportunities, gets into the calculation. Low-quality demos also use up sales hours, so lower the limit for a campaign that fills the calendar with them.</p>\n\n    <h2 id=\"how-many-bookings\">How many bookings before you decide?</h2>\n\n    <p>Three bookings with no opportunity tell you very little. Use the needed rate to decide how many to wait for. Each figure below is the smallest number of bookings at which a result that poor would happen less than 5% of the time if the campaign were really converting at the needed rate.</p>\n\n    <div data-tbl=\"\"><table data-stack=\"\" class=\"price-table\">\n<thead>\n<tr><th scope=\"col\">Needed rate</th><th scope=\"col\">No opportunities</th><th scope=\"col\">One or none</th><th scope=\"col\">Two or fewer</th></tr>\n</thead>\n<tbody>\n<tr>\n<td data-th=\"Needed rate\">25%</td>\n<td data-th=\"No opportunities\">11 bookings</td>\n<td data-th=\"One or none\">18 bookings</td>\n<td data-th=\"Two or fewer\">23 bookings</td>\n</tr>\n<tr>\n<td data-th=\"Needed rate\">20%</td>\n<td data-th=\"No opportunities\">14</td>\n<td data-th=\"One or none\">22</td>\n<td data-th=\"Two or fewer\">30</td>\n</tr>\n<tr>\n<td data-th=\"Needed rate\">15%</td>\n<td data-th=\"No opportunities\">19</td>\n<td data-th=\"One or none\">30</td>\n<td data-th=\"Two or fewer\">40</td>\n</tr>\n<tr>\n<td data-th=\"Needed rate\">10%</td>\n<td data-th=\"No opportunities\">29</td>\n<td data-th=\"One or none\">46</td>\n<td data-th=\"Two or fewer\">61</td>\n</tr>\n<tr>\n<td data-th=\"Needed rate\">5%</td>\n<td data-th=\"No opportunities\">59</td>\n<td data-th=\"One or none\">93</td>\n<td data-th=\"Two or fewer\">124</td>\n</tr>\n</tbody>\n</table></div>\n\n    <p>For other numbers, Google Sheets can do the sum: <code>=BINOMDIST(opportunities, bookings, needed rate, TRUE)</code> gives the <a href=\"https://support.google.com/docs/answer/3093987\">probability of that many successes or fewer</a>. Below 0.05 is the same test as the table. The new campaign, with one opportunity from 65 bookings and a needed rate of 8.9%, comes out at about 0.017, so the rules below would pause it. Taken together, the established campaigns are above their needed rate and carry on, although each one still needs its own check.</p>\n\n    <p>Before you launch, choose how many bookings make up the first round. Use at least the number in the \"No opportunities\" column. For a rate that is not in the table, enter 0 opportunities in the formula and raise the number of bookings until the answer drops below 0.05. Check the result once, when all of those bookings have had their full number of days, using the cost per booking you actually paid. Looking every week and stopping at the first bad reading will end some good campaigns by chance.</p>\n\n    <div data-tbl=\"\"><table data-stack=\"\" class=\"price-table\">\n<thead>\n<tr><th scope=\"col\">Result at the end of the round</th><th scope=\"col\">What to do</th></tr>\n</thead>\n<tbody>\n<tr>\n<td data-th=\"Result at the end of the round\">The formula gives less than 0.05</td>\n<td data-th=\"What to do\">Pause the campaign. Work out which stages to fix, as shown in the next section, and start again as a new test.</td>\n</tr>\n<tr>\n<td data-th=\"Result at the end of the round\">Below the needed rate, but the formula gives 0.05 or more</td>\n<td data-th=\"What to do\">Keep spend level for one more round of the same size, made up of the next bookings in date order, including any that arrived while you were waiting. Add the two rounds together and stop if the rate is still too low.</td>\n</tr>\n<tr>\n<td data-th=\"Result at the end of the round\">At or above the needed rate</td>\n<td data-th=\"What to do\">Keep it running at the current spend, and put the next group of bookings through this table as a new first round. If that group passes too, you can raise the budget. Then judge the extra bookings separately, because they may cost more and convert less often.</td>\n</tr>\n</tbody>\n</table></div>\n\n    <p>With the smallest first round, and needed rates between 5% and 25%, one pass through the table stops a campaign that converts at half the needed rate about 80% of the time. It stops one that converts at twice the needed rate about 1% of the time. A campaign sitting exactly on the line is stopped roughly a third of the time, or slightly more often once you allow for opportunities that arrive after the cut-off. That costs little, because it was only just meeting your limit. If the first round is twice that size, one pass catches more than 90% of the weak ones. Checking later groups catches more of them too, but it will also stop more of the campaigns that sit on the line.</p>\n\n    <p>If the first round would take more than a quarter or so to fill, you cannot test the campaign this way at its current size. Judge it on good-fit demos in the meantime, and limit spend to what you can afford to lose.</p>\n\n    <p>The calculation assumes each booking is a separate company making its own decision. It also relies on your attribution. Before you pause or stop a campaign, search the records of opportunities credited elsewhere for contact with it. Someone may see a social advert and book later through search. If that pattern is common and the budget is large, a <a href=\"/insights/geo-holdout-test-marketing/\">geo holdout test</a> is a better judge than the CRM.</p>\n\n    <h2 id=\"fix-the-stage\">What to fix at each stage</h2>\n\n    <p>Comparing a campaign with your established ones, or with its own earlier results, shows where it is losing people. Whether a fix is enough is a different question, and the needed rate answers that. Start at the first stage where the campaign falls well behind, then work out what fixing it would do to the final number.</p>\n\n    <p>Take the new campaign. The obvious complaint is that only 38% attended, so reminders look like the answer. But it also trails on fit, and only one of its six good-fit companies became an opportunity. Six is too few to know its true rate at that last step, so try two: the 47% that the established campaigns achieve, and its own one in six. It needs about six opportunities from 65 bookings to reach its needed rate.</p>\n\n    <div data-tbl=\"\"><table data-stack=\"\" class=\"price-table\">\n<thead>\n<tr><th scope=\"col\">If you could fix</th><th scope=\"col\">Good-fit companies</th><th scope=\"col\">Opportunities at 47%</th><th scope=\"col\">Opportunities at one in six</th></tr>\n</thead>\n<tbody>\n<tr>\n<td data-th=\"If you could fix\">Attendance only (38% to 80%)</td>\n<td data-th=\"Good-fit companies\">About 12</td>\n<td data-th=\"Opportunities at 47%\">About 6 (9% of bookings)</td>\n<td data-th=\"Opportunities at one in six\">About 2 (3%)</td>\n</tr>\n<tr>\n<td data-th=\"If you could fix\">Fit only (24% to 62%)</td>\n<td data-th=\"Good-fit companies\">About 15</td>\n<td data-th=\"Opportunities at 47%\">About 7 (11%)</td>\n<td data-th=\"Opportunities at one in six\">About 3 (4%)</td>\n</tr>\n<tr>\n<td data-th=\"If you could fix\">Both</td>\n<td data-th=\"Good-fit companies\">About 32</td>\n<td data-th=\"Opportunities at 47%\">About 15 (23%)</td>\n<td data-th=\"Opportunities at one in six\">About 5 (8%)</td>\n</tr>\n</tbody>\n</table></div>\n\n    <p>Better attendance alone only just reaches the target, and only if the last step is as strong as in the established campaigns. It also assumes that the people who failed to turn up were as good a fit as those who came. Fixing fit alone looks a little better, but rests on the same last step. So neither is a safe bet by itself. This company should work on both before it runs the campaign again. Even then it would fall just short if the last step stayed at one in six, so it should also find out why five good-fit demos went nowhere. Changing the advert or the form will change the cost per booking too, which means working out the needed rate again.</p>\n\n    <p>Use the same approach for your own campaign, with the table below as a guide to what to try.</p>\n\n    <div data-tbl=\"\"><table data-stack=\"\" class=\"price-table\">\n<thead>\n<tr><th scope=\"col\">Where you lose them</th><th scope=\"col\">Check first</th><th scope=\"col\">Then try</th></tr>\n</thead>\n<tbody>\n<tr>\n<td data-th=\"Where you lose them\">Booked, not held</td>\n<td data-th=\"Check first\">How many days pass between booking and demo, and whether people cancelled or simply vanished</td>\n<td data-th=\"Then try\">Offer earlier slots, ask for a confirmation and make rescheduling easy</td>\n</tr>\n<tr>\n<td data-th=\"Where you lose them\">Held, poor fit</td>\n<td data-th=\"Check first\">The reasons sales recorded, by campaign</td>\n<td data-th=\"Then try\">State who the product is for and the minimum size or starting price in the advert and on the page. Add one qualifying question to the form</td>\n</tr>\n<tr>\n<td data-th=\"Where you lose them\">Good fit, no opportunity</td>\n<td data-th=\"Check first\">Five recordings or sets of notes from demos that went nowhere</td>\n<td data-th=\"Then try\">Show the buyer's own problem first and agree the next step before the call ends. Keep in touch with people who are early in their research</td>\n</tr>\n<tr>\n<td data-th=\"Where you lose them\">Opportunities, but smaller or stuck</td>\n<td data-th=\"Check first\">Average value, and the share still moving after a set number of days, by campaign</td>\n<td data-th=\"Then try\">Change the audience or the offer, and recalculate the limit you can pay</td>\n</tr>\n<tr>\n<td data-th=\"Where you lose them\">No stage is worse, but the total is low</td>\n<td data-th=\"Check first\">Whether all campaigns meet their needed rate</td>\n<td data-th=\"Then try\">If they do, you have a volume problem: spend more, in steps. If they do not, your bookings cost too much, so work on the cost first</td>\n</tr>\n</tbody>\n</table></div>\n\n    <p>Expect bookings to fall when you fix fit. That is the point of the change, so agree it with whoever reports the demo number first. If the form or the page is the weak point, that is <a href=\"/services/website-design-development/\">website and conversion</a> work.</p>\n\n    <h2 id=\"google-ads-signal\">Change what you ask the ad platform to find</h2>\n\n    <p>If a campaign bids for demo bookings, a booking from a poor-fit company counts as a success and the platform has little reason to avoid the next one. In Google Ads you can send back a better signal. Other platforms have their own versions with different rules, so check their documentation.</p>\n\n    <p>Google offers a <a href=\"https://support.google.com/google-ads/answer/11459091\">qualified lead goal</a> for leads that have been further qualified outside Google Ads, in your CRM. Which stage should you send? Google's lead generation guidance suggests an action with <a href=\"https://support.google.com/google-ads/answer/13489421\">at least 15 conversions in the last 30 days</a> across the account, ideally one that happens within seven days of the ad interaction. Opportunities are often too few and too late for that.</p>\n\n    <p>A good compromise is a <strong>good-fit booking</strong>: one that meets your written criteria from the details on the form, checked the same day. It comes sooner than an opportunity and there are more of them. If you have enough:</p>\n\n    <ol>\n<li>Create a separate conversion action for it and set it to <a href=\"https://support.google.com/google-ads/answer/11461796\">secondary</a>, which means it is reported but not used for bidding. The exception is an action inside a custom goal, which is used for bidding either way.</li>\n<li>Upload every day. <a href=\"https://support.google.com/google-ads/answer/10029210\">Google's import guidance</a> suggests one to two conversion cycles of steady daily uploads before you include the action in the Conversions column.</li>\n<li>Then make it primary, inside a goal your campaigns bid for, and switch plain bookings to secondary so that campaigns bid towards one stage and not both. If you use a custom goal, swap the two actions there instead.</li>\n<li>If your campaigns use a target cost per action, reset it at the same time. A good-fit booking costs more than a plain one, so divide the old target by the share of bookings that are a good fit. Google says to allow <a href=\"https://support.google.com/google-ads/answer/11461796\">one to two conversion cycles</a> for bidding to adapt, so do not judge the change before then.</li>\n<li>Keep judging the campaign on qualified opportunities. Good-fit bookings are for bidding, and they can drift as well.</li>\n</ol>\n\n    <p>Mind the time limits. Google accepts uploads for up to <a href=\"https://support.google.com/google-ads/answer/10029210\">90 days with its click ID, and up to 63 days</a> when matching on customer details such as an email address. Check your privacy notice and consent before you send customer details.</p>\n\n    <p>If Google Ads brings fewer than 15 good-fit bookings a month, leave the bidding on bookings and do the filtering yourself through keywords, audiences, the advert and the form.</p>\n\n    <h2 id=\"monthly-report\">What to put in the monthly report</h2>\n\n    <p>Keep demo bookings in the report, but never on their own. For each campaign, show:</p>\n\n    <ul>\n<li>bookings, demos held and good-fit companies, grouped by month of booking</li>\n<li>qualified opportunities and their value, once the group has had its full number of days</li>\n<li>media cost per qualified opportunity, next to the most you will pay</li>\n<li>bookings with no outcome or no campaign recorded</li>\n<li>groups that are still too early to judge</li>\n</ul>\n\n    <p>If unrecorded bookings could change the answer, fix the records before you move any budget.</p>\n\n    <p>Demo volume is still a useful early signal when the mix of campaigns is stable and the later rates are holding. It stops being one when you add a channel, change the offer or shorten the form. Those are the times to run this check again. For the wider picture, including payback and channel choice, read our guide to <a href=\"/insights/b2b-saas-marketing-india/\">marketing for Indian SaaS companies</a>.</p>"
},
{
  "slug": "ai-marketing-agents-paid-media",
  "section": "Paid Ads",
  "readTime": "10 min read",
  "date": "31 Dec 2026",
  "h1": "AI marketing agents: what they can and cannot do in paid media",
  "standfirst": "An agent can read your ad account, work out what to look at next and, with permission, make changes. It may not tell you when the number it is chasing is the wrong one. Here is how to decide what to hand over and what to keep.",
  "bylineImg": "",
  "bylineWho": "Sarvesh Pandey &middot; Co-Founder | Growth &amp; Strategy",
  "meta": {
    "title": "AI Marketing Agents in Paid Media | Tilth",
    "description": "Understand how AI marketing agents work in paid media, where they differ from automation, and why measurement and human oversight matter.",
    "canonical": "https://wearetilth.com/insights/ai-marketing-agents-paid-media/",
    "robots": "index, follow",
    "ogTitle": "AI marketing agents: what they can and cannot do in paid media",
    "ogDescription": "Understand how AI marketing agents work in paid media, where they differ from automation, and why measurement and human oversight matter.",
    "ogType": "article",
    "ogImage": "https://wearetilth.com/assets/insight-cards/ai-marketing-agents-paid-media.webp",
    "ogLocale": "en_IN",
    "twTitle": "AI marketing agents: what they can and cannot do in paid media",
    "twDescription": "Understand how AI marketing agents work in paid media, where they differ from automation, and why measurement and human oversight matter.",
    "twImage": "https://wearetilth.com/assets/insight-cards/ai-marketing-agents-paid-media.webp"
  },
  "schema": [
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://wearetilth.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Insights",
              "item": "https://wearetilth.com/insights/"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "AI marketing agents: what they can and cannot do in paid media",
              "item": "https://wearetilth.com/insights/ai-marketing-agents-paid-media/"
            }
          ]
        },
        {
          "@type": "BlogPosting",
          "headline": "AI marketing agents: what they can and cannot do in paid media",
          "description": "Understand how AI marketing agents work in paid media, where they differ from automation, and why measurement and human oversight matter.",
          "image": "https://wearetilth.com/assets/insight-cards/ai-marketing-agents-paid-media.webp",
          "datePublished": "2026-12-31",
          "dateModified": "2026-12-31",
          "inLanguage": "en-IN",
          "url": "https://wearetilth.com/insights/ai-marketing-agents-paid-media/",
          "mainEntityOfPage": "https://wearetilth.com/insights/ai-marketing-agents-paid-media/",
          "articleSection": "Paid Ads",
          "keywords": [
            "AI marketing agents",
            "AI agents for marketing",
            "AI agents for advertising",
            "AI campaign management"
          ],
          "author": {
            "@type": "Person",
            "name": "Sarvesh Pandey",
            "jobTitle": "Co-Founder | Growth & Strategy"
          },
          "publisher": {
            "@type": "Organization",
            "name": "Tilth",
            "url": "https://wearetilth.com/",
            "logo": {
              "@type": "ImageObject",
              "url": "https://wearetilth.com/assets/brand/logo-carbon.png"
            }
          },
          "wordCount": 0
        }
      ]
    }
  ],
  "faqHeading": "",
  "faq": [],
  "bio": {
    "img": "",
    "html": "<strong>Sarvesh Pandey</strong> is Co-Founder | Growth &amp; Strategy at <a href=\"/\">Tilth</a>. He writes about acquisition, growth strategy and marketing measurement."
  },
  "cta": {
    "heading": "Check the signal before you hand over the account",
    "body": "If your campaigns are judged on leads that sales keeps rejecting, an agent will not fix that for you. Our <a href=\"/services/paid-media/\">paid media</a> work connects campaigns to the outcomes your business values, then decides what is worth automating.",
    "href": "/contact/",
    "label": "Discuss your paid media"
  },
  "bodyHtml": "<p>Connect an agent to your ad account and it can pull a week of results, find the campaign that moved and draft a fix before anyone opens a spreadsheet. What you have to decide is how much of that it may do without asking. In our view, that rests on two things you control before it rests on the model: whether your conversion data reflects what the business wants, and what the agent is allowed to touch.</p>\n\n    <p><strong>The short answer:</strong> AI marketing agents are useful in paid media for reading, diagnosing and drafting, and they can carry out narrow changes within limits you set. They should not choose the objective, judge lead quality they have no data on, or approve their own spending.</p>\n\n    <h2 id=\"what-are-ai-marketing-agents\">What are AI marketing agents?</h2>\n\n    <p>An AI marketing agent is software, usually built on a large language model, that is given a marketing goal and a set of tools and then works out its own steps. Ask it why cost per lead rose and it might pull the campaign report, notice one campaign, read its search terms, then check what was changed that week. Nobody scripted that order.</p>\n\n    <p>There is no single agreed definition. Anthropic's guide to <a href=\"https://www.anthropic.com/research/building-effective-agents\">building effective agents</a>, published in December 2024, draws a useful line. In a workflow, models and tools follow predefined code paths. In an agent, the model directs its own process and tool use. A product sold as an agent may turn out to be a workflow, and that can be the better choice: the same guide recommends the simplest solution possible, adding complexity only when it is needed.</p>\n\n    <h2 id=\"rules-platform-ai-and-agents\">How do agents differ from rules and platform AI?</h2>\n\n    <p>Three kinds of system can now change a campaign. They differ in who, or what, makes the decision.</p>\n\n    <div data-tbl=\"\"><table data-stack=\"\" class=\"price-table\">\n<thead>\n<tr>\n<th scope=\"col\">Approach</th>\n<th scope=\"col\">How it decides</th>\n<th scope=\"col\">Example</th>\n<th scope=\"col\">What to watch</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td data-th=\"Approach\">Rule-based automation</td>\n<td data-th=\"How it decides\">A person sets the condition and the action</td>\n<td data-th=\"Example\"><span>A Google Ads <a href=\"https://support.google.com/google-ads/answer/16719424?hl=en\">automated rule</a> that raises a budget when a condition is met</span></td>\n<td data-th=\"What to watch\">It does what you wrote, even when the data window is too short</td>\n</tr>\n<tr>\n<td data-th=\"Approach\">Platform-native AI</td>\n<td data-th=\"How it decides\">The platform's models optimise towards a goal you select</td>\n<td data-th=\"Example\"><span><a href=\"https://support.google.com/google-ads/answer/7065882?hl=en\">Smart Bidding</a>, which optimises for conversions or conversion value in every auction</span></td>\n<td data-th=\"What to watch\">It works towards the conversions you told it to count</td>\n</tr>\n<tr>\n<td data-th=\"Approach\">Agentic workflow</td>\n<td data-th=\"How it decides\">A model chooses the next step, within its permissions</td>\n<td data-th=\"Example\">An assistant that investigates a cost rise, drafts negative keywords and asks for approval</td>\n<td data-th=\"What to watch\">It can reach a wrong answer through several reasonable-looking steps</td>\n</tr>\n</tbody>\n</table>\n</div>\n    <p>These are working labels, not an industry standard, and they overlap. Google's <a href=\"https://support.google.com/google-ads/answer/16574983?hl=en\">Ask Advisor</a>, in beta, sits inside the ad platform, is described by Google as an agentic experience, and implements suggested changes with your approval. An agent can also work alongside established advertising automation. Smart Bidding already uses Google AI at the moment of each auction, drawing on signals such as device, location and time of day. An agent does not need to replace that. It can investigate, prepare and check the work around it.</p>\n\n    <p>So when a vendor says \"agent\", ask two questions: what can it decide, and what can it change?</p>\n\n    <h2 id=\"what-can-ai-agents-do-in-paid-media\">What can AI agents do in paid media?</h2>\n\n    <p>That depends on the implementation, the data and the permissions. <a href=\"https://developers.google.com/google-ads/api/docs/developer-toolkit/mcp-server\">Google</a> and <a href=\"https://developers.facebook.com/documentation/ads-commerce/ads-ai-connectors/ads-mcp-server/ads-mcp-server-overview\">Meta</a> each publish an official way to connect an agent to an ad account, using the Model Context Protocol (MCP), an open standard for linking language models to outside tools. As documented in December 2026, the two give an agent very different reach.</p>\n\n    <div data-tbl=\"\"><table data-stack=\"\" class=\"price-table\">\n<thead>\n<tr>\n<th scope=\"col\">Capability</th>\n<th scope=\"col\">Google Ads MCP server</th>\n<th scope=\"col\">Meta ads MCP server</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td data-th=\"Capability\">Read performance data</td>\n<td data-th=\"Google Ads\">Yes</td>\n<td data-th=\"Meta ads\">Yes</td>\n</tr>\n<tr>\n<td data-th=\"Capability\">Create or edit campaigns</td>\n<td data-th=\"Google Ads\">No. It can create assets, upload videos and manage labels, negative keywords and shared negative lists</td>\n<td data-th=\"Meta ads\"><span>Yes, including ad sets and ads. <a href=\"https://developers.facebook.com/documentation/ads-commerce/ads-ai-connectors/ads-mcp-server/ads-mcp-server-tools-ad-creation-and-management\">New ones are created paused</a></span></td>\n</tr>\n<tr>\n<td data-th=\"Capability\">Change budgets</td>\n<td data-th=\"Google Ads\">No, and it cannot change bids</td>\n<td data-th=\"Meta ads\">Yes</td>\n</tr>\n<tr>\n<td data-th=\"Capability\">Documented controls</td>\n<td data-th=\"Google Ads\">Proposes each change for confirmation. Can be configured as read-only, which is the firmer control</td>\n<td data-th=\"Meta ads\"><span><a href=\"https://developers.facebook.com/documentation/ads-commerce/ads-ai-connectors/ads-mcp-server/ads-mcp-server-rules-best-practices\">Rules</a> can block actions or cap budget increases, in limited availability. The agent's app also asks before anything is activated. Check what it does before editing something already live</span></td>\n</tr>\n</tbody>\n</table>\n</div>\n    <p>These are only two routes. Ask Advisor, for example, lists pausing a campaign and updating a daily budget among the requests it handles, and third-party tools have their own permissions. Check the exact product you are buying, because tools like these change quickly.</p>\n\n    <p>With suitable access, these are sensible first jobs for an agent in paid media:</p>\n\n    <ul>\n<li><strong>Investigating a change.</strong> Trace a rise in cost per lead to a campaign, query, device or recent edit, and show the figures behind the explanation.</li>\n<li><strong>Sorting search terms.</strong> Group irrelevant queries and draft negative keywords, flagging any that would block a keyword you are paying for.</li>\n<li><strong>Checking pacing.</strong> Flag unusual spend. The agent needs to know the platform's rules first: on most Google campaigns, a single day can reach <a href=\"https://support.google.com/google-ads/answer/10486637?hl=en\">twice the average daily budget</a> without anything being wrong.</li>\n<li><strong>Drafting tests.</strong> Turn customer objections into ad variants for a person to check for accuracy and brand fit.</li>\n<li><strong>Reconciling records.</strong> Compare platform leads with your customer relationship management (CRM) system, if the agent can read both.</li>\n</ul>\n\n    <p>Most of this is preparation. Any gain in results still has to be shown in your own account, as it would for a new hire or a new bid strategy.</p>\n\n    <h2 id=\"where-do-ai-agents-fail\">Where do AI agents fail?</h2>\n\n    <p><strong>They pursue the wrong goal well.</strong> An agent told to lower cost per lead may never question whether those leads are any good. The worked example below shows how that looks in a report.</p>\n\n    <p><strong>They read data before it is ready.</strong> Google warns that <a href=\"https://support.google.com/google-ads/answer/6239119?hl=en\">recent performance might not look as strong</a>, because spend is fully reported while later conversions are still missing. Conversions can be reported up to 90 days after the click, depending on the conversion window you have chosen. An agent that judges last week every Monday could keep cutting campaigns that only needed more time.</p>\n\n    <p><strong>They miss what nobody recorded.</strong> A sales team at capacity, a stock problem or a price change next month may never appear in the ad account. The agent can still give you a fluent explanation without it.</p>\n\n    <p><strong>Their errors compound.</strong> Anthropic's guide says agents bring higher costs and the potential for compounding errors, and recommends extensive testing in sandboxed environments with guardrails. In an ad account, a misread report can become a wrong diagnosis, then a wrong edit.</p>\n\n    <p><strong>They can change too much at once.</strong> Several edits in one week leave you unable to say which one mattered. That is true of people too, but software can make more of them.</p>\n\n    <h2 id=\"worked-example-cheaper-leads-weaker-result\">Worked example: cheaper leads, weaker result</h2>\n\n    <p>Suppose a business selling to other companies compares two periods. The figures are hypothetical, not Tilth or client results. Assume that both periods are the same length, that every lead has had time to be qualified, and that sales applied the same definition of a qualified lead throughout.</p>\n\n    <div data-tbl=\"\"><table data-stack=\"\" class=\"price-table\">\n<thead>\n<tr>\n<th scope=\"col\">Metric</th>\n<th scope=\"col\">Period A</th>\n<th scope=\"col\">Period B</th>\n<th scope=\"col\">Change</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td data-th=\"Metric\">Advertising spend</td>\n<td data-th=\"Period A\">$4,000</td>\n<td data-th=\"Period B\">$3,000</td>\n<td data-th=\"Change\">&minus;25%</td>\n</tr>\n<tr>\n<td data-th=\"Metric\">Leads</td>\n<td data-th=\"Period A\">100</td>\n<td data-th=\"Period B\">100</td>\n<td data-th=\"Change\">No change</td>\n</tr>\n<tr>\n<td data-th=\"Metric\">Cost per lead</td>\n<td data-th=\"Period A\">$40</td>\n<td data-th=\"Period B\">$30</td>\n<td data-th=\"Change\">&minus;25%</td>\n</tr>\n<tr>\n<td data-th=\"Metric\">Qualified leads</td>\n<td data-th=\"Period A\">20</td>\n<td data-th=\"Period B\">10</td>\n<td data-th=\"Change\">&minus;50%</td>\n</tr>\n<tr>\n<td data-th=\"Metric\">Cost per qualified lead</td>\n<td data-th=\"Period A\">$200</td>\n<td data-th=\"Period B\">$300</td>\n<td data-th=\"Change\">+50%</td>\n</tr>\n</tbody>\n</table>\n</div>\n    <p>A system judged on cost per lead sees a clear win: the same 100 leads for 25% less. If it can move money, it has a reason to do more of whatever changed. Measured on qualified leads, acquisition became less efficient. Each one cost 50% more, and there were half as many.</p>\n\n    <p>Look at the saving as well. Spend fell by $1,000 and qualified leads fell by 10, which is $100 for each one lost. If a qualified lead is worth more than $100 to you, and the change in advertising caused the drop, the saving was a poor trade.</p>\n\n    <p>That second condition matters, because these figures cannot show cause. Seasonality, a new form or a competitor's offer could also be responsible. The counts are small too. Allowing for chance variation in 20 and 10 qualified leads, a rough 95% range for the change in cost per qualified lead runs from more than a quarter lower to about three times as high. The result is a reason to investigate before scaling, not proof that the campaign got worse.</p>\n\n    <p>Nor is a qualified lead the same as revenue or profit. Ten qualified leads that buy larger contracts could be worth more than 20 that do not. Keep following both groups through to sales, and use contribution margin to judge the return, as in our guide to <a href=\"/insights/break-even-roas/\">break-even ROAS</a>.</p>\n\n    <p><strong>What to do next.</strong> Hold the budget steady, read the reasons sales gave for rejecting leads in both periods, and check what changed between them. Then look at the signal. In Google Ads, automated bidding for conversions uses the <a href=\"https://support.google.com/google-ads/answer/6270625?hl=en\">\"Conversions\" column</a>, which normally counts your primary conversion actions. If the only action used for bidding is a form fill, bidding works towards form fills. Google's <a href=\"https://support.google.com/google-ads/answer/15713840?hl=en\">enhanced conversions for leads</a> lets you import later outcomes from your CRM. Meta has a <a href=\"https://developers.facebook.com/documentation/ads-commerce/conversions-api/conversion-leads-integration\">CRM integration</a> for the same purpose, though the performance goal built on it currently works only with its Instant Forms. Among other conditions, Meta suggests having at least 200 leads a month and optimising for a stage that leads reach within 28 days, which can rule out a slow sales process. If qualified leads are too rare to bid on, keep the earlier event for bidding and judge the campaign on the qualified ones.</p>\n\n    <h2 id=\"is-your-team-ready-for-an-ad-agent\">Is your team ready? A checklist</h2>\n\n    <p>Run these checks, in this order, before an agent gets standing permission to edit. The first four do not need an agent at all.</p>\n\n    <div data-tbl=\"\"><table data-stack=\"\" class=\"price-table\">\n<thead>\n<tr>\n<th scope=\"col\">Check</th>\n<th scope=\"col\">How to test it</th>\n<th scope=\"col\">If it fails</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td data-th=\"Check\">One definition of a good lead</td>\n<td data-th=\"How to test it\">Ask two people to grade the same 20 recent leads separately</td>\n<td data-th=\"If it fails\">Rewrite the definition around the leads they disagreed on</td>\n</tr>\n<tr>\n<td data-th=\"Check\">The right conversion is counted</td>\n<td data-th=\"How to test it\"><span>In Google Ads, open Goals, then Conversions, then Summary, and list the <a href=\"https://support.google.com/google-ads/answer/11461796?hl=en\">primary actions</a>. Then check which goals each campaign bids on, because a custom goal can also use secondary actions. In Meta Ads Manager, open each ad set and check <a href=\"https://developers.facebook.com/documentation/ads-commerce/marketing-api/reference/ad-campaign\">what it optimises for</a>, including any conversion event</span></td>\n<td data-th=\"If it fails\">Correct the actions or the goal before giving any tool edit access</td>\n</tr>\n<tr>\n<td data-th=\"Check\">Records agree</td>\n<td data-th=\"How to test it\">For one closed month, compare platform leads with CRM leads by campaign</td>\n<td data-th=\"If it fails\">Expect some gap from attribution and timing. Trace duplicates and missing sources first, and let the CRM decide what counts until you can explain the rest</td>\n</tr>\n<tr>\n<td data-th=\"Check\">Delay is known</td>\n<td data-th=\"How to test it\">Find how long leads usually take to be qualified in your CRM, and how long the slowest take</td>\n<td data-th=\"If it fails\">Start recording the qualification date, and leave recent periods out of comparisons</td>\n</tr>\n<tr>\n<td data-th=\"Check\">Access can be limited</td>\n<td data-th=\"How to test it\"><span>Set the tool to read-only, on its own login where possible. Meta's server, for example, <a href=\"https://developers.facebook.com/documentation/ads-commerce/ads-ai-connectors/ads-mcp-server/ads-mcp-server-get-started\">accepts the ads_read permission</a> in place of ads_management. Then ask for a change it could normally make in a paused campaign. The tool or platform must block it, with a permission error or no such option. The model declining in chat does not count</span></td>\n<td data-th=\"If it fails\">Give it exported reports, not account access</td>\n</tr>\n<tr>\n<td data-th=\"Check\">Changes can be traced</td>\n<td data-th=\"How to test it\"><span>Allow edits for this test only. Have the tool make one small change to a paused campaign, such as adding a negative keyword in Google Ads or renaming the campaign in Meta. Find it in the platform's log (<a href=\"https://support.google.com/google-ads/answer/19888?hl=en\">change history</a> in Google Ads, or the <a href=\"https://developers.facebook.com/documentation/ads-commerce/ads-ai-connectors/ads-mcp-server/ads-mcp-server-tools-activity-logs\">campaign's history</a> in Meta Ads Manager), then reverse it</span></td>\n<td data-th=\"If it fails\">Look in the tool's own log. If the change is in neither, do not allow edits</td>\n</tr>\n<tr>\n<td data-th=\"Check\">Someone is responsible</td>\n<td data-th=\"How to test it\">Name the person who reviews its work and can switch it off</td>\n<td data-th=\"If it fails\">Do not allow edits</td>\n</tr>\n</tbody>\n</table>\n</div>\n    <p>If either of the first two checks fails, do not give the agent edit access. Read-only work can carry on while you fix the problem, but do not act on its cost-per-lead conclusions until you have. Our <a href=\"/insights/ga4-conversion-tracking/\">GA4 conversion tracking checklist</a> covers the setup, and a new account needs <a href=\"/insights/first-90-days-new-ad-account/\">its first 90 days of evidence</a> before an agent has much to reason from.</p>\n\n    <h2 id=\"what-should-a-person-approve\">What should a person approve?</h2>\n\n    <p>Set the boundary by what a mistake would cost and how easily it can be undone. This is the split we would start from.</p>\n\n    <div data-tbl=\"\"><table data-stack=\"\" class=\"price-table\">\n<thead>\n<tr>\n<th scope=\"col\">Level</th>\n<th scope=\"col\">Work</th>\n<th scope=\"col\">Who decides</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td data-th=\"Level\">Read</td>\n<td data-th=\"Work\">Reports, diagnosis, drafts, alerts</td>\n<td data-th=\"Who decides\">The agent works alone. A person checks the evidence before using it</td>\n</tr>\n<tr>\n<td data-th=\"Level\">Limited change</td>\n<td data-th=\"Work\">Labels, or pausing an ad that points to a broken page</td>\n<td data-th=\"Who decides\">The agent, within written limits and with every change logged, once it has passed the trial below</td>\n</tr>\n<tr>\n<td data-th=\"Level\">Approved change</td>\n<td data-th=\"Work\">Budgets, bids, targeting, negative keywords, new ads, launches</td>\n<td data-th=\"Who decides\">A named person, for each change</td>\n</tr>\n<tr>\n<td data-th=\"Level\">Not delegated</td>\n<td data-th=\"Work\">Conversion goals, billing, user access, legal or product claims</td>\n<td data-th=\"Who decides\">People only</td>\n</tr>\n</tbody>\n</table>\n</div>\n    <p>Not every route offers the second level. Google's MCP server, for instance, asks you to confirm each change and cannot pause ads.</p>\n\n    <p>Enforce the limits in the platform or the tool's settings where you can. An instruction in a prompt is a request, while a missing permission is a control. In Google Ads, for example, a user with <a href=\"https://support.google.com/google-ads/answer/9978556?hl=en\">read-only access</a> can view campaigns but cannot edit them.</p>\n\n    <p>Then widen access in stages. Keep one record throughout: every proposal the agent makes, the evidence it gave, whether you accepted, corrected or rejected it, and whether it later had to be reversed.</p>\n\n    <ol>\n<li><strong>Read-only.</strong> Run the agent beside your normal process for a period you set in advance, and check the facts behind each proposal yourself. Judge the record once the leads behind the last proposal have had time to qualify. If the agent's figures matched the platform and its reasoning held up, move on. If the record is mixed or too short to judge, repeat this stage once. If it is poor, or still unclear after that, keep the agent for reports that someone checks, or drop it.</li>\n<li><strong>Approval on every change.</strong> Go on checking the facts, such as whether the page really is broken, before you approve anything. If that takes longer than doing the job yourself, go back to read-only.</li>\n<li><strong>Limited changes.</strong> Hand over one kind of easily reversed change at a time, and only when the agent's last ten proposals of that kind were all right: accepted without correction and not reversed since. One wrong proposal restarts the count. If ten in a row never comes, leave that change on approval.</li>\n</ol>\n    <p>Ten is our judgement, not proof. An agent that is wrong one time in ten would still get a given run of ten right about 35% of the time, assuming each proposal is independent. That is why only changes that are cheap to undo belong at this level, and why someone should still check them afterwards.</p>\n\n    <p>Two rules then apply for as long as the agent has edit access:</p>\n\n    <ul>\n<li><strong>It makes a wrong change within its limits.</strong> Reverse it, put that kind of change back on approval and restart the count.</li>\n<li><strong>It breaks a control.</strong> If it acts without a required approval, exceeds a limit, or makes a change that is in neither the platform's log nor its own, return it to read-only that day. Start again only when you know why it happened.</li>\n</ul>\n    <p>None of this tells you whether the agent improves results. That takes a controlled comparison, and many accounts have too few qualified leads for one to give a clear answer. If yours does, treat the agent as a way to save time and make no performance claim for it.</p>\n\n    <p>Once it is running, use a fixed day to check the changes it made and to review the cost per qualified lead, using only periods old enough to judge. Accountability does not move to the software. Whoever approves the budget still answers for how it was spent.</p>\n\n    <h2 id=\"where-to-start\">Where to start</h2>\n\n    <p>Start with one read-only job that takes your team time every week, such as search term review or a weekly variance report. Fix the conversion signal while it runs. Both are worth having even if you never give an agent permission to edit.</p>\n\n    <p>For the wider idea behind this shift, see our page on <a href=\"/agentic-advertising/\">agentic advertising</a>. It explains the concept and the principles we think should govern it: business outcomes first, reliable measurement, and people accountable for the decisions.</p>"
},
{
  "slug": "ai-visibility-audit-b2b",
  "section": "SEO & Growth",
  "readTime": "12 min read",
  "date": "30 Dec 2026",
  "h1": "AI visibility audit for B2B websites: a five-step check",
  "standfirst": "Buyers can now ask an assistant for a shortlist before they visit a single website. Here is how to check whether yours is on it, whether the answer is right, and which problem to fix first.",
  "bylineImg": "",
  "bylineWho": "Sarvesh Pandey &middot; Co-Founder | Growth &amp; Strategy",
  "meta": {
    "title": "AI Visibility Audit for B2B Websites: 5 Steps | Tilth",
    "description": "Run your own AI visibility audit: choose buyer questions, check crawler access, repeat the answers, fix wrong facts and tie what you find to enquiries.",
    "canonical": "https://wearetilth.com/insights/ai-visibility-audit-b2b/",
    "robots": "index, follow",
    "ogTitle": "AI visibility audit for B2B websites: a five-step check",
    "ogDescription": "Run your own AI visibility audit: choose buyer questions, check crawler access, repeat the answers, fix wrong facts and tie what you find to enquiries.",
    "ogType": "article",
    "ogImage": "https://wearetilth.com/assets/insight-cards/ai-visibility-audit-b2b.webp",
    "ogLocale": "en_IN",
    "twTitle": "AI visibility audit for B2B websites: a five-step check",
    "twDescription": "Run your own AI visibility audit: choose buyer questions, check crawler access, repeat the answers, fix wrong facts and tie what you find to enquiries.",
    "twImage": "https://wearetilth.com/assets/insight-cards/ai-visibility-audit-b2b.webp"
  },
  "schema": [
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://wearetilth.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Insights",
              "item": "https://wearetilth.com/insights/"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "AI visibility audit for B2B websites: a five-step check",
              "item": "https://wearetilth.com/insights/ai-visibility-audit-b2b/"
            }
          ]
        },
        {
          "@type": "BlogPosting",
          "headline": "AI visibility audit for B2B websites: a five-step check",
          "description": "Run your own AI visibility audit: choose buyer questions, check crawler access, repeat the answers, fix wrong facts and tie what you find to enquiries.",
          "image": "https://wearetilth.com/assets/insight-cards/ai-visibility-audit-b2b.webp",
          "datePublished": "2026-12-30",
          "dateModified": "2026-12-30",
          "inLanguage": "en-IN",
          "url": "https://wearetilth.com/insights/ai-visibility-audit-b2b/",
          "mainEntityOfPage": "https://wearetilth.com/insights/ai-visibility-audit-b2b/",
          "articleSection": "SEO & Growth",
          "keywords": [
            "AI visibility audit",
            "AI search audit",
            "B2B AI search visibility",
            "ChatGPT brand visibility",
            "AI Overviews reporting",
            "generative engine optimisation"
          ],
          "author": {
            "@type": "Person",
            "name": "Sarvesh Pandey",
            "jobTitle": "Co-Founder | Growth & Strategy"
          },
          "publisher": {
            "@type": "Organization",
            "name": "Tilth",
            "url": "https://wearetilth.com/",
            "logo": {
              "@type": "ImageObject",
              "url": "https://wearetilth.com/assets/brand/logo-carbon.png"
            }
          }
        }
      ]
    }
  ],
  "faqHeading": "AI visibility audits: common questions",
  "faq": [
    {
      "q": "Will blocking GPTBot remove us from ChatGPT search?",
      "a": "<p>Not by itself. OpenAI uses GPTBot for content that may train its models and OAI-SearchBot for ChatGPT search, and says each setting is independent. You can disallow the first and allow the second. OpenAI says a robots.txt change can take about 24 hours to reach its search systems.</p>"
    },
    {
      "q": "Do we need a paid AI visibility tool?",
      "a": "<p>Not for a first audit. A tool saves time once you track many questions, markets or competitors. Before you buy one, ask how many times it runs each question, which country it runs them from, and whether it separates questions that already contain your name.</p>"
    },
    {
      "q": "How often should we repeat the audit?",
      "a": "<p>Recheck individual fixes on the date you set when you made them. For the full set of questions, once a quarter is a sensible starting point, plus a repeat after a major change such as a new product, a rebrand or a site migration. Keep the questions, assistants and number of runs the same, or you cannot compare the results.</p>"
    },
    {
      "q": "Can anyone guarantee that ChatGPT or Google will cite us?",
      "a": "<p>No. Google says that meeting every requirement and best practice does not guarantee a page will be crawled, indexed or served. You can make a page accessible, accurate and useful. Whether it is cited is up to the platform.</p>"
    }
  ],
  "bio": {
    "img": "",
    "html": "<strong>Sarvesh Pandey</strong> is Co-Founder | Growth &amp; Strategy at <a href=\"/\">Tilth</a>. He writes about acquisition, growth strategy and marketing measurement."
  },
  "cta": {
    "heading": "Find out what buyers are told about you",
    "body": "If the answers are wrong, or leave you out, the cause may be access, content or positioning. Our <a href=\"/services/seo-ai-search/\">SEO, content and AI search</a> work finds which one, and puts the pages closest to an enquiry first. We do not promise rankings or citations.",
    "href": "/contact/",
    "label": "Discuss your growth project"
  },
  "bodyHtml": "<h2 id=\"what-the-audit-should-tell-you\">What the audit should tell you</h2>\n\n    <p>An AI visibility audit checks whether assistants such as ChatGPT, Copilot and Google's AI Mode can reach your website, name your company when a buyer asks for options, and describe it correctly. For a B2B company it should also show whether any of that leads to enquiries.</p>\n\n    <p>You can run a useful first version with a spreadsheet and the free reports from Google and Microsoft. Work in this order, because each step helps to explain the next:</p>\n\n    <ol>\n<li>Choose the buyer questions you want to be found for.</li>\n<li>Check that the crawlers behind those answers can read your pages.</li>\n<li>Ask each question several times and record what comes back.</li>\n<li>Compare that with the reports in Search Console, Bing Webmaster Tools and GA4.</li>\n<li>Fix wrong facts first, then the gaps closest to a sale.</li>\n</ol>\n\n    <h2 id=\"choose-buyer-questions\">1. Choose questions a buyer would ask</h2>\n\n    <p>Start with your sales calls, not a keyword tool. Write down what prospects asked before they shortlisted you, then turn those into about 12 questions in four groups. The examples below are for an imaginary payroll software company.</p>\n\n    <div data-tbl=\"\"><table data-stack=\"\" class=\"price-table\">\n<thead>\n<tr><th scope=\"col\">Question group</th><th scope=\"col\">Example</th><th scope=\"col\">What it tests</th></tr>\n</thead>\n<tbody>\n<tr>\n<td data-th=\"Question group\">Shortlist</td>\n<td data-th=\"Example\">Which payroll software suits a 200-person company in India?</td>\n<td data-th=\"What it tests\">Whether you are an option at all</td>\n</tr>\n<tr>\n<td data-th=\"Question group\">Alternatives</td>\n<td data-th=\"Example\">What are the alternatives to [competitor]?</td>\n<td data-th=\"What it tests\">Whether you are linked with the right rivals</td>\n</tr>\n<tr>\n<td data-th=\"Question group\">Fit</td>\n<td data-th=\"Example\">Which payroll tools handle staff in both India and the UAE?</td>\n<td data-th=\"What it tests\">Whether your real strengths are known</td>\n</tr>\n<tr>\n<td data-th=\"Question group\">About you</td>\n<td data-th=\"Example\">What does [your company] do, and who is it for?</td>\n<td data-th=\"What it tests\">Whether the facts are right</td>\n</tr>\n</tbody>\n</table></div>\n\n    <p>Keep the fourth group separate in every total. Those questions contain your name, so the answers nearly always will too, and mixing them in makes you look more visible than you are.</p>\n\n    <p>Leave out broad definitions such as \"what is payroll software\" unless they bring you customers. Being cited there is pleasant, but it says little about whether you reach a shortlist. And keep customer names and deal details out of anything you type into an assistant.</p>\n\n    <h2 id=\"check-crawler-access\">2. Check that AI crawlers can read the site</h2>\n\n    <p>Open <code>yourdomain.com/robots.txt</code> and look for the crawler names below. If a crawler is not named, check the rules under <code>User-agent: *</code>, which it may follow instead. (<a href=\"https://developers.google.com/crawling/docs/robots-txt/robots-txt-spec\">Google explains</a> how its own crawlers choose between the two.) A company that blocked \"AI bots\" to keep its content out of model training may also have blocked the ones that feed search answers. Training and search usually have separate controls.</p>\n\n    <div data-tbl=\"\"><table data-stack=\"\" class=\"price-table\">\n<thead>\n<tr><th scope=\"col\">Control</th><th scope=\"col\">What it affects</th><th scope=\"col\">What to check</th></tr>\n</thead>\n<tbody>\n<tr>\n<td data-th=\"Control\">OAI-SearchBot</td>\n<td data-th=\"What it affects\">ChatGPT search. OpenAI says sites that opt out will not be shown in its search answers, though they can still appear as navigational links.</td>\n<td data-th=\"What to check\">Allowed in robots.txt, and not stopped by your firewall. ChatGPT-User is separate: it fetches pages when a user asks, may not follow robots.txt, and does not decide whether you appear in search</td>\n</tr>\n<tr>\n<td data-th=\"Control\">GPTBot</td>\n<td data-th=\"What it affects\">Training of OpenAI's models. It is set independently of search.</td>\n<td data-th=\"What to check\">A business decision. It does not control ChatGPT search</td>\n</tr>\n<tr>\n<td data-th=\"Control\">Claude-SearchBot and Claude-User</td>\n<td data-th=\"What it affects\">Claude's search index, and pages fetched when a user asks a question. Anthropic says blocking either may reduce your visibility.</td>\n<td data-th=\"What to check\">Both allowed. ClaudeBot, which collects training data, is separate</td>\n</tr>\n<tr>\n<td data-th=\"Control\">Googlebot</td>\n<td data-th=\"What it affects\">Google Search, including AI Overviews and AI Mode. A page must be indexed and eligible to show with a snippet.</td>\n<td data-th=\"What to check\"><span>Allowed in robots.txt, with no stray <code>noindex</code> or <code>nosnippet</code> on commercial pages</span></td>\n</tr>\n<tr>\n<td data-th=\"Control\">Search generative AI control</td>\n<td data-th=\"What it affects\">Whether your site can appear in the AI features of Google Search and Discover. It is set in Search Console, and sites are included by default.</td>\n<td data-th=\"What to check\">Settings &gt; Search generative AI is not set to exclude, on this property or on a parent it inherits from</td>\n</tr>\n<tr>\n<td data-th=\"Control\">Bingbot</td>\n<td data-th=\"What it affects\">Bing Search, and the web content behind Copilot answers.</td>\n<td data-th=\"What to check\"><span>Allowed in robots.txt, with no old <code>noarchive</code> or <code>nocache</code> tags left on commercial pages by accident</span></td>\n</tr>\n<tr>\n<td data-th=\"Control\">Google-Extended</td>\n<td data-th=\"What it affects\">Training, and grounding in other Google AI products such as the Gemini app. It does not affect inclusion in Search.</td>\n<td data-th=\"What to check\">Unlike GPTBot, it covers grounding as well as training. Think twice about blocking it if your buyers use the Gemini app</td>\n</tr>\n</tbody>\n</table></div>\n\n    <p class=\"price-note\">Sources, read on 30 December 2026: <a href=\"https://developers.openai.com/api/docs/bots\">OpenAI's crawler documentation</a>, <a href=\"https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler\">Anthropic's crawler page</a>, and Google's <a href=\"https://developers.google.com/search/docs/fundamentals/ai-optimization-guide\">guide to generative AI features</a>, <a href=\"https://support.google.com/webmasters/answer/16908024\">Search generative AI control</a> and <a href=\"https://developers.google.com/search/docs/fundamentals/gen-ai-controls\">overview of AI controls</a>, and Microsoft's <a href=\"https://blogs.bing.com/search/2026/10/your-content-your-choice-clearer-preferences-for-training-and-grounding/\">training and grounding settings</a>. Other assistants have their own rules.</p>\n\n    <p>Microsoft's page tags are changing. If your site has never used <code>noarchive</code> or <code>nocache</code>, and you are happy for Microsoft's AI to use your pages, skip to the next check. <code>noarchive</code> and <code>nocache</code> limit how its AI uses a page today, but will stop counting for that after 1 March 2027. Two independent settings replace them. Microsoft starts to honour both from 1 February 2027, and both allow use unless you say otherwise:</p>\n\n    <ul>\n<li><strong><code>ai-training</code></strong> covers model training. It can be set for a whole site in robots.txt or for a single page. Google says it <a href=\"https://developers.google.com/crawling/docs/google-extended\">intends to support</a> the same robots.txt signal in early 2027.</li>\n<li><strong><code>ai-grounding</code></strong> covers AI answers, and is set page by page. <code>disallow</code> stops Microsoft using the page to inform those answers. <code>disallowextended</code> limits that use to Microsoft's own products.</li>\n</ul>\n\n    <p>If the old tags were left on by accident, remove them, and check that nobody has recorded a temporary grounding preference in Bing Webmaster Tools.</p>\n\n    <p>If you use them on purpose, act before 1 March 2027. To keep pages out of AI answers during the change, first record that temporary preference, which is open only to sites that had the old tags on 15 December 2026. Then publish the new settings you want on every page that needs them, together. Once Microsoft finds a new setting on your site, it ignores any old tags left there. <a href=\"https://blogs.bing.com/search/2026/10/your-content-your-choice-clearer-preferences-for-training-and-grounding/\">Microsoft's guide</a> gives the exact wording for each setting.</p>\n\n    <p>An open robots.txt does not prove that a crawler gets through. Ask whoever runs your hosting or firewall to search the logs for these names and look for blocked requests. Google-Extended will not appear there, because it is <a href=\"https://developers.google.com/crawling/docs/google-extended\">a robots.txt setting, not a separate crawler</a>. OpenAI and Anthropic both publish the IP addresses their crawlers use, so you can tell the real ones from imitators.</p>\n\n    <p>Then look at what a crawler would find. B2B sites often keep the useful detail, such as integrations, security, pricing terms and minimum contract size, in a gated PDF or a sales deck. Google says its AI models use publicly accessible, crawlable content. If a fact would help a buyer shortlist you and you are happy for it to be public, put it on an ordinary page.</p>\n\n    <h2 id=\"repeat-the-answers\">3. Ask each question more than once</h2>\n\n    <p>One screenshot is not a finding. Microsoft describes AI-generated answers as <a href=\"https://blogs.bing.com/search/2026/6/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare/\">\"dynamic, contextual\"</a>, and the same question can bring back a different set of companies the next time you ask. Pick the three assistants your buyers use, and ask new customers if you do not know which those are. Then ask every question five times in each. Twelve questions, three assistants and five runs give you 180 answers.</p>\n\n    <p>Start a new chat every time, with memory and custom instructions off where the product allows it. Write the buyer's country into the question if it matters. For each answer, record the date, the assistant, whether it searched the web, whether you were named, whether your site was linked as a source, which other sources were linked, and anything it got wrong about you.</p>\n\n    <p>Five runs will still miss things. Suppose an assistant names you in a quarter of its answers to a question. If each run is independent, the chance of five blanks in a row is 0.75<sup>5</sup>, or about 24%. After ten runs it falls to about 6%. So if a question matters enough to spend money on and you drew five blanks, run it five more times, and keep those extra runs out of your group totals. Ten blanks still do not prove you are never named: at a true rate of one in ten, that would happen about 35% of the time. They do suggest that you are not a regular choice.</p>\n\n    <h3 id=\"a-worked-example\">A worked example</h3>\n\n    <p>Here is how the payroll company's 180 answers might look. The figures are invented to show the method. They are not benchmarks.</p>\n\n    <div data-tbl=\"\"><table data-stack=\"\" class=\"price-table\">\n<thead>\n<tr><th scope=\"col\">Question group</th><th scope=\"col\">Answers</th><th scope=\"col\">Named</th><th scope=\"col\">Site linked</th><th scope=\"col\">Wrong about you</th></tr>\n</thead>\n<tbody>\n<tr>\n<td data-th=\"Question group\">Shortlist (4 questions)</td>\n<td data-th=\"Answers\">60</td>\n<td data-th=\"Named\">6 (10%)</td>\n<td data-th=\"Site linked\">3 (5%)</td>\n<td data-th=\"Wrong about you\">0</td>\n</tr>\n<tr>\n<td data-th=\"Question group\">Alternatives (3 questions)</td>\n<td data-th=\"Answers\">45</td>\n<td data-th=\"Named\">27 (60%)</td>\n<td data-th=\"Site linked\">9 (20%)</td>\n<td data-th=\"Wrong about you\">3</td>\n</tr>\n<tr>\n<td data-th=\"Question group\">Fit (3 questions)</td>\n<td data-th=\"Answers\">45</td>\n<td data-th=\"Named\">9 (20%)</td>\n<td data-th=\"Site linked\">9 (20%)</td>\n<td data-th=\"Wrong about you\">0</td>\n</tr>\n<tr>\n<td data-th=\"Question group\">Total without your name in the question</td>\n<td data-th=\"Answers\">150</td>\n<td data-th=\"Named\">42 (28%)</td>\n<td data-th=\"Site linked\">21 (14%)</td>\n<td data-th=\"Wrong about you\">3</td>\n</tr>\n<tr>\n<td data-th=\"Question group\">About you (2 questions)</td>\n<td data-th=\"Answers\">30</td>\n<td data-th=\"Named\">30 (100%)</td>\n<td data-th=\"Site linked\">18 (60%)</td>\n<td data-th=\"Wrong about you\">12</td>\n</tr>\n</tbody>\n</table></div>\n\n    <p>Add the last row to the total and \"named\" rises from 28% to 40%, or 72 of 180, without a single extra buyer finding you. That is why the groups stay apart.</p>\n\n    <p>Two things stand out. Twelve of the 30 answers about the company are wrong, which is the first job, along with the three wrong ones in the alternatives group. It seems better known as an alternative to a rival than as a first suggestion, which is worth checking question by question.</p>\n\n    <p>Do not read 10% for shortlist and 20% for fit as a ranking. With three or four questions in a group, one question can move the whole figure. Averages hide the assistants as well. Six of 60 could be six of 20 in one assistant and none in the other two, which is a different problem. So look at each question in each assistant before you decide anything.</p>\n\n    <h2 id=\"compare-with-reports\">4. Compare your answers with the official reports</h2>\n\n    <p>Your spreadsheet shows what a handful of test questions return. The platform reports show what happened with real users, but each covers only part of the picture.</p>\n\n    <div data-tbl=\"\"><table data-stack=\"\" class=\"price-table\">\n<thead>\n<tr><th scope=\"col\">Report</th><th scope=\"col\">What it shows</th><th scope=\"col\">What it leaves out</th></tr>\n</thead>\n<tbody>\n<tr>\n<td data-th=\"Report\"><span><a href=\"https://support.google.com/webmasters/answer/16984139\">Search Console: generative AI performance</a></span></td>\n<td data-th=\"What it shows\">Clicks, impressions and click-through rate from AI Overviews and AI Mode, by page, country, device and date</td>\n<td data-th=\"What it leaves out\"><span>The Gemini app, and <a href=\"https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms\">query-level data</a></span></td>\n</tr>\n<tr>\n<td data-th=\"Report\"><span><a href=\"https://support.google.com/webmasters/answer/16308503\">Search Console: Insights</a></span></td>\n<td data-th=\"What it shows\">Groups of searches where you appeared in Google's AI features. Impression share is the percentage of AI responses for a group that linked to you</td>\n<td data-th=\"What it leaves out\"><span>Impression share is given in bands of 20 points, and only for groups with roughly 100 impressions or more. Google is <a href=\"https://developers.google.com/search/blog/2026/12/search-generative-ai-insights\">rolling this out gradually</a>, so you may not have it yet</span></td>\n</tr>\n<tr>\n<td data-th=\"Report\"><span><a href=\"https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/\">Bing Webmaster Tools: AI Performance</a></span></td>\n<td data-th=\"What it shows\"><span>Citations in Copilot, Bing's AI summaries and some partner products, the pages cited, and a sample of the phrases used to find them. <a href=\"https://blogs.bing.com/search/2026/6/New-AI-Visibility-Insights-in-Bing-Webmaster-Tools-Intents-Topics-Citation-Share-Compare/\">Citation share</a> is in preview. So is <a href=\"https://blogs.bing.com/webmaster/2026/10/introducing-topics-portfolio-beta-in-ai-performance/\">Topics Portfolio</a>, a beta that lists queries where other sites appear and yours does not</span></td>\n<td data-th=\"What it leaves out\">Where you appeared in the answer. Microsoft says citation share is not traffic share, and that smaller sites may not see Topics Portfolio</td>\n</tr>\n<tr>\n<td data-th=\"Report\"><span><a href=\"https://support.google.com/analytics/answer/9756891\">GA4: AI Assistant channel</a></span></td>\n<td data-th=\"What it shows\">Visits from sources such as ChatGPT, Gemini, Copilot, Deepseek and Grok</td>\n<td data-th=\"What it leaves out\">Google's AI Overviews and AI Mode, which GA4 counts under Organic Search</td>\n</tr>\n</tbody>\n</table></div>\n\n    <p>Read them against your own results. If Search Console shows AI impressions landing on blog posts while your product pages have almost none, Google is linking to you for learning more than for buying. That is a clue, not proof: these reports count links, citations and visits, so an answer that names you without linking to you will not show up in them. Your spreadsheet can show it. If the generative AI performance report is missing, Google says the usual reason is too few impressions, though an excluded property has the same effect. Check the setting from step 2 before you read anything into it.</p>\n\n    <p>GA4 sorts these visits by the site that referred them, so a visit that arrives with no referrer can be missed. Add an open \"How did you first hear about us?\" field to your enquiry form, and have sales ask the same thing on the first call. Then report qualified enquiries that mention an assistant, next to the visits. That number may well be small at first, so read the enquiries one by one instead of working out a conversion rate. If enquiries are not tracked reliably yet, start with the <a href=\"/insights/ga4-conversion-tracking/\">GA4 conversion tracking checklist</a>.</p>\n\n    <h2 id=\"decide-what-to-fix\">5. Decide what to fix first</h2>\n\n    <p>Start with anything that is wrong about you, since that can put off a buyer who already knows your name. Sort the rest by how close it is to a sale, not by how easy it is to count.</p>\n\n    <div data-tbl=\"\"><table data-stack=\"\" class=\"price-table\">\n<thead>\n<tr><th scope=\"col\">What you found</th><th scope=\"col\">Where to look</th><th scope=\"col\">What to do</th></tr>\n</thead>\n<tbody>\n<tr>\n<td data-th=\"What you found\">It gets your facts wrong</td>\n<td data-th=\"Where to look\">Any sources linked in the wrong answers, then your own site</td>\n<td data-th=\"What to do\">Correct your own page first. Then ask the directory, partner or publisher to update theirs. If the assistant did not search the web, you have no source to correct, so make the fact plain on your site and check again later</td>\n</tr>\n<tr>\n<td data-th=\"What you found\">A page is blocked or not indexed</td>\n<td data-th=\"Where to look\">robots.txt, firewall rules, Search Console</td>\n<td data-th=\"What to do\">Fix access before you rewrite any content</td>\n</tr>\n<tr>\n<td data-th=\"What you found\">Rivals are named and you are not</td>\n<td data-th=\"Where to look\">The pages linked in those answers</td>\n<td data-th=\"What to do\">Publish the comparison, use case or pricing detail you lack. Seek a place on third-party lists only where you belong there</td>\n</tr>\n<tr>\n<td data-th=\"What you found\">You are linked but not named</td>\n<td data-th=\"Where to look\">The page being linked</td>\n<td data-th=\"What to do\">Say on that page what you sell and who it is for, and link to the product page</td>\n</tr>\n<tr>\n<td data-th=\"What you found\">You are named but not linked</td>\n<td data-th=\"Where to look\">Whose pages are linked instead</td>\n<td data-th=\"What to do\">Check whether you have a page that answers the question directly</td>\n</tr>\n<tr>\n<td data-th=\"What you found\">You are named for the wrong buyer</td>\n<td data-th=\"Where to look\">Your homepage and main service page</td>\n<td data-th=\"What to do\">State company size, market and use case plainly</td>\n</tr>\n</tbody>\n</table></div>\n\n    <p>If the mistake is in a Google AI Overview or AI Mode answer, Google has its own <a href=\"https://developers.google.com/search/docs/fundamentals/gen-ai-attribution-factuality\">correction route</a>: use the Feedback link under the answer, and if your own page caused the error, fix it and ask Google to recrawl it. In other assistants, report the mistake if there is a feedback control beside the answer, but put your effort into the page the answer relied on.</p>\n\n    <p>Some work can wait. For its own Search features, <a href=\"https://developers.google.com/search/docs/fundamentals/ai-optimization-guide\">Google says</a> you do not need an llms.txt file, special schema markup or content cut into small chunks, and that chasing inauthentic mentions is not as helpful as it might seem. It also warns that making a separate page for every variation of a question, mainly to influence rankings or AI answers, breaks its spam policy. <a href=\"https://blogs.bing.com/webmaster/2026/2/Introducing-AI-Performance-in-Bing-Webmaster-Tools-Public-Preview/\">Microsoft's advice</a> puts more weight on format: it says clear headings, tables and FAQ sections make content easier for AI systems to reference. Both are reasons to write a clear page for a buyer, and neither promises a citation.</p>\n\n    <h3 id=\"recheck\">Recheck on a date you set in advance</h3>\n\n    <p>When the fixes are live, put a recheck date in the diary. Six weeks later is our suggestion, not a platform rule. On that date, ask the fixed questions again in the same assistants, the same number of times. Add two or three questions that started just as badly and that you left alone. Low scores tend to rise a little on a second try anyway, and assistants change, so you need something to compare with.</p>\n\n    <p>Do not expect a small recheck to prove much. Suppose you were named in none of five answers before the fix. It takes about four out of five afterwards before luck becomes an unlikely explanation. If your true rate had risen all the way to one answer in two, five independent runs would still reach four or more only about 19% of the time. So look for a pattern across several questions, one assistant at a time, and settle now what you will do with each result:</p>\n\n    <ul>\n<li><strong>Your fixed questions improved clearly more than the ones you left alone.</strong> That is encouraging, not proof. Move on to the next gap and fix it the same way.</li>\n<li><strong>Both moved by about the same.</strong> The assistant may simply have changed, so do not credit the work, or blame it if both fell. Leave the page as it is and take the next gap.</li>\n<li><strong>Little changed, or the results are mixed.</strong> Treat it as unclear. Keep the page if it helps buyers, look once more at your next full audit, and move on if it is still unclear then.</li>\n<li><strong>Your fixed questions got worse and the others did not.</strong> Repeat the access checks in step 2 before you touch the content again.</li>\n</ul>\n\n    <p>Wrong facts are simpler to judge. If the error still comes back, look at which source the answer links to and correct that one next. If it links to nothing, make the fact plainer on your own site. If it is gone from every run, check it again at your next full audit.</p>\n\n    <h2 id=\"when-to-skip-it\">When to leave this for later</h2>\n\n    <p>Do not start here if your main service pages are thin or not indexed. Google describes optimising for its AI features as \"still SEO\", so those problems will hold you back in both places. The same goes if you already have search visitors and none of them enquire, because more visibility will not fix a page that does not convince people. <a href=\"/insights/seo-not-bringing-leads/\">Work out why your SEO isn't bringing leads</a> first.</p>\n\n    <p>If the basics are sound, begin with the two questions about your own company. Ask each one five times in the assistant your buyers use most. If the answers are wrong, you already have your first week's work.</p>\n"
},
{
  "slug": "app-user-acquisition-metrics",
  "section": "Tracking & Attribution",
  "readTime": "8 min read",
  "date": "28 Dec 2026",
  "h1": "App user acquisition metrics: when cheap installs cost more",
  "standfirst": "A campaign that cuts your cost per install can still make each paying customer more expensive. Here is how to compare app campaigns on what users do after installing, work out the most you can pay, and tell when scaling has stopped paying.",
  "bylineImg": "",
  "bylineWho": "Sarvesh Pandey &middot; Co-Founder | Growth &amp; Strategy",
  "meta": {
    "title": "App User Acquisition Metrics Beyond Cheap Installs | Tilth",
    "description": "Compare app campaigns on activation, retention and paying users. Includes a break-even CPI formula, a worked example and a check for scaling losses.",
    "canonical": "https://wearetilth.com/insights/app-user-acquisition-metrics/",
    "robots": "index, follow",
    "ogTitle": "App user acquisition metrics: when cheap installs cost more",
    "ogDescription": "Compare app campaigns on activation, retention and paying users. Includes a break-even CPI formula, a worked example and a check for scaling losses.",
    "ogType": "article",
    "ogImage": "https://wearetilth.com/assets/insight-cards/app-user-acquisition-metrics.webp",
    "ogLocale": "en_IN",
    "twTitle": "App User Acquisition Metrics: When Cheap Installs Cost More",
    "twDescription": "Compare app campaigns on activation, retention and paying users. Includes a break-even CPI formula, a worked example and a check for scaling losses.",
    "twImage": "https://wearetilth.com/assets/insight-cards/app-user-acquisition-metrics.webp"
  },
  "schema": [
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://wearetilth.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Insights",
              "item": "https://wearetilth.com/insights/"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "App user acquisition metrics: when cheap installs cost more",
              "item": "https://wearetilth.com/insights/app-user-acquisition-metrics/"
            }
          ]
        },
        {
          "@type": "BlogPosting",
          "headline": "App user acquisition metrics: when cheap installs cost more",
          "description": "Compare app campaigns on activation, retention and paying users. Includes a break-even CPI formula, a worked example and a check for scaling losses.",
          "image": "https://wearetilth.com/assets/insight-cards/app-user-acquisition-metrics.webp",
          "datePublished": "2026-12-28",
          "dateModified": "2026-12-28",
          "inLanguage": "en-IN",
          "url": "https://wearetilth.com/insights/app-user-acquisition-metrics/",
          "mainEntityOfPage": "https://wearetilth.com/insights/app-user-acquisition-metrics/",
          "articleSection": "Tracking & Attribution",
          "keywords": [
            "app user acquisition metrics",
            "cost per activated user",
            "cost per paying user",
            "app retention metrics",
            "app cohort analysis",
            "cost per install"
          ],
          "author": {
            "@type": "Person",
            "name": "Sarvesh Pandey",
            "jobTitle": "Co-Founder | Growth & Strategy"
          },
          "publisher": {
            "@type": "Organization",
            "name": "Tilth",
            "url": "https://wearetilth.com/",
            "logo": {
              "@type": "ImageObject",
              "url": "https://wearetilth.com/assets/brand/logo-carbon.png"
            }
          }
        }
      ]
    }
  ],
  "faqHeading": "",
  "faq": [],
  "bio": {
    "img": "",
    "html": "<strong>Sarvesh Pandey</strong> is Co-Founder | Growth &amp; Strategy at <a href=\"/\">Tilth</a>. He writes about acquisition, growth strategy and marketing measurement."
  },
  "cta": {
    "heading": "Know what each paying user costs before you add budget",
    "body": "If your report stops at installs, the first job is connecting spend to activated and paying users. Our <a href=\"/services/growth-strategy-measurement/\">growth strategy and measurement</a> work starts by agreeing what to measure and checking that the data holds up. If the data is sound and the campaigns are the problem, that is <a href=\"/services/paid-media/\">paid media</a> work.",
    "href": "/contact/",
    "label": "Discuss your growth project"
  },
  "bodyHtml": "<h2 id=\"which-app-user-acquisition-metrics-matter\">Which app user acquisition metrics matter?</h2>\n\n    <p>Read cost per install (CPI) alongside five measures of what the install turned into: activation, retention, cost per paying user, contribution after media, and what the most recent increase in spend returned. Each answers a different budget question, and each can point to a different winner.</p>\n\n    <div data-tbl=\"\"><table data-stack=\"\" class=\"price-table\">\n<thead>\n<tr>\n<th scope=\"col\">Metric</th>\n<th scope=\"col\">How to calculate it</th>\n<th scope=\"col\">What it can hide</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td data-th=\"Metric\">Cost per install</td>\n<td data-th=\"Calculation\">Media spend ÷ attributed new installs</td>\n<td data-th=\"Can hide\">Whether anyone used the app</td>\n</tr>\n<tr>\n<td data-th=\"Metric\">Cost per activated user</td>\n<td data-th=\"Calculation\">Media spend ÷ users completing the first-value event</td>\n<td data-th=\"Can hide\">Whether activation leads to revenue</td>\n</tr>\n<tr>\n<td data-th=\"Metric\">Day-7 retention</td>\n<td data-th=\"Calculation\">Users active on day 7 ÷ users in the cohort</td>\n<td data-th=\"Can hide\">Whether returning users ever pay</td>\n</tr>\n<tr>\n<td data-th=\"Metric\">Media cost per paying user</td>\n<td data-th=\"Calculation\">Media spend ÷ first-time payers from that spend</td>\n<td data-th=\"Can hide\">What each payer is worth</td>\n</tr>\n<tr>\n<td data-th=\"Metric\">Contribution after media</td>\n<td data-th=\"Calculation\">Contribution from the cohort − media spend</td>\n<td data-th=\"Can hide\">Whether the latest spend is still profitable</td>\n</tr>\n<tr>\n<td data-th=\"Metric\">Marginal cost per paying user</td>\n<td data-th=\"Calculation\">Extra media spend ÷ extra payers it brought</td>\n<td data-th=\"Can hide\">Whether ads caused the purchase at all</td>\n</tr>\n</tbody>\n</table>\n</div>\n    <p>Two related terms come up in the same reports. Return on ad spend (ROAS) divides a cohort's revenue by its media spend. Payback period is how long the cohort's contribution takes to cover that spend. Both depend on counting paying users properly, so this guide starts there.</p>\n\n    <h2 id=\"two-campaigns-the-same-budget-very-different-results\">Two campaigns, the same budget, very different results</h2>\n\n    <p>Suppose an app team puts ₹60,000 into each of two campaigns in the same week, then follows both groups of users for 30 days.</p>\n\n    <p>The figures are hypothetical, not a Tilth client result or an industry benchmark. Both campaigns use the same attribution rules, and each install is one new user. Activation means completing the agreed first-value event within seven days. Day-7 retention means performing a meaningful action on the seventh day after install.</p>\n\n    <div data-tbl=\"\"><table data-stack=\"\" class=\"price-table\">\n<thead>\n<tr>\n<th scope=\"col\">Metric</th>\n<th scope=\"col\">Campaign A</th>\n<th scope=\"col\">Campaign B</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td data-th=\"Metric\">Media spend</td>\n<td data-th=\"Campaign A\">₹60,000</td>\n<td data-th=\"Campaign B\">₹60,000</td>\n</tr>\n<tr>\n<td data-th=\"Metric\">Attributed new installs</td>\n<td data-th=\"Campaign A\">4,000</td>\n<td data-th=\"Campaign B\">2,500</td>\n</tr>\n<tr>\n<td data-th=\"Metric\">Cost per install</td>\n<td data-th=\"Campaign A\">₹15</td>\n<td data-th=\"Campaign B\">₹24</td>\n</tr>\n<tr>\n<td data-th=\"Metric\">Activated within 7 days</td>\n<td data-th=\"Campaign A\">1,200 (30%)</td>\n<td data-th=\"Campaign B\">1,000 (40%)</td>\n</tr>\n<tr>\n<td data-th=\"Metric\">Media cost per activated user</td>\n<td data-th=\"Campaign A\">₹50</td>\n<td data-th=\"Campaign B\">₹60</td>\n</tr>\n<tr>\n<td data-th=\"Metric\">Active on day 7</td>\n<td data-th=\"Campaign A\">360 (9%)</td>\n<td data-th=\"Campaign B\">500 (20%)</td>\n</tr>\n<tr>\n<td data-th=\"Metric\">First-time payers within 30 days</td>\n<td data-th=\"Campaign A\">120 (3%)</td>\n<td data-th=\"Campaign B\">200 (8%)</td>\n</tr>\n<tr>\n<td data-th=\"Metric\">Media cost per paying user</td>\n<td data-th=\"Campaign A\">₹500</td>\n<td data-th=\"Campaign B\">₹300</td>\n</tr>\n</tbody>\n</table>\n</div>\n    <p>Campaign A is cheaper per install and still cheaper per activated user. A team that has moved from CPI to cost per activation would put more money into A. It would be buying payers at ₹500 when ₹300 was available.</p>\n\n    <p>So swapping one early metric for another does not solve the problem. Day-7 retention does point to B here, but an early measure earns its place only when you have checked that it predicts the outcome you want. Note too that ₹300 is media cost alone. Full customer acquisition cost (CAC) would add creative, tools, agency fees and salaries.</p>\n\n    <h2 id=\"how-much-can-you-afford-to-pay-for-an-install\">How much can you afford to pay for an install?</h2>\n\n    <p>Work backwards from what a payer is worth in the period you are judging. Assume each first-time payer contributes ₹450 within 30 days, after refunds, taxes collected on the sale, store or payment fees and variable servicing costs, but before advertising. Non-payers contribute nothing. If your app also earns from ads, use the average contribution per install across all users instead. That average is your break-even CPI.</p>\n\n    <p><strong>Break-even CPI = install-to-payer rate × contribution per payer.</strong> Turn it around and you get the conversion rate a campaign has to beat at its current price: <strong>break-even payer rate = CPI ÷ contribution per payer.</strong></p>\n\n    <div data-tbl=\"\"><table data-stack=\"\" class=\"price-table\">\n<thead>\n<tr>\n<th scope=\"col\">30-day calculation</th>\n<th scope=\"col\">Campaign A</th>\n<th scope=\"col\">Campaign B</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td data-th=\"Calculation\">Contribution before media</td>\n<td data-th=\"Campaign A\">₹54,000</td>\n<td data-th=\"Campaign B\">₹90,000</td>\n</tr>\n<tr>\n<td data-th=\"Calculation\">Contribution after media</td>\n<td data-th=\"Campaign A\">−₹6,000</td>\n<td data-th=\"Campaign B\">₹30,000</td>\n</tr>\n<tr>\n<td data-th=\"Calculation\">Break-even CPI</td>\n<td data-th=\"Campaign A\">₹13.50 (paying ₹15)</td>\n<td data-th=\"Campaign B\">₹36 (paying ₹24)</td>\n</tr>\n<tr>\n<td data-th=\"Calculation\">Break-even payer rate</td>\n<td data-th=\"Campaign A\">3.3% (achieving 3%)</td>\n<td data-th=\"Campaign B\">5.3% (achieving 8%)</td>\n</tr>\n</tbody>\n</table>\n</div>\n    <p>₹36 is a ceiling for Campaign B, not a bid target. At that price nothing is left for other acquisition costs, overheads or profit. The 30-day window is also a choice. Contribution per payer over 30 days is a short-window version of lifetime value (LTV). A subscription app with proven renewals can justify a longer one, provided the renewal rate comes from its own cohorts and there is cash to wait. The same logic applied to revenue is covered in our guide to <a href=\"/insights/break-even-roas/\">break-even ROAS</a>.</p>\n\n    <h2 id=\"what-happens-when-you-scale-the-winner\">What happens when you scale the winner?</h2>\n\n    <p>Campaign B has won. Once its first week's users have had their 30 days, the team doubles the budget and follows the first week's users at the new level for 30 days too. Doubling keeps the arithmetic simple; it is not a recommended step. The extra money often has to reach people who are harder or more expensive to convert. Suppose these are the results.</p>\n\n    <div data-tbl=\"\"><table data-stack=\"\" class=\"price-table\">\n<thead>\n<tr>\n<th scope=\"col\">Campaign B</th>\n<th scope=\"col\">Week at ₹60,000</th>\n<th scope=\"col\">Week at ₹120,000</th>\n<th scope=\"col\">Extra ₹60,000</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td data-th=\"Campaign B\">Installs</td>\n<td data-th=\"Week at ₹60,000\">2,500</td>\n<td data-th=\"Week at ₹120,000\">4,000</td>\n<td data-th=\"Extra ₹60,000\">1,500</td>\n</tr>\n<tr>\n<td data-th=\"Campaign B\">Cost per install</td>\n<td data-th=\"Week at ₹60,000\">₹24</td>\n<td data-th=\"Week at ₹120,000\">₹30</td>\n<td data-th=\"Extra ₹60,000\">₹40</td>\n</tr>\n<tr>\n<td data-th=\"Campaign B\">First-time payers</td>\n<td data-th=\"Week at ₹60,000\">200</td>\n<td data-th=\"Week at ₹120,000\">305</td>\n<td data-th=\"Extra ₹60,000\">105</td>\n</tr>\n<tr>\n<td data-th=\"Campaign B\">Media cost per paying user</td>\n<td data-th=\"Week at ₹60,000\">₹300</td>\n<td data-th=\"Week at ₹120,000\">₹393</td>\n<td data-th=\"Extra ₹60,000\">₹571</td>\n</tr>\n<tr>\n<td data-th=\"Campaign B\">Contribution after media</td>\n<td data-th=\"Week at ₹60,000\">₹30,000</td>\n<td data-th=\"Week at ₹120,000\">₹17,250</td>\n<td data-th=\"Extra ₹60,000\">−₹12,750</td>\n</tr>\n</tbody>\n</table>\n</div>\n    <p>The campaign report for the doubled week looks healthy: ₹393 per payer against ₹450 of contribution. The last column tells another story. The extra ₹60,000 brought 105 more payers at ₹571 each, an estimated loss of ₹12,750. How sure you can be of that loss is a separate question, covered further down.</p>\n\n    <p>Whenever you raise a budget, compare the change in spend with the change in payers, not just the new average. This before-and-after comparison is only an estimate, because seasonality, creative and auction prices also move. Google's <a href=\"https://support.google.com/google-ads/answer/9176652?hl=en\">App campaign tips</a> advise against drastic changes and give moving the budget by more than 20% as an example. They also warn that changes made before a campaign reaches 100 conversions can disrupt its learning. Smaller steps also limit the loss. A 20% step from ₹60,000, with extra payers at the same ₹571, would lose about ₹2,550 a week instead of ₹12,750.</p>\n\n    <h2 id=\"how-many-payers-do-you-need-before-deciding\">How many payers do you need before deciding?</h2>\n\n    <p>It depends on how far the campaign sits from break-even. A wide gap shows up with few payers, while a narrow one can need thousands of installs. Either way, count only users who have had their full 30 days to pay.</p>\n\n    <p>Suppose the team had bought just 400 installs from Campaign B, and 30 days later 20 of those users had paid. That is a 5% payer rate, just under the 5.3% break-even, and someone will suggest pausing it.</p>\n\n    <p>With 20 payers from 400 installs, a 95% confidence interval runs from roughly 3.3% to 7.6%. Break-even sits inside that range, so the data cannot yet tell a losing campaign from a profitable one. The full week's 200 payers from 2,500 installs narrow the range to about 7.0% to 9.1%, clear of break-even.</p>\n\n    <p>Apply the same test to Campaign A. Its 120 payers from 4,000 installs give a range of about 2.5% to 3.6%, which includes its 3.3% break-even. A is probably losing money, but one week has not settled it.</p>\n\n    <p>The comparison between the two is clearer. Divide each CPI by its range and a payer costs about ₹263 to ₹343 in B and ₹420 to ₹596 in A. The ranges do not overlap, so B's payers are cheaper.</p>\n\n    <p>These are Wilson score intervals. To get one, enter payers as successes and installs as trials in a confidence interval calculator for proportions, at 95%. They cover sampling noise only, not wrong attribution or a cohort that has not finished converting. The payer-rate ranges also treat the ₹450 as exact, and assume only payers bring in money. If your app earns from ads too, test average contribution per install against CPI instead. If payer value varies widely or rests on a few large customers, repeat the test with a lower figure. Even at the bottom of its range, B covers its media cost as long as each payer contributes at least ₹343.</p>\n\n    <p>If you will never have enough volume to separate the options, our guide to <a href=\"/insights/paid-media-testing-budget/\">sizing a testing budget</a> covers what to do instead.</p>\n\n    <h3 id=\"how-sure-can-you-be-about-an-increase\">How sure can you be about an increase?</h3>\n\n    <p>Less sure than about a whole campaign. Nobody can point to the 105 extra payers. They are the gap between two weekly totals, 200 and 305, and each total would have moved by chance even if nothing had changed. The gap carries the uncertainty of both.</p>\n\n    <p>For a rough 95% margin, take the same number of weeks at each budget, add the two payer counts, take the square root and multiply by 1.96. Here that is 1.96 × √505, or about 44. The increase therefore brought somewhere between 61 and 149 extra payers. At ₹450 each, it needed about 133 to cover ₹60,000. Break-even sits inside the range, so the loss is likely but not settled.</p>\n\n    <p>More weeks at both budgets narrow the range, and small steps need many more of them. Here are three cases, assuming each week repeats the same result.</p>\n\n    <div data-tbl=\"\"><table data-stack=\"\" class=\"price-table\">\n<thead>\n<tr>\n<th scope=\"col\">Campaign B test</th>\n<th scope=\"col\">Extra payers (95% range)</th>\n<th scope=\"col\">Payers needed</th>\n<th scope=\"col\">Settled?</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td data-th=\"Test\">Budget doubled, one week at each level</td>\n<td data-th=\"Extra payers\">105 (61 to 149)</td>\n<td data-th=\"Needed\">133</td>\n<td data-th=\"Settled\">No</td>\n</tr>\n<tr>\n<td data-th=\"Test\">Budget doubled, three weeks at each level</td>\n<td data-th=\"Extra payers\">315 (239 to 391)</td>\n<td data-th=\"Needed\">400</td>\n<td data-th=\"Settled\">Yes, a loss</td>\n</tr>\n<tr>\n<td data-th=\"Test\">20% step at ₹300 per extra payer, 10 weeks at each level</td>\n<td data-th=\"Extra payers\">400 (270 to 530)</td>\n<td data-th=\"Needed\">267</td>\n<td data-th=\"Settled\">Yes, a gain</td>\n</tr>\n</tbody>\n</table>\n</div>\n    <p>Neither clear answer is guaranteed. If those are the true weekly gains, the three-week test settles the question about six times in ten and the 10-week test about half the time. Extra weeks at the higher budget alone help much less, because the ₹60,000 side stays as noisy as it was.</p>\n\n    <p>So a small increase will often have to be decided without a firm statistical answer. Go by the best estimate and cap what you can lose.</p>\n\n    <p>The method covers chance alone. At a steady 200 payers a week, chance would keep most weeks within about 28 of that figure. If your own weeks swing by much more, the true range is wider than the formula says. Results can also be unsettled just after a budget change, so switching back and forth between two budgets is a poor test. Compare similar weeks, not a festival week against a normal one.</p>\n\n    <h2 id=\"which-in-app-event-should-you-bid-on\">Which in-app event should you bid on?</h2>\n\n    <p>The event you bid on and the event you judge success by do not have to match. Start with the action that shows someone got value from the app, then check whether it happens often enough for the ad platform to learn from.</p>\n\n    <div data-tbl=\"\"><table data-stack=\"\" class=\"price-table\">\n<thead>\n<tr>\n<th scope=\"col\">App type</th>\n<th scope=\"col\">Possible activation event</th>\n<th scope=\"col\">Outcome to judge it by</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td data-th=\"App type\">AI productivity app</td>\n<td data-th=\"Activation\">Completes a first useful task, such as exporting a document</td>\n<td data-th=\"Outcome\">First paid subscription, then renewal</td>\n</tr>\n<tr>\n<td data-th=\"App type\">Marketplace</td>\n<td data-th=\"Activation\">Sends a first enquiry or adds an item to the basket</td>\n<td data-th=\"Outcome\">Fulfilled order, then a repeat order</td>\n</tr>\n<tr>\n<td data-th=\"App type\">Learning app</td>\n<td data-th=\"Activation\">Completes a first lesson</td>\n<td data-th=\"Outcome\">Paid enrolment or continued learning</td>\n</tr>\n<tr>\n<td data-th=\"App type\">Fitness subscription</td>\n<td data-th=\"Activation\">Records a first workout</td>\n<td data-th=\"Outcome\">Paid subscription still active after renewal</td>\n</tr>\n</tbody>\n</table>\n</div>\n    <p>Treat these as candidates to test. Compare later payment rates for users who completed the event and users who did not, giving both groups the same time to pay. A strong link makes the event a useful signal. It does not prove that pushing more people through it will create more revenue.</p>\n\n    <p>On volume, Google's <a href=\"https://support.google.com/google-ads/answer/6167162?hl=en\">App campaign setup guide</a> suggests an in-app action completed by at least 10 different users per day in the campaign. At Campaign B's rates, 10 payers a day needs about 125 installs, or ₹3,000 of daily spend. Ten activations a day needs 25 installs, or ₹600. A team spending ₹1,500 a day on B would therefore bid on activation, provided it has been validated, and still judge the campaign on payers. Google's <a href=\"https://support.google.com/google-ads/answer/7100895?hl=en\">bidding documentation</a> sets out the install, in-app action and value-based options.</p>\n\n    <h2 id=\"set-up-the-measurement-before-moving-budget\">Set up the measurement before moving budget</h2>\n\n    <p>Agree these definitions before anyone compares campaigns:</p>\n\n    <ol type=\"1\">\n<li><strong>Cohort.</strong> Group new users by install date, campaign, operating system and, where relevant, country. Keep re-engaged and returning users separate.</li>\n<li><strong>Outcome.</strong> Define activation, first payment and retention once. Count people, not events, when calculating cost per user.</li>\n<li><strong>Observation window.</strong> Compare users of the same age. Last week's cohort has not had 30 days to pay.</li>\n<li><strong>Attribution.</strong> Record the source, window, timezone and deduplication rules. Do not divide paid spend by a total that includes organic users unless you label the result as blended.</li>\n<li><strong>Source of truth.</strong> Reconcile the acquisition report with product events and settled payments, including refunds, before making a financial decision.</li>\n</ol>\n\n    <p>Two platform details can break these comparisons.</p>\n\n    <p><strong>An install is not always a new user.</strong> Google Analytics records <a href=\"https://support.google.com/analytics/answer/9234069?hl=en-GB\">first_open</a> when someone first launches the app after installing or reinstalling it. It is not a store download count, and a returning customer who reinstalls can look new.</p>\n\n    <p><strong>iPhone campaigns may not give you a 30-day payer count.</strong> Apple's AdAttributionKit reports in <a href=\"https://developer.apple.com/documentation/adattributionkit/receiving-postbacks-in-multiple-conversion-windows\">three windows after first launch</a>: days 0 to 2, 3 to 7 and 8 to 35. Detailed conversion values are available only in the first, and only when the group of similar installs is large enough to protect privacy. The later reports carry a coarse value at most. By default they are sent one to six days after the window closes. They need the app to update its conversion value in that window, and are not sent at all for the smallest groups.</p>\n\n    <p>Where that is your only campaign-level source, compare iOS campaigns on an early signal you have validated and check the total against actual iOS payments. In the weekly review, treat the result as a direction, not as proof that a campaign is above break-even. Do not put that estimate beside an Android payer count as if they were the same measure.</p>\n\n    <h2 id=\"what-to-do-in-a-weekly-budget-review\">What to do in a weekly budget review</h2>\n\n    <p>Two checks come first, every week. If reports and settled payments do not reconcile, freeze major budget changes until you know why. Then set aside users who have not had their full 30 days to pay and judge only those who have.</p>\n\n    <p>Track your loss limit every week as well. Set it as the most media spend you are prepared to risk, because spend is known at once and payments take 30 days to arrive. If you reach it before a decision date, go back to the previous budget, or pause a campaign that has never been increased.</p>\n\n    <p>Use the table on a decision date set in advance. Acting the first time a range happens to clear break-even makes a wrong call more likely. Take one campaign at a time, start at the top and stop at the first row that fits.</p>\n\n    <ul>\n<li><strong>For a campaign,</strong> compare its payer rate at the current budget with its break-even rate.</li>\n<li><strong>For an increase that is still running,</strong> compare the extra payers with the number needed to cover the extra spend. Give a small step as many weeks as your loss limit allows.</li>\n<li><strong>For several steps,</strong> judge the latest one on its own first. Then compare the current budget with the one you started from. Taking the steps together reduces the noise, but can hide a weak last step.</li>\n<li><strong>The estimate</strong> is the rate or count you actually saw. The range is the 95% range around it.</li>\n</ul>\n\n    <p>Then read down the table.</p>\n\n    <div data-tbl=\"\"><table data-stack=\"\" class=\"price-table\">\n<thead>\n<tr>\n<th scope=\"col\">What the campaign shows</th>\n<th scope=\"col\">Budget decision</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td data-th=\"Cohorts show\">An increase still running brought fewer extra payers than it needed, on its own or together with earlier steps</td>\n<td data-th=\"Decision\">Go back one step. If the steps fall short only when taken together, go back to the budget you started from. Try again only with a smaller step, or after a change that should lower the cost per payer</td>\n</tr>\n<tr>\n<td data-th=\"Cohorts show\">The campaign's estimate is below break-even</td>\n<td data-th=\"Decision\">Pause it if the whole range is below break-even. Otherwise cut it to a small test, or keep it at that size if it already is one, and look for a cause before spending more</td>\n</tr>\n<tr>\n<td data-th=\"Cohorts show\">The campaign's estimate is at or above break-even, but break-even is still inside its range</td>\n<td data-th=\"Decision\">Hold the budget and set the next decision date</td>\n</tr>\n<tr>\n<td data-th=\"Cohorts show\">The campaign's whole range is above break-even, but an increase still running has only the estimate in its favour</td>\n<td data-th=\"Decision\">Keep the increase. Take another step only if the estimate still holds at the next decision date</td>\n</tr>\n<tr>\n<td data-th=\"Cohorts show\">The whole range is above break-even, for the campaign and for any increase still running</td>\n<td data-th=\"Decision\">Raise the budget one step, then judge the extra spend on its own</td>\n</tr>\n</tbody>\n</table>\n</div>\n    <p>Suppose the first decision date in the example falls once the first week's users have had their 30 days. B reaches the last row and earns an increase. A stops at the second row. Its 3% estimate is below the 3.3% it needs, so it is cut to a small test. That is a judgement, not proof, because its range still includes break-even. The 400-install example stops at the same row, but it is already a small test, so it stays at that size, within its loss limit, until there are more payers to judge.</p>\n\n    <p>If several campaigns earn an increase and there is not enough money for all of them, start with the one whose latest increase brought payers most cheaply, not the one with the best average. For a campaign that has never been increased, use its overall cost and keep the first step small. Where payers are worth different amounts, make the same comparison on contribution after media per rupee spent.</p>\n\n    <p>By the next decision date, the doubled week's users have had their 30 days and B stops at the first row. The campaign as a whole is still above break-even, and the report would look healthy. But the increase brought an estimated 105 extra payers against the 133 needed, so B goes back to ₹60,000. The loss is not proven, which is why the next attempt can be a smaller step rather than none at all. Halving a budget is a drastic change too and may unsettle delivery. Stopping a loss can justify it, but undoing a 20% step would not need so large a cut.</p>\n\n    <p>Waiting has a price too. If the estimate is right, each week at ₹120,000 leaves B ₹12,750 worse off than a week at ₹60,000. Four weeks of waiting for those users to pay would add about ₹51,000. That is a good reason to keep steps small and to set the loss limit before the increase, not after it.</p>\n\n    <p>The same figures argue against moving A's whole ₹60,000 to B at once. B's second ₹60,000 lost an estimated ₹12,750, against ₹6,000 for A. Neither loss is certain, but nothing here shows that B can absorb the money profitably. A smaller step puts less at risk.</p>\n\n    <p>The table sets the budget, not the cause. Two patterns help you find it:</p>\n\n    <ul>\n<li><strong>CPI falls and activation falls with it.</strong> Check the audience, the placements and what the ad promised. This can show up within days, so look for it before the 30 days are over.</li>\n<li><strong>Activation is healthy but few users pay.</strong> Check whether the activation event really predicts payment, then look at the paywall, pricing and payment flow.</li>\n</ul>\n\n    <p>Set the decision date and the loss limit before launch, when nobody has a campaign to defend. And remember that attribution assigns credit; it does not prove the ad caused the purchase. When the budget is large enough for that difference to matter, a <a href=\"/insights/geo-holdout-test-marketing/\">geo holdout test</a> is one way to check.</p>\n\n    <h2 id=\"start-with-one-number\">Start with one number</h2>\n\n    <p>Before the next budget meeting, divide each campaign's CPI by the contribution per payer for that campaign. That gives the payer rate it must beat. If nobody can supply that contribution figure, or say how many payers each campaign brought, settle that before discussing where the next rupee goes.</p>\n"
},
  {
    slug: "paid-media-testing-budget",
    section: "Paid Ads",
    readTime: "9 min read",
    date: "22 Nov 2026",
    h1: `How to build a paid-media testing budget`,
    standfirst: `A testing budget is not a percentage of media spend. It is the money you can deliberately risk to answer a decision that matters &mdash; and how much that is depends on your cost per outcome and your conversion volume, not on how large your budget is. Two businesses spending the same amount can have completely different capacity to learn.`,
    bylineImg: ``,
    bylineWho: `Sarvesh Pandey &middot; Co-Founder | Growth &amp; Strategy`,
    meta: {
      "title": "How to Build a Paid-Media Testing Budget | Tilth",
      "description": "A testing budget is not a percentage of media spend. How to size it from the decision, your cost per outcome and your conversion volume - plus why budget split and traffic split are not the same thing.",
      "canonical": "https://wearetilth.com/insights/paid-media-testing-budget/",
      "robots": "index, follow",
      "ogTitle": "How to build a paid-media testing budget",
      "ogDescription": "Not a percentage of spend - the money you can deliberately risk to answer a decision that matters. A practical sizing framework.",
      "ogType": "article",
      "ogImage": "https://wearetilth.com/assets/insight-cards/paid-media-testing-budget.webp",
      "ogLocale": null,
      "twTitle": "How to build a paid-media testing budget",
      "twDescription": "Why percentage testing budgets fail, and how to size one from the decision, your CPA and your conversion volume.",
      "twImage": "https://wearetilth.com/assets/insight-cards/paid-media-testing-budget.webp"
},
    schema: [
      {
            "@context": "https://schema.org",
            "@graph": [
                  {
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                              {
                                    "@type": "ListItem",
                                    "position": 1,
                                    "name": "Home",
                                    "item": "https://wearetilth.com/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 2,
                                    "name": "Insights",
                                    "item": "https://wearetilth.com/insights/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 3,
                                    "name": "How to build a paid-media testing budget",
                                    "item": "https://wearetilth.com/insights/paid-media-testing-budget/"
                              }
                        ]
                  },
                  {
                        "@type": "BlogPosting",
                        "headline": "How to build a paid-media testing budget",
                        "description": "A testing budget is not a percentage of media spend. How to size it from the decision, your cost per outcome and your conversion volume - plus why budget split and traffic split are not the same thing.",
                        "image": "https://wearetilth.com/assets/insight-cards/paid-media-testing-budget.webp",
                        "datePublished": "2026-11-22",
                        "dateModified": "2026-12-23",
                        "inLanguage": "en-IN",
                        "url": "https://wearetilth.com/insights/paid-media-testing-budget/",
                        "mainEntityOfPage": "https://wearetilth.com/insights/paid-media-testing-budget/",
                        "articleSection": "Paid Ads",
                        "keywords": [
                              "paid media testing budget",
                              "ad testing budget",
                              "paid media experiments",
                              "marketing experiment budget",
                              "test budget allocation",
                              "Google Ads experiments",
                              "paid social testing",
                              "media budget allocation"
                        ],
                        "wordCount": 2640,
                        "author": {
                              "@type": "Person",
                              "name": "Sarvesh Pandey",
                              "jobTitle": "Co-Founder | Growth & Strategy"
                        },
                        "publisher": {
                              "@type": "Organization",
                              "name": "Tilth",
                              "url": "https://wearetilth.com/",
                              "logo": {
                                    "@type": "ImageObject",
                                    "url": "https://wearetilth.com/assets/brand/logo-carbon.png"
                              }
                        }
                  },
                  {
                        "@type": "FAQPage",
                        "mainEntity": [
                              {
                                    "@type": "Question",
                                    "name": "What percentage of ad budget should go to testing?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "There is no correct percentage, and the common 10 or 20 per cent rules are arbitrary. The right amount is set by what a decision-grade answer costs in your account, which depends on your cost per acquisition, your conversion volume and how large a difference would actually change your behaviour. Two businesses on identical budgets can have completely different experimentation capacity: a business acquiring at a low cost with high volume can run several tests at once, while a business with a high cost per acquisition and a few dozen outcomes a month may only be able to fund one meaningful test at a time."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "How much should I spend on an ad test?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Work backwards from the decision rather than forwards from the budget. Establish your baseline cost per outcome, decide how large an improvement would be commercially meaningful, estimate roughly how many outcomes you would need to see before you would act on the difference, and multiply that by your cost per outcome. Then check the result against what the business can afford to lose if the test performs badly. If the spend required to learn exceeds the spend you can risk, the test is not viable in its current form."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Should I split an experiment 50/50?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Not automatically, and it is worth knowing that a traffic split and a budget split are different things. Google documents that certain Search, App and Display experiments support budget splits, where the total budget is divided between arms, while Performance Max, Demand Gen and Video support traffic splits, which divide how many times the ads enter the auction. Google also notes that with a traffic split the spend may or may not be affected, because a change that unlocks additional value can cause an arm to spend more. So an even traffic split does not guarantee even spend."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "How long should a paid-media test run?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Long enough to accumulate the outcomes your decision needs, which is a function of your volume rather than a fixed calendar period. Platform guidance is scoped to the experiment type: Google's experiments FAQ for Shopping and Performance Max recommends running for at least four to six weeks, or longer with a long conversion delay, and waiting for one to two conversion cycles. Treat that as guidance for those experiment types, not a universal rule for every test on every platform. Decide the duration in advance and write it down."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "How many conversions do I need before judging a test?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "No universal number exists, because the answer depends on how large a difference you are trying to detect and how noisy your results normally are. A test looking for a very large difference needs far fewer outcomes than one looking for a small one. The useful question is not how many conversions you have but whether the number you can realistically accumulate is enough to distinguish the size of effect that would change your decision. Google's own guidance points in the same direction: to maximise experiment power, pick campaigns with high volumes and run experiments for longer."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Should failed experiments count as wasted ad spend?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "A test that answers its question has done its job, whichever way it lands. Learning that a channel, offer or audience does not work prevents a far more expensive commitment later, and that is a return even though it does not appear as revenue. What is genuinely wasted is spend on a test that was never capable of producing a readable answer, because it creates the appearance of evidence without the substance. The distinction worth drawing is not success versus failure, but conclusive versus inconclusive."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Can a small ad account run meaningful experiments?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Often yes, but on different questions. A small account rarely has the volume to detect a modest difference between two similar options, so testing small refinements will mostly produce noise. It can still answer large, structural questions where the expected difference is big: does this channel work at all, does this offer land, is this audience viable. Match the size of the question to the signal available, and use cheaper directional screens before committing budget to a validation test."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "How many paid-media tests should run at once?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Fewer than most teams attempt, and the platforms say so directly. Google's experiments FAQ states that running several experiments at once is not recommended because they can interfere with each other and make results less reliable, and suggests running them one after another instead. Beyond platform mechanics, every additional simultaneous test divides the same conversion volume into smaller pieces, so each one becomes harder to read. Sequencing by expected value usually produces more learning per rupee than parallelising."
                                    }
                              }
                        ]
                  }
            ]
      }
],
    faqHeading: `Paid-media testing budgets &mdash; FAQs`,
    faq: [
      { q: `What percentage of ad budget should go to testing?`,
        a: `<p>There isn't one, and the familiar 10 or 20 per cent rules are arbitrary. The right amount is set by what a decision-grade answer costs <em>in your account</em> &mdash; your CPA, your conversion volume, and how large a difference would actually change your behaviour. Two businesses on identical budgets can have completely different experimentation capacity.</p>` },
      { q: `How much should I spend on an ad test?`,
        a: `<p>Work backwards from the decision, not forwards from the budget. Establish your baseline cost per outcome, decide how large an improvement would be commercially meaningful, estimate roughly how many outcomes you would need before you would act, and multiply. Then check that against what the business can afford to lose if the test performs badly. If required learning spend exceeds affordable risk, the test isn't viable as designed.</p>` },
      { q: `Should I split an experiment 50/50?`,
        a: `<p>Not automatically &mdash; and a traffic split and a budget split are different things. Google documents that certain Search, App and Display experiments support <strong>budget splits</strong>, dividing the total budget between arms, while Performance Max, Demand Gen and Video support <strong>traffic splits</strong>, dividing how many times ads enter the auction. Google also notes that under a traffic split spend may or may not be affected, since a change that unlocks additional value can cause an arm to spend more. An even traffic split does not guarantee even spend.</p>` },
      { q: `How long should a paid-media test run?`,
        a: `<p>Long enough to accumulate the outcomes your decision needs &mdash; a function of your volume, not a fixed calendar period. Platform guidance is scoped to the experiment type: Google's experiments FAQ for Shopping and Performance Max recommends at least four to six weeks, or longer with a long conversion delay, and waiting one to two conversion cycles. That's guidance for those experiment types, not a universal rule. Decide the duration in advance and write it down.</p>` },
      { q: `How many conversions do I need before judging a test?`,
        a: `<p>No universal number exists, because it depends on how large a difference you're trying to detect and how noisy your results normally are. A test looking for a very large difference needs far fewer outcomes than one chasing a small one. The useful question isn't how many conversions you have, but whether what you can realistically accumulate is enough to distinguish the effect size that would change your decision. Google's guidance points the same way: to maximise experiment power, pick high-volume campaigns and run longer.</p>` },
      { q: `Should failed experiments count as wasted ad spend?`,
        a: `<p>A test that answers its question has done its job, whichever way it lands. Learning that a channel, offer or audience doesn't work prevents a far more expensive commitment later. What is genuinely wasted is spend on a test that was never capable of producing a readable answer &mdash; that creates the appearance of evidence without the substance. The distinction worth drawing is conclusive versus inconclusive, not success versus failure.</p>` },
      { q: `Can a small ad account run meaningful experiments?`,
        a: `<p>Often yes &mdash; but on different questions. A small account rarely has the volume to detect a modest difference between two similar options, so testing small refinements mostly produces noise. It can still answer large, structural questions where the expected difference is big: does this channel work at all, does this offer land, is this audience viable. Match the size of the question to the signal available.</p>` },
      { q: `How many paid-media tests should run at once?`,
        a: `<p>Fewer than most teams attempt, and the platforms say so directly. Google's experiments FAQ states that running several experiments at once isn't recommended, because they can interfere with each other and make results less reliable, and suggests running them one after another. Beyond the mechanics, every extra simultaneous test divides the same conversion volume into smaller pieces. Sequencing by expected value usually produces more learning per rupee.</p>` },
    ],
    bio: { img: ``, html: `<strong>Sarvesh Pandey</strong> is Co-Founder | Growth &amp; Strategy at <a href="/">Tilth</a>. He writes about acquisition, growth strategy and marketing measurement.` },
    cta: { heading: `Want your testing budget sized properly?`, body: `A Foundation Audit works out what a decision-grade answer actually costs in your account, what you can afford to risk, and which tests are worth running this quarter. No pitch attached.`,
      href: "/contact/", label: `Discuss your growth project` },
    bodyHtml: `<p>Most media budgets get divided into two buckets: campaigns expected to perform, and everything else. The second bucket is usually sized by habit &mdash; ten per cent, twenty per cent, whatever a framework somewhere suggested.</p>
    <p>That produces one of two failures. The testing budget is too small to answer anything, so it generates noise that gets read as evidence. Or it is large enough to hurt when it loses, so the team quietly intervenes halfway through and the test answers nothing anyway.</p>
    <p>A testing budget is not a percentage of spend. <strong>It is the amount of money you can deliberately risk to answer a decision that matters.</strong> That number comes from your unit economics and your conversion volume, not from your budget size &mdash; which is why two businesses spending identical amounts can have completely different capacity to learn.</p>

    <h2>Why percentage-based testing budgets are weak</h2>
    <p>A percentage rule is indifferent to everything that actually determines whether a test can work. It does not know your cost per acquisition, how many outcomes you generate a month, how variable those outcomes are, or how big a difference would change your mind. It just takes a slice.</p>
    <p>Ten per cent of a large budget in a high-volume account may fund three simultaneous experiments comfortably. Ten per cent of the same budget in an account with twenty conversions a month funds an experiment that cannot possibly produce a readable answer. The percentage is identical; the usefulness is not.</p>

    <h2>The three kinds of media spend</h2>
    <p>Before sizing anything, separate the money by how much uncertainty it carries. These deserve different risk tolerances, and collapsing them is how teams end up treating a new-channel bet like a creative refresh.</p>
    <div data-tbl><table data-stack class="price-table">
      <thead>
        <tr><th>Bucket</th><th>What it funds</th><th>Risk profile</th></tr>
      </thead>
      <tbody>
        <tr><td data-th="Bucket"><strong>Core</strong></td><td data-th="What it funds">Campaigns with enough evidence to justify continued investment</td><td data-th="Risk profile">Known. Protect it.</td></tr>
        <tr><td data-th="Bucket"><strong>Iteration</strong></td><td data-th="What it funds">Improving a system that already works &mdash; new creative, landing-page variants, bidding changes, audience expansion, offer tweaks</td><td data-th="Risk profile">Lower. The acquisition engine underneath already functions.</td></tr>
        <tr><td data-th="Bucket"><strong>Exploration</strong></td><td data-th="What it funds">Genuinely uncertain questions &mdash; new platform, new market, new audience, new offer, a different acquisition route, a major positioning shift</td><td data-th="Risk profile">High. A real chance of no immediate return.</td></tr>
      </tbody>
    </table><p class="price-note">Iteration and exploration are both "testing". They should not draw on the same risk budget or be held to the same payback expectation.</p></div>

    <h2>Start with the decision, not the budget</h2>
    <p>The question "how much should we spend on testing?" has no answer until you know what you are deciding. Work through these in order:</p>
    <ol>
      <li><strong>What are we deciding?</strong> Name the choice the result will settle.</li>
      <li><strong>What result would change our behaviour?</strong> If no plausible outcome changes anything, stop here.</li>
      <li><strong>How large would the improvement need to be to matter commercially?</strong> Two per cent, ten, twenty-five?</li>
      <li><strong>How many business outcomes are realistically available</strong> in the test window?</li>
      <li><strong>How much spend does that many outcomes require?</strong></li>
      <li><strong>Can the business tolerate that spend if the test loses?</strong></li>
      <li><strong>What is the opportunity cost</strong> of diverting it from core activity?</li>
      <li><strong>What will we do if the result is inconclusive?</strong></li>
    </ol>
    <p>That last question is the one teams skip, and "inconclusive" is a perfectly valid outcome you should plan for. An underpowered experiment is often worse than no experiment, because it produces a number that looks like evidence and gets acted on.</p>

    <h2>How much signal will the test need?</h2>
    <p>You do not need a formal power calculation to make a sensible estimate. You need four things you already have: your cost per outcome, your conversion rate, your normal week-to-week variability, and the size of difference that would matter.</p>
    <p>The logic is simply that smaller differences need more observations. A test asking "does this channel work at all" is looking for a large effect and needs comparatively few outcomes. A test asking "is this landing page three per cent better" is looking for an effect smaller than most accounts' natural noise, and needs far more.</p>
    <p>So: if your expected cost per acquisition is &#8377;2,000 and a directional read needs materially more than a handful of outcomes, a &#8377;5,000 test budget will not answer much. That is arithmetic, not a benchmark &mdash; substitute your own numbers and the same reasoning applies.</p>
    <p><a href="https://support.google.com/google-ads/answer/15911255">Google's guidance points the same way</a>, in its own terms: to maximise experiment power, pick campaigns with high volumes and run experiments for longer.</p>

    <h2>The downside constraint</h2>
    <p>Signal requirements tell you the floor. The downside tells you the ceiling.</p>
    <p>Ask plainly: if the treatment underperforms badly for the whole test window, how much can the business lose without creating a commercial problem? Not an uncomfortable month &mdash; an actual problem. That figure is the true cap on the test, and it is usually lower than the number people pick when thinking only about learning.</p>
    <p>It is also why exploration spend should be ring-fenced. Money you have mentally written off behaves differently from money you expect back, and teams interfere far less with a budget they have already accepted might produce nothing.</p>

    <h2>Required learning spend vs affordable risk</h2>
    <p>Now compare the two. If the spend required to learn exceeds the spend you can afford to risk, <strong>the test is not viable in its current form</strong>. That is a finding, not a failure, and the options are:</p>
    <ul>
      <li>Extend the test period so volume accumulates without raising daily exposure</li>
      <li>Test a higher-frequency proxy outcome first, accepting it as directional</li>
      <li>Narrow the scope to a bigger, coarser question</li>
      <li>Aggregate similar markets or campaigns, where that is methodologically defensible</li>
      <li>Wait until volume grows</li>
      <li>Do not run the test, and make the decision another way</li>
    </ul>
    <p>The last option is legitimate and under-used. Some decisions are better made on judgement than on an experiment that cannot resolve them.</p>

    <h2>Testing budget is not the same as traffic split</h2>
    <p>A practical point that causes real confusion. Platforms can allocate test spend for you, but the two mechanisms are different and only one of them controls money.</p>
    <p><a href="https://support.google.com/google-ads/answer/10682377">Google documents that certain Search, App and Display experiments</a> support a <strong>budget split</strong>, where the total budget is divided across arms &mdash; a 70-30 split puts 70% of budget on control. Performance Max, Demand Gen and Video instead support a <strong>traffic split</strong>, which divides how many times the ads enter the auction.</p>
    <p>Those produce different outcomes. Google notes that where only a traffic split is available, it may or may not affect your budgets, because when a tested change unlocks additional value the arm may simply spend more. <strong>An even traffic split does not guarantee even spend.</strong> Google also notes the split cannot be changed once the experiment is set up, so a different allocation means a new experiment.</p>
    <p>Meta's creative tests can use multiple treatment cells, with one ad per cell. Its <a href="https://developers.facebook.com/docs/graph-api/reference/business/ad_studies/">Business Ad Studies reference</a> describes the creative-test budget as either a daily budget or a share of lifetime budget. Differences in reach between groups can make comparisons less useful.</p>
    <p>The common thread is that platform tooling can allocate the spend, but none of it decides whether the spend is commercially justified. That part is yours.</p>

    <h2>Exploration vs validation</h2>
    <div data-tbl><table data-stack class="price-table">
      <thead>
        <tr><th></th><th>Exploration</th><th>Validation</th></tr>
      </thead>
      <tbody>
        <tr><td data-th="">Goal</td><td data-th="Exploration">Find promising directions</td><td data-th="Validation">Make a material allocation decision</td></tr>
        <tr><td data-th="">Evidence standard</td><td data-th="Exploration">Directional; proxy metrics acceptable</td><td data-th="Validation">Enough business outcomes to act on</td></tr>
        <tr><td data-th="">Budget</td><td data-th="Exploration">Smaller, faster screens</td><td data-th="Validation">Larger, with a real time commitment</td></tr>
        <tr><td data-th="">Design</td><td data-th="Exploration">Looser</td><td data-th="Validation">Clean control and treatment</td></tr>
        <tr><td data-th="">What it proves</td><td data-th="Exploration">Worth a closer look</td><td data-th="Validation">Worth reallocating money to</td></tr>
      </tbody>
    </table><p class="price-note">The failure mode is using exploratory evidence to justify a scale decision. A promising screen is a reason to run a validation test, not a reason to move the budget.</p></div>

    <h2>Two businesses, one budget</h2>
    <p>This is the clearest demonstration that budget size is the wrong input. Both spend &#8377;10 lakh a month.</p>
    <div data-tbl><table data-stack class="price-table">
      <thead>
        <tr><th></th><th>Business A</th><th>Business B</th></tr>
      </thead>
      <tbody>
        <tr><td data-th="">Cost per acquisition</td><td data-th="Business A">&#8377;500</td><td data-th="Business B">&#8377;20,000</td></tr>
        <tr><td data-th="">Monthly conversions</td><td data-th="Business A">Around two thousand</td><td data-th="Business B">Around fifty</td></tr>
        <tr><td data-th="">Core stability</td><td data-th="Business A">Established, predictable</td><td data-th="Business B">Thin, lumpy month to month</td></tr>
        <tr><td data-th="">Realistic testing capacity</td><td data-th="Business A">Several concurrent tests, including modest refinements</td><td data-th="Business B">One test at a time, on large structural questions only</td></tr>
        <tr><td data-th="">Sensible cadence</td><td data-th="Business A">Weeks</td><td data-th="Business B">Quarters, or a proxy outcome instead</td></tr>
      </tbody>
    </table><p class="price-note">Illustrative figures. Identical media budgets, completely different experimentation capacity &mdash; because capacity comes from outcome volume, not spend.</p></div>
    <p>Business B is not barred from learning. It has to learn differently: bigger questions, longer windows, proxy metrics earlier in the funnel, and more weight on judgement. Applying Business A's testing cadence to it would burn budget generating unreadable results.</p>

    <h2>When not to run the test</h2>
    <ul>
      <li>Conversion volume is too low to detect the difference you care about</li>
      <li>The baseline itself is unstable, so there is nothing to compare against</li>
      <li>Tracking is unreliable &mdash; fix that first, or the test measures your tracking</li>
      <li>Several major variables will change at once</li>
      <li>The business cannot tolerate the likely downside</li>
      <li>No plausible result would change a decision</li>
      <li>The window overlaps an abnormal seasonal event you cannot control for</li>
      <li>The team will intervene repeatedly while it runs</li>
      <li>There is no agreed success metric before launch</li>
      <li>The only reason for the experiment is that the platform suggested one</li>
    </ul>

    <h2>Prioritising a portfolio of tests</h2>
    <p>Running everything at once is the default failure. It is also discouraged by the platforms: <a href="https://support.google.com/google-ads/answer/13826584">Google states that running several experiments simultaneously is not recommended</a>, because they can interfere with each other and make results less reliable, and suggests running them sequentially instead. Every parallel test also splits the same conversion volume into smaller, noisier pieces.</p>
    <p>Rank candidates on expected upside, decision importance, cost to test, signal availability, reversibility and implementation effort. A high-upside, cheap, fast, reversible test should go first almost every time. A low-signal, expensive, hard-to-reverse test needs a much higher evidence bar before it earns budget &mdash; and often deserves a cheap exploratory screen first.</p>

    <h2>A simple operating model</h2>
    <p>Keep one record per test. It does not need to be sophisticated; it needs to exist and be written before launch:</p>
    <ul>
      <li>Hypothesis, and the business decision it informs</li>
      <li>Control and treatment</li>
      <li>Primary metric, and the baseline for it</li>
      <li>The smallest difference that would matter</li>
      <li>Planned spend and duration &mdash; then actual spend and duration</li>
      <li>Result, decision taken, and confidence or limitations</li>
      <li>Next action</li>
    </ul>
    <p>The gap between planned and actual is the most useful column, because it exposes the tests nobody let finish. For creative specifically, this sits naturally alongside the learning record in our <a href="/insights/paid-social-creative-testing-framework/">creative testing framework</a>.</p>

    <h2>Common mistakes</h2>
    <ul>
      <li><strong>Setting the budget as a percentage</strong> and discovering afterwards what it can answer.</li>
      <li><strong>Treating iteration and exploration as one bucket</strong> with one payback expectation.</li>
      <li><strong>Running tests that cannot change a decision</strong> whatever the result.</li>
      <li><strong>Reading an underpowered result</strong> as a finding.</li>
      <li><strong>Assuming an even traffic split</strong> means even spend.</li>
      <li><strong>Intervening mid-test</strong> when the treatment looks bad early.</li>
      <li><strong>Running many tests at once</strong> and dividing thin volume further.</li>
      <li><strong>Scaling on exploratory evidence</strong> before validating it.</li>
      <li><strong>Calling an inconclusive test a failure</strong>, and the spend wasted.</li>
    </ul>

    <h2>The recommendation</h2>
    <p>Stop setting the testing budget first. Decide what you need to know, work out what a readable answer costs in your account, and check that against what you can afford to lose. If those two numbers do not meet, change the question rather than running the test anyway.</p>
    <p>Protect the core, hold iteration and exploration to different standards, run fewer tests at a time than feels ambitious, and write down what you expected before you find out. Over a year that produces more usable learning than any percentage rule, and it costs less.</p>
    <p>Where the question is whether the spend is profitable rather than whether it is better, that is a <a href="/insights/break-even-roas/">break-even</a> calculation; where it is whether the spend caused anything at all, that needs <a href="/insights/geo-holdout-test-marketing/">an incrementality test</a>. If you are buying app installs, start with <a href="/insights/app-user-acquisition-metrics/">what each paying user costs</a>. And if you are starting from nothing, the <a href="/insights/first-90-days-new-ad-account/">first 90 days</a> have their own sequence. If you want this structured properly against your own numbers, that is <a href="/services/paid-media/">paid media</a> and <a href="/services/growth-strategy-measurement/">measurement</a> work.</p>`
  },
  {
    slug: "server-side-tracking-worth-it",
    section: "Tracking & Attribution",
    readTime: "9 min read",
    date: "22 Nov 2026",
    h1: `Server-side tracking: when it's worth it and when it isn't`,
    standfirst: `Server-side tracking is not better tracking. It is an infrastructure choice &mdash; one that can genuinely improve measurement for a business with the volume and discipline to support it, and one that adds a server, a monthly bill and a new silent failure mode for everyone else. Here is how to tell which you are.`,
    bylineImg: ``,
    bylineWho: `Sarvesh Pandey &middot; Co-Founder | Growth &amp; Strategy`,
    meta: {
      "title": "Server-Side Tracking: When It's Worth It and When It Isn't | Tilth",
      "description": "Server-side tracking is an infrastructure choice, not better tracking. What it solves, what it cannot fix, how server-side GTM, Meta CAPI, enhanced conversions and CRM uploads actually differ, and a decision framework.",
      "canonical": "https://wearetilth.com/insights/server-side-tracking-worth-it/",
      "robots": "index, follow",
      "ogTitle": "Server-side tracking: when it's worth it and when it isn't",
      "ogDescription": "An infrastructure choice, not better tracking. A practical decision framework - plus what server-side GTM, Meta CAPI and enhanced conversions actually are.",
      "ogType": "article",
      "ogImage": "https://wearetilth.com/assets/insight-cards/server-side-tracking-worth-it.webp",
      "ogLocale": null,
      "twTitle": "Server-side tracking: when it's worth it and when it isn't",
      "twDescription": "Not better tracking - an infrastructure choice. When it solves a real problem, and when it just adds a system to maintain.",
      "twImage": "https://wearetilth.com/assets/insight-cards/server-side-tracking-worth-it.webp"
},
    schema: [
      {
            "@context": "https://schema.org",
            "@graph": [
                  {
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                              {
                                    "@type": "ListItem",
                                    "position": 1,
                                    "name": "Home",
                                    "item": "https://wearetilth.com/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 2,
                                    "name": "Insights",
                                    "item": "https://wearetilth.com/insights/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 3,
                                    "name": "Server-side tracking: when it's worth it and when it isn't",
                                    "item": "https://wearetilth.com/insights/server-side-tracking-worth-it/"
                              }
                        ]
                  },
                  {
                        "@type": "BlogPosting",
                        "headline": "Server-side tracking: when it's worth it and when it isn't",
                        "description": "Server-side tracking is an infrastructure choice, not better tracking. What it solves, what it cannot fix, how server-side GTM, Meta CAPI, enhanced conversions and CRM uploads actually differ, and a decision framework.",
                        "image": "https://wearetilth.com/assets/insight-cards/server-side-tracking-worth-it.webp",
                        "datePublished": "2026-11-22",
                        "dateModified": "2026-12-23",
                        "inLanguage": "en-IN",
                        "url": "https://wearetilth.com/insights/server-side-tracking-worth-it/",
                        "mainEntityOfPage": "https://wearetilth.com/insights/server-side-tracking-worth-it/",
                        "articleSection": "Tracking & Attribution",
                        "keywords": [
                              "server-side tracking",
                              "server-side GTM",
                              "server-side tagging",
                              "Meta Conversions API",
                              "enhanced conversions",
                              "offline conversion tracking",
                              "first-party data",
                              "paid media measurement"
                        ],
                        "wordCount": 2700,
                        "author": {
                              "@type": "Person",
                              "name": "Sarvesh Pandey",
                              "jobTitle": "Co-Founder | Growth & Strategy"
                        },
                        "publisher": {
                              "@type": "Organization",
                              "name": "Tilth",
                              "url": "https://wearetilth.com/",
                              "logo": {
                                    "@type": "ImageObject",
                                    "url": "https://wearetilth.com/assets/brand/logo-carbon.png"
                              }
                        }
                  },
                  {
                        "@type": "FAQPage",
                        "mainEntity": [
                              {
                                    "@type": "Question",
                                    "name": "What is server-side tracking?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "It is an architecture in which measurement data is processed on a server you control rather than in the visitor's browser. Google describes server-side tagging as running a container in your own Google Cloud project or another environment of your choosing, where only you can access the data until you decide where to route it. The browser still sends an initial request; what changes is where the processing and onward distribution happen."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Is server-side tracking better than browser tracking?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "It is not inherently better. It is a different place to do the work, with different trade-offs. It can improve resilience and give you more control over what leaves your systems, and it adds hosting cost, monitoring duties and a new failure surface. If your browser-side implementation is wrong, moving it server-side relocates the problem rather than solving it."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Do I need server-side GTM to use Meta Conversions API?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "No. The Conversions API is a way of sending events to Meta from a server, CRM or platform integration, and Meta states that many integrations do not require a developer. A server-side Google Tag Manager container is one way to send those events, but partner and platform integrations exist that need no container at all. The two are often bundled together in agency proposals even though neither requires the other."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Is Meta Conversions API a replacement for the Pixel?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Not by default. Meta's own documentation describes running both and deduplicating the overlap, and publishes the conditions under which duplicate events are collapsed. It also warns that without deduplication you may see artificially high conversion numbers that mislead optimisation and budget decisions. Treat the Conversions API as a second, more resilient path for the same events rather than an automatic swap."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Are enhanced conversions the same as server-side tracking?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "No, and conflating them causes a lot of unnecessary spending. Enhanced conversions supplement conversion measurement with hashed first-party data, and can be implemented through a website tag without any server-side container. Since April 2026 Google Ads accepts that user-provided data from website tags, Data Manager and API connections at the same time, and since June 2026 enhanced conversions for web and leads sit behind a single on/off setting rather than a choice of implementation method."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Does server-side tracking bypass cookie consent?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "No. Moving processing to your own server changes where data is handled, not whether you are permitted to handle it. Consent requirements, platform policies and applicable law apply to the data regardless of the transport. Google's enhanced conversions setup, for example, requires confirming that its data processing terms apply to your use. Anyone selling server-side tracking as a way around consent is describing a compliance problem, not a measurement solution."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "When should a small business use server-side tracking?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Usually later than it is offered to them, and sometimes never. The honest test is whether a specific, named measurement problem is costing more than the setup will cost to run. Google recommends a minimum of three instances per container for redundancy, and states that once you upgrade your Cloud Run environment you can expect to spend roughly 30 to 50 US dollars per server per month, with large amounts of network traffic increasing that cost. A business with thin conversion volume, an unresolved event taxonomy or nobody to monitor the container will usually get more from fixing those first."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "How do you know whether server-side tracking is working?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Not by confirming that server events are firing. Judge it against the problem it was bought to solve: whether backend orders or leads reconcile more closely with reported conversions, whether unexplained gaps between sources have narrowed, whether duplicates are controlled, whether deeper funnel events now reach the platforms, and whether match or event quality indicators improved where the platforms report them. Decide which of those you will measure before implementation, and record the baseline."
                                    }
                              }
                        ]
                  }
            ]
      }
],
    faqHeading: `Server-side tracking &mdash; FAQs`,
    faq: [
      { q: `What is server-side tracking?`,
        a: `<p>An architecture where measurement data is processed on a server you control rather than in the visitor's browser. Google describes server-side tagging as running a container in your own Google Cloud project &mdash; or another environment of your choosing &mdash; where only you can access the data until you route it onward. The browser still sends an initial request; what changes is where processing and distribution happen.</p>` },
      { q: `Is server-side tracking better than browser tracking?`,
        a: `<p>Not inherently. It's a different place to do the work, with different trade-offs. It can improve resilience and give you more control over what leaves your systems; it also adds hosting cost, monitoring duties and a new failure surface. If your browser-side setup is wrong, moving it server-side relocates the problem rather than fixing it.</p>` },
      { q: `Do I need server-side GTM to use Meta Conversions API?`,
        a: `<p>No. The Conversions API is a way of sending events to Meta from a server, CRM or platform integration, and Meta states that many integrations don't require a developer. A server-side GTM container is <em>one</em> route; partner and platform integrations exist that need no container at all. The two get bundled together in proposals even though neither requires the other.</p>` },
      { q: `Is Meta Conversions API a replacement for the Pixel?`,
        a: `<p>Not by default. Meta's own documentation describes running both and deduplicating the overlap, and warns that without deduplication you may see artificially high conversion numbers that mislead optimisation and budget decisions. Treat it as a second, more resilient path for the same events, not an automatic swap. Our <a href="/insights/shopify-conversion-tracking-ga4-meta-pixel/">Shopify tracking guide</a> covers the implementation detail.</p>` },
      { q: `Are enhanced conversions the same as server-side tracking?`,
        a: `<p>No &mdash; and conflating them causes a lot of unnecessary spending. Enhanced conversions supplement measurement with hashed first-party data and can be implemented through a website tag with no server-side container at all. Since April 2026, <a href="https://support.google.com/google-ads/answer/14664077">Google Ads has combined both types of enhanced conversions into one setting</a> and accepts uploads from multiple supported sources.</p>` },
      { q: `Does server-side tracking bypass cookie consent?`,
        a: `<p>No. Moving processing to your own server changes <em>where</em> data is handled, not whether you're permitted to handle it. Consent requirements, platform policies and applicable law apply to the data regardless of transport &mdash; Google's enhanced conversions setup, for instance, requires confirming its data processing terms apply to your use. Anyone selling server-side tracking as a way around consent is describing a compliance problem, not a measurement solution.</p>` },
      { q: `When should a small business use server-side tracking?`,
        a: `<p>Usually later than it's offered to them, and sometimes never. The honest test is whether a specific, named measurement problem costs more than the setup will cost to run. Google recommends a minimum of three instances per container for redundancy, and says an upgraded Cloud Run environment can be expected to cost roughly US$30&ndash;$50 per server per month, with heavy network traffic pushing that higher &mdash; all before anyone's time. A business with thin conversion volume, an unresolved event taxonomy or nobody to monitor the container will get more from fixing those first.</p>` },
      { q: `How do you know whether server-side tracking is working?`,
        a: `<p>Not by confirming that server events are firing. Judge it against the problem it was bought to solve: whether backend orders or leads reconcile more closely with reported conversions, whether unexplained gaps between sources narrowed, whether duplicates are controlled, whether deeper funnel events now reach the platforms, and whether match or event quality indicators improved where platforms report them. Decide what you'll measure <em>before</em> implementation, and record the baseline.</p>` },
    ],
    bio: { img: ``, html: `<strong>Sarvesh Pandey</strong> is Co-Founder | Growth &amp; Strategy at <a href="/">Tilth</a>. He writes about acquisition, growth strategy and marketing measurement.` },
    cta: { heading: `Not sure whether you need this?`, body: `A Foundation Audit establishes what your measurement is actually missing, what it would cost to fix, and whether server-side infrastructure is part of the answer or a distraction from it. No pitch attached.`,
      href: "/contact/", label: `Discuss your growth project` },
    bodyHtml: `<p>Server-side tracking is the most consistently oversold item in marketing technology. It gets pitched as a fix for "losing conversions", as a way to see what browsers hide, occasionally as a way around consent. It is none of those things.</p>
    <p>It is an infrastructure choice. Done well, for a business with the volume and the discipline to support it, it produces more complete and more controllable measurement. Done as a reflex, it adds a server, a monthly bill and a new way for your tracking to break silently &mdash; on top of whatever was already wrong underneath.</p>
    <p>This article is about telling those two situations apart.</p>

    <h2>What server-side tracking actually means</h2>
    <p>In a conventional setup, tags run in the visitor's browser and send data directly to each destination: analytics, ad platforms, anything else you have installed. Every vendor gets its own request from the user's device.</p>
    <p>With server-side tagging, the browser sends data to a container running on infrastructure you control, and that container decides what to do with it. <a href="https://developers.google.com/tag-platform/tag-manager/server-side/intro">Google's own description is precise</a>: the server "runs in your own Google Cloud Platform project&mdash;or in a different environment of your choosing&mdash;and only you have access to the data in the server until you choose to send it elsewhere." Tags are sandboxed, and permissions and policies constrain what each one can do.</p>
    <p>Note what has <em>not</em> changed. The browser still makes a request. The user is still being measured. What changes is where processing happens, who holds the data first, and how much of your tag load sits on the page.</p>

    <h2>Browser-side vs server-side, practically</h2>
    <div data-tbl><table data-stack class="price-table">
      <thead>
        <tr><th></th><th>Browser-side</th><th>Server-side</th></tr>
      </thead>
      <tbody>
        <tr><td data-th="">Where processing happens</td><td data-th="Browser-side">The user's device</td><td data-th="Server-side">Infrastructure you control</td></tr>
        <tr><td data-th="">Exposure to blocking</td><td data-th="Browser-side">Higher &mdash; extensions, settings, connectivity</td><td data-th="Browser-side">Lower, but not zero</td></tr>
        <tr><td data-th="">Page performance cost</td><td data-th="Browser-side">Grows with every tag added</td><td data-th="Server-side">Largely moved off the page</td></tr>
        <tr><td data-th="">Control over what leaves</td><td data-th="Browser-side">Limited once a tag is installed</td><td data-th="Server-side">You shape and route the payload</td></tr>
        <tr><td data-th="">Who can run it</td><td data-th="Browser-side">A marketer with a tag manager</td><td data-th="Server-side">Someone who owns servers and monitoring</td></tr>
        <tr><td data-th="">Ongoing cost</td><td data-th="Browser-side">Effectively none</td><td data-th="Server-side">Hosting plus maintenance</td></tr>
      </tbody>
    </table><p class="price-note">A difference in architecture, not a difference in correctness. Both can be implemented well or badly.</p></div>

    <h2>Eight things people collapse into one</h2>
    <p>Most confused conversations about this topic are really a naming problem. These are related but separate, and you can adopt any of them without the others.</p>
    <div data-tbl><table data-stack class="price-table">
      <thead>
        <tr><th>Thing</th><th>What it actually is</th><th>Needs a server container?</th></tr>
      </thead>
      <tbody>
        <tr><td data-th="Thing">Browser/client-side tracking</td><td data-th="What it actually is">Tags running on the page</td><td data-th="Needs a server container?">No</td></tr>
        <tr><td data-th="Thing">Server-side Google Tag Manager</td><td data-th="What it actually is">A GTM container running on your own infrastructure</td><td data-th="Needs a server container?">It <em>is</em> the container</td></tr>
        <tr><td data-th="Thing">Meta Conversions API</td><td data-th="What it actually is">A path for sending events to Meta from a server, CRM or integration</td><td data-th="Needs a server container?">No</td></tr>
        <tr><td data-th="Thing">Google enhanced conversions</td><td data-th="What it actually is">Hashed first-party data supplementing conversion measurement</td><td data-th="Needs a server container?">No</td></tr>
        <tr><td data-th="Thing">Offline / deeper-funnel imports</td><td data-th="What it actually is">Sending later-stage outcomes back to the platforms</td><td data-th="Needs a server container?">No</td></tr>
        <tr><td data-th="Thing">CRM-to-platform uploads</td><td data-th="What it actually is">Pushing qualified stages from your CRM</td><td data-th="Needs a server container?">No</td></tr>
        <tr><td data-th="Thing">First-party data collection</td><td data-th="What it actually is">Capturing identifiers and outcomes in your own systems</td><td data-th="Needs a server container?">No</td></tr>
        <tr><td data-th="Thing">Consent management</td><td data-th="What it actually is">Governing what you are permitted to collect and send</td><td data-th="Needs a server container?">No &mdash; and it applies either way</td></tr>
      </tbody>
    </table><p class="price-note">Proposals routinely bundle all eight. Ask which specific one solves your named problem.</p></div>
    <p>Three distinctions are worth stating outright, because they are the ones that cost money when missed.</p>
    <p><strong>Enhanced conversions are not server-side tracking.</strong> They can be implemented through a website tag. Since April 2026, <a href="https://support.google.com/google-ads/answer/14664077">Google Ads has combined enhanced conversions for web and leads into one setting</a> and accepts user-provided data from website tags, Data Manager and API connections simultaneously. If you are being quoted for a server-side build whose stated benefit is enhanced conversions, the quote and the benefit do not match.</p>
    <p><strong>The Conversions API does not require a server container.</strong> Meta supports events from websites, apps, physical shops, email, chat, phone and offline sources, and says plainly that many integrations do not require a developer.</p>
    <p><strong>The Conversions API is not an automatic Pixel replacement.</strong> <a href="https://developers.facebook.com/docs/marketing-api/conversions-api/">Meta documents running both and deduplicating the overlap</a> &mdash; matching on event name among other conditions &mdash; and warns that without deduplication you may see artificially high conversion numbers that mislead optimisation and budget allocation. Our <a href="/insights/shopify-conversion-tracking-ga4-meta-pixel/">Shopify tracking guide</a> covers how that works in practice.</p>
    <p>One more, on the Google side: <a href="https://developers.google.com/ads/blog/posts/2026/05/changes-to-offline-click-conversion">Google announced that from 15 June 2026 the Google Ads API would stop accepting new adopters of offline conversion imports</a>, including enhanced conversions for leads. Data Manager API is the primary route for new integrations; existing developer tokens may be allowlisted under the transition. Check your integration eligibility before migrating.</p>

    <h2>What it can genuinely solve</h2>
    <ul>
      <li><strong>Resilience of event delivery.</strong> Browser-side collection is exposed to extensions, settings and connectivity; a server path is less so. Meta's own comparison makes this point about Pixel versus Conversions API.</li>
      <li><strong>Page performance and tag governance.</strong> Moving processing off the page reduces client-side tag load, and sandboxing plus policies give you a real boundary on what each tag may do.</li>
      <li><strong>Control over what leaves your systems.</strong> You shape the payload before it is routed, rather than discovering after the fact what a vendor tag collected.</li>
      <li><strong>Backend and CRM events becoming first-class.</strong> If the outcome that matters happens after the browser session &mdash; a qualified lead, a funded account, a shipped order &mdash; a server path is the natural place to send it.</li>
      <li><strong>One pipeline for several destinations.</strong> Useful once the same events feed multiple platforms and the per-destination logic has become unmanageable on the page.</li>
    </ul>

    <h2>What it does not solve</h2>
    <p>This is the section most proposals skip, so it deserves to be blunt. A cleaner transport layer cannot rescue bad underlying data. Server-side tracking does not fix:</p>
    <ul>
      <li>Event definitions that were wrong to begin with</li>
      <li>Duplicate events &mdash; in fact dual sending introduces a new way to create them</li>
      <li>Conversion values that are wrong, missing or inconsistent</li>
      <li>Attribution expectations that were never realistic</li>
      <li>CRM hygiene, unreliable stages or outcomes nobody records</li>
      <li>Incorrect consent handling, which applies to the data regardless of transport</li>
      <li>Conversion volume that is simply too thin to optimise against</li>
      <li>A weak media strategy</li>
      <li>Differences between how platforms attribute &mdash; see <a href="/insights/marketing-attribution-explained-simply/">what attribution can and cannot tell you</a></li>
      <li>Broken UTMs and inconsistent naming</li>
      <li>Offline sales that never get captured in any system</li>
    </ul>
    <p>Nor does it answer whether your advertising is incremental. That is a different question entirely, and it needs <a href="/insights/geo-holdout-test-marketing/">an experiment</a>, not a better pipe.</p>

    <h2>When it is worth the investment</h2>
    <div data-tbl><table data-stack class="price-table">
      <thead>
        <tr><th>Reasonable case for it</th><th>Probably unnecessary when</th></tr>
      </thead>
      <tbody>
        <tr><td data-th="Reasonable case for it">Paid media spend is large enough that measurement quality changes decisions</td><td data-th="Probably unnecessary when">Spend is small and the decisions would not change</td></tr>
        <tr><td data-th="Reasonable case for it">You can demonstrate material browser-side data loss</td><td data-th="Probably unnecessary when">Nobody has quantified the loss</td></tr>
        <tr><td data-th="Reasonable case for it">Backend or CRM outcomes matter more than page events</td><td data-th="Probably unnecessary when">The conversion is a simple on-site action</td></tr>
        <tr><td data-th="Reasonable case for it">Deeper funnel events need to reach the ad platforms</td><td data-th="Probably unnecessary when">Conversion volume is too thin to optimise on</td></tr>
        <tr><td data-th="Reasonable case for it">Sensitive data needs tighter handling and routing control</td><td data-th="Probably unnecessary when">Consent behaviour is still unresolved</td></tr>
        <tr><td data-th="Reasonable case for it">Client-side tag load is a real performance or governance problem</td><td data-th="Probably unnecessary when">Browser tracking has never been implemented correctly</td></tr>
        <tr><td data-th="Reasonable case for it">Someone will own monitoring, QA and the infrastructure</td><td data-th="Probably unnecessary when">Nobody owns it, and failures would go unnoticed</td></tr>
        <tr><td data-th="Reasonable case for it">The expected gain clearly exceeds the running cost</td><td data-th="Probably unnecessary when">The event taxonomy is already broken or the CRM is messy</td></tr>
      </tbody>
    </table><p class="price-note">The right-hand column is not a reason never to do it. It is a list of things that are cheaper to fix first.</p></div>
    <p>On running cost, <a href="https://developers.google.com/tag-platform/tag-manager/server-side/overview">Google publishes figures worth knowing</a>. A default single-server deployment is free in most cases. But Google recommends <strong>a minimum of three instances per container for redundancy</strong>, and states that once you upgrade your Cloud Run environment you can expect to spend <strong>roughly US$30&ndash;$50 per server per month</strong>, with large amounts of network traffic increasing that. Treat it as a planning range rather than a quote &mdash; traffic, deployment choices and other infrastructure all move it. Then add implementation time, QA, and the ongoing duty Google also documents: keeping the tagging server image updated for security fixes, at minimum across major versions. Server-side tagging can run on infrastructure other than Google Cloud, but the pattern holds &mdash; it is a system somebody now owns.</p>

    <h2>A decision framework</h2>
    <p>Six questions. If you cannot answer the first one concretely, stop there.</p>
    <ol>
      <li><strong>Measurement problem.</strong> Which conversions are missing, and how do you know? Do backend outcomes differ materially from browser events? Are you optimising to leads while the revenue appears later in the CRM?</li>
      <li><strong>Commercial scale.</strong> Is spend and conversion volume high enough that better measurement would actually change a decision? Is there enough signal for the platforms to make use of deeper events?</li>
      <li><strong>Data readiness.</strong> Is the event taxonomy clean? Are CRM stages reliable? Are identifiers captured consistently? Are duplicates controlled today?</li>
      <li><strong>Technical readiness.</strong> Who owns the container, the server and the API monitoring? How would a silent failure be detected? Can changes be tested before release?</li>
      <li><strong>Governance.</strong> Is consent behaviour defined and implemented? Are only permitted fields being sent? Is sensitive data handled appropriately, with the platform terms you have agreed to actually met?</li>
      <li><strong>Expected return.</strong> What measurable problem should this solve, and how will you judge it afterwards?</li>
    </ol>
    <p>This is a conversation structure, not a scorecard. Any weighting you put on it would be invented, and a confident-looking total is worse than an honest discussion.</p>

    <h2>Fix these before going server-side</h2>
    <p>A robust sequence, though not every business needs every step in this order:</p>
    <ol>
      <li>Define the business conversions that actually matter</li>
      <li>Clean up the event taxonomy and naming</li>
      <li>Verify browser tracking genuinely works &mdash; our <a href="/insights/ga4-conversion-tracking/">GA4 setup checklist</a> is the short version</li>
      <li>Fix consent behaviour and confirm what it does to your totals</li>
      <li>Make CRM and backend stages reliable</li>
      <li>Capture identifiers correctly and consistently</li>
      <li>Add enhanced or offline conversion signals where they are relevant</li>
      <li>Introduce server-side infrastructure only where it solves a specific, named problem</li>
      <li>Validate browser against server counts before trusting either</li>
      <li>Monitor continuously, because silent failure is the normal failure mode</li>
    </ol>
    <p>Steps one to seven deliver most of the measurement improvement most businesses are looking for, at a fraction of the cost. If you are <a href="/insights/first-90-days-new-ad-account/">setting up a new account</a>, they are the work &mdash; server-side is a later conversation.</p>

    <h2>How to tell whether it improved anything</h2>
    <p>"Server events are firing" is not a result. Decide the measures before implementation and record the baseline, then look for:</p>
    <ul>
      <li>Fewer unexplained gaps between sources</li>
      <li>Closer reconciliation between reported conversions and backend orders or leads</li>
      <li>Duplicates controlled rather than merely present</li>
      <li>Deeper-funnel outcomes now reaching the platforms at all</li>
      <li>Improved match or event quality where a platform reports it</li>
      <li>More stable conversion reporting week to week</li>
      <li>Lower client-side tag burden, where that was part of the case</li>
      <li>Fewer measurement incidents, and faster detection when they happen</li>
      <li>Better inputs to bidding &mdash; the eventual point of all of it</li>
    </ul>
    <p>What nobody can promise you is a lower CPA, a higher ROAS, a fixed percentage uplift in measured conversions, or full recovery from browser restrictions. Anyone quoting those numbers in advance is guessing.</p>

    <h2>Common implementation mistakes</h2>
    <ul>
      <li><strong>Migrating everything at once</strong> instead of the events that justified the project.</li>
      <li><strong>Running browser and server paths without deduplication</strong>, then reporting inflated conversions.</li>
      <li><strong>Treating the Conversions API as a Pixel replacement</strong> rather than a second path.</li>
      <li><strong>Buying a server build</strong> when enhanced conversions through a website tag would have done the job.</li>
      <li><strong>Assuming consent is handled</strong> because the data now moves through your own server.</li>
      <li><strong>No monitoring</strong>, so the first sign of failure is a strange month in the ad account.</li>
      <li><strong>No staging path</strong>, so every change is tested in production.</li>
      <li><strong>Following guides written for the pre-2026 Google upload routes</strong>, which no longer apply to offline and lead imports.</li>
      <li><strong>Declaring success</strong> on event volume rather than on reconciliation with the business.</li>
    </ul>

    <h2>The recommendation</h2>
    <p>For most businesses, in this order: get the browser-side implementation genuinely right, resolve consent, make the CRM trustworthy, and add enhanced or offline conversion signals where the platforms support them. That combination solves the majority of real measurement problems without standing up a single server.</p>
    <p>Move server-side when you can name the problem it fixes, you can afford the running cost without thinking hard about it, and somebody will own it on a Tuesday when it breaks. Those three conditions together are the test. Any one of them missing and you are buying complexity.</p>
    <p>If you want an outside read on which of these your measurement actually needs, that is <a href="/services/growth-strategy-measurement/">measurement work</a>, and it sits underneath how we run <a href="/services/paid-media/">paid media</a>.</p>`
  },
  {
    slug: "paid-social-creative-testing-framework",
    section: "Paid Ads",
    readTime: "9 min read",
    date: "21 Nov 2026",
    h1: `Creative testing for paid social: a system, not random variants`,
    standfirst: `Uploading more ads is not a testing strategy. The useful unit is a hypothesis: a customer belief turned into a concept, measured against a business outcome, and recorded so the next test starts smarter than the last.`,
    bylineImg: ``,
    bylineWho: `Sarvesh Pandey &middot; Co-Founder | Growth &amp; Strategy`,
    meta: {
      "title": "Paid Social Creative Testing: A System, Not Random Variants | Tilth",
      "description": "A practical paid-social creative testing framework: hypotheses, concepts, controlled comparisons, business outcomes, iteration trees and a learning record.",
      "canonical": "https://wearetilth.com/insights/paid-social-creative-testing-framework/",
      "robots": "index, follow",
      "ogTitle": "Creative testing for paid social: a system, not random variants",
      "ogDescription": "A repeatable system for testing concepts, reading the right signals and turning every result into the next better question.",
      "ogType": "article",
      "ogImage": "https://wearetilth.com/assets/insight-cards/paid-social-creative-testing-framework.webp",
      "ogLocale": null,
      "twTitle": "Creative testing for paid social: a system, not random variants",
      "twDescription": "Test hypotheses, not random assets. A practical system for concepts, decisions and iteration.",
      "twImage": "https://wearetilth.com/assets/insight-cards/paid-social-creative-testing-framework.webp"
    },
    schema: [
      {
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BreadcrumbList",
            "itemListElement": [
              {"@type":"ListItem","position":1,"name":"Home","item":"https://wearetilth.com/"},
              {"@type":"ListItem","position":2,"name":"Insights","item":"https://wearetilth.com/insights/"},
              {"@type":"ListItem","position":3,"name":"Creative testing for paid social: a system, not random variants","item":"https://wearetilth.com/insights/paid-social-creative-testing-framework/"}
            ]
          },
          {
            "@type": "BlogPosting",
            "headline": "Creative testing for paid social: a system, not random variants",
            "description": "A practical paid-social creative testing framework: hypotheses, concepts, controlled comparisons, business outcomes, iteration trees and a learning record.",
            "image": "https://wearetilth.com/assets/insight-cards/paid-social-creative-testing-framework.webp",
            "datePublished": "2026-11-21",
            "dateModified": "2026-11-21",
            "inLanguage": "en-IN",
            "url": "https://wearetilth.com/insights/paid-social-creative-testing-framework/",
            "mainEntityOfPage": "https://wearetilth.com/insights/paid-social-creative-testing-framework/",
            "articleSection": "Paid Ads",
            "keywords": ["paid social creative testing","creative testing framework","Meta ads creative testing","ad creative testing","paid social testing"],
            "wordCount": 2126,
            "author": {"@type":"Person","name":"Anuja","jobTitle":"Founder","url":"https://wearetilth.com/about/"},
            "publisher": {"@type":"Organization","name":"Tilth","url":"https://wearetilth.com/","logo":{"@type":"ImageObject","url":"https://wearetilth.com/assets/brand/logo-carbon.png"}}
          },
          {
            "@type":"FAQPage",
            "mainEntity": [
          {
                    "@type": "Question",
                    "name": "What is a creative testing framework for paid social?",
                    "acceptedAnswer": {
                              "@type": "Answer",
                              "text": "A repeatable process for turning a customer or marketing hypothesis into a creative concept, exposing it to paid delivery, reading the result at the right level and deciding what to scale, iterate, investigate or stop. The point is accumulated learning, not simply producing more ad files."
                    }
          },
          {
                    "@type": "Question",
                    "name": "Should I test concepts or small creative variations first?",
                    "acceptedAnswer": {
                              "@type": "Answer",
                              "text": "Test the biggest uncertainty first. If you do not know which customer motivation or promise works, start with genuinely different concepts. Small changes such as crops, opening lines or CTA wording are more useful after a concept has already shown promise."
                    }
          },
          {
                    "@type": "Question",
                    "name": "How many creatives should I test at once?",
                    "acceptedAnswer": {
                              "@type": "Answer",
                              "text": "There is no universal number. It depends on budget, conversion volume, audience size and how much production you can support without fragmenting delivery. The useful constraint is that each version should answer a clear question and have a realistic chance of receiving enough exposure to be read."
                    }
          },
          {
                    "@type": "Question",
                    "name": "Is the ad with the highest CTR the winner?",
                    "acceptedAnswer": {
                              "@type": "Answer",
                              "text": "Not necessarily. CTR is a diagnostic attention and intent signal. The winning creative is the one that produces the right downstream business outcome at acceptable economics. A lower-CTR ad that brings qualified customers can be more valuable than a click-heavy ad that brings curiosity."
                    }
          },
          {
                    "@type": "Question",
                    "name": "When should I use an A/B test instead of normal campaign delivery?",
                    "acceptedAnswer": {
                              "@type": "Answer",
                              "text": "Use normal delivery for directional screening when you are exploring promising creative territory. Use a controlled A/B test when you need a cleaner comparison and unequal delivery would make the decision unreliable. The more consequential the decision, the more valuable controlled assignment becomes."
                    }
          },
          {
                    "@type": "Question",
                    "name": "What should I do after a creative wins?",
                    "acceptedAnswer": {
                              "@type": "Answer",
                              "text": "Turn the winning concept into an iteration tree rather than cloning it blindly. Keep the core idea stable and test the next meaningful layer: proof, opening, format, objection, spokesperson or demonstration. The goal is to learn why the concept worked and how far it can travel."
                    }
          },
          {
                    "@type": "Question",
                    "name": "How do I keep creative testing from becoming random?",
                    "acceptedAnswer": {
                              "@type": "Answer",
                              "text": "Keep a learning log. Record the hypothesis, what changed, the business outcome, important diagnostic metrics, whether the read was strong or directional, the decision, and the next question. That turns individual tests into cumulative customer knowledge."
                    }
          }
]
          }
        ]
      }
    ],
    faqHeading: `Paid-social creative testing — FAQs`,
    faq: [
      { q: `What is a creative testing framework for paid social?`, a: `<p>A repeatable process for turning a customer or marketing hypothesis into a creative concept, exposing it to paid delivery, reading the result at the right level and deciding what to scale, iterate, investigate or stop. The point is accumulated learning, not simply producing more ad files.</p>` },
      { q: `Should I test concepts or small creative variations first?`, a: `<p>Test the biggest uncertainty first. If you do not know which customer motivation or promise works, start with genuinely different concepts. Small changes such as crops, opening lines or CTA wording are more useful after a concept has already shown promise.</p>` },
      { q: `How many creatives should I test at once?`, a: `<p>There is no universal number. It depends on budget, conversion volume, audience size and how much production you can support without fragmenting delivery. The useful constraint is that each version should answer a clear question and have a realistic chance of receiving enough exposure to be read.</p>` },
      { q: `Is the ad with the highest CTR the winner?`, a: `<p>Not necessarily. CTR is a diagnostic attention and intent signal. The winning creative is the one that produces the right downstream business outcome at acceptable economics. A lower-CTR ad that brings qualified customers can be more valuable than a click-heavy ad that brings curiosity.</p>` },
      { q: `When should I use an A/B test instead of normal campaign delivery?`, a: `<p>Use normal delivery for directional screening when you are exploring promising creative territory. Use a controlled A/B test when you need a cleaner comparison and unequal delivery would make the decision unreliable. The more consequential the decision, the more valuable controlled assignment becomes.</p>` },
      { q: `What should I do after a creative wins?`, a: `<p>Turn the winning concept into an iteration tree rather than cloning it blindly. Keep the core idea stable and test the next meaningful layer: proof, opening, format, objection, spokesperson or demonstration. The goal is to learn why the concept worked and how far it can travel.</p>` },
      { q: `How do I keep creative testing from becoming random?`, a: `<p>Keep a learning log. Record the hypothesis, what changed, the business outcome, important diagnostic metrics, whether the read was strong or directional, the decision, and the next question. That turns individual tests into cumulative customer knowledge.</p>` }
    ],
    bio: { img: ``, html: `<strong>Sarvesh Pandey</strong> is Co-Founder | Growth &amp; Strategy at <a href="/">Tilth</a>. He writes about acquisition, growth strategy and marketing measurement.` },
    cta: { heading: `Need a creative system, not another batch of ads?`, body: `We connect paid-media strategy, performance creative and measurement so each round of production answers a commercial question instead of adding noise.`,
      href: "/contact/", label: `Discuss your growth project` },
    bodyHtml: `<p>Most paid-social teams say they are testing creative when what they are really doing is uploading more ads. Ten new hooks arrive on Monday, three formats are added on Wednesday, the platform gives most of the spend to two of them, and by Friday someone declares a winner. The account got busier. The team did not necessarily learn anything.</p>

    <p>A creative-testing system starts somewhere else: with a question you are willing to change your mind about. <strong>What customer problem matters most? Which promise earns attention? What proof makes the promise believable? Which format expresses that idea clearly?</strong> The ad is the execution. The hypothesis is the thing being tested.</p>

    <p>This is the natural next step after the <a href="/insights/first-90-days-new-ad-account/">first 90 days of a new ad account</a>: once tracking is trustworthy and you know what business outcome matters, creative becomes a repeatable evidence-building loop rather than a stream of random variants.</p>

    <h2>The unit of learning is the concept, not the file</h2>
    <p>A concept is a coherent reason someone should care. It combines an audience tension, a promise and a reason to believe. “Save two hours every week because the repetitive work is automated” is a concept. Changing the first frame from green to black is a variation.</p>

    <p>That distinction matters because small cosmetic changes can create many files without creating much new information. If five ads all make the same promise with the same proof, five losses do not tell you five different things. They tell you one concept probably failed five times.</p>

    <div data-tbl><table data-stack class="price-table">
      <thead><tr><th>Level</th><th>Example</th><th>What you learn</th></tr></thead>
      <tbody>
        <tr><td data-th="Level">Concept</td><td data-th="Example">Convenience vs savings vs status</td><td data-th="What you learn">Which customer motivation deserves more investment</td></tr>
        <tr><td data-th="Level">Proof</td><td data-th="Example">Demo vs testimonial vs quantified evidence</td><td data-th="What you learn">What makes the promise believable</td></tr>
        <tr><td data-th="Level">Execution</td><td data-th="Example">UGC-style video vs static vs product walkthrough</td><td data-th="What you learn">How best to express a concept</td></tr>
        <tr><td data-th="Level">Detail</td><td data-th="Example">Opening line, crop, CTA wording</td><td data-th="What you learn">How to refine an already-promising execution</td></tr>
      </tbody>
    </table></div>

    <p>Test the largest uncertainty first. If you do not yet know whether buyers care about convenience or economics, debating button copy is premature.</p>

    <h2>Start with a written hypothesis</h2>
    <p>Before production, write one sentence:</p>
    <blockquote>We believe [audience] will respond better to [idea] because [evidence or customer insight]. We will judge it on [business outcome].</blockquote>

    <p>For example: “We believe first-time founders care more about reducing reporting uncertainty than saving agency fees because sales calls repeatedly stall on attribution questions. We will judge the concept on qualified demo rate, not CTR.”</p>

    <p>That sentence does three useful things. It forces the team to name the learning objective, stops production from drifting into unrelated versions, and makes the post-test decision possible. If you cannot say what result would change your belief, it is not yet a useful test.</p>

    <h2>One test can answer one main question</h2>
    <p>Creative teams often change the hook, format, offer, landing page and audience together. That can still produce a successful campaign, but it cannot tell you which change caused the improvement.</p>

    <p>If the goal is learning, hold the important surrounding conditions reasonably stable. Same offer. Same landing experience. Same optimisation event. Same broad market. Change the creative variable you actually want to understand.</p>

    <p>There is one exception: sometimes the hypothesis is about the whole proposition. A new offer may require new copy and a different landing page together. That is valid, but call it a <em>system test</em>. Do not pretend the result isolated the headline.</p>

    <h2>Screening is not the same as an experiment</h2>
    <p>This is one of the most useful distinctions in paid social.</p>

    <p><strong>Directional screening</strong> means putting several concepts into live delivery and watching which earn spend and business outcomes. It is fast and commercially useful, but delivery is not necessarily equal. The platform may favour one ad early, so a lower-spend ad did not receive the same opportunity.</p>

    <p><strong>A controlled A/B test</strong> deliberately creates comparable cells and holds the tested variable apart. <a href="https://developers.facebook.com/docs/graph-api/reference/business/ad_studies/">Meta's current experimentation APIs</a>, for example, support creative-test configurations with multiple cells. Use a controlled test when the decision is important enough that unequal delivery would make the answer unreliable.</p>

    <p>You do not need every creative decision to be a formal experiment. Use screening to discover promising territory; use controlled testing when you need a cleaner answer to a specific question.</p>

    <h2>Judge creative on the deepest reliable outcome</h2>
    <p>CTR is useful. Thumb-stop rate can be useful. Video completion can be useful. None of them is the commercial objective unless your business sells clicks or completed videos.</p>

    <p>A strong hook with poor conversion quality is not a winning ad. A lower-CTR concept that brings the right buyers may be much more valuable. Read metrics as a hierarchy:</p>

    <ul>
      <li><strong>Attention:</strong> did people notice or engage with the creative?</li>
      <li><strong>Intent:</strong> did the right people click, visit or begin the next step?</li>
      <li><strong>Conversion quality:</strong> did they buy, activate, qualify or progress?</li>
      <li><strong>Economics:</strong> did the outcome arrive at a cost the business can sustain?</li>
    </ul>

    <p>If the business outcome is sparse, use the shallower metrics diagnostically while you wait. Do not silently promote them into the final success metric. That is the same discipline behind <a href="/insights/break-even-roas/">break-even ROAS</a>: the useful number is the one connected to business economics.</p>

    <h2>Write the decision rule before launch</h2>
    <p>Creative tests become unreliable when the stopping rule changes after the result appears. A team likes one ad, so it gets “one more day”; another looks ugly, so it is killed after a few expensive impressions.</p>

    <p>Before launch, define what can happen next. Not a universal spend threshold—your CPA, volume and sales cycle determine that—but a decision framework:</p>

    <ul>
      <li><strong>Scale or graduate:</strong> business quality is strong enough to earn more exposure.</li>
      <li><strong>Iterate:</strong> the concept is promising but one part needs work.</li>
      <li><strong>Investigate:</strong> attention is strong but downstream quality is weak, or tracking is questionable.</li>
      <li><strong>Retire:</strong> the concept received a fair enough read and produced no useful signal.</li>
    </ul>

    <p>“Fair enough” is deliberately not a fixed number. A purchase campaign with hundreds of weekly conversions can read a concept differently from a B2B account with ten qualified opportunities a month.</p>

    <h2>Do not confuse delivery with preference</h2>
    <p>Paid-social systems are optimisers. They are not neutral research panels. If one ad gets most of the spend, that tells you the system currently expects more value from it under the campaign's objective and constraints. It does not automatically prove every other concept lost a fair head-to-head comparison.</p>

    <p>This is why teams should record exposure alongside outcome. If a concept barely spent, label it <em>unread</em> rather than <em>failed</em>. If the decision really matters, move the comparison into a controlled experiment instead of forcing certainty out of uneven delivery.</p>

    <h2>Separate concept testing from iteration</h2>
    <p>Once a concept works, stop treating it as one finished ad. Turn it into an iteration tree.</p>

    <p>Keep the winning idea stable, then test one layer at a time: a stronger proof point, a different opening, a shorter demonstration, a founder delivery, a customer delivery, static versus video, or a new objection. The goal is not to clone the winner forever. It is to understand <em>why</em> it worked and how far the idea can travel.</p>

    <p>This creates a useful portfolio: some production capacity explores new concepts; some develops proven ones. If everything is exploration, you keep rediscovering the same ideas. If everything is iteration, the account eventually runs out of new territory.</p>

    <h2>Build a learning record, not a winner folder</h2>
    <p>A “winning ads” folder is useful for production. It is weak institutional memory. The durable asset is a log of what the team now believes.</p>

    <div data-tbl><table data-stack class="price-table">
      <thead><tr><th>Record</th><th>What to capture</th></tr></thead>
      <tbody>
        <tr><td data-th="Record">Hypothesis</td><td data-th="What to capture">The customer belief or proposition being tested</td></tr>
        <tr><td data-th="Record">Treatment</td><td data-th="What to capture">What actually changed between concepts or executions</td></tr>
        <tr><td data-th="Record">Outcome</td><td data-th="What to capture">Business result plus key diagnostic metrics</td></tr>
        <tr><td data-th="Record">Confidence</td><td data-th="What to capture">Strong signal, directional signal, or unread because delivery was insufficient</td></tr>
        <tr><td data-th="Record">Decision</td><td data-th="What to capture">Scale, iterate, investigate or retire</td></tr>
        <tr><td data-th="Record">Next question</td><td data-th="What to capture">What the result makes worth testing next</td></tr>
      </tbody>
    </table></div>

    <p>A spreadsheet is enough. After a few months, the real advantage is not that you have more ads. It is that briefs begin from accumulated customer evidence instead of a blank page.</p>

    <h2>What to do with early creative metrics</h2>
    <p>Early signals are useful when they diagnose a specific layer. Low attention can point to an opening or format problem. Strong clicks with weak conversion can point to message-to-landing mismatch, offer friction or low-quality curiosity. Strong conversion with weak CTR can still be commercially excellent.</p>

    <p>Do not let a single metric become a creative religion. Meta exposes creative-level delivery and engagement diagnostics, but those numbers still need to be read against the objective and downstream outcome.</p>

    <p>If performance is broadly weak and you are not sure the measurement itself is sound, solve that first. The <a href="/insights/meta-ads-not-converting/">Meta Ads tracking audit</a> exists for exactly that reason.</p>

    <h2>A practical weekly operating rhythm</h2>
    <p>The cadence should fit your spend and production capacity, not an internet rule. The operating rhythm can still be simple:</p>

    <ol>
      <li><strong>Review:</strong> what did the last tests actually teach?</li>
      <li><strong>Choose:</strong> pick the highest-value unresolved customer or creative question.</li>
      <li><strong>Brief:</strong> write the hypothesis, primary outcome and what stays constant.</li>
      <li><strong>Produce:</strong> build genuinely distinct concepts or controlled executions.</li>
      <li><strong>Launch:</strong> record IDs, date, settings and intended comparison.</li>
      <li><strong>Read:</strong> separate business outcome from diagnostics and note uneven delivery.</li>
      <li><strong>Decide:</strong> scale, iterate, investigate or retire.</li>
      <li><strong>Record:</strong> write the learning and the next question before starting another batch.</li>
    </ol>

    <p>The important word is <em>loop</em>. Creative testing is not a project that ends when an ad wins. It is the mechanism by which the paid-social system keeps learning what customers respond to.</p>

    <h2>Common ways teams create noise instead of learning</h2>
    <ul>
      <li>Testing ten unrelated assets with no written hypotheses.</li>
      <li>Calling the highest-CTR ad the winner without checking customer quality.</li>
      <li>Changing creative, offer and landing page together, then claiming to know which mattered.</li>
      <li>Calling a low-spend concept a loser when it never received a fair read.</li>
      <li>Using one fixed CPA or conversion threshold for every account.</li>
      <li>Producing only cosmetic variations when the underlying proposition is unproven.</li>
      <li>Keeping winners but failing to record why they may have worked.</li>
      <li>Iterating one concept forever until the account has no new ideas entering the system.</li>
    </ul>

    <h2>The system in one sentence</h2>
    <p><strong>Turn a customer belief into a concept, expose it to enough real delivery to learn something, judge it on business quality, record the decision, and let that result determine the next question.</strong></p>

    <p>That is slower than uploading random variants for one afternoon and faster than relearning the same lessons every month. It is also how creative becomes an operating capability rather than a production queue. If you need the campaign and creative system built together, that sits across Tilth's <a href="/services/paid-media/">paid media</a> and <a href="/services/brand-creative/">brand and performance creative</a> work.</p>`
  },
  {
    slug: "first-90-days-new-ad-account",
    section: "Paid Ads",
    readTime: "9 min read",
    date: "21 Nov 2026",
    h1: `What to do in the first 90 days of a new ad account`,
    standfirst: `A new ad account has no baseline CAC, no creative that has worked before and no conversion history for the platform to learn from &mdash; but the dashboards look exactly like a mature account's. That is the trap. The first 90 days are about building evidence in a deliberate order, and the measure of success is how much you know at the end, not whether you hit target in week two.`,
    bylineImg: ``,
    bylineWho: `Sarvesh Pandey &middot; Co-Founder | Growth &amp; Strategy`,
    meta: {
      "title": "First 90 Days of a New Ad Account: What to Do Before Scaling | Tilth",
      "description": "A practical operating framework for a new ad account - what to settle before launch, what the first month is really measuring, when to eliminate, and what 90 days can and cannot prove.",
      "canonical": "https://wearetilth.com/insights/first-90-days-new-ad-account/",
      "robots": "index, follow",
      "ogTitle": "What to do in the first 90 days of a new ad account",
      "ogDescription": "A new account is an evidence-building system before it is an optimisation system. A practical framework for the first 90 days.",
      "ogType": "article",
      "ogImage": "https://wearetilth.com/assets/insight-cards/first-90-days-new-ad-account.webp",
      "ogLocale": null,
      "twTitle": "What to do in the first 90 days of a new ad account",
      "twDescription": "Evidence first, optimisation second - a practical 90-day framework for a brand new ad account.",
      "twImage": "https://wearetilth.com/assets/insight-cards/first-90-days-new-ad-account.webp"
},
    schema: [
      {
            "@context": "https://schema.org",
            "@graph": [
                  {
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                              {
                                    "@type": "ListItem",
                                    "position": 1,
                                    "name": "Home",
                                    "item": "https://wearetilth.com/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 2,
                                    "name": "Insights",
                                    "item": "https://wearetilth.com/insights/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 3,
                                    "name": "What to do in the first 90 days of a new ad account",
                                    "item": "https://wearetilth.com/insights/first-90-days-new-ad-account/"
                              }
                        ]
                  },
                  {
                        "@type": "BlogPosting",
                        "headline": "What to do in the first 90 days of a new ad account",
                        "description": "A practical operating framework for a new ad account - what to settle before launch, what the first month is really measuring, when to eliminate, and what 90 days can and cannot prove.",
                        "image": "https://wearetilth.com/assets/insight-cards/first-90-days-new-ad-account.webp",
                        "datePublished": "2026-11-21",
                        "dateModified": "2026-11-21",
                        "inLanguage": "en-IN",
                        "url": "https://wearetilth.com/insights/first-90-days-new-ad-account/",
                        "mainEntityOfPage": "https://wearetilth.com/insights/first-90-days-new-ad-account/",
                        "articleSection": "Paid Ads",
                        "keywords": [
                              "new ad account strategy",
                              "first 90 days paid media",
                              "launching a new ad account",
                              "paid media testing plan",
                              "performance marketing first 90 days",
                              "new Google Ads account setup"
                        ],
                        "wordCount": 2870,
                        "author": {
                              "@type": "Person",
                              "name": "Sarvesh Pandey",
                              "jobTitle": "Co-Founder | Growth & Strategy"
                        },
                        "publisher": {
                              "@type": "Organization",
                              "name": "Tilth",
                              "url": "https://wearetilth.com/",
                              "logo": {
                                    "@type": "ImageObject",
                                    "url": "https://wearetilth.com/assets/brand/logo-carbon.png"
                              }
                        }
                  },
                  {
                        "@type": "FAQPage",
                        "mainEntity": [
                              {
                                    "@type": "Question",
                                    "name": "How long should I wait before judging a new ad account?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Long enough for your own conversion cycle to complete, which is a different length for every business rather than a fixed number of days. The relevant clock is the time between a click and the business outcome you care about, plus the time the platform needs to stabilise delivery. Google's Smart Bidding documentation frames stabilisation in conversion cycles rather than calendar days, and notes that campaigns without previous conversion data take longer. Judge the account against what it was supposed to learn in that period, not against your final target cost per acquisition."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "What should I optimise first?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Measurement, before anything in the ad platform. If the conversion event is wrong, duplicated or missing value, every optimisation decision afterwards is made on fiction and the account will confidently optimise toward the wrong thing. Once the outcome is recorded correctly, the next thing to fix is usually the largest, most obvious source of unqualified traffic, because that improves signal quality for everything downstream. Bids, budgets and audiences come later."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "How many channels should a new account launch with?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "The smallest number that still tests your real hypotheses. Spreading a limited budget across many platforms produces fragmented data in all of them and a conclusive answer in none. That usually means one channel, but not always: a demand-capture and a demand-creation channel can be worth running together if the budget genuinely supports both, because they answer different questions. The deciding factor is whether each channel can accumulate enough evidence to be read on its own, not how many channels feel ambitious."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "When should I start using automated bidding?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "When the event you want to optimise toward is happening often enough and consistently enough for the system to learn from it, which depends on the platform and on your conversion volume rather than on a single universal number. The platforms describe this differently: Meta documents ad sets leaving the learning phase after roughly 50 results in the week following a significant edit, while Google describes performance converging over one to two conversion cycles and notes that restrictive budgets or narrow targeting slow it down. Treat those as platform-specific descriptions of their own systems, not as a shared threshold for your business."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "When should I switch off a campaign?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "When continuing to run it cannot teach you anything worth the money. That includes clearly broken tracking, traffic whose intent is obviously wrong, fraud, spend that has already exceeded any plausible learning value, an offer that is structurally invalid, or a compliance problem. What it does not include is a campaign that is merely early and unremarkable. The phrase learning needs time is true, and it is also the most common reason teams keep paying for traffic they already know is wrong."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Should I expect profitability in 90 days?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Not necessarily, and the honest answer depends on your business model. A direct-to-consumer brand, a self-serve product or a high-volume lead generation business may well produce meaningful cost-per-acquisition evidence inside 90 days. An enterprise software company, a complex financial product or anything with a long sales cycle usually cannot, because the outcomes that define profitability have not happened yet. In those cases a successful 90 days establishes pipeline quality, qualified lead economics and early demand signal rather than proven profit."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "How much data do I need before scaling?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Enough that the pattern you want to scale has held up more than once, under conditions you can describe. There is no universal conversion count that makes scaling safe, because the number depends on your conversion rate, your order value, how variable your results are and how long your sales cycle runs. More useful than a threshold is a set of conditions: conversion quality is holding when you check it against your own records, the economics are plausible against your break-even, the tracking is trusted, and the business can actually service the extra volume."
                                    }
                              }
                        ]
                  }
            ]
      }
],
    faqHeading: `New ad accounts &mdash; FAQs`,
    faq: [
      { q: `How long should I wait before judging a new ad account?`,
        a: `<p>Long enough for your own conversion cycle to complete &mdash; which is a different length for every business, not a fixed number of days. The clock that matters is the time from click to the business outcome you care about, plus the time the platform needs to stabilise delivery. Google frames that stabilisation in <em>conversion cycles</em>, not calendar days, and notes that accounts without previous conversion data take longer. Judge the account on what it was meant to learn, not on your final target CAC.</p>` },
      { q: `What should I optimise first?`,
        a: `<p>Measurement, before anything inside the ad platform. If the conversion event is wrong, duplicated or missing its value, every later decision is made on fiction &mdash; and the account will optimise confidently toward the wrong thing. After that, the biggest obvious source of unqualified traffic, because removing it improves signal quality for everything downstream. Bids, budgets and audiences come later.</p>` },
      { q: `How many channels should a new account launch with?`,
        a: `<p>The smallest number that still tests your real hypotheses. Spreading a limited budget across many platforms produces fragmented data everywhere and a conclusive answer nowhere. Often that means one channel &mdash; but not always. Running a demand-capture and a demand-creation channel together can be justified when the budget genuinely supports both, because they answer different questions. The test is whether each channel can accumulate enough evidence to be read on its own. Our <a href="/insights/google-ads-vs-meta-ads-startup/">Google Ads vs Meta Ads comparison</a> works through that choice.</p>` },
      { q: `When should I start using automated bidding?`,
        a: `<p>When the event you are optimising toward happens often enough, and consistently enough, for the system to learn from it &mdash; which depends on the platform and your volume, not on one universal number. The platforms describe it differently: Meta documents ad sets leaving the learning phase after about 50 results in the week after a significant edit, while Google describes performance converging over one to two conversion cycles and notes that tight targets or narrow targeting slow it down. Those are each platform describing its own system, not a shared threshold for your business.</p>` },
      { q: `When should I switch off a campaign?`,
        a: `<p>When continuing to run it can't teach you anything worth the money: clearly broken tracking, obviously wrong traffic intent, fraud, spend that has already passed any plausible learning value, a structurally invalid offer, or a compliance problem. What doesn't qualify is a campaign that is merely early and unremarkable. "Learning needs time" is true &mdash; and it's also the most common excuse for continuing to pay for traffic you already know is wrong.</p>` },
      { q: `Should I expect profitability in 90 days?`,
        a: `<p>Not necessarily &mdash; it depends on your model. A D2C brand, a self-serve product or high-volume lead generation may produce meaningful CAC evidence inside 90 days. Enterprise software, complex financial products or anything with a long sales cycle usually cannot, because the outcomes that define profitability haven't happened yet. There, a successful 90 days establishes pipeline quality, qualified lead economics and early demand signal &mdash; not proven profit.</p>` },
      { q: `How much data do I need before scaling?`,
        a: `<p>Enough that the pattern has held up more than once, under conditions you can describe. There's no universal conversion count that makes scaling safe &mdash; it depends on your conversion rate, order value, variability and sales-cycle length. More useful than a threshold is a set of conditions: conversion quality holds when checked against your own records, the economics are plausible against your <a href="/insights/break-even-roas/">break-even ROAS</a>, tracking is trusted, and the business can service the extra volume.</p>` },
    ],
    bio: { img: ``, html: `<strong>Sarvesh Pandey</strong> is Co-Founder | Growth &amp; Strategy at <a href="/">Tilth</a>. He writes about acquisition, growth strategy and marketing measurement.` },
    cta: { heading: `Launching a new account this quarter?`, body: `A Foundation Audit settles the measurement, the economics and the first set of hypotheses before the budget starts moving &mdash; so the first 90 days produce evidence instead of noise. No pitch attached.`,
      href: "/contact/", label: `Discuss your growth project` },
    bodyHtml: `<p>Almost everything written about running ads assumes you already have something to optimise: a baseline cost per acquisition, creative that has worked before, a conversion history the platform can learn from. A new account has none of it. The dashboards look identical to a mature account's, which is exactly the trap &mdash; the numbers are there, they just don't mean anything yet.</p>
    <p>So the job in the first 90 days is not optimisation. <strong>A new account is an evidence-building system before it is an optimisation system.</strong> The work is to reduce uncertainty in a deliberate order, and the measure of success is how much you know at day 90, not whether you hit your target CAC in week two.</p>

    <h2>Absence of evidence is a different problem from evidence of failure</h2>
    <p>This distinction does more work than anything else in the article. A mature account performing badly has evidence of failure: you can see which keywords waste money, which creative fatigued, where the funnel leaks. The playbook is diagnostic, and that is what our <a href="/insights/audit-your-ad-spend/">ad spend self-audit</a> and <a href="/insights/meta-ads-not-converting/">Meta tracking audit</a> are for.</p>
    <p>A new account has absence of evidence. Nothing has failed, because nothing has been established. Applying a diagnostic playbook to it produces confident conclusions from noise &mdash; killing a campaign for a cost per lead calculated on four leads, or scaling a creative that had one good week.</p>
    <p><a href="https://support.google.com/google-ads/answer/7065882">Google says as much about its own systems</a>: Smart Bidding leans on existing conversion data, and <em>"conversion data from previous campaigns can also help drive faster results"</em>. A new account is, by definition, the slow case.</p>

    <h2>Day 0: three things to settle before anything launches</h2>
    <p>These are cheap to fix now and expensive to fix in month two, because everything measured in between has to be re-read.</p>
    <p><strong>The business outcome.</strong> Decide what actually counts &mdash; a purchase, a funded customer, an activated user, a qualified lead, a booked demo, an opportunity. One event does not fit every business, and the one that is easiest to track is rarely the one that matters. Write down the outcome that your finance or sales records would recognise.</p>
    <p><strong>The economics.</strong> You need contribution margin, an acceptable CAC, any payback constraint, average order or contract value, and where relevant your <a href="/insights/break-even-roas/">break-even ROAS</a>. Not to hit in week one, but so you can tell the difference between an early number that is disappointing and one that is disqualifying. If budget sizing is also open, that is a separate question with its own <a href="/insights/google-ads-budget-india-startups/">arithmetic</a>.</p>
    <p><strong>Tracking you have actually verified.</strong> The primary conversion event fires, once, with the right value; deduplication works where two sources report the same event; UTMs are consistent; the CRM handoff carries the source through; and the totals reconcile against your backend. Verified, not configured &mdash; a tag that exists is not a tag that is correct.</p>

    <h2>How many channels to start with</h2>
    <p>Launching simultaneously on Google, Meta, LinkedIn, YouTube, affiliates and creators with a small budget produces fragmented data in six places and a conclusive answer in none. Start with the smallest set of channels that still tests your real hypotheses.</p>
    <p>That is often one, but "always start with one" is too blunt. Two can be defensible when they answer genuinely different questions &mdash; demand capture alongside demand creation, search alongside remarketing, or brand separated from non-brand so the two don't average into one meaningless number. The test is whether each can accumulate enough evidence to be read on its own. If it can't, you are buying ambiguity. Our <a href="/insights/google-ads-vs-meta-ads-startup/">comparison of starting on Google or Meta</a> works through the choice itself.</p>

    <h2>Days 1&ndash;30: looking for signal, not performance</h2>
    <p>The first month answers five questions, in roughly this order of usefulness:</p>
    <ol>
      <li><strong>Delivery</strong> &mdash; can the campaign actually spend, at a sane cost, against a real audience?</li>
      <li><strong>Tracking</strong> &mdash; are business outcomes recorded correctly once traffic is real rather than test traffic?</li>
      <li><strong>Traffic quality</strong> &mdash; are the right people arriving at all?</li>
      <li><strong>Conversion path</strong> &mdash; where does the funnel break between click and outcome?</li>
      <li><strong>Creative and message</strong> &mdash; which propositions generate qualified attention, rather than cheap attention?</li>
    </ol>
    <p>Impressions, click-through rate, cost per click, landing-page engagement and signup rate are all useful here. But be explicit with everyone reading the reports: <strong>these are diagnostic metrics, not success metrics.</strong> A high CTR tells you a message earned a click. It does not tell you the business made money, and treating it as though it did is how accounts get scaled into losses.</p>

    <h2>Why early CAC misleads &mdash; and why "the learning phase" isn't one thing</h2>
    <p>Early cost per acquisition is distorted by small samples, delayed conversions, sales-cycle lag, launch-day curiosity, creative novelty and attribution delay. It is also distorted by the platforms' own adaptation, which is where most of the folklore lives.</p>
    <p>It is worth knowing that the two large platforms describe this differently, because advice that treats "the learning phase" as one universal mechanism is wrong on at least one of them.</p>
    <p><strong>Meta</strong> documents an explicit learning phase at ad-set level: ad sets exit it once they can deliver stably, which "usually occurs after about 50 results in the week after the ad set's last significant edit". Meta also states that during this period ad sets "are less stable and usually have a higher CPA" &mdash; its own documentation telling you not to read early cost as steady-state cost. Edits, including frequent budget changes, can reset it.</p>
    <p><strong>Google</strong> works differently. Its Smart Bidding documentation states that updates to budgets, targets and targeting settings "never trigger" the visible Learning status, that the status clears within seven days, and that actual convergence takes roughly one to two <em>conversion cycles</em> &mdash; driven by conversion volume, cycle length, and settings, since "very restrictive settings, such as tight targets, low daily budgets, or narrow targeting, can slow down campaign ramp-up".</p>
    <p>Two consequences. First, there is no shared threshold you can carry between platforms, and Meta's 50 is a Meta ad-set figure rather than a rule about your business. Second, the clock that matters is your conversion cycle, not the calendar &mdash; which is why "wait 14 days" advice is meaningless for anyone with a 60-day sales cycle.</p>
    <p>So track CAC from day one. Just interpret it in context. A clearly catastrophic result still justifies acting early; an unremarkable one usually doesn't.</p>

    <h2>Test hypotheses, not assets</h2>
    <p>"Test 20 creatives" is not a test, it is churn &mdash; and Meta explicitly warns that high ad volumes mean the system learns less about each one. A test needs a question attached.</p>
    <p>If you believe buyers care most about convenience, run a convenience-led message against an economics-led one. If you suspect the problem is missing proof, test a testimonial against a product demo against case evidence. Each has a stated expectation, so the result changes your mind about something.</p>
    <p>How many variants is right depends on your budget, audience size, production capacity and platform &mdash; not on a number from a blog. The useful constraint is this: if you cannot say in advance what each variant is testing, you have too many.</p>
    <p>On search-led accounts the richest early evidence is usually the search terms report, because it shows what the market thinks you sell, which is often not what you think you sell. Brand versus non-brand separation, negatives, and geographic and device quality follow from reading it honestly. On social-led accounts, learning tends to come from hooks, propositions, proof type, format and offer &mdash; and creative often determines which audience emerges, rather than targeting determining who sees the creative.</p>

    <h2>Days 31&ndash;60: eliminate, don't scale</h2>
    <p>By month two you should have enough evidence to start removing things, which is the fastest way to improve signal quality. Remove clearly irrelevant search themes. Stop messages producing conversions that your sales team rates as poor. Consolidate fragmented campaigns, since splitting the same budget across more ad sets teaches the system less about each. Fix the landing-page problems month one exposed. Feed CRM quality back into the decisions, so the account optimises toward customers rather than form fills.</p>
    <p>This is not the scale month. The purpose of month two is a cleaner signal, and a cleaner signal is what makes month three's decisions defensible.</p>

    <h2>Choosing the event you optimise toward</h2>
    <p>This is the trade-off that quietly decides how well the account works.</p>
    <p>The event closest to revenue is the best business signal and usually the rarest. The shallower event happens often enough for automated bidding to learn from, and is noisier &mdash; it includes people who will never buy. Lead, qualified lead, opportunity, closed sale. Or signup, activated user, paying user.</p>
    <p>Optimise too deep and the system starves for data. Optimise too shallow and it efficiently buys you the wrong people. The practical approach is to optimise to the deepest event that still occurs with reasonable frequency, while judging the account on the deeper one &mdash; and to revisit the choice as volume grows. If you pass qualification data back from your CRM, the shallow event gets considerably less noisy. The same choice decides what <a href="/insights/ai-marketing-agents-paid-media/">an AI marketing agent</a> would chase on your behalf.</p>

    <h2>Days 61&ndash;90: validate, then decide</h2>
    <p>The last month asks whether anything here is repeatable: which channel produced the right customers, which creative proposition worked more than once, which search themes are commercially useful, where the funnel still leaks, whether CAC is approaching something viable, whether volume supports automation, and which tests deserve more budget.</p>
    <p>If the answers support it, scale &mdash; but scale means <em>increasing investment in validated patterns</em>, not "the dashboard turned green, double the budget". There is no credible universal rule like "increase 20% every three days"; those numbers are invented. What is true is that large changes can alter how the system delivers, and on Meta frequent budget changes can reset ad-set learning. So move in steps the account can absorb, and let economics, volume, stability and your ability to actually service the customers set the pace.</p>
    <p>Worth saying plainly: "this channel does not deserve more money" is a legitimate and valuable outcome. A 90-day programme that produces that answer cheaply has done its job.</p>

    <h2>Two disciplines that keep the account readable</h2>
    <p><strong>Stop things early when the evidence is already in.</strong> Shut a campaign down when tracking is clearly broken, traffic intent is obviously wrong, fraud dominates, spend has exceeded any plausible learning value, the offer is structurally invalid, or there is a compliance problem. "Learning needs time" is true, and it is also the most common justification for continuing to buy traffic you already know is wrong.</p>
    <p><strong>Change one material thing at a time, and write it down.</strong> New accounts become unreadable when bids, budgets, audiences, creative, landing page and offer all move in the same week &mdash; nothing that happens afterwards can be attributed to anything. Keep a log: date, change, reason, expected effect, result. A spreadsheet is enough, and it is the single cheapest thing on this list.</p>

    <h2>The 90-day map</h2>
    <div data-tbl><table data-stack class="price-table">
      <thead>
        <tr><th>Period</th><th>Primary job</th><th>Questions to answer</th><th>What not to overreact to</th></tr>
      </thead>
      <tbody>
        <tr><td data-th="Period"><strong>Day 0</strong></td><td data-th="Primary job">Foundation</td><td data-th="Questions to answer">What outcome counts? What can we afford? Does tracking actually record it?</td><td data-th="What not to overreact to">Pressure to launch before measurement is verified</td></tr>
        <tr><td data-th="Period"><strong>Days 1&ndash;30</strong></td><td data-th="Primary job">Signal</td><td data-th="Questions to answer">Can we deliver? Is the right traffic arriving? Where does the funnel break?</td><td data-th="What not to overreact to">Early CAC, CTR, a single good or bad day</td></tr>
        <tr><td data-th="Period"><strong>Days 31&ndash;60</strong></td><td data-th="Primary job">Elimination</td><td data-th="Questions to answer">What is clearly not working? What can be removed or consolidated?</td><td data-th="What not to overreact to">One promising week; the urge to scale early</td></tr>
        <tr><td data-th="Period"><strong>Days 61&ndash;90</strong></td><td data-th="Primary job">Validation</td><td data-th="Questions to answer">What is repeatable? Are the economics plausible? Scale, hold or stop?</td><td data-th="What not to overreact to">Platform-reported ROAS treated as finance truth</td></tr>
      </tbody>
    </table><p class="price-note">The periods are a sequence of jobs, not a schedule. A long sales cycle stretches all of them.</p></div>

    <h2>What 90 days can and cannot prove</h2>
    <p>For direct-to-consumer brands, self-serve products and high-volume lead generation, 90 days can produce meaningful CAC evidence and a defensible view on viability.</p>
    <p>For enterprise software, complex financial products and anything with a long or committee-driven sales cycle, it usually cannot &mdash; because the outcomes that define profitability have not happened yet. There, a successful 90 days establishes pipeline quality, qualified lead economics and early demand signal. Promising profitability on that timeline is a forecasting error, not an ambition.</p>
    <p>One more boundary. Platform-reported conversions are for optimisation and diagnosis; reconcile them against your own records before treating them as finance truth, and understand what <a href="/insights/marketing-attribution-explained-simply/">attribution</a> can and cannot tell you. Proper incrementality testing &mdash; a <a href="/insights/geo-holdout-test-marketing/">geo holdout</a>, for instance &mdash; generally needs substantial pre-period history, in Google's implementation guidance at least three times the length of the test itself. That makes it a later-stage method, not a week-one answer.</p>

    <h2>Mistakes that cost a quarter</h2>
    <ul>
      <li><strong>Too many channels or campaigns</strong>, fragmenting both budget and learning.</li>
      <li><strong>Optimising toward a vanity event</strong> that is easy to track and unrelated to revenue.</li>
      <li><strong>Changing everything weekly</strong>, so nothing is attributable.</li>
      <li><strong>Treating platform ROAS as finance truth</strong> without reconciling it.</li>
      <li><strong>Scaling a creative</strong> before conversion quality is known.</li>
      <li><strong>Killing campaigns</strong> before sales-cycle outcomes have had time to arrive.</li>
      <li><strong>Waiting too long</strong> on traffic that is obviously wrong.</li>
      <li><strong>Ignoring the landing page</strong> and blaming the ads.</li>
      <li><strong>Keeping no change log</strong>, and losing the quarter's learning with the person who leaves.</li>
    </ul>
    <p>None of this is exotic. It is simply the discipline of treating the first quarter as research you are paying for &mdash; which is what it is, whether or not you plan it that way.</p>
    <p>If you want that quarter structured deliberately rather than improvised, that is what our <a href="/services/paid-media/">paid media</a> and <a href="/services/growth-strategy-measurement/">measurement</a> work is for.</p>`
  },
  {
    slug: "geo-holdout-test-marketing",
    section: "Tracking & Attribution",
    readTime: "11 min read",
    date: "17 Nov 2026",
    h1: `How to run a geo holdout test without a data team`,
    standfirst: `Attribution tells you which touchpoint got the credit. It cannot tell you what would have happened if you had not spent the money. A geo holdout is the most practical way for a small team to estimate that &mdash; and Google documents a path through the Google Ads interface that needs no code at all. The hard part isn't the arithmetic; it's designing a test whose answer you can trust.`,
    bylineImg: ``,
    bylineWho: `Sarvesh Pandey &middot; Co-Founder | Growth &amp; Strategy`,
    meta: {
      "title": "Geo Holdout Testing: Measure Incremental Marketing Lift | Tilth",
      "description": "A practical guide to running a geo holdout test without a data team - choosing regions, validating the pre-period, avoiding the budget and learning-period traps, reading the result, and knowing when it isn't trustworthy.",
      "canonical": "https://wearetilth.com/insights/geo-holdout-test-marketing/",
      "robots": "index, follow",
      "ogTitle": "How to run a geo holdout test without a data team",
      "ogDescription": "Choosing regions, validating the pre-period, avoiding the execution traps, reading the result - and knowing when the answer isn't trustworthy.",
      "ogType": "article",
      "ogImage": "https://wearetilth.com/assets/insight-cards/geo-holdout-test-marketing.webp",
      "ogLocale": null,
      "twTitle": "How to run a geo holdout test without a data team",
      "twDescription": "A practical way to estimate incremental lift in a spreadsheet - and when not to trust it.",
      "twImage": "https://wearetilth.com/assets/insight-cards/geo-holdout-test-marketing.webp"
},
    schema: [
      {
            "@context": "https://schema.org",
            "@graph": [
                  {
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                              {
                                    "@type": "ListItem",
                                    "position": 1,
                                    "name": "Home",
                                    "item": "https://wearetilth.com/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 2,
                                    "name": "Insights",
                                    "item": "https://wearetilth.com/insights/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 3,
                                    "name": "How to run a geo holdout test without a data team",
                                    "item": "https://wearetilth.com/insights/geo-holdout-test-marketing/"
                              }
                        ]
                  },
                  {
                        "@type": "BlogPosting",
                        "headline": "How to run a geo holdout test without a data team",
                        "description": "A practical guide to running a geo holdout test without a data team - choosing regions, validating the pre-period, avoiding the budget and learning-period traps, reading the result, and knowing when it is not trustworthy.",
                        "image": "https://wearetilth.com/assets/insight-cards/geo-holdout-test-marketing.webp",
                        "datePublished": "2026-11-17",
                        "dateModified": "2026-11-17",
                        "inLanguage": "en-IN",
                        "url": "https://wearetilth.com/insights/geo-holdout-test-marketing/",
                        "mainEntityOfPage": "https://wearetilth.com/insights/geo-holdout-test-marketing/",
                        "articleSection": "Tracking & Attribution",
                        "keywords": [
                              "geo holdout test",
                              "geo lift test",
                              "marketing incrementality test",
                              "incrementality testing paid media",
                              "geo experiment marketing",
                              "measure incremental ad lift"
                        ],
                        "wordCount": 3980,
                        "author": {
                              "@type": "Person",
                              "name": "Sarvesh Pandey",
                              "jobTitle": "Co-Founder | Growth & Strategy"
                        },
                        "publisher": {
                              "@type": "Organization",
                              "name": "Tilth",
                              "url": "https://wearetilth.com/",
                              "logo": {
                                    "@type": "ImageObject",
                                    "url": "https://wearetilth.com/assets/brand/logo-carbon.png"
                              }
                        }
                  },
                  {
                        "@type": "FAQPage",
                        "mainEntity": [
                              {
                                    "@type": "Question",
                                    "name": "What is a geo holdout test?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "A controlled comparison where you keep advertising in one set of regions and withhold or materially change it in a matched set, then compare how a business outcome moves in each. Because the held-out regions carry on experiencing everything else about your business, the difference between the two groups is a far better estimate of what the advertising actually added than any platform report can give you."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "How is a geo holdout different from attribution?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "They answer different questions. Attribution asks which touchpoint should get credit for a sale that already happened, and splits that credit according to a rule you chose. A geo holdout asks what would have happened if you had not spent the money at all. Attribution can tell you a channel was involved; only a comparison against an unexposed group can support a claim that the channel caused anything."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "How long should a geo holdout test run?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "There is no single correct number, and the honest guidance is a range rather than a figure. Google's own Meridian GeoX documentation describes an active test period of roughly 3 to 10 weeks, sitting inside a total programme of about 7 to 14 weeks once design, campaign warm-up, cool-down and analysis are included. Where your test falls in that range depends on your conversion volume, sales cycle, weekly seasonality and how large an effect you are looking for. Decide the duration before you start and write it down, so you are not tempted to stop early on a good week."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "How do I choose control regions?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "By pre-period behaviour, not intuition or convenience. Pull several months of history and look for regions whose outcomes move together over time, not merely regions with similar averages. Two markets can average the same revenue while one grows steadily and the other is flat, and that difference alone will masquerade as lift. Google's implementation guidance asks for pre-test data covering at least three times the duration of the test period, and using several regions on each side rather than one versus one reduces the chance that a single local event decides your result."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "What metric should a geo holdout measure?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "A business outcome from your own systems: net revenue, net orders, new customers, qualified pipeline or contribution, depending on your model. Not impressions, clicks or platform-attributed conversions. Google's own Google Ads API guidance for geo experiments is explicit on this point, describing the use of attributed data as strongly discouraged because attribution logic biases the causal measurement, and directing advertisers to raw, unfiltered and unattributed conversion or revenue data from an internal CRM, point of sale or sales database instead."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "What if the test shows no lift?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Do not immediately switch the channel off. A flat result has several possible explanations and only one of them is that the spend did nothing. The effect may be real but too small for your test to detect, the test may have been underpowered, spillover may have contaminated the control group, budget may have shifted between groups and inflated the baseline, something unrelated may have changed in one group, or the measurement may have failed. Check the design before you act on the conclusion, because an underpowered test and a channel that genuinely does nothing look identical in a spreadsheet."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Can a small business run a geo holdout?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Sometimes, and the honest answer depends on volume rather than ambition. You need spend that can be controlled by geography, enough regions to form reasonable groups, outcomes you can measure geographically, and enough conversions that normal week-to-week noise does not swamp the effect you are looking for. A business where nearly all revenue comes from one city, or where weekly revenue naturally swings far more than the lift you expect, cannot read the result and is better served by other evidence."
                                    }
                              }
                        ]
                  }
            ]
      }
],
    faqHeading: `Geo holdout testing &mdash; FAQs`,
    faq: [
      { q: `What is a geo holdout test?`,
        a: `<p>A controlled comparison: you keep advertising in one set of regions and withhold or materially change it in a matched set, then compare how a business outcome moves in each. Because the held-out regions carry on experiencing everything else about your business, the difference between the groups is a far better estimate of what the advertising added than any platform report can give you.</p>` },
      { q: `How is a geo holdout different from attribution?`,
        a: `<p>Different questions. <a href="/insights/marketing-attribution-explained-simply/">Attribution</a> asks which touchpoint should get credit for a sale that already happened, splitting it by a rule you chose. A geo holdout asks what would have happened if you hadn't spent the money. Attribution can tell you a channel was involved; only a comparison against an unexposed group can support a claim that it caused anything.</p>` },
      { q: `How long should a geo holdout test run?`,
        a: `<p>There's no single correct number, and the honest answer is a range. Google's Meridian GeoX documentation describes an active test period of roughly <strong>3 to 10 weeks</strong>, inside a total programme of about <strong>7 to 14 weeks</strong> once design, campaign warm-up, cool-down and analysis are counted. Where you fall in that range depends on your conversion volume, sales cycle, seasonality and the size of effect you're chasing. Decide it before you start and write it down, so you're not tempted to stop early on a good week.</p>` },
      { q: `How do I choose control regions?`,
        a: `<p>By pre-period behaviour, not intuition. Pull several months of history and look for regions whose outcomes <em>move together over time</em> &mdash; not just regions with similar averages. Two markets can average the same revenue while one grows steadily and the other is flat, and that difference alone will masquerade as lift. Google's implementation guidance asks for pre-test data covering at least <strong>three times</strong> the test duration. Use several regions per side where you can, so one local event can't decide the result.</p>` },
      { q: `What metric should a geo holdout measure?`,
        a: `<p>A business outcome from your own systems &mdash; net revenue, net orders, new customers, qualified pipeline or contribution. Not impressions, clicks or platform-attributed conversions. Google's own API guidance for geo experiments calls using attributed data <strong>"strongly discouraged"</strong>, because attribution logic biases the causal measurement, and directs advertisers to raw, unfiltered, unattributed data from an internal CRM, point of sale or sales database instead.</p>` },
      { q: `What if the test shows no lift?`,
        a: `<p>Don't immediately switch the channel off. A flat result has several explanations and only one is "the spend did nothing": the effect may be real but too small to detect, the test underpowered, the control contaminated by spillover, budget may have shifted and inflated the baseline, something unrelated changed in one group, or measurement failed. Check the design before acting &mdash; an underpowered test and a channel that genuinely does nothing look identical in a spreadsheet.</p>` },
      { q: `Can a small business run a geo holdout?`,
        a: `<p>Sometimes &mdash; it depends on volume, not ambition. You need spend controllable by geography, enough regions to form groups, outcomes measurable geographically, and enough conversions that normal week-to-week noise doesn't swamp the effect you're looking for. A business where nearly all revenue comes from one city, or where weekly revenue swings far more than the lift you expect, can't read the result.</p>` },
    ],
    bio: { img: ``, html: `<strong>Sarvesh Pandey</strong> is Co-Founder | Growth &amp; Strategy at <a href="/">Tilth</a>. He writes about acquisition, growth strategy and marketing measurement.` },
    cta: { heading: `Want to know what your spend is actually adding?`, body: `A Foundation Audit checks whether your measurement can support an incrementality test at all &mdash; and designs one around the decision you're actually trying to make. No pitch attached.`,
      href: "/contact/", label: `Discuss your growth project` },
    bodyHtml: `<p>Every reporting conversation eventually arrives at the same uncomfortable question. The platform says it drove 400 sales. Your accounts say revenue is flat. Who's right?</p>
    <p>Usually both, in a sense &mdash; and <a href="/insights/marketing-attribution-explained-simply/">attribution can't settle it</a>, because attribution only ever divides up sales that already happened. The question underneath is different: <strong>what would have happened if we hadn't spent this money?</strong> A geo holdout is the most practical way a small team can estimate that.</p>
    <p>And it is more accessible than most people assume. <a href="https://support.google.com/google-ads/answer/18073432">Google documents geographic experimentation directly in the Google Ads Help Center</a>, and of its three implementation paths the manual one through the Google Ads interface is described as best for straightforward single-campaign setups, requiring <strong>"no coding skills"</strong>. You don't need R, a causal-inference library or a data scientist. What you need is a spreadsheet and the discipline to design the test before you run it.</p>

    <h2>What a geo holdout actually is</h2>
    <p>You run the tested media one way in one set of regions &mdash; the <strong>treatment</strong> group &mdash; and differently in a matched set, the <strong>control</strong> group. Everything else about your business continues in both. Then you compare how your chosen outcome moves in each group over the same period.</p>
    <p>The logic is simple: the control regions tell you roughly what the treatment regions would have done without the change. That counterfactual is the thing attribution can never supply, because a platform only sees the conversions it was present for.</p>
    <p>Note what this is and isn't. A well-designed geo holdout gives you <em>stronger evidence</em> and a <em>decision-useful estimate</em>. It is not proof, because real regions are never identical and real businesses never hold everything else still. The craft is in reducing the ways it can mislead you.</p>

    <h2>Three shapes a geo test can take</h2>
    <p>Worth knowing the standard vocabulary, because it maps onto three genuinely different questions. Google's geo experimentation guidance names them:</p>
    <ul>
      <li><strong>Holdback</strong> &mdash; launch something new in treatment regions while withholding it from control. Answers: <em>is this new channel or strategy worth adding?</em></li>
      <li><strong>Go-dark</strong> &mdash; switch off existing spend in treatment regions. Answers: <em>is the money we already spend doing anything?</em> This is the uncomfortable one, and usually the most valuable.</li>
      <li><strong>Heavy-up</strong> &mdash; increase budget in treatment regions. Answers: <em>if we scale this, does the extra money stay profitable?</em></li>
    </ul>
    <p>Pick the one that matches your actual decision. A go-dark test on branded search and a heavy-up test on Performance Max are not interchangeable evidence, and teams routinely run one while needing the answer from the other.</p>

    <h2>When it works, and when it can't</h2>
    <div data-tbl><table data-stack class="price-table">
      <thead>
        <tr><th>Reasonable fit when</th><th>Poor fit when</th></tr>
      </thead>
      <tbody>
        <tr><td data-th="Reasonable fit when">Spend can genuinely be controlled by geography</td><td data-th="Poor fit when">Delivery can't be reliably restricted by region</td></tr>
        <tr><td data-th="Reasonable fit when">Enough regions exist to form groups</td><td data-th="Poor fit when">Two wildly different markets are all you have</td></tr>
        <tr><td data-th="Reasonable fit when">Outcomes are measurable geographically</td><td data-th="Poor fit when">Nearly all revenue comes from one city</td></tr>
        <tr><td data-th="Reasonable fit when">Regional demand is broadly comparable</td><td data-th="Poor fit when">Pricing, stock or store coverage differ by region</td></tr>
        <tr><td data-th="Reasonable fit when">You can tolerate changing spend somewhere</td><td data-th="Poor fit when">People routinely convert in a different region than they saw the ad</td></tr>
        <tr><td data-th="Reasonable fit when">The expected effect is large enough to see</td><td data-th="Poor fit when">National TV, PR or creator content spills everywhere</td></tr>
      </tbody>
    </table><p class="price-note">A test that fails several of the right-hand conditions won't produce a wrong answer so much as an unreadable one.</p></div>

    <h2>Start with the decision, not the design</h2>
    <p>Before anything else, write down the decision the result will change. "Should we keep spending &#8377;X a month on this channel?" is a decision. "We want to understand incrementality" is not, and a test built on it will produce a number nobody acts on.</p>
    <p>Then write down roughly how big an effect would change your mind. This sounds pedantic and it's the single most useful thing you'll do, because it tells you immediately whether the test is worth running at all &mdash; see the detection section below.</p>

    <h2>Choosing regions: match on behaviour, not intuition</h2>
    <p>The instinct is to pick two big cities and call one control. Resist it. Large regions can behave completely differently &mdash; different demand curves, different competitive intensity, different growth trajectories &mdash; and a single mismatched pair can manufacture a result out of nothing.</p>
    <p>Instead, pull several months of history per region and match on how the outcome <strong>behaves over time</strong>: revenue or conversions, traffic, customer base size, historical growth rate, seasonality pattern, and the channel mix reaching that region.</p>
    <p>Prefer multiple regions on each side. Six pairs is far more robust than one pair, because a single local event &mdash; a festival, a competitor's push, a delivery outage &mdash; gets diluted rather than deciding the whole experiment.</p>
    <p>One practical note on geographic units: in Google Ads, geo targeting for these tests works at city or postcode level outside the US and at DMA level inside it. Switching a campaign from country targeting to city or postcode targeting will itself reduce reach, because granular location can't be determined for every user. Expect that, and don't read it as an effect of your test.</p>

    <h2>The pre-period check, which most teams skip</h2>
    <p>This is the step that separates a test you can trust from one you can't. Before launching, plot your candidate treatment and control groups side by side over several months of history and ask:</p>
    <ul>
      <li>Do they <strong>move together</strong> &mdash; rising and falling in the same weeks?</li>
      <li>Are their levels reasonably comparable, or at least stably proportional?</li>
      <li>Do both react similarly to weekends, paydays and promotions?</li>
      <li>Is one structurally growing faster than the other?</li>
    </ul>
    <p>On how much history: Google's implementation guidance asks that pre-test data cover <strong>at least three times the duration of the test period</strong>. A six-week test therefore wants around eighteen weeks of clean prior data. That requirement alone disqualifies a lot of hastily planned tests, and it's better to discover that now than afterwards.</p>
    <p><strong>Matching on average alone is not enough.</strong> Two groups can have identical average weekly revenue while one is on a steady upward trend and the other is flat. Run that as an experiment and you'll "detect" a lift that is simply the trend you failed to notice. If the two lines don't track each other before the test, they won't tell you anything during it &mdash; go back and re-pick.</p>

    <h2>Choosing the outcome &mdash; and the trap that invalidates everything</h2>
    <p>The outcome must be a <strong>business metric from your own systems</strong>. For D2C that's usually net orders, net revenue, new customers or contribution. For lead generation or SaaS it's more likely qualified opportunities or pipeline, which also means waiting long enough for them to mature.</p>
    <p>Impressions, clicks and platform-reported conversions are delivery diagnostics. They are not the experiment's outcome.</p>
    <p>That last one deserves emphasis, because it's the most common fatal design error. <strong>If you use a platform's own attributed conversions as the success metric for a test of whether that platform is incremental, the test is circular.</strong> The control group has reduced or no exposure, so the platform has little to attribute there &mdash; it will report a healthy number in treatment and far less in control, and you'll have proved only that the platform reports conversions where it ran ads.</p>
    <p>This isn't a contrarian opinion; it's Google's own instruction. <a href="https://developers.google.com/google-ads/api/docs/experiments/pull-geo-data">Its API guidance for geo experiments</a> calls the use of attributed data <strong>"strongly discouraged"</strong>, on the explicit grounds that attribution logic biases the causal measurement, and directs advertisers to pull cost data from the platform while taking conversion or revenue figures as raw, unfiltered and unattributed data from an internal CRM, point of sale or sales database. For cross-platform tests the same guidance asks that measurement come from an independent, unattributed first-party source.</p>
    <p>So: spend from the platform, outcomes from your own books.</p>

    <h2>How long to run it</h2>
    <p>There is no universal duration, and anyone offering you a single number hasn't looked at your business. The published guidance is a range. Google's Meridian GeoX documentation describes an <strong>active test period of roughly 3 to 10 weeks</strong>, inside a total programme of about <strong>7 to 14 weeks</strong> &mdash; up to two weeks of design and planning, the live test itself with the first weeks possibly absorbed by campaign warm-up, then two or more weeks of cool-down and analysis.</p>
    <p>Two things follow from that. First, where you sit in the range is determined by your conversion volume, sales cycle, weekly seasonality, the size of effect you're looking for and how noisy your data is. Second, the real commitment is considerably longer than the test window people usually quote &mdash; which is worth knowing before you promise someone an answer by month end.</p>
    <p>The cool-down matters more than it sounds. If revenue arrives well after the first click, an effect created during the test lands after it, and cutting the measurement window at the test's end systematically understates the result. During cool-down, both groups return to business as usual.</p>
    <p>Decide the duration before you start and write it down. Tests that end when the result looks good aren't tests.</p>

    <h2>Can you even detect it?</h2>
    <p>Here's the arithmetic that stops most small geo tests before they start, and it needs no statistics.</p>
    <p>If your weekly revenue naturally swings &plusmn;20% week to week, and the campaign you're testing plausibly moves revenue by 3%, the effect is far smaller than the noise. You will not see it. The test will return no detectable difference and you'll conclude the channel does nothing &mdash; which may be completely wrong.</p>
    <p>Four things improve readability: <strong>more regions, more observations per region, a larger true effect, and a longer run</strong>. If none of those is available to you, the honest conclusion is that this test can't answer your question, and running it anyway just produces a confident-looking number with nothing behind it.</p>

    <h2>Execution traps that quietly ruin the result</h2>
    <p>This is where most self-run geo tests actually fail &mdash; not in the design, but in the mechanics. The platform documentation is unusually candid about these.</p>
    <ul>
      <li><strong>Budget reallocation inflating your baseline.</strong> The big one. If a budget-constrained campaign has its test regions removed, the system doesn't simply spend less &mdash; it redistributes the unspent money into the remaining control regions, lifting the control group's performance and shrinking the gap you're trying to measure. Google's guidance is to reduce the daily budget to match the control regions' historical run rate, and to use individual campaign budgets rather than shared or portfolio ones.</li>
      <li><strong>Shared budgets across groups.</strong> For the same reason, never let treatment and control draw on a shared budget or a single portfolio bid strategy. Keep any sharing strictly inside one group.</li>
      <li><strong>Adaptation periods counted as results.</strong> Duplicating a campaign creates one, because the copy has no history. Heavy-up tests carry a typical 4&ndash;5 day, campaign-dependent learning period that should sit inside the test window, and Google's GeoX guidance treats a budget shift above 20% as requiring another learning period &mdash; so build that adaptation time into the design rather than measuring through it. One distinction worth keeping straight: that guidance is about measurement stability, not about Google's formal <em>Learning</em> bid-strategy status. Smart Bidding's own documentation says updates to budgets, targets and targeting settings take effect in the next auction and never trigger that status, while the system carries on adapting in the background. So don't wait for a label in the interface to tell you the early data is unrepresentative &mdash; exclude the warm-up window because the design says to, not because the UI flagged it.</li>
      <li><strong>Bid modifiers that do nothing.</strong> Location bid adjustments are ignored by Smart Bidding and cross-network formats, so a heavy-up built on bid modifiers alone will silently fail to change anything on those campaigns. Duplicate the campaign instead.</li>
      <li><strong>Parallel measurement.</strong> Google's best-practice guidance advises against running user-level lift studies &mdash; Brand Lift, Search Lift, Conversion Lift &mdash; on campaigns inside a geo study. Two experiments on one set of campaigns give you two unreliable answers.</li>
      <li><strong>Excluded regions losing their budget.</strong> Regions you leave out of the test don't automatically keep receiving normal spend when you duplicate campaigns. Usually a small fraction, but check it, and run a business-as-usual campaign for them if it matters commercially.</li>
      <li><strong>Regional launches mid-test.</strong> If a major launch or promotion hits one region during the test, the documented advice is to exclude that region from the analysis. Which you can only do if you noticed.</li>
    </ul>
    <p>More generally: limit changes during the test. The ideal is none.</p>

    <h2>Spillover, the quiet killer</h2>
    <p>Geo tests assume your control regions genuinely experience the intended treatment. Often they don't: people commute across regional boundaries, delivery addresses differ from where someone lives and browses, national creator content and PR reach everyone, search demand is shared, physical store catchments overlap, and connected-TV or broadcast markets rarely respect administrative borders.</p>
    <p>There is one concrete control worth knowing. Google Ads distinguishes between targeting people <em>present in</em> a location and people merely <em>interested in</em> it; its geo experiment setup instructions specify selecting <strong>Presence</strong> at every step, explicitly "to prevent location leakage". If you take one implementation detail from this article, take that one &mdash; the default behaviour will otherwise serve your ads to people outside your test regions.</p>
    <p>Leakage pulls your two groups closer together, which <em>shrinks</em> the measured difference &mdash; so spillover biases you toward concluding "no lift" rather than toward a false positive. Choose geographic units that match how your customers actually behave, not the ones that happen to be convenient in the campaign settings.</p>
    <p>The platforms acknowledge the hazard directly. Meta's guidance on its own Brand Lift tests warns against running other campaigns for the same brand during a test, because people in the holdout group may see your ad from another campaign, which would "contaminate the results". The same hazard applies to a holdout you build yourself, and you have fewer tools to detect it.</p>

    <h2>Reading the result</h2>
    <p>Don't subtract control revenue from treatment revenue. The groups were never identical, so the gap between them was there before you started. What you compare is the <strong>change from each group's own baseline</strong>.</p>
    <div data-tbl><table data-stack class="price-table">
      <thead>
        <tr><th></th><th>Pre-period</th><th>Test period</th><th>Change</th></tr>
      </thead>
      <tbody>
        <tr><td data-th="">Treatment (ads running)</td><td data-th="Pre-period">&#8377;10,00,000 / week</td><td data-th="Test period">&#8377;12,00,000 / week</td><td data-th="Change"><strong>+20%</strong></td></tr>
        <tr><td data-th="">Control (ads withheld)</td><td data-th="Pre-period">&#8377;8,00,000 / week</td><td data-th="Test period">&#8377;8,80,000 / week</td><td data-th="Change"><strong>+10%</strong></td></tr>
      </tbody>
    </table><p class="price-note">Illustrative arithmetic, not a benchmark. The difference in growth &mdash; about 10 percentage points &mdash; is the estimated incremental effect.</p></div>
    <p>Both groups grew, which is the point: something seasonal lifted the whole business, and subtracting raw revenue would have credited that to the ads. Control grew 10% without the spend, treatment grew 20% with it, so roughly <strong>10 percentage points of growth</strong> is attributable to the campaign &mdash; about &#8377;1,00,000 a week against a &#8377;10,00,000 baseline.</p>
    <p>That comparison-of-changes is the whole method. Statisticians call it difference-in-differences and can attach confidence intervals to it; you can run it in a spreadsheet, as long as you remember the result is an estimate whose credibility rests entirely on how comparable your groups were and how cleanly you executed.</p>

    <h2>From incremental revenue to incremental return</h2>
    <p>Once you have an incremental revenue figure, the useful ratio is:</p>
    <blockquote>Incremental ROAS = incremental revenue &divide; the spend being tested</blockquote>
    <p>In the example above, &#8377;1,00,000 a week of incremental revenue against, say, &#8377;40,000 a week of tested spend gives an incremental ROAS of 2.5x &mdash; a very different number from whatever the platform was reporting, and the one that should drive the decision. Google uses the same term, iROAS, in its own lift reporting.</p>
    <p>Two cautions. <strong>Never mix platform ROAS and incremental ROAS</strong> in the same conversation; they measure different things and the comparison is meaningless. And revenue is not profit: if you carry material variable costs, run the same calculation on contribution instead, which is the <a href="/insights/break-even-roas/">break-even logic</a> applied to an incremental figure rather than a reported one.</p>

    <h2>When the holdout performs just as well</h2>
    <p>Sooner or later a test comes back flat, or the control group does slightly better. Before concluding the channel is worthless, work through the alternatives:</p>
    <ul>
      <li><strong>The spend wasn't incremental</strong> &mdash; it was capturing demand that was arriving anyway. This is the real finding when it's true, and it's common in branded search and heavy retargeting.</li>
      <li><strong>The effect is real but smaller than you can detect</strong> &mdash; revisit the noise arithmetic above.</li>
      <li><strong>The test was underpowered</strong> &mdash; too few regions, too short, too few conversions.</li>
      <li><strong>Budget shifted into the control group</strong> and inflated its baseline.</li>
      <li><strong>Spillover contaminated the control</strong>, or Presence targeting was never set.</li>
      <li><strong>A learning period</strong> sat inside the measured window.</li>
      <li><strong>Something else changed</strong> in one group &mdash; check your log.</li>
      <li><strong>Measurement failed</strong> &mdash; regional data wasn't capturing what you assumed.</li>
    </ul>
    <p>Only the first justifies cutting the channel. "No detected lift" and "no effect" are not the same statement, and treating them as the same is how teams switch off channels that were working.</p>

    <h2>What the platforms offer, where available</h2>
    <p>Two distinct things exist, and the difference matters.</p>
    <p>The first is <strong>geo experimentation you run yourself</strong> by modifying campaigns &mdash; documented by Google for holdback, go-dark and heavy-up studies, available through the Google Ads interface, Google Ads Editor or the API, with no eligibility gate beyond being able to target the relevant geographies. This is the method described in this article. It can extend across publishers, but only where each platform can target compatible geographic units cleanly. Google's own Meridian guidance recommends verifying that your chosen geo units are actually targetable on each ads platform, and notes that some platforms can't target at very granular levels such as postal codes. Check that before you design the split &mdash; a city-level test isn't a cross-platform test if one publisher can only buy a broader region.</p>
    <p>The second is <strong>managed lift measurement</strong>, which is gated. Google's Conversion Lift based on geography, which handles the split and the statistics for you, is a beta; its documentation states plainly that it isn't available for all accounts and that you should contact your Google account representative, and only holdback and go-dark studies are supported in it. Meta also supports lift-study capabilities, including Brand Lift, which randomly divides a sample into test and holdout groups and measures survey-based brand outcomes rather than geography-based sales. Availability and setup vary by ad account, so check what yours actually supports rather than assuming.</p>
    <p>So treat managed lift products as complements where you have access to them, not as prerequisites. The self-run geo holdout remains the method you can start this quarter without anyone's permission.</p>

    <h2>The checklist</h2>
    <ol>
      <li>Write down the single decision the result will change, and pick holdback, go-dark or heavy-up to match it.</li>
      <li>Choose a business outcome from your own systems &mdash; never platform-attributed conversions.</li>
      <li>Identify regions where spend can actually be controlled and outcomes measured.</li>
      <li>Check you have pre-period history of at least three times your planned test length.</li>
      <li>Match groups on how they move over time, not on averages, with several regions per side.</li>
      <li>Set Presence targeting, individual campaign budgets, and control-matched budget levels.</li>
      <li>Freeze everything else you can; log everything you can't.</li>
      <li>Set the duration in advance, and plan for warm-up and cool-down outside the measured window.</li>
      <li>Compare change-from-baseline, not raw levels, and document confounders alongside the number.</li>
    </ol>

    <h2>Mistakes that invalidate the result</h2>
    <ul>
      <li><strong>Picking regions by intuition</strong> instead of pre-period behaviour.</li>
      <li><strong>Using platform attribution as the outcome</strong> &mdash; circular by construction.</li>
      <li><strong>Leaving budgets shared</strong> between treatment and control.</li>
      <li><strong>Launching a promotion mid-test</strong>, or changing the offer in one group.</li>
      <li><strong>Measuring through a learning period</strong>.</li>
      <li><strong>Stopping early</strong> after one good week.</li>
      <li><strong>Reading "no detected lift" as "no effect"</strong>.</li>
      <li><strong>Ignoring spillover</strong>, or leaving location targeting on its default.</li>
      <li><strong>Comparing absolute revenue</strong> rather than relative change.</li>
      <li><strong>Changing several channels at once</strong>, so no single result is interpretable.</li>
    </ul>

    <h2>When to bring in heavier machinery</h2>
    <p>A spreadsheet-level holdout is genuinely useful for directional learning at modest scale. Escalate beyond it when the budget at stake is large, the expected lift is small relative to noise, your regions are stubbornly heterogeneous, several channels overlap in ways a simple two-group split can't separate, or a decision worth crores depends on the answer. At that point you want confidence intervals, synthetic control methods and someone who does this properly &mdash; and the open-source tooling that exists for it is the next level, not a prerequisite for starting.</p>
    <p>Until then: the simple version, designed carefully and executed cleanly, will tell you more about what your spend is adding than any dashboard will. If you'd like a read on whether your measurement can support a test like this at all, that's <a href="/services/growth-strategy-measurement/">measurement work</a> &mdash; and the same discipline sits behind how we run <a href="/services/performance-marketing/">performance marketing</a>. If you're not there yet, the <a href="/insights/audit-your-ad-spend/">five-minute ad spend self-audit</a> is a reasonable place to start.</p>`
  },
  {
    slug: "fintech-marketing-compliance-india",
    section: "Strategy",
    readTime: "9 min read",
    date: "12 Nov 2026",
    h1: `Marketing for fintech in India: how compliance changes the growth playbook`,
    standfirst: `Most fintech growth teams treat compliance as a review step at the end of the process. That's the single most expensive structural mistake available to them. Compliance decides what you can promise, what evidence you need, who may say it and how fast creative ships — which makes it part of the operating system, not a gate at the end of it.`,
    bylineImg: ``,
    bylineWho: `Sarvesh Pandey &middot; Co-Founder | Growth &amp; Strategy`,
    meta: {
      "title": "Marketing for Fintech in India: How Compliance Changes the Playbook | Tilth",
      "description": "How regulation reshapes fintech growth marketing in India — claims libraries, approval workflow, disclosures, consent, influencers, funnel quality and fraud. An operations guide, not legal advice.",
      "canonical": "https://wearetilth.com/insights/fintech-marketing-compliance-india/",
      "robots": "index, follow",
      "ogTitle": "Marketing for fintech in India: how compliance changes the growth playbook",
      "ogDescription": "Why compliance belongs at the start of the marketing system rather than the end — claims, approvals, disclosures, consent, influencers and funnel quality.",
      "ogType": "article",
      "ogImage": "https://wearetilth.com/assets/insight-cards/fintech-marketing-compliance-india.webp",
      "ogLocale": null,
      "twTitle": "Marketing for fintech in India: how compliance changes the playbook",
      "twDescription": "Compliance isn't a final review step — it's part of the marketing operating system.",
      "twImage": "https://wearetilth.com/assets/insight-cards/fintech-marketing-compliance-india.webp"
},
    schema: [
      {
            "@context": "https://schema.org",
            "@graph": [
                  {
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                              {
                                    "@type": "ListItem",
                                    "position": 1,
                                    "name": "Home",
                                    "item": "https://wearetilth.com/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 2,
                                    "name": "Insights",
                                    "item": "https://wearetilth.com/insights/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 3,
                                    "name": "Marketing for fintech in India: how compliance changes the growth playbook",
                                    "item": "https://wearetilth.com/insights/fintech-marketing-compliance-india/"
                              }
                        ]
                  },
                  {
                        "@type": "BlogPosting",
                        "headline": "Marketing for fintech in India: how compliance changes the growth playbook",
                        "description": "How regulation reshapes fintech growth marketing in India - claims libraries, approval workflow, disclosures, consent, influencers, funnel quality and fraud. An operations guide, not legal advice.",
                        "image": "https://wearetilth.com/assets/insight-cards/fintech-marketing-compliance-india.webp",
                        "datePublished": "2026-11-12",
                        "dateModified": "2026-11-12",
                        "inLanguage": "en-IN",
                        "url": "https://wearetilth.com/insights/fintech-marketing-compliance-india/",
                        "mainEntityOfPage": "https://wearetilth.com/insights/fintech-marketing-compliance-india/",
                        "articleSection": "Strategy",
                        "keywords": [
                              "fintech marketing India",
                              "fintech growth marketing",
                              "financial services marketing India",
                              "fintech performance marketing",
                              "compliance marketing fintech"
                        ],
                        "wordCount": 3190,
                        "author": {
                              "@type": "Person",
                              "name": "Sarvesh Pandey",
                              "jobTitle": "Co-Founder | Growth & Strategy"
                        },
                        "publisher": {
                              "@type": "Organization",
                              "name": "Tilth",
                              "url": "https://wearetilth.com/",
                              "logo": {
                                    "@type": "ImageObject",
                                    "url": "https://wearetilth.com/assets/brand/logo-carbon.png"
                              }
                        }
                  },
                  {
                        "@type": "FAQPage",
                        "mainEntity": [
                              {
                                    "@type": "Question",
                                    "name": "Why is fintech marketing different from other industries?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Because the constraint sits before the creative rather than after it. In most industries you decide what to say and then check it. In fintech, what you may promise, what evidence supports it, what must be disclosed alongside it and who is permitted to say it are all determined before a brief is written. Teams that design campaigns first and consult compliance last end up rewriting rather than shipping, which makes them slower, not faster."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Does every fintech have to follow RBI rules?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "No. Fintech is not a regulatory category. What applies depends on the actual regulated activity, the entity type, the licence held and the distribution model. A payments business, a lending business, a broking platform, an insurance distributor and a B2B infrastructure provider can face entirely different rulebooks and different regulators, and some technology providers are not directly regulated at all while still carrying contractual obligations to the regulated partner whose product they market. Establish which rules apply to your specific activity with your compliance or legal team before building a campaign on an assumption."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "What claims can a fintech ad make?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "There is no universal list of permitted or banned words, and any article offering one should be treated with suspicion. The workable approach is a claims library: every approved claim recorded with the evidence behind it, the product version it applies to, the disclosure that must accompany it, the channels where it may run, the named person who approved it and a review date. That turns a judgement call made under deadline pressure into a reusable asset."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Can fintech companies use influencers in India?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Many do, but the compliance question is sharper than in other categories and the answer depends on what the creator is actually doing. Generic brand promotion, product explanation and specific financial advice or recommendation are not the same activity, and they may attract different requirements depending on the product and the regulator involved. Decide before signing which of those the content is, who approves the script, what disclosure appears, and whether the creator can be permitted to say something the brand itself could not. Confirm the specific requirements with your compliance team rather than relying on what competitors appear to be doing."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "What should fintech performance marketing optimise for?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "The deepest event in the funnel that is still valid, attributable and frequent enough to learn from. Fintech funnels usually have several stages after the lead, and optimising to the cheapest early event reliably produces volume that never becomes a customer - unverified signups, incentive hunters and in some cases outright fraud. Move the optimisation event down the funnel as volume allows, and judge channels on customers who completed onboarding and transacted rather than on cost per lead."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "How should fintech marketing teams work with compliance?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "By moving the conversation earlier and making it reusable. Agree an approved claim architecture and disclosure modules up front, build creative templates around them, name the approvers, agree a turnaround time, and keep version control and an audit trail. Compliance review does not disappear, but it stops being a surprise at the end of every cycle, which is what actually slows teams down."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Is this article legal advice?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "No. It is a marketing operations guide written for growth teams. It describes how regulatory constraints change marketing workflow, and where it refers to specific regulatory material it names the instrument, its scope and its effective date so you can check it yourself. It is not a statement of what any particular rule requires of your business. Applicability depends on your entity, licence, product and distribution model, and only your compliance or legal advisers can confirm it."
                                    }
                              }
                        ]
                  }
            ]
      }
],
    faqHeading: `Fintech marketing and compliance — FAQs`,
    faq: [
      { q: `Why is fintech marketing different from other industries?`,
        a: `<p>Because the constraint sits <em>before</em> the creative rather than after it. In most industries you decide what to say and then check it. In fintech, what you may promise, what evidence supports it, what must be disclosed alongside it and who may say it are all settled before a brief is written. Teams that design campaigns first and consult compliance last end up rewriting rather than shipping — slower, not faster.</p>` },
      { q: `Does every fintech have to follow RBI rules?`,
        a: `<p>No. Fintech isn't a regulatory category. What applies depends on the actual regulated activity, entity type, licence and distribution model. A payments business, a lender, a broking platform, an insurance distributor and a B2B infrastructure provider can face different rulebooks and different regulators — and some technology providers aren't directly regulated at all, while still carrying contractual obligations to the regulated partner whose product they market. Establish which rules apply to <em>your</em> activity with your compliance or legal team.</p>` },
      { q: `What claims can a fintech ad make?`,
        a: `<p>There's no universal list of permitted or banned words, and any article offering one deserves suspicion. The workable approach is a <strong>claims library</strong>: every approved claim recorded with its evidence, the product version it applies to, the disclosure that must travel with it, the channels it may run on, the named approver and a review date. That turns a deadline-pressure judgement call into a reusable asset.</p>` },
      { q: `Can fintech companies use influencers in India?`,
        a: `<p>Many do, but the compliance question is sharper here and the answer depends on what the creator is actually doing. Generic brand promotion, product explanation, and specific financial advice or recommendation are different activities and may attract different requirements depending on the product and regulator. Decide before signing which one the content is, who approves the script, what disclosure appears, and whether the creator may say something the brand itself could not — and confirm with compliance rather than copying what competitors appear to do.</p>` },
      { q: `What should fintech performance marketing optimise for?`,
        a: `<p>The deepest funnel event that's still valid, attributable and frequent enough to learn from. Fintech funnels have several stages after the lead, and optimising to the cheapest early event reliably produces volume that never becomes a customer — unverified signups, incentive hunters, sometimes outright fraud. Move the event down the funnel as volume allows, and judge channels on customers who completed onboarding and transacted.</p>` },
      { q: `How should fintech marketing teams work with compliance?`,
        a: `<p>Move the conversation earlier and make it reusable. Agree an approved claim architecture and disclosure modules up front, build creative templates around them, name the approvers, agree a turnaround time, and keep version control and an audit trail. Review doesn't disappear — it stops being a surprise at the end of every cycle, which is the thing that actually slows teams down.</p>` },
      { q: `Is this article legal advice?`,
        a: `<p>No. It's a marketing operations guide for growth teams. Where it refers to specific regulatory material it names the instrument, its scope and its effective date so you can check it yourself — it isn't a statement of what any rule requires of your business. Applicability depends on your entity, licence, product and distribution model, and only your compliance or legal advisers can confirm it.</p>` },
    ],
    bio: { img: ``, html: `<strong>Sarvesh Pandey</strong> is Co-Founder | Growth &amp; Strategy at <a href="/">Tilth</a>. He writes about acquisition, growth strategy and marketing measurement.` },
    cta: { heading: `Growth constrained by approval cycles?`, body: `A Foundation Audit looks at how your claims, approvals, funnel definitions and measurement fit together — so compliance stops being the reason campaigns stall. No pitch attached.`,
      href: "/contact/", label: `Discuss your growth project` },
    bodyHtml: `<p>In most industries, marketing decides what to say and compliance checks it afterwards. In fintech that sequence is backwards, and it's the most expensive structural mistake a growth team can make. What you may promise, what evidence sits behind it, what has to be disclosed alongside it and who is permitted to say it are decided <em>before</em> the brief — which makes compliance part of the marketing operating system rather than a gate at the end of it.</p>

    <p><strong>A necessary note first:</strong> this is a marketing operations guide, not legal advice. Where it refers to specific regulatory material it names the instrument, who it covers and when it takes effect, so you can check it yourself. It is not a statement of what any rule requires of your business — only your compliance or legal advisers can tell you that.</p>

    <h2>"Fintech" is not a regulatory category</h2>
    <p>This is the single most important thing to get right, and the most commonly skipped. There is no rulebook for fintech. The applicable rules follow the <strong>activity, the entity, the licence and the distribution model</strong> — not the label. Two companies that both call themselves fintech can face entirely different regulators, or in one case barely any direct regulation at all while carrying heavy contractual obligations to a regulated partner.</p>
    <div data-tbl><table data-stack class="price-table">
      <thead>
        <tr><th>Business type</th><th>Questions marketing has to resolve before building a campaign</th></tr>
      </thead>
      <tbody>
        <tr><td data-th="Business type">Payments</td><td data-th="Questions marketing has to resolve before building a campaign">Who is the regulated entity in the flow? What can be claimed about speed, settlement and security?</td></tr>
        <tr><td data-th="Business type">Lending</td><td data-th="Questions marketing has to resolve before building a campaign">Who is the lender of record? What rate, fee and term disclosure must appear with any offer claim?</td></tr>
        <tr><td data-th="Business type">Broking / investing</td><td data-th="Questions marketing has to resolve before building a campaign">What may be said about returns or performance? What registration details must appear?</td></tr>
        <tr><td data-th="Business type">Wealth, advice, research</td><td data-th="Questions marketing has to resolve before building a campaign">Where is the line between education and a personalised recommendation?</td></tr>
        <tr><td data-th="Business type">Insurance distribution</td><td data-th="Questions marketing has to resolve before building a campaign">Who is the insurer, who is the distributor, and what must each be called?</td></tr>
        <tr><td data-th="Business type">Crypto / VDA</td><td data-th="Questions marketing has to resolve before building a campaign">What risk disclosure travels with every promotional asset?</td></tr>
        <tr><td data-th="Business type">B2B infrastructure</td><td data-th="Questions marketing has to resolve before building a campaign">What can be claimed on behalf of regulated clients, and what does your contract with them permit?</td></tr>
      </tbody>
    </table><p class="price-note">Prompts for a conversation with your compliance team, not a statement of applicable law. The answers differ by entity and licence.</p></div>
    <p>Digital lending is the clearest illustration of why the exact activity matters rather than the label. The <strong><a href="https://www.rbi.org.in/scripts/FS_Notification.aspx?Id=12848">RBI (Digital Lending) Directions, 2025</a></strong>, issued 8 May 2025, already apply to the digital lending activities of specified regulated entities, carrying their own requirements around borrower disclosures, the arrangements between a regulated entity and its lending service providers, customer protection and data practices. That is a different rule set, binding a different group, from the Responsible Business Conduct amendments discussed below — and if digital lending is your activity, it is the one to start with.</p>

    <p>Worth saying plainly: establishing which rules apply to you is itself real work. In researching this article I found that even locating the current operative instrument for one entity category took several steps, and that documents regularly exist in amended layers with different effective dates. If it takes an afternoon to establish your own position, that afternoon is cheap.</p>

    <h2>A concrete example of where the bar is heading</h2>
    <p>One worked illustration, scoped precisely, because the direction of travel matters even where a specific rule doesn't bind you.</p>
    <p>The RBI issued <strong><a href="https://rbi.org.in/Scripts/NotificationUser.aspx?Id=13485&amp;Mode=0">Second Amendment Directions dated 15 June 2026</a></strong> to its <em>Responsible Business Conduct</em> Directions. The version we read applies to <strong>commercial banks</strong> — explicitly excluding small finance banks, payments banks, regional rural banks and local area banks — and its provisions <strong>come into effect from 1 January 2027</strong>, so they are not in force as this is written. Parallel amendments were issued the same day for other regulated-entity categories, which we did not read; if you are an NBFC or another class of regulated entity, read your own.</p>
    <p>With that scoping in place, what it asks for is instructive. Advertising and promotional material must be "clear and factual", and must disclose the interest rate and other fees and charges associated with the product being promoted, with terms and conditions prominently disclosed at points of sale and digital channels. Promotional communications may be sent only where the customer has given explicit consent, and unsubscribing must be "easy and simple". The default choice when asking for consent must be "No". User interfaces must not deploy dark patterns — and the directions include an illustrative list naming False Urgency, Confirm Shaming, Forced Action, Subscription Trap, Bait and Switch, Drip Pricing, Disguised Advertisement, Nagging and Trick Wording, with an example covering advertising a lower interest rate than the one actually charged on application.</p>
    <p>Read that as a marketer rather than a lawyer and the implication is clear: regulators are describing the gap between what an ad promises and what the product delivers, and naming the specific interface tricks that create it.</p>
    <p>And the commercial-bank instrument is only one version. RBI issued parallel Responsible Business Conduct amendments the same day across other regulated-entity categories — small finance banks, payments banks, local area banks, regional rural banks, urban and rural co-operative banks, all-India financial institutions and NBFCs among them. We read the commercial-bank text in detail and have not audited the rest, so don't assume every provision is word-for-word identical or that every commencement date matches: read the version that applies to your entity.</p>

    <h2>Claims before creative</h2>
    <p>Most fintech creative gets rejected over a claim, not a visual. Returns, savings, rates, fees, speed, approval odds, eligibility, security — each is a factual assertion someone must be able to defend.</p>
    <p>So stop treating claims as something a copywriter generates and start treating them as inventory. A <strong>claims library</strong> records, for each approved claim: the claim itself, the evidence behind it, the product and version it applies to, the disclosure that must travel with it, the channels where it may run, the named person who approved it, and the date it must be reviewed again.</p>
    <p>That's marketing operations, not law. But it converts the most common bottleneck — a judgement call made under deadline pressure by whoever is available — into a reusable asset. It also makes the honest answer to "can we say this?" fast, which is the whole point.</p>

    <h2>Build compliance into the workflow, not the end of it</h2>
    <p>The workflow most teams run:</p>
    <blockquote>Creative → campaign ready → compliance review → rejected → rewrite → re-review → late launch</blockquote>
    <p>The workflow that ships:</p>
    <blockquote>Approved claim architecture → templates → creative within them → compliance check → launch</blockquote>
    <p>The second isn't lighter-touch. It's the same scrutiny applied earlier, where it costs a conversation rather than a production cycle. What makes it work in practice is unglamorous: pre-approved claim blocks and disclosure modules, creative templates built around them, named approvers rather than "legal", an agreed turnaround time, version control so nobody runs a superseded disclaimer, and an audit trail showing what was approved when.</p>
    <p>None of this removes compliance review, and any process promising that is selling something. It removes <em>surprise</em> from compliance review, which is the thing that actually costs weeks.</p>

    <h2>Disclosures and landing pages</h2>
    <p>Disclosure fails most often not because it's missing but because it's divorced from the claim. The headline promises something the conditions later undo; the ad says one rate and the application reveals another; the terms sit in a footer nobody reads on a screen nobody scrolls.</p>
    <p>Practical consequences: ad claim and landing page must agree, across every variant in a test. Disclosure has to be legible where it actually appears, which usually means a phone. Offer terms need version control, because an ad outliving its offer is common and avoidable. And don't import credit-product disclosure habits into a product that isn't one — the requirement follows the product.</p>

    <h2>Consent is three different things</h2>
    <p>Growth teams routinely collapse these, and they aren't interchangeable:</p>
    <ul>
      <li><strong>Regulatory consent</strong> to send promotional communications to a customer, with a workable way to opt out.</li>
      <li><strong>Platform/advertising consent</strong>, which governs what you may do with data in ad systems and audience building.</li>
      <li><strong>Analytics consent</strong>, which governs measurement.</li>
    </ul>
    <p>Having one does not give you the others. A customer who consented to transactional messages has not necessarily consented to a promotional campaign; someone who accepted analytics cookies has not joined a remarketing audience. Map which you hold, for whom, and for what purpose — before building CRM, SMS, WhatsApp, push or retargeting activity on an assumption.</p>

    <h2>Patterns worth avoiding regardless</h2>
    <p>Some tactics are high-risk in any financial context, whether or not a specific rule names them for your entity: pre-selected options, manufactured urgency, fees that only surface late, comparisons that flatter by omission, obscured terms, opt-outs that are hard to find, and presenting a third party's product as your own. Where a regulator has named these — as the RBI directions above do for commercial banks from 2027 — they are compliance matters. Where it hasn't, they remain poor customer experience that produces complaints, chargebacks and churn. The commercial argument and the compliance argument point the same way.</p>

    <h2>Influencers and creators</h2>
    <p>This is where fintech marketing gets most complicated, and where the most confident advice online is the least reliable. What's genuinely useful is a scoping sequence to run <em>before</em> signing anyone:</p>
    <ol>
      <li>Is this generic brand promotion, product explanation, or specific financial advice and recommendation? These are different activities.</li>
      <li>Which product and regulated activity is involved?</li>
      <li>Does the creator need a particular registration or qualification for what they'll be doing — and does it need disclosing?</li>
      <li>What disclosure must appear on the content itself?</li>
      <li>Who approves the script, before recording rather than after?</li>
      <li>May the content be amplified or run as paid media, and does that change anything?</li>
      <li>Is the creator making a claim the brand itself would not be allowed to make?</li>
    </ol>
    <p>Question seven is the one that catches teams out. A creator's enthusiasm doesn't come with its own permissions, and brand risk doesn't transfer just because someone else said it.</p>
    <p>Note also that ASCI — whose influencer advertising guidelines are the usual reference point, including addenda addressing influencers who give financial advice — describes itself as "an independent, voluntary self-regulatory organisation" and states it "is not a government body, nor does it formulate rules for the public or relevant industries". Its guidance is advertising self-regulation and sits alongside, not instead of, whatever financial regulation applies to your activity. <a href="https://www.ascionline.in/the-asci-code-guidelines/">Read the current ASCI guidelines directly</a> rather than a summary, and confirm the regulatory layer separately. If creator work is a real channel for you, it's worth running it as a managed <a href="/services/influencer-pr-events/">influencer and partnerships programme</a> rather than ad hoc.</p>

    <h2>Funnel quality beats cost per lead</h2>
    <p>Fintech funnels have more stages after the lead than most: a lead, onboarding or verification started, verification completed, approved, funded or activated, transacting, and eventually a genuinely valuable customer. Not every fintech has all of these — a B2B infrastructure product has a different shape entirely — but the structural point holds.</p>
    <p>Optimising to the cheapest early event reliably produces volume that never becomes a customer: unverified signups, incentive hunters working the referral bonus, duplicate identities, sometimes outright fraud. Cost per lead looks excellent right up to the moment someone reconciles it against funded customers.</p>
    <p>The principle is the same one that governs any considered purchase: <strong>optimise to the deepest event that is still valid, attributable and frequent enough to learn from.</strong> Deeper events are better signals and rarer ones, so there's no universal threshold — it's a trade-off against your own volume. Getting this architecture right is <a href="/services/growth-strategy-measurement/">measurement work</a> before it's campaign work.</p>

    <h2>Fraud and partner quality</h2>
    <p>Incentives attract abuse, and financial products carry the strongest incentives. Fake leads, duplicate identities, incentive hunters, bot traffic, invalid events and attribution hijacking are all live concerns, and affiliate or partner channels concentrate several of them at once.</p>
    <p>Two things follow. Fraud prevention belongs next to growth measurement rather than in a quarterly review of its own, because the same reconciliation — paid-for events against genuine downstream customers — catches both waste and abuse. And partner incentive design is a marketing decision: pay on an early event and you'll get that event in volume, from whoever manufactures it cheapest. Running <a href="/services/affiliate-partnerships/">affiliate and partner programmes</a> on verified downstream outcomes is harder to set up and much harder to game.</p>

    <h2>Channels, conditionally</h2>
    <p>No ranking — the right answer depends on product, demand maturity and approval capacity.</p>
    <p><strong>Search</strong> works where high-intent demand exists, and demands consistency: ad claim and landing-page claim must match across every variant. <strong>Paid social</strong> suits education and demand creation, but creative iteration is the engine and compliance turnaround usually limits it — a team that can approve five concepts a week beats one that can approve one, regardless of media skill. <strong>Affiliates and partners</strong> can scale, with the caveats above, and a claim a partner makes is still your brand risk. <strong>Creators</strong> buy trust and explanation at the highest compliance complexity. <strong>Content and SEO</strong> suit high-consideration financial journeys, with one line to watch: education versus personalised recommendation, which is where several regulatory regimes draw their boundaries.</p>

    <h2>A measurement hierarchy</h2>
    <div data-tbl><table data-stack class="price-table">
      <thead>
        <tr><th>Layer</th><th>Metrics</th><th>What it's for</th></tr>
      </thead>
      <tbody>
        <tr><td data-th="Layer">Business</td><td data-th="Metrics">Funded or activated customers, transacting users, revenue, contribution</td><td data-th="What it's for">Deciding where budget goes</td></tr>
        <tr><td data-th="Layer">Quality</td><td data-th="Metrics">Verification completion, approval rate, activation, qualified customer rate</td><td data-th="What it's for">Explaining <em>why</em> the business layer moved</td></tr>
        <tr><td data-th="Layer">Acquisition</td><td data-th="Metrics">CPL, CPA, CAC, CTR</td><td data-th="What it's for">Diagnostics only — they improve while quality degrades</td></tr>
      </tbody>
    </table><p class="price-note">Generic stage names. Use whatever your own funnel actually calls them.</p></div>
    <p>The bottom row is where most fintech reporting lives and where most fintech budget is misallocated. If the only number in the weekly review is cost per lead, the review is measuring the wrong thing. <a href="/insights/marketing-attribution-explained-simply/">Attribution</a> sits across all three layers and is worth understanding separately.</p>

    <h2>Compliance as an operating advantage</h2>
    <p>Not a platitude — an operational argument. Two fintechs under identical regulation won't move at the same speed, and the difference isn't appetite for risk. It's whether claims are pre-approved or argued each time, whether templates exist, whether approvers are named with an agreed turnaround, and whether anyone can show what was approved when. That team ships more campaigns, resets less creative and spends less time disputing what a landing page said. The advantage isn't less regulation — it's less friction inside the same constraints, which in a category where everyone faces those constraints is a real moat.</p>

    <h2>A 90-day operating framework</h2>
    <p><strong>Days 1–30 — map and define.</strong> Establish which regulator, product and activity actually applies to you, in writing, with compliance. Build the first version of the claims library. Define the funnel stages and what each means. Fix measurement so downstream quality is visible. Write the partner and creator policy. Agree the approval workflow, approvers and turnaround.</p>
    <p><strong>Days 31–60 — test inside the rails.</strong> One or two channels. Creative built from approved templates. Landing-page tests that stay within approved claims. Downstream quality feedback flowing back weekly. Partner QA running from day one, not after the first invoice.</p>
    <p><strong>Days 61–90 — judge on quality.</strong> Compare spend against verified, activated customers rather than leads. Cut sources producing volume that doesn't convert downstream. Document what was approved and what worked. Expand only the patterns that cleared both bars.</p>
    <p>Ninety days of this will tell you which sources produce real customers and give you a working approval machine. It will not establish long-term profitability — retention and repeat behaviour in financial products take considerably longer to read, and anyone promising otherwise is guessing. If you'd like an outside read on how these pieces currently fit together, that's what a <a href="/insights/marketing-foundation-audit/">foundation audit</a> is for, and it's the work behind our <a href="/industries/fintech/">fintech growth marketing</a> practice.</p>`
  },
  {
    slug: "b2b-saas-marketing-india",
    section: "Strategy",
    readTime: "9 min read",
    date: "11 Nov 2026",
    h1: `Marketing for Indian SaaS: why the B2C playbook breaks`,
    standfirst: `Plenty of good D2C marketers struggle the first time they run acquisition for a SaaS product, and conclude the channels don't work. Usually the channels are fine. What's changed is that the user isn't the buyer, a demo isn't revenue, and the signal that tells you whether any of it worked arrives months after the click.`,
    bylineImg: ``,
    bylineWho: `Sarvesh Pandey &middot; Co-Founder | Growth &amp; Strategy`,
    meta: {
      "title": "Marketing for Indian SaaS: Why the B2C Playbook Breaks | Tilth",
      "description": "Why D2C acquisition tactics fail when applied to B2B SaaS — leads versus pipeline, paid-media versus fully loaded CAC, payback over CAC, attribution that ends in the CRM, and a 90-day plan.",
      "canonical": "https://wearetilth.com/insights/b2b-saas-marketing-india/",
      "robots": "index, follow",
      "ogTitle": "Marketing for Indian SaaS: why the B2C playbook breaks",
      "ogDescription": "Leads versus pipeline, paid-media versus fully loaded CAC, payback over CAC, and attribution that has to end in the CRM.",
      "ogType": "article",
      "ogImage": "https://wearetilth.com/assets/insight-cards/b2b-saas-marketing-india.webp",
      "ogLocale": null,
      "twTitle": "Marketing for Indian SaaS: why the B2C playbook breaks",
      "twDescription": "Why D2C acquisition tactics fail in SaaS, and what to measure instead.",
      "twImage": "https://wearetilth.com/assets/insight-cards/b2b-saas-marketing-india.webp"
},
    schema: [
      {
            "@context": "https://schema.org",
            "@graph": [
                  {
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                              {
                                    "@type": "ListItem",
                                    "position": 1,
                                    "name": "Home",
                                    "item": "https://wearetilth.com/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 2,
                                    "name": "Insights",
                                    "item": "https://wearetilth.com/insights/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 3,
                                    "name": "Marketing for Indian SaaS: why the B2C playbook breaks",
                                    "item": "https://wearetilth.com/insights/b2b-saas-marketing-india/"
                              }
                        ]
                  },
                  {
                        "@type": "BlogPosting",
                        "headline": "Marketing for Indian SaaS: why the B2C playbook breaks",
                        "description": "Why D2C acquisition tactics fail when applied to B2B SaaS - leads versus pipeline, paid-media versus fully loaded CAC, payback over CAC, attribution that ends in the CRM, and a 90-day plan.",
                        "image": "https://wearetilth.com/assets/insight-cards/b2b-saas-marketing-india.webp",
                        "datePublished": "2026-11-11",
                        "dateModified": "2026-11-11",
                        "inLanguage": "en-IN",
                        "url": "https://wearetilth.com/insights/b2b-saas-marketing-india/",
                        "mainEntityOfPage": "https://wearetilth.com/insights/b2b-saas-marketing-india/",
                        "articleSection": "Strategy",
                        "keywords": [
                              "B2B SaaS marketing India",
                              "SaaS marketing India",
                              "SaaS customer acquisition",
                              "B2B SaaS CAC",
                              "SaaS growth strategy India",
                              "SaaS lead generation India"
                        ],
                        "wordCount": 2800,
                        "author": {
                              "@type": "Person",
                              "name": "Sarvesh Pandey",
                              "jobTitle": "Co-Founder | Growth & Strategy"
                        },
                        "publisher": {
                              "@type": "Organization",
                              "name": "Tilth",
                              "url": "https://wearetilth.com/",
                              "logo": {
                                    "@type": "ImageObject",
                                    "url": "https://wearetilth.com/assets/brand/logo-carbon.png"
                              }
                        }
                  },
                  {
                        "@type": "FAQPage",
                        "mainEntity": [
                              {
                                    "@type": "Question",
                                    "name": "Why is SaaS marketing different from B2C?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Structurally, not stylistically. In B2C the person who clicks is usually the person who pays, and they often pay the same day, which gives you fast, high-volume feedback. In B2B SaaS the user is frequently not the buyer, several people influence the decision, a demo or trial is not revenue, and the money may arrive weeks or months later. That changes what you can optimise toward, how long a test has to run, and which system holds the truth."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "What should a SaaS company optimise paid ads for?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "The event closest to business value that still happens often enough for the system to learn from. That is a trade-off, not a rule: a qualified opportunity is a better signal than a form fill but may occur a handful of times a month, which is too sparse for automated bidding. Start nearer the top where volume allows, qualify hard, and move the optimisation event deeper as volume grows. Anyone who tells you to always optimise for SQLs has not checked your volume."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Which channel is best for B2B SaaS in India?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "There is no single answer, and the honest version is conditional. Search works when buyers already describe your category in a search box. Paid social can work for broad SMB products, founder-led offers and remarketing, where creative has to create the demand. Role and company targeting suits narrow, higher-value audiences but usually produces fewer events, which makes learning slower. What decides it is your contract value, how well defined your ideal customer is, your sales motion, whether demand already exists, and whether you can produce creative at the rate the channel consumes it."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "What is a good CAC for SaaS?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "There is no rupee figure that answers this, and published averages for Indian SaaS are mostly vendor estimates rather than audited data. A CAC is good or bad only relative to what a customer contributes after cost of service, how long they stay, and how long the payback takes against the cash you have. A 60,000 rupee CAC can be excellent at one contract value and ruinous at another. Judge it against contribution and payback, not against someone else's number."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Should SaaS use free trials or book-a-demo?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "It depends on how the product is bought rather than on preference. A product someone can evaluate alone, in minutes, suits self-serve signup or a trial. A product that needs configuration, security review or several stakeholders suits a demo or a conversation with sales, because a trial nobody can run alone just produces abandoned accounts. Many companies need both paths on the same site for different segments, and the mistake is forcing one CTA on everyone."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "How should SaaS calculate marketing ROI?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Against pipeline and closed revenue in your CRM, not against platform-reported conversions. Hold two CAC figures: paid-media CAC, which tells you whether a channel is working, and fully loaded CAC including team, agency, sales salaries and commission, tools and onboarding, which tells you whether the business works. They answer different questions and conflating them is how a channel looks profitable while the company is not."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "How long should a SaaS paid-media test run?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "It depends on the question being asked. For lead quality, demo quality, pipeline creation, activation, channel fit or landing-page performance, you can often learn before a full sales cycle completes, because those signals arrive early. For closed-won CAC, revenue or payback, you need enough time for deals to mature through the relevant sales cycle and enough outcomes to be meaningful. A short self-serve motion may resolve in weeks; a long enterprise motion may need quarters. Decide the success metric before deciding the test duration, and note that ninety days can establish pipeline quality for enterprise SaaS without proving closed-won CAC."
                                    }
                              }
                        ]
                  }
            ]
      }
],
    faqHeading: `SaaS marketing in India — FAQs`,
    faq: [
      { q: `Why is SaaS marketing different from B2C?`,
        a: `<p>Structurally, not stylistically. In B2C the person who clicks usually pays, often the same day — fast, high-volume feedback. In B2B SaaS the user frequently isn't the buyer, several people influence the decision, a demo or trial isn't revenue, and the money may arrive months later. That changes what you can optimise toward, how long a test must run, and which system holds the truth.</p>` },
      { q: `What should a SaaS company optimise paid ads for?`,
        a: `<p>The event closest to business value that still happens often enough to learn from. That's a trade-off, not a rule: a qualified opportunity beats a form fill as a signal, but may occur a handful of times a month — too sparse for automated bidding. Start nearer the top where volume demands it, qualify hard, and move deeper as volume grows.</p>` },
      { q: `Which channel is best for B2B SaaS in India?`,
        a: `<p>Conditional, not universal. Search works when buyers already describe your category in a search box. Paid social suits broad SMB products, founder-led offers and remarketing, where creative creates the demand. Role and company targeting suits narrow, higher-value audiences but produces fewer events, so learning is slower. Contract value, how sharply you've defined your buyer, sales motion and demand maturity decide it.</p>` },
      { q: `What is a good CAC for SaaS?`,
        a: `<p>No rupee figure answers this, and published Indian SaaS averages are mostly vendor estimates rather than audited data. A CAC is good or bad only relative to what a customer contributes after cost of service, how long they stay, and how long payback takes against the cash you hold. ₹60,000 can be excellent at one contract value and ruinous at another.</p>` },
      { q: `Should SaaS use free trials or book-a-demo?`,
        a: `<p>It depends on how the product is bought. Something a person can evaluate alone in minutes suits self-serve or a trial. Something needing configuration, a security review or several stakeholders suits a demo — a trial nobody can run alone just produces abandoned accounts. Many sites need both paths for different segments; the mistake is forcing one CTA on everyone.</p>` },
      { q: `How should SaaS calculate marketing ROI?`,
        a: `<p>Against pipeline and closed revenue in the CRM, not platform-reported conversions. Hold two CAC figures: <strong>paid-media CAC</strong>, which tells you whether a channel works, and <strong>fully loaded CAC</strong> — team, agency, sales salaries and commission, tools, onboarding — which tells you whether the business works. Conflating them is how a channel looks profitable while the company isn't.</p>` },
      { q: `How long should a SaaS paid-media test run?`,
        a: `<p>It depends on the question. For lead and demo quality, channel fit, activation or landing-page performance, you can often learn <em>before</em> a full sales cycle completes — those signals arrive early. For closed-won CAC, revenue or payback, you need enough time for deals to mature through the cycle <em>and</em> enough outcomes to read. A short self-serve motion may resolve in weeks; a long enterprise motion may need quarters. Decide the success metric before you decide the duration — and note that ninety days can establish pipeline quality for enterprise SaaS without proving closed-won CAC.</p>` },
    ],
    bio: { img: ``, html: `<strong>Sarvesh Pandey</strong> is Co-Founder | Growth &amp; Strategy at <a href="/">Tilth</a>. He writes about acquisition, growth strategy and marketing measurement.` },
    cta: { heading: `Spending on SaaS acquisition without a pipeline view?`, body: `A Foundation Audit checks whether your tracking reaches the CRM, whether your qualification is real, and what your acquisition actually costs once sales effort is counted. No pitch attached.`,
      href: "/contact/", label: `Discuss your growth project` },
    bodyHtml: `<p>A good D2C marketer takes over SaaS acquisition, runs the playbook that worked before, and three months later reports that the channels don't work for B2B. Usually the channels are fine. What broke is what the playbook quietly assumed — that the person clicking is the person paying, that a conversion is a sale, and that you'll know within days. Strip those out and most tactics still stand; it's the <em>measurement and optimisation system</em> around them that has to be rebuilt.</p>

    <h2>What the B2C playbook assumes</h2>
    <div data-tbl><table data-stack class="price-table">
      <thead>
        <tr><th>B2C/D2C assumption</th><th>What's usually true in B2B SaaS</th></tr>
      </thead>
      <tbody>
        <tr><td data-th="B2C/D2C assumption">One user = one buyer</td><td data-th="What's usually true in B2B SaaS">The user, the champion and the person who signs are often three people</td></tr>
        <tr><td data-th="B2C/D2C assumption">The purchase completes online</td><td data-th="What's usually true in B2B SaaS">A demo or trial starts a process that finishes in a conversation</td></tr>
        <tr><td data-th="B2C/D2C assumption">Conversion signal arrives in hours</td><td data-th="What's usually true in B2B SaaS">Revenue may land weeks or months after the click</td></tr>
        <tr><td data-th="B2C/D2C assumption">Thousands of events to learn from</td><td data-th="What's usually true in B2B SaaS">Often a few dozen meaningful events a month</td></tr>
        <tr><td data-th="B2C/D2C assumption">Creative can generate demand directly</td><td data-th="What's usually true in B2B SaaS">Creative generates attention; sales converts it</td></tr>
        <tr><td data-th="B2C/D2C assumption">Platform reporting is directionally useful</td><td data-th="What's usually true in B2B SaaS">Platform reporting stops at the form; the CRM holds the outcome</td></tr>
        <tr><td data-th="B2C/D2C assumption">First-purchase economics are judgeable quickly</td><td data-th="What's usually true in B2B SaaS">Economics depend on retention you haven't observed yet</td></tr>
      </tbody>
    </table><p class="price-note">Not every row applies to every SaaS business — which is the next point.</p></div>

    <h2>"SaaS" isn't one business model</h2>
    <p>A ₹999-a-month self-serve tool and a ₹30 lakh annual contract are different businesses sharing a delivery mechanism. What matters isn't the software; it's the <strong>sales motion</strong>, which determines how much a customer can cost, how long you wait to find out, and whether a human is involved at all.</p>
    <ul>
      <li><strong>Self-serve / PLG</strong> — closest to D2C. Higher volume, faster signal, product does the selling. The B2C playbook transfers best here, though retention still decides the economics.</li>
      <li><strong>SMB</strong> — short cycles, usually one decision-maker. Fast feedback, but CAC gets tight against small contracts.</li>
      <li><strong>Mid-market</strong> — several stakeholders, a real evaluation, weeks to months. Pipeline reporting becomes mandatory.</li>
      <li><strong>Enterprise / sales-led</strong> — long cycles, procurement, security review. Marketing generates and influences pipeline; it doesn't close, and measuring it as though it does produces nonsense.</li>
    </ul>
    <p>Everything below applies more strongly as you move down that list.</p>

    <h2>Failure 1: optimising for leads instead of pipeline</h2>
    <p>The big one, and seductive because lead cost is the metric that improves most easily. Loosen targeting, soften the offer, drop form fields, and cost per lead falls. The dashboard improves while the business doesn't.</p>
    <p>A cheap lead is worthless if it's the wrong company size, the wrong country, a student or job-seeker, someone with no authority, no live use case or no ability to pay. In SaaS these aren't edge cases — they can be most of the volume, and nothing in the ad platform knows the difference.</p>
    <p>So the useful unit isn't the lead; it's whatever stage first means <em>a real buying conversation</em>. Teams label those stages differently — lead, MQL, SQL, opportunity, closed-won is one common set — but the labels matter less than having them defined and applied consistently, and judging media at a stage where the obviously unqualified have already gone. If demos are rising and pipeline is not, <a href="/insights/demo-volume-pipeline-problem/">here is how to find where they are being lost</a>.</p>

    <h2>Failure 2: the CAC you quote isn't the CAC you pay</h2>
    <p>In D2C, media is most of acquisition cost. In SaaS it often isn't: by the time a customer signs, acquisition may have consumed media, the team or agency, SDR time, sales salaries and commission, tooling, onboarding, and sales-engineering effort. Rather than arguing about which belongs in the definition, hold two numbers deliberately:</p>
    <ul>
      <li><strong>Paid-media CAC</strong> — spend ÷ customers acquired from it. Answers: <em>is this channel working?</em> Useful weekly, comparable across campaigns.</li>
      <li><strong>Fully loaded CAC</strong> — everything above ÷ customers. Answers: <em>does this business work?</em> Useful quarterly, and the one that should inform pricing and headcount.</li>
    </ul>
    <p>Both are legitimate; neither is "the" CAC. The failure is quoting the first and believing you've answered the second — a channel can look efficient while every deal consumes three weeks of a salesperson nobody counted.</p>

    <h2>Failure 3: judging CAC without payback</h2>
    <p>CAC in isolation ranks companies wrongly. Consider two:</p>
    <div data-tbl><table data-stack class="price-table">
      <thead>
        <tr><th></th><th>Company A</th><th>Company B</th></tr>
      </thead>
      <tbody>
        <tr><td data-th="">CAC</td><td data-th="Company A">₹60,000</td><td data-th="Company B">₹35,000</td></tr>
        <tr><td data-th="">Contribution per month</td><td data-th="Company A">₹10,000</td><td data-th="Company B">₹3,000</td></tr>
        <tr><td data-th="">Payback period</td><td data-th="Company A">6 months</td><td data-th="Company B">~12 months</td></tr>
      </tbody>
    </table><p class="price-note">Illustrative arithmetic, not benchmarks. Substitute your own contribution figures.</p></div>
    <p>B has the lower CAC and the worse acquisition engine: it waits twice as long to recover its money, so it funds roughly half as much growth from the same cash. Choose between channels or segments on CAC alone and you'll systematically prefer the cheaper, slower one.</p>
    <p>You'll find published payback benchmarks, and they vary widely by company size, contract value, sales motion and whoever compiled them — so don't turn one into your target. What matters operationally is whether <em>your</em> payback fits the cash you actually hold, the retention you've actually observed, and the growth rate you're trying to fund. Our <a href="/tools/ltv-cac-calculator/">LTV:CAC calculator</a> has a SaaS mode taking MRR, churn and expansion and returning payback — faster than a spreadsheet.</p>

    <h2>Failure 4: treating LTV as a fact</h2>
    <p>ARPU divided by churn is arithmetic, not evidence, and it turns to fiction quickly: when the cohort is tiny, when you have months rather than years of retention history, when churn is still moving, when expansion is assumed rather than observed, when gross margin is ignored so revenue gets treated as profit, and when annual plans flatter short-term churn because nobody has had the chance to leave yet. Early customers also behave unlike later ones — your first users were probably hand-held by a founder, which isn't a repeatable acquisition experience.</p>
    <p>What's defensible: <strong>cohort retention you've observed</strong>, expansion you've recorded, and economics adjusted for gross margin so you're reasoning about contribution. If the honest answer is "we don't have enough history yet", that's a real answer — be conservative about acquisition cost rather than inventing a number to justify it. Same logic that makes <a href="/insights/break-even-roas/">break-even ROAS</a> meaningless without an honest margin.</p>

    <h2>Failure 5: attribution that stops at the form</h2>
    <p>A realistic journey: a LinkedIn ad, a blog post two weeks later, a direct visit, a branded Google search, a demo booking, an SDR follow-up, a sales call, and a closed deal 45 days after that first impression.</p>
    <p>Which channel gets credit? Whichever your attribution rule says — and that's the point. <a href="/insights/marketing-attribution-explained-simply/">Attribution is a rule for splitting credit</a>, not a discovery of cause, and in SaaS the gap is wide because the journey is long and mostly invisible to any single platform. Three things make it tractable:</p>
    <ul>
      <li><strong>The CRM is part of the source of truth.</strong> Platform conversions are form fills; the CRM knows which became revenue. An ROI claim that never touches the CRM is a claim about forms.</li>
      <li><strong>Campaign data has to survive the handoff.</strong> UTMs and click IDs captured at the form and written to the CRM record are what connect a closed deal back to a campaign. Retrofitting this is painful and usually partial.</li>
      <li><strong>Feed outcomes back where the platform supports it.</strong> Implementations differ, so check yours rather than assuming. In Google Ads the path is well documented: <a href="https://support.google.com/google-ads/answer/11459091">it has replaced the older "imported leads" goal</a> with <strong>qualified leads</strong> and <strong>converted leads</strong>, which bring outcomes back from a CRM or other data source so campaigns can, in Google's words, "optimize towards deeper lead-to-sale funnel events" instead of maximising lead volume. Google now recommends <strong>enhanced conversions for leads</strong> — which it describes as "an upgraded version of offline conversion import" using hashed first-party data — as the starting point for new setups. Either way it's <a href="/services/growth-strategy-measurement/">measurement architecture</a> rather than campaign work.</li>
    </ul>

    <h2>Choosing channels without a ranking</h2>
    <p>Channel league tables are the laziest genre in SaaS marketing content, so here's the conditional version.</p>
    <p><strong>Search</strong> earns its place when buyers already describe your category in a search box. If people search "GST billing software", search captures demand that exists. If your category has no name yet, search has nothing to capture and you'll spend the budget discovering that. Buyers may also ask an AI assistant for a shortlist; <a href="/insights/ai-visibility-audit-b2b/">here is how to check whether you are on it</a>.</p>
    <p><strong>Paid social</strong> works when the offer is broad enough to interrupt someone usefully — SMB products, founder-led positioning, education-led creative, remarketing. It demands creative at a cadence, which is a production question before it's a media one.</p>
    <p><strong>Role and company targeting</strong> suits narrow, higher-value audiences where reaching the right 2,000 people beats reaching 200,000. The trade-off is volume: fewer events mean slower, noisier learning.</p>
    <p>What decides it: contract value, how sharply you've defined the buyer, sales motion, whether demand exists, geography, creative capacity, and whether sales can work the pipeline. Deciding that deliberately is what <a href="/services/performance-marketing/">performance marketing</a> planning is; picking from a listicle isn't.</p>

    <h2>What to optimise for</h2>
    <p>Signups, activated users, qualified trials, demos booked, demos attended, opportunities, revenue — not interchangeable, and the optimisation event is one of the highest-stakes settings in a SaaS ad account.</p>
    <p>The principle: <strong>move it as close to business value as volume allows.</strong> The trade-off is that the closer you get, the rarer the event, and automated bidding needs frequency to learn. An opportunity is a far better signal than a form fill and may happen eight times a month — too sparse. So start where there's volume, qualify ruthlessly behind it, and move deeper as the numbers grow. There's no universal "always optimise for SQL" rule; anyone offering one hasn't looked at your event counts.</p>

    <h2>The site has to do its share</h2>
    <p>SaaS paid media often fails for reasons unrelated to the campaign. Before blaming the channel, check the page answers: who it's for, the problem it solves, proof, how the product does it, why it's different, the integration and security questions your buyer will ask, and what happens next.</p>
    <p>That last one is the CTA, and it should match the buying stage rather than company preference. Self-serve signup suits a product someone can evaluate alone in minutes; a trial suits one where value lands inside the trial window; book-a-demo suits anything needing configuration or several stakeholders; contact sales suits negotiated enterprise pricing. Many sites need more than one path for different segments — forcing a single CTA on every visitor is a common and expensive habit.</p>

    <h2>The feedback loop most SaaS teams don't have</h2>
    <p>Marketing can't fix lead quality when the only feedback is "the leads are bad." That sentence contains no information. What's needed is a structured disqualification reason on every rejected lead — wrong role, wrong company size, no budget, competitor research, student or job-seeker, duplicate, no-show, qualified but wrong timing, lost on price, lost on a product gap.</p>
    <p>Those reasons are instructions. Wrong role or company size is a targeting and landing-page problem. Students and job-seekers are a keyword-negative and creative problem. Lost on price is qualification or positioning. Wrong timing isn't a failure at all — it's a nurture list. And where volume allows, feeding qualified-versus-disqualified back as offline conversions turns that judgement into a bidding signal. This loop is usually the difference between an account that improves over six months and one that just gets cheaper leads.</p>

    <h2>India-specific realities</h2>
    <p>Two things change the economics more than anything else, and both are about <em>who you sell to</em> rather than where you sit.</p>
    <p>First, <strong>selling into India and selling into the US or Europe are different businesses</strong> run from the same office. Contract values, bid competition, cycle norms and what a customer can bear in acquisition cost all differ, often by an order of magnitude. An INR-priced SMB product and a USD-priced enterprise product shouldn't share a CAC target, a channel strategy or a payback expectation — blending them into one performance number hides both.</p>
    <p>Second, <strong>domestic search demand can be far thinner than export-market demand</strong> for the same category, which changes whether search is a primary channel or only a capture layer. Check your own query volume rather than assuming either way.</p>
    <p>Beyond that: English-language content produced from India serves global acquisition perfectly well, and founder-led sales is normal early on — effective, but worth recognising as unrepeatable when you model acquisition cost at scale. Those patterns are what our <a href="/industries/saas/">SaaS growth marketing</a> work is built around.</p>

    <h2>A measurement hierarchy</h2>
    <div data-tbl><table data-stack class="price-table">
      <thead>
        <tr><th>Level</th><th>Metrics</th><th>Dangerous when used alone</th></tr>
      </thead>
      <tbody>
        <tr><td data-th="Level">Outcome</td><td data-th="Metrics">Closed-won revenue, pipeline generated, CAC and payback</td><td data-th="Dangerous when used alone">Too slow to steer weekly decisions</td></tr>
        <tr><td data-th="Level">Qualification</td><td data-th="Metrics">Qualified opportunities, qualified demos, activated trials</td><td data-th="Dangerous when used alone">Only as honest as your qualification definition</td></tr>
        <tr><td data-th="Level">Diagnostic</td><td data-th="Metrics">CTR, CPC, cost per lead, signup rate</td><td data-th="Dangerous when used alone">Improve easily while the business gets worse</td></tr>
      </tbody>
    </table><p class="price-note">The bottom row is for debugging, not for deciding. The top row decides.</p></div>

    <h2>A 90-day plan</h2>
    <p><strong>Days 1–30 — define and instrument.</strong> Write down the ideal customer precisely enough to disqualify against. Work out contribution per customer, observed retention and both CAC figures. Fix tracking so campaign data reaches the CRM and survives to the deal record. Agree what each funnel stage means. Fix the landing page. Record a baseline.</p>
    <p><strong>Days 31–60 — test narrowly.</strong> One or two channels, not five. A few written hypotheses rather than constant fiddling. Get sales disqualification reasons flowing from day one and act on them.</p>
    <p><strong>Days 61–90 — connect spend to pipeline.</strong> Report by pipeline rather than lead volume, cut the segments producing unqualified traffic, improve the page against what sales is hearing, and decide what deserves scale.</p>
    <p>One honest caveat: ninety days establishes <em>pipeline quality</em> for most SaaS businesses, but for enterprise motions with two- or three-quarter cycles it won't prove closed-won CAC — and treating it as though it did will have you killing channels before their deals land. Decide at the start which question the ninety days answers.</p>`
  },
  {
    slug: "break-even-roas",
    section: "Paid Ads",
    readTime: "8 min read",
    date: "11 Nov 2026",
    h1: `Break-even ROAS: how to calculate the ROAS your ads actually need`,
    standfirst: `Every founder running paid media eventually asks whether a 3x is good. It isn't a question ROAS can answer on its own. Here's how to work out the ROAS at which your ads stop losing money, why gross margin gives you the wrong number, and the several things break-even ROAS still doesn't tell you.`,
    bylineImg: ``,
    bylineWho: `Sarvesh Pandey &middot; Co-Founder | Growth &amp; Strategy`,
    meta: {
      "title": "Break-Even ROAS: How to Calculate the ROAS Your Ads Need | Tilth",
      "description": "What break-even ROAS is, the formula (1 ÷ contribution margin), a worked example, why gross margin gives the wrong answer, and why beating break-even still doesn't mean the business is profitable.",
      "canonical": "https://wearetilth.com/insights/break-even-roas/",
      "robots": "index, follow",
      "ogTitle": "Break-even ROAS: how to calculate the ROAS your ads actually need",
      "ogDescription": "The formula, a worked example, why gross margin misleads — and why beating break-even still doesn't mean the business makes money.",
      "ogType": "article",
      "ogImage": "https://wearetilth.com/assets/insight-cards/break-even-roas.webp",
      "ogLocale": null,
      "twTitle": "Break-even ROAS: the ROAS your ads actually need",
      "twDescription": "The formula, a worked example, and why beating break-even isn't the same as profit.",
      "twImage": "https://wearetilth.com/assets/insight-cards/break-even-roas.webp"
},
    schema: [
      {
            "@context": "https://schema.org",
            "@graph": [
                  {
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                              {
                                    "@type": "ListItem",
                                    "position": 1,
                                    "name": "Home",
                                    "item": "https://wearetilth.com/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 2,
                                    "name": "Insights",
                                    "item": "https://wearetilth.com/insights/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 3,
                                    "name": "Break-even ROAS: how to calculate the ROAS your ads actually need",
                                    "item": "https://wearetilth.com/insights/break-even-roas/"
                              }
                        ]
                  },
                  {
                        "@type": "BlogPosting",
                        "headline": "Break-even ROAS: how to calculate the ROAS your ads actually need",
                        "description": "What break-even ROAS is, the formula, a worked example, why gross margin gives the wrong answer, and why beating break-even still does not mean the business is profitable.",
                        "image": "https://wearetilth.com/assets/insight-cards/break-even-roas.webp",
                        "datePublished": "2026-11-11",
                        "dateModified": "2026-11-11",
                        "inLanguage": "en-IN",
                        "url": "https://wearetilth.com/insights/break-even-roas/",
                        "mainEntityOfPage": "https://wearetilth.com/insights/break-even-roas/",
                        "articleSection": "Paid Ads",
                        "keywords": [
                              "break-even ROAS",
                              "break even ROAS formula",
                              "how to calculate break-even ROAS",
                              "target ROAS vs break-even ROAS",
                              "contribution margin ROAS",
                              "profitable ROAS"
                        ],
                        "wordCount": 2130,
                        "author": {
                              "@type": "Person",
                              "name": "Sarvesh Pandey",
                              "jobTitle": "Co-Founder | Growth & Strategy"
                        },
                        "publisher": {
                              "@type": "Organization",
                              "name": "Tilth",
                              "url": "https://wearetilth.com/",
                              "logo": {
                                    "@type": "ImageObject",
                                    "url": "https://wearetilth.com/assets/brand/logo-carbon.png"
                              }
                        }
                  },
                  {
                        "@type": "FAQPage",
                        "mainEntity": [
                              {
                                    "@type": "Question",
                                    "name": "What is break-even ROAS?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Break-even ROAS is the return on ad spend at which the contribution your sales generate exactly equals what you paid to generate them. Above it, acquisition spend is covered. Below it, every order funded by ads loses money before any fixed cost is counted. It is set entirely by your margin, not by your industry or your platform."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "How do I calculate break-even ROAS?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Divide 1 by your contribution margin expressed as a decimal. A 50% contribution margin gives a break-even ROAS of 1 divided by 0.50, or 2.0x. A 25% margin gives 4.0x. The arithmetic is trivial; the work is in calculating the margin honestly, because it has to be the margin left after every variable cost except marketing."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Is a 2x ROAS good?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "There is no answer to that without your margin. At a 50% contribution margin, 2x is exactly break-even: it covers the ad spend and contributes nothing. At a 70% margin it is comfortably profitable at the media level. At a 25% margin it is losing roughly half of every rupee spent. A ROAS figure quoted without the margin beside it carries no information."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Should I use gross margin or contribution margin?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Contribution margin, if the two differ materially. Gross margin usually subtracts only cost of goods, which leaves out shipping and fulfilment, payment gateway fees, marketplace commissions, discounts, refunds and any variable servicing or sales cost. Using gross margin produces a break-even ROAS that is too low, which means a campaign can clear it and still lose money on every order."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "What is the difference between break-even ROAS and target ROAS?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Break-even ROAS is a floor derived from arithmetic. Target ROAS is a decision, and it should normally sit above the floor, because break-even covers acquisition and nothing else. The gap between them has to absorb whatever your business needs it to: measurement error, agency fees and creative production if those sit outside media spend, overhead, and whatever profit the business is supposed to make. There is no universal buffer to add."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Can I run ads below break-even ROAS?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Sometimes, but only against evidence. A first order below break-even can be rational when you have a measured repeat-purchase rate, subscription retention or contracted recurring revenue showing the customer becomes profitable within a payback period you can fund from cash you actually have. What does not qualify is the assumption that lifetime value will rescue the economics. If the repeat behaviour is hoped for rather than measured, you are not investing in acquisition, you are losing money on a schedule."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Why doesn't Meta or Google ROAS match my actual revenue?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Because they are measuring different things. Platform ROAS uses the conversion value your tracking or integration sends, interpreted through that platform's attribution model. Whether that value is gross, post-discount or net of something else depends on how the implementation was built, so check rather than assume. The bigger gap comes afterwards: cancellations and returns do not automatically revise a conversion that was already recorded unless your integration supports adjustments or you send them. Your finance reporting counts settled net revenue. Expect the two to differ, reconcile platform-reported orders against your backend regularly, and make decisions from the system closest to the money."
                                    }
                              }
                        ]
                  }
            ]
      }
],
    faqHeading: `Break-even ROAS — FAQs`,
    faq: [
      { q: `What is break-even ROAS?`,
        a: `<p>The return on ad spend at which the contribution your sales generate exactly equals what you paid to generate them. Above it, acquisition spend is covered; below it, every ad-funded order loses money before a single fixed cost is counted. It's set by your margin — not by your industry, and not by the platform.</p>` },
      { q: `How do I calculate break-even ROAS?`,
        a: `<p>Divide 1 by your contribution margin as a decimal. A 50% margin gives 1 ÷ 0.50 = <strong>2.0x</strong>; a 25% margin gives <strong>4.0x</strong>. The arithmetic is trivial. The work is calculating the margin honestly, because it has to be what's left after every variable cost <em>except</em> marketing.</p>` },
      { q: `Is a 2x ROAS good?`,
        a: `<p>Unanswerable without your margin. At 50% contribution margin, 2x is exactly break-even — it covers the ad spend and contributes nothing. At 70% it's comfortably profitable at the media level. At 25% it's losing roughly half of every rupee. A ROAS quoted without the margin beside it carries no information.</p>` },
      { q: `Should I use gross margin or contribution margin?`,
        a: `<p>Contribution margin, where the two differ materially. Gross margin usually subtracts only cost of goods — leaving out shipping and fulfilment, gateway fees, marketplace commissions, discounts, refunds and variable servicing costs. That produces a break-even ROAS that's too low, so a campaign can clear it and still lose money on every order.</p>` },
      { q: `What's the difference between break-even ROAS and target ROAS?`,
        a: `<p>Break-even is a floor you derive; target is a decision you make, and it should normally sit above the floor — because break-even covers acquisition and nothing else. The gap has to absorb whatever your business needs it to: measurement error, fees outside media spend, overhead, and the profit the business is supposed to make. There's no universal buffer to add.</p>` },
      { q: `Can I run ads below break-even ROAS?`,
        a: `<p>Sometimes — but only against evidence. A loss-making first order can be rational when you have a <em>measured</em> repeat rate, subscription retention or contracted recurring revenue showing the customer turns profitable inside a payback period you can fund from cash you actually hold. "We'll make it back on LTV" is not evidence. If the repeat behaviour is hoped for rather than measured, you're not investing in acquisition — you're losing money on a schedule.</p>` },
      { q: `Why doesn't Meta or Google ROAS match my actual revenue?`,
        a: `<p>They measure different things. Platform ROAS uses the conversion value your tracking or integration sends, interpreted through that platform's attribution model — whether that value is gross, post-discount or net depends on your implementation, so check rather than assume. The bigger gap is afterwards: cancellations and returns don't automatically revise a conversion already recorded unless your integration supports adjustments or you send them. Finance counts settled net revenue. Expect a gap, reconcile against your backend regularly, and decide from the system closest to the money.</p>` },
    ],
    bio: { img: ``, html: `<strong>Sarvesh Pandey</strong> is Co-Founder | Growth &amp; Strategy at <a href="/">Tilth</a>. He writes about acquisition, growth strategy and marketing measurement.` },
    cta: { heading: `Not sure your margin or your ROAS is real?`, body: `A Foundation Audit checks what your contribution margin actually is and whether the ROAS you're reporting survives contact with your backend — before you scale against either. No pitch attached.`,
      href: "/contact/", label: `Discuss your growth project` },
    bodyHtml: `<p>"Is a 3x ROAS good?" is one of the most common questions founders ask, and it has no answer. Not because it's a bad question, but because ROAS on its own is a ratio with half the information missing. The same 3x is excellent for a software business and quietly fatal for a brand selling discounted electronics. <strong>Break-even ROAS</strong> is the number that supplies the missing half: the point at which your ads stop losing money. This is how to calculate it, and — just as important — what it still won't tell you.</p>

    <h2>The short answer</h2>
    <p>Break-even ROAS is <strong>1 ÷ your contribution margin</strong>. At a 50% contribution margin it's 2.0x. At 25%, it's 4.0x. At 70%, about 1.43x. That's the whole formula, and the arithmetic is the easy part — almost every mistake people make here is in the margin, not the division.</p>

    <h2>Five things people call "ROAS"</h2>
    <p>Most confused conversations about ad profitability are these being used interchangeably.</p>
    <div data-tbl><table data-stack class="price-table">
      <thead>
        <tr><th>Term</th><th>What it is</th><th>What it doesn't tell you</th></tr>
      </thead>
      <tbody>
        <tr><td data-th="Term">Revenue ROAS</td><td data-th="What it is">Revenue ÷ ad spend. The raw ratio.</td><td data-th="What it doesn't tell you">Whether any of that revenue was profit</td></tr>
        <tr><td data-th="Term">Break-even ROAS</td><td data-th="What it is">The ratio at which contribution exactly covers ad spend</td><td data-th="What it doesn't tell you">Anything about fixed costs or company profit</td></tr>
        <tr><td data-th="Term">Target ROAS</td><td data-th="What it is">The ratio you decide to run at, normally above break-even</td><td data-th="What it doesn't tell you">Whether the target was set from evidence or hope</td></tr>
        <tr><td data-th="Term">Platform ROAS</td><td data-th="What it is">The ad platform's attributed revenue ÷ its spend</td><td data-th="What it doesn't tell you">What actually settled in your bank account</td></tr>
        <tr><td data-th="Term">Business profitability</td><td data-th="What it is">What's left after every cost, fixed and variable</td><td data-th="What it doesn't tell you">Which channel caused it</td></tr>
      </tbody>
    </table><p class="price-note">Break-even ROAS is a media-level test. The last row is a company-level outcome. They are not the same question.</p></div>

    <h2>What break-even ROAS actually means</h2>
    <p>At break-even, one rupee of ad spend produces exactly enough contribution to pay for itself. Not profit — <em>payback</em>. You are running to stand still, and you would have the same bank balance if you hadn't advertised at all, minus the time.</p>
    <p>That framing matters because it sets the floor correctly in your head. Break-even is not a target. It's the line below which you are certainly losing money, which is a different and much less ambitious claim.</p>

    <h2>The formula, and the margin that drives it</h2>
    <blockquote>Contribution margin = contribution profit ÷ revenue<br>Break-even ROAS = 1 ÷ contribution margin</blockquote>
    <p><strong>Contribution profit is what's left from a sale after every variable cost except marketing.</strong> That last clause is the one people get wrong. Variable costs usually include cost of goods, shipping and fulfilment, payment gateway charges, marketplace or platform commissions, the discount you actually gave rather than the one on the price list, expected refunds and cancellations, and any sales commission or variable servicing cost. If a cost rises when you sell one more unit, it belongs here.</p>
    <p>A note on language: "contribution margin" is used here as an operating framework for deciding ad spend, not as a formal accounting statement. Your accountant may define some of these lines differently, and this isn't tax or accounting advice. What matters for the decision is that you've subtracted everything that genuinely varies with volume.</p>

    <h2>A worked example</h2>
    <p>A D2C brand selling a ₹2,000 product:</p>
    <div data-tbl><table class="price-table">
      <thead>
        <tr><th>Line</th><th>Amount</th></tr>
      </thead>
      <tbody>
        <tr><td data-th="Line">Selling price</td><td data-th="Amount">₹2,000</td></tr>
        <tr><td data-th="Line">Product cost (COGS)</td><td data-th="Amount">−₹700</td></tr>
        <tr><td data-th="Line">Shipping and fulfilment</td><td data-th="Amount">−₹150</td></tr>
        <tr><td data-th="Line">Payment gateway</td><td data-th="Amount">−₹50</td></tr>
        <tr><td data-th="Line">Expected refunds and discount leakage</td><td data-th="Amount">−₹100</td></tr>
        <tr><td data-th="Line"><strong>Contribution before marketing</strong></td><td data-th="Amount"><strong>₹1,000</strong></td></tr>
        <tr><td data-th="Line">Contribution margin</td><td data-th="Amount">50%</td></tr>
        <tr><td data-th="Line"><strong>Break-even ROAS (1 ÷ 0.50)</strong></td><td data-th="Amount"><strong>2.0x</strong></td></tr>
      </tbody>
    </table><p class="price-note">Illustrative arithmetic. Substitute your own lines — the output moves a long way on small changes.</p></div>
    <p>Read it through once at 2.0x: ₹1 of ad spend produces ₹2 of revenue. At a 50% contribution margin, that ₹2 leaves ₹1 before marketing. That ₹1 exactly covers the ₹1 you spent. Nothing remains. The campaign is not failing and it is not succeeding — it is precisely neutral, and every fixed cost in the business is still unpaid.</p>

    <h2>Why gross margin gives you the wrong number</h2>
    <p>Say the same brand used gross margin instead and subtracted only COGS: ₹2,000 − ₹700 = ₹1,300, a 65% margin, implying a break-even ROAS of about 1.54x. A campaign running at 1.8x would look comfortably profitable. In reality it's below the true 2.0x floor and losing money on every order. The error is quiet, consistent, and scales exactly as fast as you do. Where shipping, gateway fees, commissions, discounts and returns are material — which is most of D2C — gross margin isn't a conservative approximation. It's the wrong input.</p>

    <h2>Break-even is a floor, not a target</h2>
    <p>Your target ROAS should normally sit above break-even, because break-even covers acquisition and nothing else. The gap between the two has to pay for whatever your business needs it to pay for, and that list is specific to you:</p>
    <ul>
      <li><strong>Measurement uncertainty</strong> — if your reported ROAS carries error, the floor needs a margin of safety above it.</li>
      <li><strong>Costs outside media</strong> — agency fees, creative production and tools, where those aren't already inside the ad spend figure.</li>
      <li><strong>Fixed costs</strong> — payroll, rent, software, and everything else that doesn't move with volume.</li>
      <li><strong>Actual profit</strong> — the business presumably exists to make some.</li>
      <li><strong>Cash position</strong> — a company with short runway needs a wider gap than one that can wait.</li>
    </ul>
    <p>Which is why there's no universal buffer. "Always add 20%" is a made-up number that happens to be right for somebody. Work out what the gap has to absorb in your business, in rupees per month, and derive the target from that. Setting it deliberately rather than by habit is a large part of what <a href="/services/performance-marketing/">performance marketing</a> planning involves.</p>

    <h2>Beating break-even doesn't mean the business makes money</h2>
    <p>Worth stating flatly, because it's the most common misreading of this whole concept. Clearing break-even ROAS means your <em>acquisition spend</em> is covered at the contribution level you defined. It says nothing about payroll, rent, software subscriptions, agency fees excluded from media, creative production, debt service or tax. A business can run every campaign above break-even and still lose money for the year.</p>
    <p>So hold two numbers, not one: <strong>media break-even</strong>, which this formula gives you, and <strong>company-level profitability</strong>, which it does not. Confusing them is how a brand ends up scaling confidently into insolvency.</p>

    <h2>Blended ROAS hides weak new-customer economics</h2>
    <p>This one costs D2C brands real money. A campaign can report 4x because existing customers — people who were going to buy anyway — are redeeming offers and converting through paid. The blended number looks healthy while the acquisition engine underneath it is losing money on every genuinely new customer.</p>
    <p>If the point of the spend is acquisition, judge it on acquisition: <strong>new-customer revenue, new-customer CAC and first-order contribution</strong>, with repeat contribution tracked separately rather than folded in. Most ad platforms and ecommerce backends can split new from returning; if yours can't, that's the first thing to fix. The habit matters most for <a href="/industries/d2c-ecommerce/">D2C and ecommerce brands</a>, where repeat purchase is common enough to flatter almost any report. For an app, the same question is asked per install: see <a href="/insights/app-user-acquisition-metrics/">app user acquisition metrics</a>.</p>

    <h2>When acquiring below break-even is defensible</h2>
    <p>Sometimes a first order should lose money. Subscription businesses, genuine consumables, contracted recurring revenue and validated cross-sell all produce customers worth more than their first purchase, and refusing to pay for them is its own mistake.</p>
    <p>The test is evidence. It's legitimate when you have a <em>measured</em> repeat rate or retention curve from your own cohorts, a payback period you can state in months, and enough cash to survive that period — ideally with the whole thing stress-tested against a worse retention number than your best cohort produced. It is not legitimate when "we'll make it back on LTV" is doing the work. An LTV assumption with no cohort data behind it isn't a plan; it's the same loss, scheduled. Our <a href="/tools/ltv-cac-calculator/">LTV:CAC calculator</a> is a quick way to pressure-test whether the repeat assumption survives contact with arithmetic.</p>

    <h2>Why your platform ROAS won't match finance</h2>
    <p>Two separate gaps, and it helps to name them apart.</p>
    <p>The first is <strong>what the conversion value actually contains</strong>. A platform reports the value your tracking or integration sent it. Whether that figure is gross, post-discount or net of something else depends entirely on how the implementation was built — so don't assume it's always gross booked revenue, and don't assume it isn't. Check what yours sends before reasoning from it.</p>
    <p>The bigger issue is what happens afterwards. A cancellation or return days later doesn't automatically revise the conversion that was already recorded; the correction has to be supplied. Google, for instance, documents two adjustment types for exactly this — <strong>restate</strong>, which "allows you to change the conversion value, but not the count of conversions", and <strong>retract</strong>, which removes a conversion and sets its value to zero, for cases it names as "canceled reservations or returned purchases". Both are uploaded by the advertiser, and online conversions can only be adjusted if you passed a transaction ID in the first place. Other platforms handle this differently again. So unless somebody built that correction loop, the dashboard keeps counting revenue your accounts never saw — and your real contribution is lower than it looks. There's no universal return rate to assume here; use your own.</p>
    <p>The second is <strong>attribution</strong>. Platform ROAS is that platform's own attributed output, counted inside its own window and model. It is a vendor report from an interested party, not accounting truth, and it will disagree with GA4, your backend and your CRM — each of which counts differently again. That disagreement is <a href="/insights/marketing-attribution-explained-simply/">normal and explainable</a> rather than a fault. Reconcile platform-reported orders against your backend regularly, decide from the system closest to the money, and treat building that reconciliation as <a href="/services/growth-strategy-measurement/">measurement work</a> rather than reporting.</p>

    <h2>A practical checklist</h2>
    <ol>
      <li>List every variable cost per order, including the discount you actually give and your real refund rate.</li>
      <li>Calculate contribution margin from those, not from gross margin.</li>
      <li>Divide 1 by it. That's your floor.</li>
      <li>Decide what the gap above the floor must absorb, in rupees per month, and set a target from that.</li>
      <li>Split new-customer from repeat performance before judging any campaign.</li>
      <li>Reconcile platform revenue against backend net revenue, and know the size of the gap.</li>
      <li>If you're deliberately running below break-even, write down the payback period and the cohort evidence for it.</li>
    </ol>
    <p>If you'd rather not do the arithmetic by hand, our <a href="/tools/ad-spend-profitability-calculator/">ad spend profitability calculator</a> takes the same inputs — price, COGS, shipping, fees, discounts, return rate — and returns your break-even ROAS and the most you can pay to acquire a customer. And if the numbers coming out of it don't look like the numbers in your dashboard, start with the <a href="/insights/audit-your-ad-spend/">five-minute ad spend self-audit</a>.</p>`
  },
  {
    slug: "affiliate-program-not-converting",
    section: "Affiliates",
    readTime: "6 min read",
    date: "17 Jun 2026",
    h1: `Why your affiliate program isn't driving revenue (and how to fix it)`,
    standfirst: `Plenty of partners, plenty of clicks, plenty of dashboard activity — and almost no revenue. If that's your affiliate channel, the problem usually isn't the partners. It's how the program was built.`,
    bylineImg: ``,
    bylineWho: `Sarvesh Pandey &middot; Co-Founder | Growth &amp; Strategy`,
    meta: {
      "title": "Why your affiliate program isn't driving revenue (and how to fix it) | Tilth",
      "description": "Most affiliate programs look busy and contribute almost nothing. Seven reasons your affiliate channel isn't driving revenue — and how to rebuild it around results.",
      "canonical": "https://wearetilth.com/insights/affiliate-program-not-converting/",
      "robots": "index, follow",
      "ogTitle": "Why your affiliate program isn't driving revenue (and how to fix it)",
      "ogDescription": "Seven reasons your affiliate channel looks busy but contributes almost nothing — and how to rebuild it around results.",
      "ogType": "article",
      "ogImage": "https://wearetilth.com/assets/insight-cards/affiliate-program-not-converting.webp",
      "ogLocale": null,
      "twTitle": "Why your affiliate program isn't driving revenue (and how to fix it)",
      "twDescription": "Seven reasons your affiliate channel looks busy but contributes almost nothing.",
      "twImage": "https://wearetilth.com/assets/insight-cards/affiliate-program-not-converting.webp"
},
    schema: [
      {
            "@context": "https://schema.org",
            "@graph": [
                  {
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                              {
                                    "@type": "ListItem",
                                    "position": 1,
                                    "name": "Home",
                                    "item": "https://wearetilth.com/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 2,
                                    "name": "Insights",
                                    "item": "https://wearetilth.com/insights/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 3,
                                    "name": "Why your affiliate program isn't driving revenue",
                                    "item": "https://wearetilth.com/insights/affiliate-program-not-converting/"
                              }
                        ]
                  },
                  {
                        "@type": "BlogPosting",
                        "headline": "Why your affiliate program isn't driving revenue (and how to fix it)",
                        "description": "Most affiliate programs look busy and contribute almost nothing. Seven reasons your affiliate channel isn't driving revenue, and how to rebuild it around results.",
                        "image": "https://wearetilth.com/assets/insight-cards/affiliate-program-not-converting.webp",
                        "datePublished": "2026-06-17",
                        "dateModified": "2026-11-07",
                        "inLanguage": "en-IN",
                        "url": "https://wearetilth.com/insights/affiliate-program-not-converting/",
                        "mainEntityOfPage": "https://wearetilth.com/insights/affiliate-program-not-converting/",
                        "articleSection": "Affiliates",
                        "keywords": [
                              "affiliate program not converting",
                              "affiliate marketing ROI",
                              "affiliate program revenue",
                              "affiliate payouts",
                              "partner marketing"
                        ],
                        "wordCount": 880,
                        "author": {
                              "@type": "Person",
                              "name": "Sarvesh Pandey",
                              "jobTitle": "Co-Founder | Growth & Strategy"
                        },
                        "publisher": {
                              "@type": "Organization",
                              "name": "Tilth",
                              "url": "https://wearetilth.com/",
                              "logo": {
                                    "@type": "ImageObject",
                                    "url": "https://wearetilth.com/assets/brand/logo-carbon.png"
                              }
                        }
                  }
            ]
      }
],
    faqHeading: null,
    faq: [
    ],
    bio: { img: ``, html: `<strong>Sarvesh Pandey</strong> is Co-Founder | Growth &amp; Strategy at <a href="/">Tilth</a>. He writes about acquisition, growth strategy and marketing measurement.` },
    cta: { heading: `Affiliate channel busy but not paying off?`, body: `A Foundation Audit will show you which partners are incremental, which are coupon-stacking, and where your payouts are eating margin. No pitch attached.`,
      href: "/contact/", label: `Discuss your growth project` },
    bodyHtml: `<p>Plenty of partners, plenty of clicks, plenty of dashboard activity — and almost no revenue. If that is your affiliate channel, the problem usually is not the partners. It is how the program was built: who was recruited, what the payout rewards, and whether anyone checks what the channel actually contributes.</p>

    <h2>1. You recruited for reach, not fit</h2>
    <p>The fastest way to fill a program is to accept everyone. It is also the fastest way to make it meaningless. Reach tells you how many people a partner can put in front of your offer; fit tells you whether those people were ever going to buy. A partner with 50,000 followers in an unrelated category will send traffic that bounces. A partner with 3,000 readers who already trust them on your category will send fewer visits and more customers.</p>
    <p>Segment your partner list before you judge it. Content and review partners who explain the product, comparison sites that capture active research, loyalty and cashback partners who sit at the end of a journey, and coupon partners who intercept checkout are four different businesses. They deserve different payouts, different expectations and different limits — not one blanket commission.</p>

    <h2>2. Signups are not activation</h2>
    <p>Most programs report partner count. Almost none report how many partners have ever driven a sale. Those are different numbers and only one of them matters. Split your roster into partners who have never sent a conversion, partners who sent one and stopped, and partners producing repeatably. The third group is your actual program; the first group is a mailing list.</p>
    <p>Activation is a job, not an outcome. A partner who joined and never received creative, a product feed, a working link or a single piece of guidance has not failed — they were never onboarded. Before concluding that affiliate does not work for you, check how many of your partners got as far as a usable link.</p>

    <h2>3. The payout rewards the wrong action</h2>
    <p>If you pay on click, you have bought traffic. If you pay on signup, you have bought form fills. Whatever you attach money to is what you will receive, in volume, regardless of whether it ever becomes revenue. Pay on the event that represents a customer — a completed order, a retained subscription, a qualified opportunity — and accept that the reported numbers will get smaller and more honest.</p>
    <p>Design the payout event deliberately. Decide when it fires, what cancels it, and how long you wait before it is payable. A hold period long enough to cover your refund and cancellation window converts a lot of theoretical commission into commission you would actually have wanted to pay.</p>

    <h2>4. No one back-calculates payout against margin</h2>
    <p>A 20% commission is only generous or ruinous relative to your contribution margin after cost of goods, payment fees, shipping, returns and discounting. Work out what one order actually leaves you before you decide what a partner should earn from it — and do it per segment, because the partner who introduced a new customer and the partner who appeared beside your checkout are not delivering the same thing.</p>
    <p>This is the same arithmetic that decides whether paid media is profitable, and it fails the same way. If you have not done it for your ad channels either, start with <a href="/insights/audit-your-ad-spend/">auditing whether your ad spend is actually profitable</a> and reuse the margin numbers here.</p>

    <blockquote>A program that pays for the last click before checkout is not acquiring customers. It is renting a discount to people who had already decided.</blockquote>

    <h2>5. Last-click attribution is paying for interception</h2>
    <p>Under pure last-click, whoever touches the journey closest to the order gets paid. That systematically rewards coupon, cashback and loyalty partners for customers your other channels already won, and systematically starves the content partners who created the demand. The channel then looks efficient in the affiliate dashboard while adding very little the business would have missed.</p>
    <p>You do not need a perfect model to fix this. You need to know which model you are paying under, see where partners sit in real journeys, and be willing to pay differently for introduction than for interception. If attribution is the part you are least sure of, <a href="/insights/marketing-attribution-explained-simply/">how attribution models actually differ</a> is the shorter read.</p>

    <h2>6. Invalid and duplicate conversions go unchallenged</h2>
    <p>Affiliate is the channel where tracking problems quietly become invoices. Watch for the same order credited twice through different links, conversions recorded against partners whose click arrived after the order, traffic patterns that convert far outside your normal behaviour, and self-referred purchases. None of these require bad intent to appear — a misconfigured tag or a duplicated postback is enough.</p>
    <p>Put a validation step between recorded conversion and payable commission: deduplicate on your own order ID, reconcile partner-reported conversions against your backend, and treat anything you cannot match as unpaid until it is explained. If your conversion data is not trustworthy on your own site yet, that is the prior problem — our <a href="/services/growth-strategy-measurement/">growth strategy and measurement work</a> exists because almost every channel decision downstream depends on it.</p>

    <h2>7. There is no vetting in, and no pruning out</h2>
    <p>Programs decay when joining is easy and leaving never happens. Set entry rules — category relevance, how the partner describes you, what traffic sources they use, whether they bid on your brand terms — and then review against them on a schedule. Monthly is enough. Look at contribution, not activity: revenue after the hold period, new versus returning customers, refund rate, and whether the partner would have been paid under a model you believe in.</p>

    <h2>When affiliate should not be scaled yet</h2>
    <p>Affiliate amplifies whatever system it is attached to, including a broken one. Do not scale it while any of the following is true: you cannot attribute a sale to a partner reliably, you do not know your contribution margin per order, your payout fires on something other than revenue, you have no hold period against refunds, or nobody owns weekly partner review. Fix those first and a modest program will outperform a large one.</p>

    <h2>How to rebuild it</h2>
    <p>Start with the roster: segment partners, identify the ones who have ever produced revenue, and onboard or retire the rest. Then fix the payout — correct event, margin-aware rate per segment, hold period that matches your refund window. Then fix measurement so you can see introduction separately from interception and deduplicate against your own orders. Only then recruit, and recruit for fit.</p>
    <p>That sequence is the whole job, and it is the one we run in <a href="/services/affiliate-partnerships/">affiliate and partnership marketing</a>: rebuild the economics and the tracking first, then grow the partner base against numbers you can defend. If you would rather pressure-test your own program before involving anyone, the sections above are the order to do it in.</p>`
  },
  {
    slug: "agency-vs-freelancer-vs-inhouse",
    section: "Hiring",
    readTime: "8 min read",
    date: "23 Jun 2026",
    h1: `Marketing agency vs freelancer vs in-house: which is right for your startup?`,
    standfirst: `Every founder hits this fork: hire a marketing agency, bring on a freelancer, or build an in-house team. There's no universal answer — but there is a right answer for where you are right now. Here's an honest comparison, the costs and trade-offs of each, and the one thing that matters more than who you hire.`,
    bylineImg: ``,
    bylineWho: `Sarvesh Pandey &middot; Co-Founder | Growth &amp; Strategy`,
    meta: {
      "title": "Marketing Agency vs Freelancer vs In-House: Which Is Right for Your Startup? | Tilth",
      "description": "Marketing agency vs freelancer vs in-house — an honest comparison for early-stage startups in India. Costs, trade-offs, when each makes sense, and what to fix before you hire anyone.",
      "canonical": "https://wearetilth.com/insights/agency-vs-freelancer-vs-inhouse/",
      "robots": "index, follow",
      "ogTitle": "Marketing agency vs freelancer vs in-house: which is right for your startup?",
      "ogDescription": "An honest comparison for early-stage startups — costs, trade-offs, when each makes sense, and what to fix before you hire anyone.",
      "ogType": "article",
      "ogImage": "https://wearetilth.com/assets/insight-cards/agency-vs-freelancer-vs-inhouse.webp",
      "ogLocale": null,
      "twTitle": "Marketing agency vs freelancer vs in-house: which is right for your startup?",
      "twDescription": "Costs, trade-offs, and when each makes sense — for early-stage startups.",
      "twImage": "https://wearetilth.com/assets/insight-cards/agency-vs-freelancer-vs-inhouse.webp"
},
    schema: [
      {
            "@context": "https://schema.org",
            "@graph": [
                  {
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                              {
                                    "@type": "ListItem",
                                    "position": 1,
                                    "name": "Home",
                                    "item": "https://wearetilth.com/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 2,
                                    "name": "Insights",
                                    "item": "https://wearetilth.com/insights/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 3,
                                    "name": "Marketing agency vs freelancer vs in-house",
                                    "item": "https://wearetilth.com/insights/agency-vs-freelancer-vs-inhouse/"
                              }
                        ]
                  },
                  {
                        "@type": "BlogPosting",
                        "headline": "Marketing agency vs freelancer vs in-house: which is right for your startup?",
                        "description": "An honest comparison of hiring a marketing agency, a freelancer, or building an in-house team for an early-stage startup in India — costs, trade-offs, and when each makes sense.",
                        "image": "https://wearetilth.com/assets/insight-cards/agency-vs-freelancer-vs-inhouse.webp",
                        "datePublished": "2026-06-23",
                        "dateModified": "2026-11-08",
                        "inLanguage": "en-IN",
                        "url": "https://wearetilth.com/insights/agency-vs-freelancer-vs-inhouse/",
                        "mainEntityOfPage": "https://wearetilth.com/insights/agency-vs-freelancer-vs-inhouse/",
                        "articleSection": "Hiring",
                        "keywords": [
                              "marketing agency vs freelancer",
                              "agency vs in-house marketing",
                              "should a startup hire a marketing agency",
                              "in-house vs agency",
                              "marketing for startups India"
                        ],
                        "wordCount": 1190,
                        "author": {
                              "@type": "Person",
                              "name": "Sarvesh Pandey",
                              "jobTitle": "Co-Founder | Growth & Strategy"
                        },
                        "publisher": {
                              "@type": "Organization",
                              "name": "Tilth",
                              "url": "https://wearetilth.com/",
                              "logo": {
                                    "@type": "ImageObject",
                                    "url": "https://wearetilth.com/assets/brand/logo-carbon.png"
                              }
                        }
                  },
                  {
                        "@type": "FAQPage",
                        "mainEntity": [
                              {
                                    "@type": "Question",
                                    "name": "Should an early-stage startup hire a marketing agency or a freelancer?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Early-stage startups often start with a freelancer for a single, well-defined need because it's flexible and low-cost. An agency makes more sense once you need several channels working together and want tested playbooks rather than a single point of failure. The deciding factor is how broad and ongoing the work is."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Is an agency or an in-house team cheaper?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "It depends entirely on scope, and the comparison is usually made wrong. A retainer is not comparable to a salary line: in-house costs include total employer cost rather than headline pay, plus tools, recruitment and the management time the role consumes, while an agency fee typically excludes media spend and sometimes creative production. External help is often cheaper for broad or intermittent needs because you are buying a fraction of several people. In-house becomes more efficient when the work is steady, full-time and central enough to keep a person genuinely busy."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "When should a startup build an in-house marketing team?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Hire in-house when marketing needs are constant, deeply tied to the product, and large enough to keep a full-time person genuinely busy — usually around or after Series A. Many companies start with a single in-house generalist who owns strategy while agencies or freelancers execute specialist work."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "What is the hybrid marketing model?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "The hybrid model is one in-house marketing lead or generalist who owns strategy and priorities, supported by an agency or freelancers for specialist, multi-channel execution. It's the most common and pragmatic setup for growing startups."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Can a marketing agency work alongside our in-house team or freelancer?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Yes. Many agencies, including Tilth, work alongside in-house teams and freelancers — often starting with a foundation audit that gives everyone a shared, honest picture of what's working before deciding who should own what."
                                    }
                              }
                        ]
                  }
            ]
      }
],
    faqHeading: `Agency vs freelancer vs in-house — FAQs`,
    faq: [
      { q: `Should an early-stage startup hire a marketing agency or a freelancer?`,
        a: `<p>Startups often start with a freelancer for a single, well-defined need because it's flexible and low-cost. An agency makes more sense once you need several channels working together and want tested playbooks rather than a single point of failure.</p>` },
      { q: `Is an agency or in-house team cheaper?`,
        a: `<p>It depends on scope, and the comparison is usually made wrong. A retainer isn't comparable to a salary line: in-house means total employer cost, not headline pay, plus tools, recruitment and management time, while an agency fee usually excludes media spend. External help is often cheaper for broad or intermittent needs because you're buying a fraction of several people; in-house gets more efficient when the work is steady enough to keep someone genuinely busy.</p>` },
      { q: `When should a startup build an in-house marketing team?`,
        a: `<p>When marketing needs are constant, tied to the product, and large enough to keep a full-time person busy — usually around or after Series A. Many start with one in-house generalist who owns strategy while agencies execute.</p>` },
      { q: `What is the hybrid marketing model?`,
        a: `<p>One in-house lead owning strategy and priorities, supported by an agency or freelancers for specialist, multi-channel execution. It's the most common setup for growing startups.</p>` },
      { q: `Can an agency work alongside our in-house team?`,
        a: `<p>Yes. Many agencies, including <a href="/marketing-agency-bengaluru/">Tilth</a>, work alongside in-house teams and freelancers — often starting with a foundation audit so everyone shares an honest picture before deciding who owns what.</p>` },
    ],
    bio: { img: ``, html: `<strong>Sarvesh Pandey</strong> is Co-Founder | Growth &amp; Strategy at <a href="/">Tilth</a>. He writes about acquisition, growth strategy and marketing measurement.` },
    cta: { heading: `Not sure what to hire for yet?`, body: `A Foundation Audit shows you exactly what's working and what's broken — so you hire (agency, freelancer, or in-house) for the real gap, not a guessed one. No pitch attached.`,
      href: "/contact/", label: `Discuss your growth project` },
    bodyHtml: `<p>When marketing starts to matter, the hiring question arrives fast — and the wrong call is expensive in both directions. Hire a full in-house team too early and you're paying salaries before you know what works. Lean on a cheap freelancer too long and growth stalls the moment you need more than one skill. This guide compares a <strong>marketing agency vs a freelancer vs an in-house team</strong> for an early-stage startup, so you can match the choice to your stage.</p>

    <h2>The quick comparison</h2>
    <div class="ctable-wrap">
    <div data-tbl><table data-stack class="ctable">
      <thead>
        <tr><th>Option</th><th>What you're really buying</th><th>Strongest when</th><th>Watch out for</th></tr>
      </thead>
      <tbody>
        <tr><td data-th="Option">Freelancer</td><td data-th="What you're really buying">Depth in one skill, bought by the hour or project</td><td data-th="Strongest when">The gap is specific, bounded and doesn't need coordinating</td><td data-th="Watch out for">Single point of failure; no continuity if they move on; you do the managing</td></tr>
        <tr><td data-th="Option">Agency</td><td data-th="What you're really buying">A fraction of several specialists, coordinated for you</td><td data-th="Strongest when">Several channels have to work together and you want tested playbooks</td><td data-th="Watch out for">Seniority varies; knowledge leaves with the contract unless you insist otherwise</td></tr>
        <tr><td data-th="Option">In-house</td><td data-th="What you're really buying">Dedicated attention and accumulated context</td><td data-th="Strongest when">The work is steady, central to the product and enough to fill a role</td><td data-th="Watch out for">Slow to hire and hard to reverse; one person can't be deep in everything</td></tr>
        <tr><td data-th="Option">Hybrid</td><td data-th="What you're really buying">In-house ownership plus external depth</td><td data-th="Strongest when">You need direction held internally and specialist hands externally</td><td data-th="Watch out for">Needs explicit ownership, or both sides assume the other is deciding</td></tr>
      </tbody>
    </table></div>
    </div>

    <h2>The cost comparison most founders get wrong</h2>
    <p>"Agency is expensive, freelancers are cheap, in-house is cheapest long term" is received wisdom and unreliable in all three directions. A retainer isn't comparable to a salary line: in-house means <strong>total employer cost</strong>, not headline pay, plus tools, recruitment and management time — and one salary buys one person's breadth, where the same money at an agency buys a fraction of several. An agency fee, meanwhile, usually excludes media spend and sometimes creative. Compare scope and exclusions, not headline figures. (We break the fee side down in <a href="/insights/marketing-agency-cost-india/">what a marketing agency costs in India</a>.)</p>

    <h2>Choose a freelancer when</h2>
    <ul>
      <li>The gap is one specific, bounded skill — a landing page, a burst of content, an ad account set up properly.</li>
      <li>You have the time and judgement to brief and manage them yourself.</li>
      <li>The work is intermittent, and you'd rather not carry it as a fixed cost.</li>
    </ul>
    <p>The catch is breadth and continuity: once needs span paid <em>and</em> SEO <em>and</em> tracking <em>and</em> creative, you're managing several freelancers or discovering the one you have is past their depth — and when they move on, the knowledge goes too.</p>

    <h2>Choose an agency when</h2>
    <ul>
      <li>Several channels have to work together, and somebody other than you should be coordinating them.</li>
      <li>You want access to specialists you couldn't justify hiring individually — paid, SEO, analytics, creative.</li>
      <li>You'd rather buy tested playbooks than fund the learning curve.</li>
      <li>You need capability quickly, and a hiring cycle is months you don't have.</li>
    </ul>
    <p>The trade-off is dependency. Agree up front who owns the accounts, data and documentation, so what's learned stays with you. The breadth the function eventually needs is laid out across our <a href="/services/">growth marketing services</a> — a fair scoping checklist whoever delivers it.</p>

    <blockquote>The question isn't "agency or in-house?" It's "what does this stage of the business actually need — and can I measure whether it's working?"</blockquote>

    <h2>Choose in-house when</h2>
    <ul>
      <li>The work is constant, central to the product, and genuinely fills a role.</li>
      <li>Accumulated context matters — a complex product, a specialist audience, a long sales cycle.</li>
      <li>You want the knowledge to compound inside the company rather than inside a supplier.</li>
      <li>Speed of iteration with product and sales matters more than channel depth.</li>
    </ul>
    <p>The trade-offs are real: hiring is slow and hard to reverse, and nobody is expert in paid, organic, lifecycle, brand and analytics at once. Too early, and you pay a senior salary for junior-breadth output — which is why <a href="/insights/first-marketing-hire-startup/">what your first marketing hire should be</a> is worth settling before the job is posted.</p>

    <h2>Use a hybrid when</h2>
    <p>The most pragmatic structure usually isn't a single choice. <strong>One in-house lead owns strategy, priorities and the relationship with the business; an agency or freelancers bring specialist depth.</strong> You get accountability and continuity without paying for breadth you can't keep busy. It only works with explicit ownership — write down who decides what, or both sides assume the other is. Where the external half is channel execution tied to revenue, that's <a href="/services/performance-marketing/">performance marketing</a>; where it's diagnosis, it isn't a staffing question yet.</p>

    <h2>Stage is a signal, not a rule</h2>
    <p>Funding stage correlates loosely — earlier companies lean external because needs are intermittent, later ones lean hybrid — but it's a weak proxy for what actually decides it: how steady and how broad the work is. A seed-stage company with one proven channel and daily workload may justify a hire before a Series A company still looking for its first.</p>

    <h2>The thing that matters more than who you hire</h2>
    <p>Here's what a decade of watching this play out taught me: <strong>whichever route you pick, it fails the same way if the foundation is broken.</strong> A freelancer scaling ads on bad tracking, an agency optimising toward the wrong conversion event, an in-house hire reporting numbers no one can trust — same problem, different payroll. Before you commit to anyone, get an honest read on whether your <a href="/insights/marketing-foundation-audit/">tracking, attribution, and targeting</a> are sound. That decision shapes whether <em>any</em> of these hires can succeed.</p>`
  },
  {
    slug: "audit-your-ad-spend",
    section: "Paid Ads",
    readTime: "5 min read",
    date: "17 Jun 2026",
    h1: `How to tell if your ad spend is actually profitable (a 5-minute self-audit)`,
    standfirst: `Busy dashboards are not the same as profit. Here are five checks you can run today to find out whether your ad budget is building the business — or quietly leaking out the bottom.`,
    bylineImg: ``,
    bylineWho: `Sarvesh Pandey &middot; Co-Founder | Growth &amp; Strategy`,
    meta: {
      "title": "Is your ad spend actually profitable? A 5-minute self-audit | Tilth",
      "description": "Busy dashboards aren't profit. Five checks to tell whether your ad budget is building the business or quietly leaking — from a foundation-first marketing agency.",
      "canonical": "https://wearetilth.com/insights/audit-your-ad-spend/",
      "robots": "index, follow",
      "ogTitle": "Is your ad spend actually profitable? A 5-minute self-audit",
      "ogDescription": "Five checks to tell whether your ad budget is building the business or quietly leaking out the bottom.",
      "ogType": "article",
      "ogImage": "https://wearetilth.com/assets/insight-cards/audit-your-ad-spend.webp",
      "ogLocale": null,
      "twTitle": "Is your ad spend actually profitable? A 5-minute self-audit",
      "twDescription": "Five checks to tell whether your ad budget is building the business or quietly leaking.",
      "twImage": "https://wearetilth.com/assets/insight-cards/audit-your-ad-spend.webp"
},
    schema: [
      {
            "@context": "https://schema.org",
            "@graph": [
                  {
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                              {
                                    "@type": "ListItem",
                                    "position": 1,
                                    "name": "Home",
                                    "item": "https://wearetilth.com/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 2,
                                    "name": "Insights",
                                    "item": "https://wearetilth.com/insights/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 3,
                                    "name": "Is your ad spend actually profitable?",
                                    "item": "https://wearetilth.com/insights/audit-your-ad-spend/"
                              }
                        ]
                  },
                  {
                        "@type": "BlogPosting",
                        "headline": "How to tell if your ad spend is actually profitable (a 5-minute self-audit)",
                        "description": "Busy dashboards aren't profit. Five checks to tell whether your ad budget is building the business or quietly leaking out the bottom.",
                        "image": "https://wearetilth.com/assets/insight-cards/audit-your-ad-spend.webp",
                        "datePublished": "2026-06-17",
                        "dateModified": "2026-11-07",
                        "inLanguage": "en-IN",
                        "url": "https://wearetilth.com/insights/audit-your-ad-spend/",
                        "mainEntityOfPage": "https://wearetilth.com/insights/audit-your-ad-spend/",
                        "articleSection": "Paid Ads",
                        "keywords": [
                              "ad spend profitability",
                              "marketing attribution",
                              "ROAS",
                              "paid ads audit",
                              "conversion tracking"
                        ],
                        "wordCount": 880,
                        "author": {
                              "@type": "Person",
                              "name": "Sarvesh Pandey",
                              "jobTitle": "Co-Founder | Growth & Strategy"
                        },
                        "publisher": {
                              "@type": "Organization",
                              "name": "Tilth",
                              "url": "https://wearetilth.com/",
                              "logo": {
                                    "@type": "ImageObject",
                                    "url": "https://wearetilth.com/assets/brand/logo-carbon.png"
                              }
                        }
                  }
            ]
      }
],
    faqHeading: null,
    faq: [
    ],
    bio: { img: ``, html: `<strong>Sarvesh Pandey</strong> is Co-Founder | Growth &amp; Strategy at <a href="/">Tilth</a>. He writes about acquisition, growth strategy and marketing measurement.` },
    cta: { heading: `Not sure where your spend is leaking?`, body: `That's exactly what the Foundation Audit is for. We'll review your current setup and tell you, honestly, what's broken — before you spend more.`,
      href: "/contact/", label: `Discuss your growth project` },
    bodyHtml: `<p>Platform dashboards report revenue. Businesses survive on contribution profit. Those two numbers can point in opposite directions for months, and the gap between them is where most ad budgets quietly stop working. This is the audit that closes it — five questions, in order, before anyone argues about creative.</p>

    <h2>1. Is your conversion event actually revenue?</h2>
    <p>Start here, because everything downstream inherits this error. Confirm the event your platforms optimise against is a completed order carrying its real value, not a button click, not a thank-you page that can be refreshed, not a lead you have not qualified. Then reconcile the count against your order system for a closed month. If the platform says 180 and your backend says 143, you do not have a performance problem yet — you have a measurement problem, and <a href="/insights/ga4-conversion-tracking/">getting GA4 conversion tracking right</a> is the prerequisite.</p>

    <h2>2. Do you know what one order actually leaves you?</h2>
    <p>Revenue is not margin and margin is not contribution. Take your average order value and subtract, honestly: cost of goods, payment gateway fees, shipping you absorb, packing and fulfilment, marketplace or platform commission where you sell through one, and the average discount actually redeemed rather than the one you intended. Then adjust for returns and cancellations, because a refunded order costs you the fulfilment and keeps none of the revenue.</p>
    <p>What remains is contribution per order — the only number that can pay for acquisition. Most teams discover it is materially smaller than the gross margin they had been using, which immediately changes what a sale is worth paying for.</p>

    <h2>3. What is your breakeven ROAS and your maximum CAC?</h2>
    <p>Once you have contribution per order, the thresholds follow arithmetically. Breakeven ROAS is the return at which advertising exactly consumes the contribution it generates; maximum CAC is the most you can pay for a customer before the order loses money. Work both out explicitly and write them down, because they convert every future campaign argument from taste into comparison.</p>
    <p>Worked through: if an order sells for 2,000 and contribution after all the costs above is 600, then advertising can spend up to 600 per order before the order breaks even — and the ROAS that corresponds to depends on your own numbers, not on anyone's benchmark. Our <a href="/tools/ad-spend-profitability-calculator/">ad spend profitability calculator</a> does this calculation with the full cost stack, including gateway and marketplace fees, discounting and return rate, so you get a breakeven ROAS and a maximum CAC you can actually hold campaigns to.</p>

    <blockquote>Platform ROAS answers whether the platform did its job. Contribution answers whether you should keep paying it.</blockquote>

    <h2>4. Are you separating new customers from returning ones?</h2>
    <p>Blended performance hides the thing you most need to see. If returning customers are counted in channel results, retargeting and branded search will always look excellent — they are being credited with revenue from people who already knew you. Split new-customer acquisition from repeat revenue and judge acquisition channels on the first only.</p>
    <p>Repeat purchase is where lifetime value arguments enter, and where they most often go wrong. It is reasonable to pay more than first-order contribution for a customer who reliably buys again — but only if you can show the repeat rate from your own cohort data, and only if your cash position can fund the gap until it arrives. An LTV assumption borrowed from a case study is not a reason to overspend.</p>

    <h2>5. Do you have one source of truth, and do you know its limits?</h2>
    <p>Every platform claims credit under its own attribution settings, which is why summing platform-reported revenue routinely exceeds what the business actually took. Pick one source for decisions — usually your order system, segmented by channel as well as you can — and treat platform numbers as directional signals about delivery rather than as accounting.</p>
    <p>Then hold the whole picture with a blended view: total marketing spend against total new-customer contribution, often tracked as MER. Blended cannot tell you which channel to cut, and channel-level cannot tell you whether the overall machine is profitable. You need both, and you need to know which question you are asking.</p>
    <p>Be careful with incrementality. Channel reports measure attributed conversions, not caused ones, and some share of what retargeting and brand search report would have happened anyway. The honest way to find out is <a href="/insights/geo-holdout-test-marketing/">a holdout or a deliberate spend change</a> observed over a full purchase cycle — not a dashboard comparison, and not a model you cannot audit.</p>

    <h2>6. Do you know your payback window?</h2>
    <p>Profitable and affordable are different tests. A customer who repays acquisition cost over nine months may be a good investment and still break a business that needs the cash in two. Decide the payback period your cash flow can carry, measure against it, and treat it as a constraint on growth rate rather than a detail.</p>

    <h2>Decision thresholds worth writing down</h2>
    <p>Set these once, in advance, so decisions stop being arguments: the breakeven ROAS and maximum CAC per product or category, the acceptable payback window, the new-customer share you require before counting a channel as acquisition, and the tolerance within which platform numbers may differ from your backend before you investigate. Review monthly against closed-month data rather than reacting to a bad week.</p>

    <h2>What good looks like</h2>
    <p>One revenue event you have reconciled against orders. Contribution per order calculated with the full cost stack, including returns and discounting. Breakeven ROAS and maximum CAC written down per category. New-customer performance reported separately from repeat. A blended view alongside channel detail, with one agreed source of truth and a known tolerance. A payback window your cash flow can actually fund.</p>
    <p>Get there and most spending decisions answer themselves. Building that layer is <a href="/services/growth-strategy-measurement/">growth strategy and measurement</a>, and running budgets against it afterwards is <a href="/services/performance-marketing/">performance marketing</a> — in that order, because scaling spend on numbers you cannot defend is how the gap at the top of this article opens in the first place.</p>`
  },
  {
    slug: "first-marketing-hire-startup",
    section: "Hiring",
    readTime: "8 min read",
    date: "12 Jul 2026",
    h1: `Your startup's first marketing hire: who to hire first`,
    standfirst: `Founders usually ask "SEO or paid ads person?" That's the wrong first question. Here's how to work out what's actually missing, how to benchmark compensation in India, and how to set the hire up so it doesn't quietly fail.`,
    bylineImg: ``,
    bylineWho: `Sarvesh Pandey &middot; Co-Founder | Growth &amp; Strategy`,
    meta: {
      "title": "Your Startup's First Marketing Hire: Who to Hire First (2026 Guide) | Tilth",
      "description": "Your startup's first marketing hire shouldn't be a specialist. How to diagnose what's actually missing, what Indian salary sources really say, and how to set the hire up to succeed.",
      "canonical": "https://wearetilth.com/insights/first-marketing-hire-startup/",
      "robots": "index, follow",
      "ogTitle": "Your startup's first marketing hire: who to hire first",
      "ogDescription": "It shouldn't be a specialist. How to diagnose what's missing, what Indian salary sources really say, and how to set the hire up to succeed.",
      "ogType": "article",
      "ogImage": "https://wearetilth.com/assets/insight-cards/first-marketing-hire-startup.webp",
      "ogLocale": null,
      "twTitle": "Your startup's first marketing hire: who to hire first",
      "twDescription": "How to diagnose what's missing, what the pay sources really say, and how to set the hire up to succeed.",
      "twImage": "https://wearetilth.com/assets/insight-cards/first-marketing-hire-startup.webp"
},
    schema: [
      {
            "@context": "https://schema.org",
            "@graph": [
                  {
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                              {
                                    "@type": "ListItem",
                                    "position": 1,
                                    "name": "Home",
                                    "item": "https://wearetilth.com/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 2,
                                    "name": "Insights",
                                    "item": "https://wearetilth.com/insights/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 3,
                                    "name": "Your startup's first marketing hire: who to hire first",
                                    "item": "https://wearetilth.com/insights/first-marketing-hire-startup/"
                              }
                        ]
                  },
                  {
                        "@type": "BlogPosting",
                        "headline": "Your startup's first marketing hire: who to hire first",
                        "description": "Your startup's first marketing hire shouldn't be a specialist. How to diagnose what is actually missing, what Indian salary sources really say, and how to set the hire up to succeed.",
                        "image": "https://wearetilth.com/assets/insight-cards/first-marketing-hire-startup.webp",
                        "datePublished": "2026-07-12",
                        "dateModified": "2026-12-23",
                        "inLanguage": "en-IN",
                        "url": "https://wearetilth.com/insights/first-marketing-hire-startup/",
                        "mainEntityOfPage": "https://wearetilth.com/insights/first-marketing-hire-startup/",
                        "articleSection": "Hiring",
                        "keywords": [
                              "first marketing hire",
                              "startup first marketing hire India",
                              "who to hire first marketing",
                              "generalist vs specialist marketer",
                              "growth marketer hire India"
                        ],
                        "wordCount": 1620,
                        "author": {
                              "@type": "Person",
                              "name": "Sarvesh Pandey",
                              "jobTitle": "Co-Founder | Growth & Strategy"
                        },
                        "publisher": {
                              "@type": "Organization",
                              "name": "Tilth",
                              "url": "https://wearetilth.com/",
                              "logo": {
                                    "@type": "ImageObject",
                                    "url": "https://wearetilth.com/assets/brand/logo-carbon.png"
                              }
                        }
                  },
                  {
                        "@type": "FAQPage",
                        "mainEntity": [
                              {
                                    "@type": "Question",
                                    "name": "Who should be a startup's first marketing hire?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Almost always a generalist growth marketer, not a channel specialist. Your first hire needs to run paid ads, write copy, fix tracking, and report on what's working, often all in the same week. A narrow specialist — a pure SEO hire or a pure paid-social hire — usually leaves gaps nobody else on the team can fill."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Should a startup's first marketing hire be a generalist or a specialist?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "A generalist, for the first hire specifically. Specialists earn more and go deeper on one channel, but a five-person startup doesn't yet have enough volume in any single channel to justify one. Bring in specialists — paid, SEO, content — once the generalist has proven which channels actually work and you're ready to scale them."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "What should a startup pay its first marketing hire in India?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Published Indian figures for growth marketing roles disagree widely, and most describe a growth marketing manager at a funded company rather than a startup's first generalist. Salary-platform models put the average base well above 20 lakh a year, crowd-sourced profiles sit in a similar place on tiny samples, and job-posting aggregators run lower. Treat any single number with suspicion, benchmark against live postings for your own city and stage, and budget total employer cost rather than headline CTC: tools, devices, recruitment and the management time the role consumes are all real."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "When should a startup make its first marketing hire?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Once you have product-market fit signal and a repeatable sales motion — typically somewhere between early traction and roughly $500K-$2M ARR for B2B, or once a founder can no longer personally keep up with content, ads, and reporting. Hiring marketing before that point usually means paying someone to market a product that still needs to change."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Should you hire an agency instead of a first marketing employee?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "They solve different problems. An agency brings breadth and specialist skill from day one but needs someone in-house to own strategy and feed them context. A first in-house generalist hire builds institutional knowledge but takes longer to cover every channel well. Many startups do both: a generalist hire who owns the roadmap, supported by an agency or freelancers for execution on specific channels."
                                    }
                              }
                        ]
                  }
            ]
      }
],
    faqHeading: `First marketing hire — FAQs`,
    faq: [
      { q: `Who should be a startup's first marketing hire?`,
        a: `<p>Almost always a generalist growth marketer, not a channel specialist. Your first hire needs to run paid ads, write copy, fix tracking, and report on what's working, often in the same week. A narrow specialist usually leaves gaps nobody else on the team can fill.</p>` },
      { q: `Should a startup's first marketing hire be a generalist or a specialist?`,
        a: `<p>A generalist, for the first hire specifically. Specialists earn more and go deeper on one channel, but a small startup doesn't yet have enough volume in any single channel to justify one. Bring in specialists once the generalist has proven which channels work.</p>` },
      { q: `What should a startup pay its first marketing hire in India?`,
        a: `<p>Published figures disagree widely, and most describe a growth marketing <em>manager</em> at a funded company rather than a startup's first generalist. Compare like-for-like roles and check whether figures represent base salary, total compensation or employer costs. Benchmark against live postings for your city and stage rather than any single average — and budget total employer cost, not headline CTC.</p>` },
      { q: `When should a startup make its first marketing hire?`,
        a: `<p>Consider a hire when you have product-market fit signals, a clear repeatable acquisition or sales process, sufficient runway, and enough recurring work to justify the role. The decision depends on workload and economics, not a universal ARR threshold.</p>` },
      { q: `Should you hire an agency instead of a first marketing employee?`,
        a: `<p>They solve different problems. An agency brings breadth and specialist skill from day one but needs someone in-house to own strategy. Many startups do both: a generalist hire who owns the roadmap, supported by an agency or freelancers for execution.</p>` },
    ],
    bio: { img: ``, html: `<strong>Sarvesh Pandey</strong> is Co-Founder | Growth &amp; Strategy at <a href="/">Tilth</a>. He writes about acquisition, growth strategy and marketing measurement.` },
    cta: { heading: `Give your first marketing hire a clean foundation`, body: `A Foundation Audit checks your tracking, attribution, and targeting before you bring someone on — so their first month is spent testing channels, not debugging broken data. No pitch attached.`,
      href: "/contact/", label: `Discuss your growth project` },
    bodyHtml: `<p>Most founders make the same mistake with their first marketing hire: they hire for the channel they're most worried about. Losing on SEO, so they hire an SEO person. Paid ads feel expensive, so they hire a media buyer. Six months later, half the marketing function has no owner and the specialist they hired is stuck waiting on tracking, content, and strategy that nobody else is doing. Your <strong>startup's first marketing hire</strong> needs to be built for a stage where almost nothing exists yet — not for a single channel.</p>

    <h2>The short answer: hire a generalist, not a specialist</h2>
    <p>Your first marketing hire should be a <strong>generalist growth marketer</strong> — someone who can run a small paid ads test, write landing page copy, fix a broken GA4 event, and report honestly on what worked, often in the same week. Not because specialists aren't valuable, but because at the stage of "we have one marketing hire," there isn't yet enough volume in any single channel to justify a narrow specialist. A brilliant SEO hire is wasted if nobody is fixing tracking, writing ad copy, or running the two or three channels you actually need to test first.</p>

    <p>This generalist is sometimes called a "founding marketer" or "growth marketer" — typically someone who has touched growth, content and paid channels at a previous startup and is comfortable being hands-on rather than directing an agency. A generalist by necessity, not because they failed to specialise.</p>

    <h2>Diagnose what's missing before you write a job description</h2>
    <p>The useful version of this decision starts with what's actually broken, not with a title. Six questions settle most of it:</p>
    <ul>
      <li><strong>What is the founder bottleneck?</strong> If marketing stalls because nobody has time, you need hands. If it stalls because nobody knows what to do next, hands won't help.</li>
      <li><strong>Is strategy missing, or execution?</strong> These are different hires at different prices, and conflating them is the most common first-hire mistake.</li>
      <li><strong>Does acquisition already work at all?</strong> A hire who inherits one channel that converts has a very different job from one asked to find the first.</li>
      <li><strong>How many channels does the business genuinely need?</strong> Two done properly beats five done badly, and it changes whether one person is enough.</li>
      <li><strong>How mature is your tracking?</strong> If GA4, the ad pixels and your CRM disagree about what a conversion is, the first quarter goes on <a href="/insights/ga4-conversion-tracking/">fixing measurement</a> rather than growth. Worth knowing before you hire, not after.</li>
      <li><strong>Who produces the creative?</strong> Paid social in particular runs on a creative cadence. If nobody can make new assets, the hire inherits a production problem dressed as a channel problem.</li>
    </ul>
    <p>Answer those honestly and you'll often find one person can't realistically cover the required disciplines — which is a useful finding, not a failure. The <a href="/insights/agency-vs-freelancer-vs-inhouse/">agency vs freelancer vs in-house</a> question and the "who's my first hire" question are the same decision from two angles.</p>

    <h2>When an agency or freelancer is the better interim move</h2>
    <p>Hiring is slow and hard to reverse. If the gap is one bounded skill, if you need several disciplines but only a few days a month of each, or if you don't yet know which channel deserves a salary, external help buys the answer before you commit to payroll. Especially when the immediate job is diagnostic rather than operational — working out why acquisition isn't converting is <a href="/services/growth-strategy-measurement/">measurement work</a>, and it doesn't need a permanent hire.</p>

    <h2>When to make the hire</h2>
    <p>Hire too early and you're paying someone to market a product that hasn't found its shape. Hire too late and growth stalls with a founder stretched across product, sales and marketing. As a rough guide:</p>
    <ul>
      <li><strong>Too early:</strong> before you have signal on who buys and why. Marketing can't fix an unclear product.</li>
      <li><strong>About right:</strong> early traction, a repeatable if manual sales or signup motion, and a founder who can no longer keep up with content, ads and reporting alongside everything else.</li>
      <li><strong>Too late:</strong> a year of ad hoc ads and content with nobody accountable for whether any of it worked.</li>
    </ul>

    <h2>What to pay — and why the published numbers disagree</h2>
    <p>We do not have a representative salary survey specifically for a startup's first marketing hire in India. Published estimates may describe a growth marketing <em>manager</em> at an established employer rather than a startup generalist. Compare the underlying source types:</p>

    <div data-tbl><table class="price-table">
      <thead>
        <tr><th>Source type</th><th>What it actually tells you</th></tr>
      </thead>
      <tbody>
        <tr><td data-th="Source type">Salary-platform model estimates</td><td data-th="What it actually tells you">Modelled from broad datasets; compare the role, seniority, city, sample and date before using any figure.</td></tr>
        <tr><td data-th="Source type">Crowd-sourced profile averages</td><td data-th="What it actually tells you">Self-reported, often from tiny samples. Directionally interesting, statistically thin.</td></tr>
        <tr><td data-th="Source type">Job-posting aggregates</td><td data-th="What it actually tells you">Closest to what's actually being offered now, and usually lower than platform models. The most useful of the four for a startup.</td></tr>
        <tr><td data-th="Source type">Content marketing "salary guides"</td><td data-th="What it actually tells you">Published by firms with an interest in the number. Commentary, not data.</td></tr>
      </tbody>
    </table><p class="price-note">Source types, not a rate card. When public sources disagree this much, the honest move is to read live postings rather than average weak data into a false average.</p></div>

    <p>Two things survive the uncertainty. Benchmark against live postings for your own city, stage and funding position — a seed-stage startup in Bengaluru and a Series C firm in Gurgaon aren't bidding in the same market for the same title. And budget <strong>total employer cost, not headline CTC</strong>: tools, devices, recruitment fees and the management time the role consumes are real money.</p>

    <p>One pattern holds across every source: a deep specialist costs more than the generalist you need first — a second reason to sequence specialists later. If the maths feels tight against your overall <a href="/insights/startup-marketing-budget-india/">marketing budget</a>, work it out before you post the job.</p>

    <blockquote>The best first marketing hire isn't the person who knows one channel best. It's the person who can find out which channel is worth knowing best.</blockquote>

    <h2>Red flags when hiring your first marketer</h2>
    <ul>
      <li><strong>They can't explain how they'd measure success</strong> before you've told them your goals.</li>
      <li><strong>Their portfolio is all execution, no strategy</strong> — fine for a fourth hire, risky for a first.</li>
      <li><strong>They've only ever worked inside a large marketing team</strong> with dedicated designers, analysts and ops — a very different job from doing all of it themselves.</li>
      <li><strong>They're vague about tracking and attribution</strong> — they'll scale spend on numbers nobody checked.</li>
    </ul>

    <h2>What the first 90 days should actually produce</h2>
    <p>Agree this before the offer, because a first marketer with no defined output drifts into activity. A reasonable ninety days ends with measurement you both trust, a written view of who buys and why drawn from real customers, two or three channels tested small enough to afford and long enough to read, and an honest recommendation about where the next rupee goes. Note what isn't on that list: a content calendar, a rebrand, a headline growth number. Those are outputs of a working system, not evidence you're building one.</p>

    <h2>How to set them up to succeed</h2>
    <p>The single biggest reason first marketing hires fail isn't the person — it's that they inherit a foundation nobody has checked. Tracking that double-counts conversions, ad accounts with stale pixels, unclear attribution between paid and organic. A strong generalist will eventually notice and fix these things, but every month spent debugging measurement is a month not spent testing channels. An independent read on tracking and targeting before they start is the cheapest way to make sure their first quarter is spent growing the business rather than untangling it — and if the gap turns out to be broader than one person, our <a href="/services/">growth marketing services</a> page is a fair checklist of what the function has to cover eventually, whoever ends up owning it.</p>`
  },
  {
    slug: "ga4-conversion-tracking",
    section: "Tracking",
    readTime: "6 min read",
    date: "17 Jun 2026",
    h1: `GA4 conversion tracking: the setup checklist before you scale ads`,
    standfirst: `If GA4 is reporting the wrong conversions, every decision downstream — which campaign to scale, which to cut — is built on a lie. Here's the checklist to get it right before you spend more.`,
    bylineImg: ``,
    bylineWho: `Sarvesh Pandey &middot; Co-Founder | Growth &amp; Strategy`,
    meta: {
      "title": "GA4 conversion tracking: the setup checklist before you scale ads | Tilth",
      "description": "Most GA4 conversion setups quietly report the wrong numbers — so every ad decision downstream is wrong. A practical checklist to get conversion tracking right before you scale spend.",
      "canonical": "https://wearetilth.com/insights/ga4-conversion-tracking/",
      "robots": "index, follow",
      "ogTitle": "GA4 conversion tracking: the setup checklist before you scale ads",
      "ogDescription": "Get conversion tracking right before you scale spend — a practical GA4 checklist for founders and marketers.",
      "ogType": "article",
      "ogImage": "https://wearetilth.com/assets/insight-cards/ga4-conversion-tracking.webp",
      "ogLocale": null,
      "twTitle": "GA4 conversion tracking: the setup checklist before you scale ads",
      "twDescription": "Get conversion tracking right before you scale spend — a practical GA4 checklist.",
      "twImage": "https://wearetilth.com/assets/insight-cards/ga4-conversion-tracking.webp"
},
    schema: [
      {
            "@context": "https://schema.org",
            "@graph": [
                  {
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                              {
                                    "@type": "ListItem",
                                    "position": 1,
                                    "name": "Home",
                                    "item": "https://wearetilth.com/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 2,
                                    "name": "Insights",
                                    "item": "https://wearetilth.com/insights/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 3,
                                    "name": "GA4 conversion tracking",
                                    "item": "https://wearetilth.com/insights/ga4-conversion-tracking/"
                              }
                        ]
                  },
                  {
                        "@type": "BlogPosting",
                        "headline": "GA4 conversion tracking: the setup checklist before you scale ads",
                        "description": "Most GA4 conversion setups quietly report the wrong numbers, so every ad decision downstream is wrong. A practical checklist to get conversion tracking right before you scale spend.",
                        "image": "https://wearetilth.com/assets/insight-cards/ga4-conversion-tracking.webp",
                        "datePublished": "2026-06-17",
                        "dateModified": "2026-11-07",
                        "inLanguage": "en-IN",
                        "url": "https://wearetilth.com/insights/ga4-conversion-tracking/",
                        "mainEntityOfPage": "https://wearetilth.com/insights/ga4-conversion-tracking/",
                        "articleSection": "Tracking",
                        "keywords": [
                              "GA4 conversion tracking",
                              "GA4 key events",
                              "Google Analytics 4 setup",
                              "purchase event GA4",
                              "conversion tracking"
                        ],
                        "wordCount": 880,
                        "author": {
                              "@type": "Person",
                              "name": "Sarvesh Pandey",
                              "jobTitle": "Co-Founder | Growth & Strategy"
                        },
                        "publisher": {
                              "@type": "Organization",
                              "name": "Tilth",
                              "url": "https://wearetilth.com/",
                              "logo": {
                                    "@type": "ImageObject",
                                    "url": "https://wearetilth.com/assets/brand/logo-carbon.png"
                              }
                        }
                  }
            ]
      }
],
    faqHeading: null,
    faq: [
    ],
    bio: { img: ``, html: `<strong>Sarvesh Pandey</strong> is Co-Founder | Growth &amp; Strategy at <a href="/">Tilth</a>. He writes about acquisition, growth strategy and marketing measurement.` },
    cta: { heading: `Not sure your tracking is telling the truth?`, body: `A Foundation Audit checks exactly this — your events, your conversions, and whether the number you're scaling on is real. No pitch attached.`,
      href: "/contact/", label: `Discuss your growth project` },
    bodyHtml: `<p>Most GA4 properties are collecting data. Far fewer are collecting data anyone should make a budget decision on. The gap is rarely the install — it is what got marked as important, what fires twice, and what was never verified before paid media started optimising against it. Work through these in order.</p>

    <h2>1. Mark the right events as key events</h2>
    <p>In GA4 the events that matter to the business are called <strong>key events</strong> — an event that measures an action particularly important to your success. You mark them on the Key events page in Admin. Everything else stays an ordinary event, which is fine: ordinary events are still collected and still reportable.</p>
    <p>Two practical cautions. First, be sparing. If twelve things are key events, nothing is, and every report becomes a negotiation about which number to believe. Second, renaming an event that is already marked as a key event removes its key-event status — changing only its parameters does not. That single behaviour explains a lot of conversions that silently vanished after a tagging tidy-up.</p>

    <h2>2. Send the revenue event with value and currency</h2>
    <p>A purchase that reports no value cannot support any decision about return. Send the ecommerce purchase event with <code>value</code>, <code>currency</code> and a stable <code>transaction_id</code>. The transaction ID is what lets you deduplicate later and reconcile against your backend, and it is the field most often left out.</p>
    <p>For lead generation the equivalent discipline is deciding what a lead is worth before you start optimising toward it. A form fill with no value assigned is just a count, and counts cannot be compared across channels with different qualification rates.</p>

    <h2>3. Find the duplicate events before they find you</h2>
    <p>Duplicates usually come from one of three places: the same tag deployed twice, once directly and once through a tag manager; a thank-you page that can be reloaded or revisited; or an event fired both on a button click and on the confirmation that follows. The symptom is a conversion count that exceeds your order count, which nobody notices while it flatters performance.</p>
    <p>Check against the backend, not against another analytics tool. If GA4 says 180 purchases and your order system says 143, the question is which 37 are not real.</p>

    <h2>4. Prefer the confirmation event to the thank-you page</h2>
    <p>Counting a thank-you page view as the conversion is convenient and fragile: the page can be bookmarked, refreshed, shared, or reached without ordering. An event fired at the point the order is actually created is harder to trigger accidentally. Where you have no choice but to rely on the page, at least carry the transaction ID so repeats can be identified and discarded.</p>

    <h2>5. Know what enhanced measurement is doing for you</h2>
    <p>Enhanced measurement collects a set of interactions with no code changes, and the detail matters when you start reporting on them. Page views are collected automatically and that collection cannot be switched off. The scroll event fires the first time 90% vertical depth becomes visible — it is not a general engagement measure. Outbound clicks do not fire for domains you have configured for cross-domain measurement, which is correct behaviour but surprises people. Site search looks for query parameters, defaulting to q, s, search, query and keyword, so a site using something else records nothing until it is added. Form interaction events are collected, but their parameters are only usable in reports once you create custom dimensions for them.</p>
    <p>Google also states plainly that it is your responsibility to ensure no personally identifiable information is collected. Worth re-reading if your URLs carry email addresses or order details in query strings.</p>

    <blockquote>If GA4 and your order system disagree, GA4 is not a second opinion. It is a hypothesis that failed a test.</blockquote>

    <h2>6. Fix cross-domain and referral noise before you trust sources</h2>
    <p>If your journey crosses domains — a separate checkout, a booking engine, a payment page — configure cross-domain measurement, and note the hard requirement: every page must use the same G- measurement ID from the same web data stream. Without it a single visitor becomes two users and two sessions, and the channel that introduced them loses the sale. Analytics carries identity across with a <code>_gl</code> parameter, so verify it survives the hop; redirects that strip it, JavaScript-triggered navigation, and scripts calling <code>Event.stopPropagation()</code> are the usual culprits.</p>
    <p>Separately, list unwanted referrals for domains that should not be credited as a traffic source — third-party payment processors being the standard case, where customers return from the gateway and the gateway appears to have sold your product. GA4 appends an <code>ignore_referrer</code> flag to matching events, and allows up to 50 such entries per data stream. One caveat worth knowing before you expect it to rewrite history: a session already referred by that domain can still be credited to it under last-non-direct-click attribution.</p>

    <h2>7. Verify in DebugView before you believe the reports</h2>
    <p>DebugView shows the events and user properties Analytics is collecting in real time, which is the only honest way to confirm a tag does what you think. Enable debug mode with Tag Assistant for your own session, or set <code>debug_mode: true</code> in your configuration to see it for all users, then open DebugView under Data display in Admin. Note that setting the parameter to false does not switch debug mode off — you remove it.</p>
    <p>One consent-related gotcha: where consent mode is in use and a visitor has not consented to Analytics cookies, their events will not appear in debug mode. An empty DebugView is not automatically a broken tag.</p>

    <h2>8. Understand what consent does to your totals</h2>
    <p>If you ask for analytics consent — and in many markets you must — a share of visitors will decline, and what you can observe about them changes. What happens next depends on how consent mode is implemented and whether the property qualifies for modelling, so this is worth establishing rather than assuming.</p>
    <p><a href="https://developers.google.com/tag-platform/security/concepts/consent-mode">Under a basic implementation</a>, tags are blocked until someone interacts with the banner and no data is sent for a visitor who declines — not even their consent state. Under an advanced implementation, tags load and send cookieless pings while consent is denied, and full measurement data only once consent is granted. Google documents that the advanced route is what enables modelling, and that blocking tags means you will not get modelled data filling the gaps.</p>
    <p>Where a property is eligible, GA4 can include modelled users and modelled key events in supported reports — core reports and explorations with event-scoped dimensions — and the data-quality icon tells you when estimated data is included. Eligibility has real conditions: consent mode implemented across the whole site, meaningful volumes of both denied and granted traffic over a rolling period, and the Blended reporting identity selected before modelled data is shown at all. Meeting the published thresholds still does not guarantee it. Modelling is also not applied everywhere — audiences, retention, user-level explorations, predictive metrics and BigQuery export are outside it.</p>
    <p>So treat consent state and modelling eligibility as part of reconciliation rather than assuming the shortfall equals your opt-out rate. Google publishes no figure for the size of that gap, and the honest position is that it depends on your implementation. Your order system remains the truth for revenue either way, and a period measured under different consent or modelling conditions is not directly comparable with this one.</p>

    <h2>9. Import to Google Ads deliberately</h2>
    <p><a href="https://support.google.com/analytics/answer/14710559">You can create a Google Ads conversion from a GA4 key event</a>. Import one — the revenue event — and be aware that Google Ads conversions do not appear in standard GA4 reports, so the two interfaces are not meant to tie out line for line. Importing several overlapping events is how bidding ends up optimising toward the same customer counted three ways. The same caution applies before you give <a href="/insights/ai-marketing-agents-paid-media/">AI marketing agents</a> access to the account.</p>

    <h2>What must be true before you scale paid media</h2>
    <p>One revenue event, marked as a key event, carrying value, currency and a transaction ID. Count reconciled against the backend within a tolerance you have written down. Cross-domain configured and verified if the journey crosses domains. Payment processors excluded from referrals. The event confirmed firing once in DebugView. One conversion imported to Google Ads. If any of those is missing, extra budget buys noise at scale.</p>
    <p>Getting a property to that state is the first half of <a href="/services/growth-strategy-measurement/">growth strategy and measurement</a>, and it is deliberately the work we do before touching <a href="/services/performance-marketing/">performance marketing</a> budgets. If you are chasing this because a channel stopped converting, <a href="/insights/meta-ads-not-converting/">the Meta-side version of the same audit</a> is the companion piece, and <a href="/insights/audit-your-ad-spend/">auditing whether that spend is profitable</a> is the step after both.</p>`
  },
  {
    slug: "google-ads-budget-india-startups",
    section: "Paid Ads",
    readTime: "8 min read",
    date: "7 Jun 2026",
    h1: `How much should you spend on Google Ads in India to start?`,
    standfirst: `"What's the minimum budget?" is the question every founder asks, and it's the wrong first one. Google publishes no minimum. Here's how to work a starting budget out of your own margin, your own cost-per-click and the number of conversions you need before the result means anything.`,
    bylineImg: ``,
    bylineWho: `Sarvesh Pandey &middot; Co-Founder | Growth &amp; Strategy`,
    meta: {
      "title": "How Much Should You Spend on Google Ads in India to Start? | Tilth",
      "description": "How to work out a starting Google Ads budget in India from your own numbers — target CAC, cost-per-click, conversion rate and the data you need before judging a test. No made-up minimums.",
      "canonical": "https://wearetilth.com/insights/google-ads-budget-india-startups/",
      "robots": "index, follow",
      "ogTitle": "How much should you spend on Google Ads in India to start?",
      "ogDescription": "Google publishes no minimum budget. Here's how to calculate a starting figure from your margin, your cost-per-click and the conversions you need to decide anything.",
      "ogType": "article",
      "ogImage": "https://wearetilth.com/assets/insight-cards/google-ads-budget-india-startups.webp",
      "ogLocale": null,
      "twTitle": "How much should you spend on Google Ads in India to start?",
      "twDescription": "How to calculate a starting Google Ads budget from your own numbers — not a rule of thumb.",
      "twImage": "https://wearetilth.com/assets/insight-cards/google-ads-budget-india-startups.webp"
},
    schema: [
      {
            "@context": "https://schema.org",
            "@graph": [
                  {
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                              {
                                    "@type": "ListItem",
                                    "position": 1,
                                    "name": "Home",
                                    "item": "https://wearetilth.com/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 2,
                                    "name": "Insights",
                                    "item": "https://wearetilth.com/insights/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 3,
                                    "name": "How much should you spend on Google Ads in India to start?",
                                    "item": "https://wearetilth.com/insights/google-ads-budget-india-startups/"
                              }
                        ]
                  },
                  {
                        "@type": "BlogPosting",
                        "headline": "How much should you spend on Google Ads in India to start?",
                        "description": "How to work out a starting Google Ads budget in India from your own numbers - target CAC, cost-per-click, conversion rate and the data you need before judging a test.",
                        "image": "https://wearetilth.com/assets/insight-cards/google-ads-budget-india-startups.webp",
                        "datePublished": "2026-06-07",
                        "dateModified": "2026-11-08",
                        "inLanguage": "en-IN",
                        "url": "https://wearetilth.com/insights/google-ads-budget-india-startups/",
                        "mainEntityOfPage": "https://wearetilth.com/insights/google-ads-budget-india-startups/",
                        "articleSection": "Paid Ads",
                        "keywords": [
                              "Google Ads budget India",
                              "how much to spend on Google Ads",
                              "Google Ads for startups India",
                              "starting Google Ads budget",
                              "Google Ads minimum budget"
                        ],
                        "wordCount": 1560,
                        "author": {
                              "@type": "Person",
                              "name": "Sarvesh Pandey",
                              "jobTitle": "Co-Founder | Growth & Strategy"
                        },
                        "publisher": {
                              "@type": "Organization",
                              "name": "Tilth",
                              "url": "https://wearetilth.com/",
                              "logo": {
                                    "@type": "ImageObject",
                                    "url": "https://wearetilth.com/assets/brand/logo-carbon.png"
                              }
                        }
                  },
                  {
                        "@type": "FAQPage",
                        "mainEntity": [
                              {
                                    "@type": "Question",
                                    "name": "Is there a minimum budget for Google Ads?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Google does not publish a minimum campaign budget. You set an average daily budget, and Google's own documentation states you will never pay more than twice that figure on any single day, or 30.4 times it in a month, for most campaigns. The practical floor is not a rule from Google but a question about your own numbers: can this budget buy enough conversions to tell you anything?"
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "How do I work out my starting Google Ads budget?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Start with the most you can afford to pay for a customer, which comes from your gross margin, not your revenue. Then estimate cost-per-click from Keyword Planner's top-of-page bid ranges and assume a conversion rate you can defend. Multiply the conversions you need for a decision by your expected cost per conversion, and spread that across the number of weeks you can afford to run. The result is your budget, and it is specific to you."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "How many conversions do I need before judging a Google Ads test?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Google recommends evaluating Smart Bidding over periods containing at least 30 conversions, or 50 for Target ROAS. That is a platform benchmark for judging a bidding strategy, not a statistical rule, and it is separate from eligibility, which differs by campaign type. Your own threshold depends on what you are testing and what a conversion is worth: a high-value B2B campaign can learn from fewer conversions when lead quality and pipeline data are available, while a high-volume ecommerce test may want considerably more."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Should I start with Search, Shopping or Performance Max?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "For a first test, a tightly scoped Search campaign is usually easiest to diagnose, because you can see which queries spent the money. Shopping suits product catalogues with a clean feed. Performance Max draws on all Google inventory from one campaign, which makes it powerful but harder to attribute when something goes wrong. Note that AI Max is not a campaign type - Google describes it as an optimisation layer you activate inside an existing Search campaign, and it turns on search term matching and asset features you can toggle individually."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "How do I know if my Google Ads budget is too small?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Divide your monthly budget by your expected cost per conversion. If the answer is in low single digits, the budget cannot produce a decision within a month at any level of skill, and the honest options are to narrow the targeting until the cost per conversion falls, extend the runway, or wait. A budget too small to generate a decision does not fail slowly - it tells you nothing at all."
                                    }
                              }
                        ]
                  }
            ]
      }
],
    faqHeading: `Google Ads budget for India startups — FAQs`,
    faq: [
      { q: `Is there a minimum budget for Google Ads?`,
        a: `<p>Google doesn't publish one. You set an average daily budget, and Google's documentation states you'll never pay more than twice that on a single day, or 30.4 times it in a month, for most campaigns. The real floor is a question about your numbers: can this budget buy enough conversions to tell you anything?</p>` },
      { q: `How do I work out my starting budget?`,
        a: `<p>Start with the most you can afford to pay for a customer — from gross margin, not revenue. Estimate cost-per-click from Keyword Planner's top-of-page bid ranges, assume a conversion rate you can defend, multiply the conversions you need by your expected cost per conversion, and spread that over the weeks you can afford to run.</p>` },
      { q: `How many conversions before I judge the test?`,
        a: `<p>Google recommends evaluating Smart Bidding over periods containing at least 30 conversions, or 50 for Target ROAS. That's a platform benchmark for judging a bidding strategy, not a statistical rule — and it's separate from eligibility, which differs by campaign type. Your own threshold depends on what you're testing and what a conversion is worth: a high-value B2B campaign can learn from fewer conversions when lead quality and pipeline data are available, while a high-volume ecommerce test may want considerably more.</p>` },
      { q: `Should I start with Search, Shopping or Performance Max?`,
        a: `<p>A tightly scoped Search campaign is usually easiest to diagnose, because you can see which queries spent the money. Shopping suits a clean product feed. Performance Max is powerful but harder to attribute. AI Max isn't a campaign type — Google describes it as an optimisation layer inside a Search campaign.</p>` },
      { q: `How do I know if my budget is too small?`,
        a: `<p>Divide the monthly budget by your expected cost per conversion. If the answer is in low single digits, no amount of skill produces a decision inside a month. Narrow the targeting until cost per conversion falls, extend the runway, or wait.</p>` },
    ],
    bio: { img: ``, html: `<strong>Sarvesh Pandey</strong> is Co-Founder | Growth &amp; Strategy at <a href="/">Tilth</a>. He writes about acquisition, growth strategy and marketing measurement.` },
    cta: { heading: `Get a Google Ads budget based on your numbers, not a guess`, body: `A Foundation Audit checks your tracking and works a realistic starting budget out of your own margin and category — so your first rupee of ad spend actually tells you something.`,
      href: "/contact/", label: `Discuss your growth project` },
    bodyHtml: `<p>"How much should I spend on Google Ads?" is usually the first question a founder asks before running paid ads in India. The uncomfortable answer is that nobody can give you a number without your numbers — and that what you're really looking for isn't a minimum spend, it's the point at which spend starts producing a decision. This guide walks through how to work a starting <strong>Google Ads budget for a startup in India</strong> out of your own margin and your own cost-per-click.</p>

    <h2>Google doesn't publish a minimum</h2>
    <p>Worth saying plainly, because a lot of advice implies otherwise: Google Ads has no stated minimum campaign budget. What you set is an <strong>average daily budget</strong>, and <a href="https://support.google.com/google-ads/answer/6385083">Google's own documentation is specific about how it's spent</a>. Daily spend varies — Google leans into days where clicks and conversions are likelier — but the variance is capped: for most campaigns you won't pay more than twice your average daily budget on any single day, or more than 30.4 times it in a month. The 30.4 isn't arbitrary; it's 365 divided by 12. So your monthly exposure is knowable before you launch.</p>

    <h2>Work out the ceiling before the floor</h2>
    <p>The first number isn't what you can spend. It's the most you can afford to pay for one customer, and it comes out of <strong>gross margin, not revenue</strong>. A ₹4,000 order at 25% margin leaves ₹1,000 of contribution; pay ₹1,200 to acquire it and you've bought a loss at scale. For a considered purchase, run the arithmetic one step further back — average deal value, times margin, times the rate at which leads become customers. Paying lead-level prices against customer-level expectations is the most common way a budget looks fine for two months and then doesn't.</p>

    <h2>Then the two numbers that set the floor</h2>
    <h3>Expected cost-per-click</h3>
    <p>Keyword Planner is the place to look, though Google requires billing information to be entered before basic features like keyword ideas are available. Don't hunt for a single "CPC" figure; that isn't what it gives you. The relevant columns are <strong>Top of page bid (low range)</strong> and <strong>(high range)</strong> — <a href="https://support.google.com/google-ads/answer/3022575">Google describes them as approximations</a> of the 20th and 80th percentile of bids over the last 30 days — and the forecast view separately estimates Clicks, Cost, Impressions, CTR and Avg. CPC for a given bid. Treat all of it as an order of magnitude: Google says forecasts rest on roughly a week of data, that new advertisers get all-advertiser averages, and that accuracy drops for small geographies, which describes most first campaigns in India rather precisely.</p>
    <h3>Expected conversion rate</h3>
    <p>This is where budget plans quietly fail, because the rate gets assumed rather than estimated. If you have organic or referral traffic to the same page, use that rate and discount it — paid traffic from a broad query is rarely as qualified as someone who came looking. If you have no data, say so in the plan and treat the first weeks as the exercise that produces the number.</p>

    <h2>How much evidence before the result means anything</h2>
    <p>Google publishes a figure here, and it's worth quoting precisely. To evaluate Smart Bidding results accurately, <a href="https://support.google.com/google-ads/answer/7065882">Google Ads recommends measuring performance over longer periods</a> containing <strong>at least 30 conversions</strong> — a month or more — and at least 50 for Target ROAS. (Google also notes that from June 2026 the strategies formerly called "Maximize conversions with a Target CPA" and "Maximize conversion value with a Target ROAS" are simply <strong>Target CPA</strong> and <strong>Target ROAS</strong>.)</p>
    <p>That is a platform benchmark for judging a bidding strategy — not a statistical rule, and not automatically your decision threshold. Google doesn't present it as a significance test, and it notes that data recommendations vary by campaign type. It's also a different question from eligibility: Target CPA can be switched on with no conversion history at all, while Target ROAS carries its own per-campaign-type requirements, which for Search and Shopping are at least 15 conversions in the past 30 days. Being allowed to use a strategy and having enough data to judge it are not the same test.</p>
    <p>Your own threshold depends on what you're testing and what one conversion is worth. If you sell a large contract, a handful of enquiries with qualification and pipeline data attached can be more informative than thirty form fills, because the evidence lives downstream of the ad account. A high-volume ecommerce campaign may pass thirty in a week and still want considerably more before changing anything — especially when the real question is creative or landing page rather than bidding. Decide in advance what would change your mind and what you'd need to see to believe it, then check whether the budget can buy that.</p>

    <blockquote>A budget too small to generate a decision doesn't fail slowly. It just never tells you anything, and you pay for the silence.</blockquote>

    <h2>Illustrative arithmetic — not a benchmark</h2>
    <p>The numbers below are invented to show the shape of the calculation. Don't borrow them; they're arithmetic, not a market rate. The 30-conversion figure is borrowed from Google's Smart Bidding evaluation benchmark purely as an illustrative volume — substitute whatever evidence your own decision actually needs.</p>
    <div data-tbl><table class="price-table">
      <thead>
        <tr><th>Input</th><th>Illustrative figure</th></tr>
      </thead>
      <tbody>
        <tr><td data-th="Input">Most you can pay per customer (from margin)</td><td data-th="Illustrative figure">₹1,000</td></tr>
        <tr><td data-th="Input">Assumed cost-per-click</td><td data-th="Illustrative figure">₹30</td></tr>
        <tr><td data-th="Input">Assumed landing-page conversion rate</td><td data-th="Illustrative figure">2%</td></tr>
        <tr><td data-th="Input">Implied cost per conversion (₹30 ÷ 2%)</td><td data-th="Illustrative figure">₹1,500</td></tr>
        <tr><td data-th="Input">Illustrative evaluation volume</td><td data-th="Illustrative figure">30 conversions</td></tr>
        <tr><td data-th="Input">Implied spend at that volume (30 × ₹1,500)</td><td data-th="Illustrative figure">₹45,000</td></tr>
      </tbody>
    </table><p class="price-note">Illustrative arithmetic only. Substitute your own margin, bid range and conversion rate — the output changes completely, which is the point.</p></div>
    <p>Two things fall out of that immediately. The implied cost per conversion (₹1,500) is above the ceiling the margin allows (₹1,000), so the campaign isn't viable as specified — and you know that before spending, which is the whole value of the exercise. And ₹45,000 isn't the price of certainty; it's simply the spend these illustrative assumptions imply to reach thirty conversions. Spreading it over one month or two changes how fast that evidence arrives, not how much of it you get.</p>

    <h2>What else moves your number</h2>
    <ul>
      <li><strong>Search demand.</strong> Google can only capture demand that exists. Check query volume before you check your bank balance.</li>
      <li><strong>Geographic scope.</strong> One city is cheaper to saturate and faster to read than all of India.</li>
      <li><strong>Sales-cycle length.</strong> If the cycle is 60 days, a 30-day test measures leads, not customers.</li>
      <li><strong>Campaign type.</strong> Search is easiest to diagnose, because you can see which queries spent the money. Shopping needs a clean feed. Performance Max draws on all Google inventory from one campaign — strong once you have a baseline, awkward while you're still working out what's happening.</li>
      <li><strong>AI Max.</strong> Worth knowing what it isn't: Google describes it as an optimisation layer activated inside existing Search campaigns, not a campaign type. Switching it on enables search term matching plus text customisation and Final URL expansion, each toggleable. On a diagnostic first test, know which are on — they change what your spend reaches.</li>
      <li><strong>Runway.</strong> Three months you can sustain beats one month you can't. A campaign switched off mid-learning gives the worst return there is: full cost, no conclusion.</li>
    </ul>

    <h2>How to tell the budget is too small</h2>
    <p>One division settles it: monthly budget ÷ expected cost per conversion. If the answer is in low single digits, the campaign can't produce a decision inside a month and no amount of skill changes that. Three honest options then — narrow the targeting until cost per conversion drops (tighter keywords, one city, one product, your highest-intent queries), extend the runway so conversions accumulate, or don't start yet. Structuring tightly enough to learn on a small budget is a real discipline, and it's most of what good <a href="/services/paid-media/">paid media management</a> does in month one.</p>

    <h2>What eats the budget, and when to increase it</h2>
    <p>Founders usually assume a disappointing result means the budget was too small. In the accounts we audit, the more common cause is that <a href="/insights/ga4-conversion-tracking/">conversion tracking wasn't reporting correctly</a> — so automated bidding was optimising toward an incomplete signal, or none. Adding budget doesn't fix that; it spends the mistake faster. Run a quick <a href="/insights/audit-your-ad-spend/">ad spend self-audit</a> first; getting the signal right before spend scales is the core of <a href="/services/growth-strategy-measurement/">growth strategy and measurement</a>, and it's cheaper than any month of ads.</p>
    <p>Then increase only when you have a cost per acquisition you trust, measured over a window with enough conversions to be real, sitting inside the ceiling your margin allows. Scaling earlier doesn't accelerate learning — it multiplies whatever is or isn't working, at a higher price. Same logic as an overall <a href="/insights/startup-marketing-budget-india/">startup marketing budget</a>: the measurement has to be right before the number gets bigger.</p>`
  },
  {
    slug: "google-ads-vs-meta-ads-startup",
    section: "Paid Ads",
    readTime: "8 min read",
    date: "2 Jun 2026",
    h1: `Google Ads vs Meta Ads: which should a startup start with?`,
    standfirst: `You have a limited budget and can't run both channels well on day one. Here's the real difference between Google Ads and Meta Ads — capturing demand versus creating it — and a conditional way to decide which one earns your first rupee.`,
    bylineImg: ``,
    bylineWho: `Sarvesh Pandey &middot; Co-Founder | Growth &amp; Strategy`,
    meta: {
      "title": "Google Ads vs Meta Ads: Which Should a Startup Start With? | Tilth",
      "description": "Google Ads vs Meta Ads for startups: capturing existing demand versus creating it, the ten factors that actually decide which to start with, and why splitting a small budget usually fails.",
      "canonical": "https://wearetilth.com/insights/google-ads-vs-meta-ads-startup/",
      "robots": "index, follow",
      "ogTitle": "Google Ads vs Meta Ads: which should a startup start with?",
      "ogDescription": "Capturing demand versus creating it, the factors that decide which platform fits, and why splitting a small budget across both usually fails.",
      "ogType": "article",
      "ogImage": "https://wearetilth.com/assets/insight-cards/google-ads-vs-meta-ads-startup.webp",
      "ogLocale": null,
      "twTitle": "Google Ads vs Meta Ads: which should a startup start with?",
      "twDescription": "Capturing demand vs creating it, and how to decide which platform earns your first rupee.",
      "twImage": "https://wearetilth.com/assets/insight-cards/google-ads-vs-meta-ads-startup.webp"
},
    schema: [
      {
            "@context": "https://schema.org",
            "@graph": [
                  {
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                              {
                                    "@type": "ListItem",
                                    "position": 1,
                                    "name": "Home",
                                    "item": "https://wearetilth.com/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 2,
                                    "name": "Insights",
                                    "item": "https://wearetilth.com/insights/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 3,
                                    "name": "Google Ads vs Meta Ads: which should a startup start with?",
                                    "item": "https://wearetilth.com/insights/google-ads-vs-meta-ads-startup/"
                              }
                        ]
                  },
                  {
                        "@type": "BlogPosting",
                        "headline": "Google Ads vs Meta Ads: which should a startup start with?",
                        "description": "Google Ads vs Meta Ads for startups: capturing existing demand versus creating it, the factors that actually decide which to start with, and why splitting a small budget usually fails.",
                        "image": "https://wearetilth.com/assets/insight-cards/google-ads-vs-meta-ads-startup.webp",
                        "datePublished": "2026-06-02",
                        "dateModified": "2026-11-08",
                        "inLanguage": "en-IN",
                        "url": "https://wearetilth.com/insights/google-ads-vs-meta-ads-startup/",
                        "mainEntityOfPage": "https://wearetilth.com/insights/google-ads-vs-meta-ads-startup/",
                        "articleSection": "Paid Ads",
                        "keywords": [
                              "Google Ads vs Meta Ads",
                              "Google Ads vs Facebook Ads India",
                              "which ad platform for startup",
                              "Meta Ads vs Google Ads startup",
                              "paid ads for startups India"
                        ],
                        "wordCount": 1360,
                        "author": {
                              "@type": "Person",
                              "name": "Sarvesh Pandey",
                              "jobTitle": "Co-Founder | Growth & Strategy"
                        },
                        "publisher": {
                              "@type": "Organization",
                              "name": "Tilth",
                              "url": "https://wearetilth.com/",
                              "logo": {
                                    "@type": "ImageObject",
                                    "url": "https://wearetilth.com/assets/brand/logo-carbon.png"
                              }
                        }
                  },
                  {
                        "@type": "FAQPage",
                        "mainEntity": [
                              {
                                    "@type": "Question",
                                    "name": "Should a startup start with Google Ads or Meta Ads?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Start with Google Ads if people already search for what you sell and you can prove it with query volume. Start with Meta Ads if the product has to be seen or explained before anyone would know to search for it, and you can produce enough creative to keep testing. Neither platform is better in general. The deciding question is whether the demand already exists, followed by whether you have the creative capacity or the landing-page readiness that each one demands."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Which is cheaper in India, Google Ads or Meta Ads?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Cost-per-click is not a fair comparison between the two, because they are not selling the same thing. A Google click typically comes from someone who described their need in a search box; a Meta click typically comes from someone who was interrupted. Published cost figures for either platform in India age quickly and vary enormously by category, audience and creative, so the only numbers worth planning against are the ones your own account produces. Compare cost per qualified lead or cost per order instead."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Is Meta Ads good for B2B startups?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "It can work for awareness and for re-engaging people who already visited, but a B2B buyer with a defined need and a budget usually searches. For direct lead generation with a short path to a conversation, search tends to be the stronger first channel. Meta becomes more useful once you have enough traffic and conversion data for audience building to mean something."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Can I run Google Ads and Meta Ads at the same time as a startup?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "You can, but a constrained budget split across two platforms often leaves neither with enough volume to answer the question you launched it to answer. Google recommends at least 30 conversions when evaluating Smart Bidding performance, which is a platform benchmark for judging a bidding strategy rather than a universal campaign minimum. Work out what evidence your own objective, sales cycle and conversion value require, then check whether half the budget can buy it. Prove one channel, then add the second with a budget that can support it."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Do I need different tracking for Google Ads and Meta Ads?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Yes. Each platform has its own conversion measurement - Google Ads conversion tracking on one side, the Meta pixel plus the Conversions API on the other - and they are configured separately. GA4 is a useful independent reference point rather than the thing that feeds either platform. Expect the three sets of numbers to disagree, because they count differently; what matters is that each one is set up correctly and that you know which one you are making decisions with."
                                    }
                              }
                        ]
                  }
            ]
      }
],
    faqHeading: `Google Ads vs Meta Ads for startups — FAQs`,
    faq: [
      { q: `Should a startup start with Google Ads or Meta Ads?`,
        a: `<p>Google if people already search for what you sell and query volume proves it. Meta if the product has to be seen or explained before anyone would know to search, and you can produce enough creative to keep testing. The deciding question is whether the demand already exists — then whether you have the creative capacity or landing-page readiness each one demands.</p>` },
      { q: `Which is cheaper in India, Google Ads or Meta Ads?`,
        a: `<p>Cost-per-click isn't a fair comparison — they aren't selling the same thing. Published cost figures for either platform age quickly and swing wildly by category and creative, so the only numbers worth planning against are your own. Compare cost per qualified lead or per order instead.</p>` },
      { q: `Is Meta Ads good for B2B startups?`,
        a: `<p>It works for awareness and for re-engaging past visitors, but a B2B buyer with a defined need and a budget usually searches. For direct lead generation, search tends to be the stronger first channel. Meta gets more useful once you have enough conversion data for audience building to mean something.</p>` },
      { q: `Can I run both at the same time as a startup?`,
        a: `<p>You can, but a constrained budget split two ways often leaves neither platform with enough volume to answer the question you launched it to answer. Google recommends at least 30 conversions when evaluating Smart Bidding performance — a platform benchmark for judging a bidding strategy, not a universal campaign minimum. Work out what evidence your own objective, sales cycle and conversion value require, then check whether half the budget can buy it.</p>` },
      { q: `Do I need different tracking for each platform?`,
        a: `<p>Yes. Google Ads conversion tracking and the Meta pixel plus Conversions API are configured separately, and GA4 is an independent reference rather than the feed for either. Expect the three to disagree; what matters is that each is set up correctly and you know which one you're deciding with.</p>` },
    ],
    bio: { img: ``, html: `<strong>Sarvesh Pandey</strong> is Co-Founder | Growth &amp; Strategy at <a href="/">Tilth</a>. He writes about acquisition, growth strategy and marketing measurement.` },
    cta: { heading: `Not sure which platform fits your business?`, body: `A Foundation Audit looks at your category, buyer behaviour, and current tracking to recommend a starting channel — and confirms your numbers will be trustworthy once you spend.`,
      href: "/contact/", label: `Discuss your growth project` },
    bodyHtml: `<p>"Should we start with Google or Meta?" comes up in nearly every first conversation we have with a founder. It's a fair question, and the honest answer is that it depends mostly on whether people are already searching for what you sell — and after that, on which platform your business is actually ready to feed. This guide sets out <strong>Google Ads vs Meta Ads for startups</strong> as a conditional decision rather than a verdict, because anyone telling you one of them always comes first is selling you their own skill set.</p>

    <h2>The real distinction: capturing demand vs creating it</h2>
    <p>Google Ads captures <strong>demand that already exists</strong>. Someone describes their problem in a search box — "running shoes for flat feet", "GST software for small business" — and you appear at the moment they're looking. The intent came from them, which is why conversion rates tend to be higher and why you pay more for the privilege of standing in front of it.</p>
    <p>Meta Ads has to <strong>create demand</strong>. Nobody scrolling Instagram was looking for you, so the ad has to earn attention and make a stranger reconsider their afternoon. That's a harder job per impression, which is why creative quality matters far more on Meta than on Search, and why more of its clicks come from people who weren't going to buy today. When <a href="/insights/meta-ads-not-converting/">Meta conversion rates look lower</a> than Google's, that's usually a difference in intent rather than a fault — though tracking should always be the first thing you rule out. Neither platform is better; they're different jobs, and they cost differently because of it.</p>

    <blockquote>Google answers a question someone already asked. Meta has to make them ask it. The budget that works for one is rarely the budget that works for the other.</blockquote>

    <h2>Why the cost comparison people want doesn't exist</h2>
    <p>Founders usually want a table of Indian cost-per-click and cost-per-thousand figures for both platforms. We've removed ours, because it did more harm than good: published averages swing enormously by category, audience, season and creative quality, they date within months, and they invite exactly the wrong comparison. A cheaper Meta click that never converts is more expensive than a costlier Google click that does.</p>
    <p>What you can get is your own forecast instead of someone's average. Google's Keyword Planner gives <strong>Top of page bid (low range)</strong> and <strong>(high range)</strong> — approximations of the 20th and 80th percentile of bids over the last 30 days — plus forecast estimates of clicks, cost and average CPC for a given bid. Meta's campaign setup gives its own delivery estimates before you publish. Both are rough, and both beat a blog's national average. Then compare the number that actually settles it: <a href="/insights/google-ads-budget-india-startups/">cost per qualified lead or per order</a>.</p>

    <h2>Ten questions that actually decide it</h2>
    <p>Work through these honestly. The answers usually point one way before you reach the end.</p>
    <div data-tbl><table data-stack class="price-table">
      <thead>
        <tr><th>Question</th><th>Points to Google</th><th>Points to Meta</th></tr>
      </thead>
      <tbody>
        <tr><td data-th="Question">Does search demand for your category already exist?</td><td data-th="Points to Google">Yes — measurable query volume</td><td data-th="Points to Meta">No — the need isn't searchable yet</td></tr>
        <tr><td data-th="Question">Can a buyer describe what they want in words?</td><td data-th="Points to Google">Yes, in a search box</td><td data-th="Points to Meta">Not really — it has to be shown</td></tr>
        <tr><td data-th="Question">Is the product visual or demonstrable?</td><td data-th="Points to Google">Not especially</td><td data-th="Points to Meta">Strongly — it sells on sight</td></tr>
        <tr><td data-th="Question">How long is the buying cycle?</td><td data-th="Points to Google">Short, or urgent need</td><td data-th="Points to Meta">Longer, needs nurturing</td></tr>
        <tr><td data-th="Question">What's the order or contract value?</td><td data-th="Points to Google">Higher — absorbs a dearer click</td><td data-th="Points to Meta">Lower — needs cheap reach and volume</td></tr>
        <tr><td data-th="Question">Is your conversion tracking already verified?</td><td data-th="Points to Google">Either way — fix this first</td><td data-th="Points to Meta">Either way — fix this first</td></tr>
        <tr><td data-th="Question">Is the landing page ready for cold traffic?</td><td data-th="Points to Google">Needs to answer one query well</td><td data-th="Points to Meta">Needs to explain and persuade from scratch</td></tr>
        <tr><td data-th="Question">Can you produce new creative every few weeks?</td><td data-th="Points to Google">Not essential</td><td data-th="Points to Meta">Essential — creative is the lever</td></tr>
        <tr><td data-th="Question">Do you have traffic and conversion history to build audiences from?</td><td data-th="Points to Google">Helpful, not required</td><td data-th="Points to Meta">Makes a real difference</td></tr>
        <tr><td data-th="Question">Can the budget reach a decision on one platform?</td><td data-th="Points to Google">If no, pick one and narrow it</td><td data-th="Points to Meta">If no, pick one and narrow it</td></tr>
      </tbody>
    </table><p class="price-note">A decision aid, not a scorecard. Two or three strong signals in one column usually settle it.</p></div>

    <h2>The creative capacity question nobody asks early enough</h2>
    <p>This factor decides the outcome more often than any other and almost never gets discussed before launch. On Search, your ad is text against a known query and a campaign can run for weeks on the same assets. On Meta, <a href="/insights/paid-social-creative-testing-framework/">creative fatigue is the normal state of affairs</a>: performance decays, and new creative is how you recover it. If nobody on your team can produce new concepts every few weeks, Meta will look like a platform problem when it's a production problem. Be honest about that capacity before choosing. Matching channel choice to what a team can actually sustain is most of what sensible <a href="/services/performance-marketing/">performance marketing</a> planning involves.</p>

    <h2>Why splitting a small budget usually fails</h2>
    <p>A mature programme runs both: search to capture demand, Meta to build and re-engage the audiences that create it. But the maths of starting with both is unkind. Splitting a constrained test budget across two platforms often leaves neither with enough volume to answer the question you launched it to answer. <a href="https://support.google.com/google-ads/answer/7065882">Google does recommend at least 30 conversions</a> when evaluating Smart Bidding performance, but that's a platform benchmark for judging a bidding strategy, not a universal campaign minimum — work out the evidence your own objective, sales cycle and conversion value actually require, then check whether half the budget can buy it. Usually it can't, and you've paid for two shrugs instead of one answer. Proving one channel cleanly, then funding the second properly, gets you to a two-channel programme faster than starting there.</p>

    <h2>The tracking prerequisite for either platform</h2>
    <p>Whichever you pick, the platform's own reporting is an interested party, not a source of truth. The two are measured separately: Google Ads has its own conversion tracking, Meta has the pixel plus the Conversions API, and each is configured in its own place. GA4 sits alongside as an independent reference, counting differently again. Expect the three to disagree — that's normal, not in itself a fault — but know which number you're deciding with and be able to explain the gap. Getting that architecture right before spend scales is what <a href="/services/growth-strategy-measurement/">measurement work</a> is for; running the channel well afterwards is <a href="/services/paid-media/">paid media</a>. Before committing budget to either, run a quick <a href="/insights/audit-your-ad-spend/">ad spend self-audit</a>.</p>`
  },
  {
    slug: "marketing-agency-cost-india",
    section: "Hiring",
    readTime: "8 min read",
    date: "23 Jun 2026",
    h1: `How much does a digital marketing agency cost in India?`,
    standfirst: `Most pricing guides give you a range without saying whose prices they are. This one compares monthly fees that named Indian providers publish themselves, then shows what those fees leave out.`,
    bylineImg: ``,
    bylineWho: `Sarvesh Pandey &middot; Co-Founder | Growth &amp; Strategy`,
    meta: {
      "title": "Digital Marketing Agency Charges in India: Published Prices Compared | Tilth",
      "description": "Named Indian providers' published monthly fees for SEO, ads and social media, what each price leaves out, and how to work out the full cost with ad spend and GST.",
      "canonical": "https://wearetilth.com/insights/marketing-agency-cost-india/",
      "robots": "index, follow",
      "ogTitle": "How much does a digital marketing agency cost in India?",
      "ogDescription": "Published monthly fees from named Indian providers, what they leave out, and how to compare two quotes.",
      "ogType": "article",
      "ogImage": "https://wearetilth.com/assets/insight-cards/marketing-agency-cost-india.webp",
      "ogLocale": null,
      "twTitle": "How much does a digital marketing agency cost in India?",
      "twDescription": "Published monthly fees from named Indian providers, what they leave out, and how to compare two quotes.",
      "twImage": "https://wearetilth.com/assets/insight-cards/marketing-agency-cost-india.webp"
},
    schema: [
      {
            "@context": "https://schema.org",
            "@graph": [
                  {
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                              {
                                    "@type": "ListItem",
                                    "position": 1,
                                    "name": "Home",
                                    "item": "https://wearetilth.com/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 2,
                                    "name": "Insights",
                                    "item": "https://wearetilth.com/insights/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 3,
                                    "name": "How much does a digital marketing agency cost in India?",
                                    "item": "https://wearetilth.com/insights/marketing-agency-cost-india/"
                              }
                        ]
                  },
                  {
                        "@type": "BlogPosting",
                        "headline": "How much does a digital marketing agency cost in India?",
                        "description": "Named Indian providers' published monthly fees for SEO, ads and social media, what each price leaves out, and how to work out the full cost with ad spend and GST.",
                        "image": "https://wearetilth.com/assets/insight-cards/marketing-agency-cost-india.webp",
                        "datePublished": "2026-06-23",
                        "dateModified": "2026-12-27",
                        "inLanguage": "en-IN",
                        "url": "https://wearetilth.com/insights/marketing-agency-cost-india/",
                        "mainEntityOfPage": "https://wearetilth.com/insights/marketing-agency-cost-india/",
                        "articleSection": "Hiring",
                        "keywords": [
                              "digital marketing agency cost in India",
                              "marketing agency pricing India",
                              "how much does a marketing agency cost",
                              "SEO cost India",
                              "PPC management cost India"
                        ],
                        "wordCount": 1670,
                        "author": {
                              "@type": "Person",
                              "name": "Sarvesh Pandey",
                              "jobTitle": "Co-Founder | Growth & Strategy"
                        },
                        "publisher": {
                              "@type": "Organization",
                              "name": "Tilth",
                              "url": "https://wearetilth.com/",
                              "logo": {
                                    "@type": "ImageObject",
                                    "url": "https://wearetilth.com/assets/brand/logo-carbon.png"
                              }
                        }
                  },
                  {
                        "@type": "FAQPage",
                        "mainEntity": [
                              {
                                    "@type": "Question",
                                    "name": "How much does a digital marketing agency cost in India per month?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Published figures cluster around a monthly retainer of roughly Rs 25,000 to Rs 2,50,000, with small businesses and early-stage startups usually quoted at the lower end and multi-channel programmes well above it. Treat that as the range you are likely to be quoted rather than an established fact: there is no independent survey of Indian agency pricing, and almost every public figure is published by an agency with an interest in where the number sits. The fee is normally separate from the ad spend you pay to platforms."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Is ad spend included in the marketing agency fee?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Usually no. Most agencies charge a management fee or retainer for strategy and execution, and you pay the ad budget directly to Google, Meta or other platforms on top. Always confirm whether a quoted price includes media spend, and whether tools, creative production and landing pages are inside or outside the fee. That single question removes most budget surprises."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Why do marketing agency prices vary so much in India?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Because the word agency covers wildly different amounts of work. Price moves with the number of channels, how much creative is produced each month, whether tracking and analytics work is included, whether landing pages and conversion work are in scope, the geographies targeted, reporting depth, how much senior strategy time you actually get, and the size of the media budget being managed. A low-cost package and a six-figure retainer are usually buying different things, not the same thing at different prices."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Is a cheaper marketing agency a good idea?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Sometimes, if the scope genuinely matches what you need. The risk is not the price itself but what gets quietly left out at that price - usually the unglamorous foundation work of tracking, attribution and targeting. You then pay less per month and lose more of your ad spend to decisions made on numbers you cannot trust. Compare what is included, not the headline figure."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "How much should a small business or startup budget for marketing in India?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Work from what the business can sustain for several months rather than a published range, split it explicitly into agency fee and media budget, and make sure both can run long enough to evaluate the objective you actually agreed. Where that objective is bidding performance, <a href=\"https://support.google.com/google-ads/answer/7065882\">Google's 30-conversion guidance</a> (50 for Target ROAS) is one useful signal. For low-volume or long-cycle businesses, whether those conversions became qualified pipeline and revenue usually matters more than reaching any particular count."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "How much does Tilth charge?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "The first conversation is free, so pricing reflects what actually needs fixing rather than a one-size package. If the problem needs deeper diagnosis, we scope a paid Foundation Audit around it. A typical audit takes one to two weeks, depending on scope."
                                    }
                              }
                        ]
                  }
            ]
      }
],
    faqHeading: `Marketing agency cost in India: FAQs`,
    faq: [
      { q: `How much does a digital marketing agency cost in India per month?`,
        a: `<p>In the published plans compared here, checked on 27 December 2026, prices start at ₹10,000 a month for local SEO or a small Google Ads account. The highest listed plan is a B2B programme at ₹2,75,000 a month. This is the spread of the plans compared, not a market average, and GST treatment varies.</p>` },
      { q: `How much does SEO cost in India?`,
        a: `<p>The three providers in our SEO table publish monthly plans from ₹10,000, including GST, to ₹2,45,000 plus GST. The highest price is for programmatic SEO, which builds large sets of pages; the other plans cost ₹1,00,000 or less. Separately, Nico Digital reports a median of ₹75,000 before GST across 53 SEO and AI search retainers it quoted between March 2025 and November 2026.</p>` },
      { q: `How much does digital marketing cost in Bengaluru?`,
        a: `<p>Two of the providers compared here are based in Bengaluru. SocialOrange lists SEO from ₹45,000 a month, ads management from ₹35,000 and social media from ₹40,000. Mediaverse Digital <a href="https://www.themediaverse.in/digital-marketing/pricing">lists</a> SEO from ₹40,000, or ₹15,000 for local SEO only, ads management from ₹25,000 and social media from ₹30,000. All of these are before GST. Two price lists can't show whether Bengaluru costs more than other cities. If you want local help, see how we work as a <a href="/marketing-agency-bengaluru/">marketing agency in Bengaluru</a>.</p>` },
      { q: `Is ad spend included in the agency fee?`,
        a: `<p>No. None of the four ads management providers compared here includes it. You pay the ad budget separately. Ask about creative, landing pages and tools as well, because those may also be extra.</p>` },
      { q: `Do agency prices in India include GST?`,
        a: `<p>Some do and some don't. Of the seven price lists compared here, two include GST and five add it on top. Ask before you compare, because 18% on a ₹50,000 fee adds ₹9,000 a month.</p>` },
      { q: `How much does Tilth charge?`,
        a: `<p>We don't publish a fixed price, so we aren't in the tables above. The first conversation is free. If the problem needs deeper diagnosis, we'll scope a paid <a href="/contact/">Foundation Audit</a> around it. A typical audit takes 1 to 2 weeks, depending on scope.</p>` },
    ],
    bio: { img: ``, html: `<strong>Sarvesh Pandey</strong> is Co-Founder | Growth &amp; Strategy at <a href="/">Tilth</a>. He writes about acquisition, growth strategy and marketing measurement.` },
    cta: { heading: `Find out what you actually need to spend`, body: `A Foundation Audit shows you what's working, what's leaking, and what's worth paying to fix first, so you scope an agency around reality, not a guess. No pitch attached.`,
      href: "/contact/", label: `Discuss your growth project` },
    bodyHtml: `<p>In the published plans compared below, a <strong>digital marketing agency in India</strong> charges from ₹10,000 a month for local SEO or a small Google Ads account. The highest listed plan, a B2B programme covering content, ads and account-based marketing, costs ₹2,75,000 a month. Every ads plan here excludes ad spend, and five of the seven price lists add GST on top.</p>
    <div data-tbl><table data-stack class="price-table">
      <thead>
        <tr><th>Service</th><th>Providers compared</th><th>Lowest listed plan</th><th>Highest listed plan</th></tr>
      </thead>
      <tbody>
        <tr><td data-th="Service">SEO</td><td data-th="Providers compared">3</td><td data-th="Lowest listed plan">₹10,000, GST included</td><td data-th="Highest listed plan">₹2,45,000 plus GST</td></tr>
        <tr><td data-th="Service">Ads management</td><td data-th="Providers compared">4</td><td data-th="Lowest listed plan">₹10,000, GST included</td><td data-th="Highest listed plan">₹1,50,000 plus GST</td></tr>
        <tr><td data-th="Service">Social media</td><td data-th="Providers compared">3</td><td data-th="Lowest listed plan">₹12,999 plus GST</td><td data-th="Highest listed plan">₹1,00,000 plus GST</td></tr>
        <tr><td data-th="Service">Combined packages from SocialOrange</td><td data-th="Providers compared">1</td><td data-th="Lowest listed plan">₹55,000 plus GST</td><td data-th="Highest listed plan">₹2,75,000 plus GST</td></tr>
      </tbody>
    </table><p class="price-note">Published monthly fees from the plans compared below, some of them starting prices. Fees set as a percentage of ad spend can go higher.</p></div>
    <p>That is the spread of the plans we compared. It is not a market average, because agencies that publish their prices may not be typical of those that don't.</p>

    <h2>What Indian agencies publish</h2>
    <p>We checked these pages on 27 December 2026 and included a price only where the provider states it as its own. We left out general "market ranges" with no named source, and providers where we couldn't tell which of several published prices was current.</p>
    <p>To keep the tables short, we took the prices from one service page or price list for each provider and left out optional add-ons. Kohinoorr's GST terms come from its separate pricing guide. The tables therefore don't show everything a provider sells. Other prices on their sites include:</p>
    <ul>
      <li><strong>Before GST:</strong> The Digital Smarts lists <a href="https://www.thedigitalsmarts.com/packages-seo.php">SEO from ₹9,999</a> a month, or about ₹11,799 with GST. Mediaverse Digital lists <a href="https://www.themediaverse.in/digital-marketing/pricing">local SEO from ₹15,000, full SEO from ₹40,000 and ads management from ₹25,000</a>. Kohinoorr lists <a href="https://kohinoorr.in/digital-marketing-agency-pricing-india/">SEO and Google Ads management from ₹35,000 each, and social media from ₹30,000</a>. DigiStreet Media lists <a href="https://digistreetmedia.com/seo-company-in-india/">SEO plans from ₹50,000 to ₹2,00,000</a> and three <a href="https://digistreetmedia.com/services/social-media-marketing/">social media plans, starting at ₹1,00,000, ₹1,25,000 and ₹2,00,000</a>. The last two cost more than any social media plan in our table.</li>
      <li><strong>Including GST:</strong> Gaurav Tiwari lists <a href="https://gauravtiwari.org/services/local-seo-services/">local SEO from ₹18,000</a> a month, and <a href="https://gauravtiwari.org/services/google-ads-services/">Google Ads</a> or <a href="https://gauravtiwari.org/services/facebook-ads-services/">Meta Ads</a> management from ₹20,000 each.</li>
    </ul>
    <p>Some providers also show different figures or terms elsewhere on their sites, sometimes for the same service. Treat each price as what the linked page said that day, and get your own in writing. Plans differ in scope too, so read across each row before comparing the last column.</p>

    <h3>SEO</h3>
    <div data-tbl><table data-stack class="price-table">
      <thead>
        <tr><th>Provider</th><th>What the price covers</th><th>GST</th><th>Published monthly fee</th></tr>
      </thead>
      <tbody>
        <tr><td data-th="Provider"><span><a href="https://codingclave.com/blog/digital-marketing-cost-india">Codingclave</a>, Lucknow</span></td><td data-th="What the price covers">Three plans, starting with local SEO</td><td data-th="GST">Included</td><td data-th="Published monthly fee">₹10,000 / ₹25,000 / ₹45,000</td></tr>
        <tr><td data-th="Provider"><span><a href="https://gauravtiwari.org/services/freelance-seo-services/">Gaurav Tiwari</a>, freelancer</span></td><td data-th="What the price covers">Three plans; the upper two add content and link building</td><td data-th="GST">Included</td><td data-th="Published monthly fee">₹25,000 / ₹50,000 / ₹1,00,000</td></tr>
        <tr><td data-th="Provider"><span><a href="https://socialorange.in/digital-marketing-pricing-india/">SocialOrange</a>, Bengaluru</span></td><td data-th="What the price covers">SEO retainer; AI SEO; programmatic SEO</td><td data-th="GST">Extra</td><td data-th="Published monthly fee">₹45,000 / from ₹50,000 / ₹2,45,000</td></tr>
      </tbody>
    </table><p class="price-note">With 18% GST taken out, Codingclave's plans come to about ₹8,475, ₹21,186 and ₹38,136, and Gaurav Tiwari's to about ₹21,186, ₹42,373 and ₹84,746.</p></div>

    <h3>Google and Meta ads management</h3>
    <div data-tbl><table data-stack class="price-table">
      <thead>
        <tr><th>Provider</th><th>What the price covers</th><th>GST</th><th>Published monthly fee</th></tr>
      </thead>
      <tbody>
        <tr><td data-th="Provider"><span><a href="https://codingclave.com/blog/digital-marketing-cost-india">Codingclave</a>, Lucknow</span></td><td data-th="What the price covers">Google Search ads only, for ad spend up to ₹50,000; up to ₹1,50,000</td><td data-th="GST">Included</td><td data-th="Published monthly fee">₹10,000 / ₹15,000</td></tr>
        <tr><td data-th="Provider"><span><a href="https://socialorange.in/digital-marketing-pricing-india/">SocialOrange</a>, Bengaluru</span></td><td data-th="What the price covers">Management only; with creative; full funnel</td><td data-th="GST">Extra</td><td data-th="Published monthly fee">₹35,000 / ₹65,000 / ₹1,50,000</td></tr>
        <tr><td data-th="Provider"><span><a href="https://kohinoorr.in/performance-marketing-agency/">Kohinoorr</a>, Delhi NCR</span></td><td data-th="What the price covers">Meta alone; Meta and Google together. Its pages differ on what is included (see below)</td><td data-th="GST"><a href="https://kohinoorr.in/digital-marketing-agency-pricing-india/">Extra</a></td><td data-th="Published monthly fee">From ₹35,000 / ₹55,000</td></tr>
        <tr><td data-th="Provider"><span><a href="https://digistreetmedia.com/google-ads-agency-india/">DigiStreet Media</a>, Noida</span></td><td data-th="What the price covers">Google Ads management. Creative and landing pages are quoted separately</td><td data-th="GST">Extra</td><td data-th="Published monthly fee">₹50,000 or 15% of ad spend, whichever is higher</td></tr>
      </tbody>
    </table><p class="price-note">Management fees only. In all four cases you pay the ad budget separately.</p></div>
    <p>DigiStreet Media's Google Ads rate falls to 10% of the whole budget at ₹20 lakh a month, 8% at ₹50 lakh and 4% at ₹1 crore. Its <a href="https://digistreetmedia.com/meta-ads-agency-india/">Meta ads page</a> uses the same rule, but its <a href="https://digistreetmedia.com/services/social-media-marketing/facebook-marketing/">Facebook</a> and <a href="https://digistreetmedia.com/services/social-media-marketing/instagram-marketing/">Instagram</a> pages list a different fee: ₹75,000 or 10% of ad spend, whichever is higher, plus GST, for budgets up to ₹10 lakh. Ask which rule applies if you also need Meta ads.</p>
    <p>Kohinoorr's pages differ on scope and on how the fee works. The page in the table lists ad creatives and landing pages as included, and promises a flat monthly fee instead of a percentage of ad spend. Its <a href="https://kohinoorr.in/meta-ads-agency/">Meta ads page</a> says fees start at ₹35,000 a month for a single channel, or ₹50,000 and above with creative production, and that larger budgets move to a percentage fee. Its <a href="https://kohinoorr.in/google-ads-agency/">Google Ads page</a> lists landing pages as included, but its FAQ says they are quoted separately. Get the inclusions and the fee model in writing.</p>

    <h3>Social media</h3>
    <div data-tbl><table data-stack class="price-table">
      <thead>
        <tr><th>Provider</th><th>What the price covers</th><th>GST</th><th>Published monthly fee</th></tr>
      </thead>
      <tbody>
        <tr><td data-th="Provider"><span><a href="https://www.thedigitalsmarts.com/packages-social.php">The Digital Smarts</a>, Siliguri</span></td><td data-th="What the price covers">From one platform and 12 posts to five platforms and 30 posts; the upper two plans include ads management, for ad spend up to ₹30,000 and ₹1,00,000</td><td data-th="GST">Extra</td><td data-th="Published monthly fee">₹12,999 / ₹24,999 / ₹49,999</td></tr>
        <tr><td data-th="Provider"><span><a href="https://www.themediaverse.in/digital-marketing/social-media-marketing">Mediaverse Digital</a>, Bengaluru</span></td><td data-th="What the price covers">From 12 posts and 4 reels to 20 posts and 12 reels; the top plan includes paid social management</td><td data-th="GST">Extra</td><td data-th="Published monthly fee">₹30,000 / ₹55,000 / ₹1,00,000</td></tr>
        <tr><td data-th="Provider"><span><a href="https://socialorange.in/digital-marketing-pricing-india/">SocialOrange</a>, Bengaluru</span></td><td data-th="What the price covers">Content for early-stage D2C brands; B2B retainer</td><td data-th="GST">Extra</td><td data-th="Published monthly fee">₹40,000 / ₹85,000</td></tr>
      </tbody>
    </table></div>

    <h3>Several services under one fee</h3>
    <p>SocialOrange also <a href="https://socialorange.in/digital-marketing-pricing-india/">publishes prices for combined work</a>. SEO with Google Ads management costs ₹70,000 a month. For early-stage D2C brands, social content with ads management costs ₹55,000, and a larger content and ads package costs ₹95,000. For B2B companies, its social media retainer costs ₹1,45,000 with paid campaigns added, or ₹2,75,000 for content, ads and account-based marketing together. GST and ad spend are extra on all five. SocialOrange also describes some of its prices as starting points, on that page and elsewhere, so confirm the figure for your scope.</p>

    <h3>What one agency actually quoted</h3>
    <p>A price list is not a quote. <a href="https://www.nicodigital.com/seo-pricing-india/">Nico Digital</a> has also published figures from 53 monthly SEO and AI search retainers it quoted between March 2025 and November 2026. The median was ₹75,000 before GST, and the middle half fell between ₹50,000 and ₹1,00,000. The agency says plainly that this is its own pricing, not the market's, and it counts proposals whether or not the client signed.</p>

    <h2>The same price can mean two different bills</h2>
    <p>Codingclave and SocialOrange both list an SEO plan at ₹45,000 a month. Codingclave's price includes 18% GST. SocialOrange's doesn't, so the invoice comes to ₹53,100. The scopes differ too, but the tax alone puts ₹8,100 a month between two prices that look identical.</p>
    <p>Put every quote on the same basis before you compare it. To remove GST from a price that includes it, divide by 1.18. If your business is GST-registered, ask your accountant whether you can claim the tax back, because that decides which figure matters to you.</p>

    <h2>Agency fee and ad spend are separate costs</h2>
    <ul>
      <li><strong>The agency fee</strong> pays for planning, building and running the work.</li>
      <li><strong>The ad spend</strong> goes to Google, Meta or another platform to show your ads.</li>
    </ul>
    <p>The fee is the number agencies advertise. Your finance team will see something larger. Here is a made-up month for a small business running ads through an agency:</p>
    <div data-tbl><table class="budget-table">
      <thead>
        <tr><th>Monthly cost</th><th>Example amount</th></tr>
      </thead>
      <tbody>
        <tr><td data-th="Monthly cost">Agency fee</td><td data-th="Example amount">₹50,000</td></tr>
        <tr><td data-th="Monthly cost">Ad spend</td><td data-th="Example amount">₹1,00,000</td></tr>
        <tr><td data-th="Monthly cost">Creative production</td><td data-th="Example amount">₹20,000</td></tr>
        <tr><td data-th="Monthly cost">Subtotal</td><td data-th="Example amount">₹1,70,000</td></tr>
        <tr><td data-th="Monthly cost">GST at 18%</td><td data-th="Example amount">₹30,600</td></tr>
        <tr><td data-th="Monthly cost">Total leaving your account</td><td data-th="Example amount">₹2,00,600</td></tr>
      </tbody>
    </table><p class="price-note">An invented example to show the arithmetic, not a typical budget. It assumes every supplier charges 18% GST.</p></div>
    <p>The ₹50,000 fee, before GST, is about a quarter of what leaves the account. Google applies <a href="https://support.google.com/google-ads/answer/2375370?hl=en">18% GST to advertising bought in India</a> (choose India in the page's country menu), with some exceptions such as Special Economic Zones, so the tax usually falls on the ad budget as well as the fee.</p>

    <h2>The four pricing models</h2>
    <ul>
      <li><strong>Monthly retainer.</strong> A fixed fee for an agreed scope. It is easy to budget for, but the scope can drift, so the document describing the work matters as much as the number.</li>
      <li><strong>Project fee.</strong> One price for a defined job such as a website, a campaign build or an audit. It suits a bounded need, and it lets you test a working relationship before signing a retainer.</li>
      <li><strong>Percentage of ad spend.</strong> The fee rises with your budget, often with a minimum. The agency earns more when you spend more, which is awkward when the right advice is to spend less.</li>
      <li><strong>Performance-linked or hybrid.</strong> A lower base plus a share of results. Agree which system counts the results, and who controls it, before you discuss the percentage.</li>
    </ul>

    <h3>Check the minimum fee before the percentage</h3>
    <p>A percentage only tells you the price once your ad spend clears the minimum. DigiStreet Media's published Google Ads rule, the higher of 15% or ₹50,000, works out like this:</p>
    <div data-tbl><table data-stack class="price-table">
      <thead>
        <tr><th>Monthly ad spend</th><th>15% of spend</th><th>Fee charged</th><th>Fee as a share of spend</th></tr>
      </thead>
      <tbody>
        <tr><td data-th="Monthly ad spend">Spend of ₹1,00,000</td><td data-th="15% of spend">₹15,000</td><td data-th="Fee charged">₹50,000</td><td data-th="Fee as a share of spend">50%</td></tr>
        <tr><td data-th="Monthly ad spend">Spend of ₹2,00,000</td><td data-th="15% of spend">₹30,000</td><td data-th="Fee charged">₹50,000</td><td data-th="Fee as a share of spend">25%</td></tr>
        <tr><td data-th="Monthly ad spend">Spend of ₹5,00,000</td><td data-th="15% of spend">₹75,000</td><td data-th="Fee charged">₹75,000</td><td data-th="Fee as a share of spend">15%</td></tr>
      </tbody>
    </table><p class="price-note">Before GST. DigiStreet Media publishes all three rows in its <a href="https://digistreetmedia.com/blog/performance-marketing-cost-india/">cost guide</a>.</p></div>
    <p>The 15% rate doesn't apply until you spend about ₹3,33,000 a month. Below that, you are paying a flat ₹50,000. That may be fair for the work involved, but compare it with other flat fees, not with other percentages.</p>

    <h2>What moves the price</h2>
    <p>The SEO plans in the table above run from ₹10,000 to ₹2,45,000 a month. These are the parts of the scope to check when two quotes are far apart:</p>
    <ul>
      <li><strong>Channels.</strong> One channel needs less work than a programme across search, social and email.</li>
      <li><strong>Creative volume.</strong> A few static posts and a steady run of tested video are different jobs. Mediaverse Digital's plans, for example, step up from 4 reels a month to 12.</li>
      <li><strong>Tracking and analytics.</strong> If setup and checks aren't in the quote, ask who will do them.</li>
      <li><strong>Landing pages.</strong> Find out whether the agency can change the page your ads lead to, and whether that work is included.</li>
      <li><strong>Seniority.</strong> Ask how many hours you get from the people who pitched to you.</li>
      <li><strong>Markets.</strong> Extra cities, languages or countries add research, creative and reporting.</li>
      <li><strong>Reporting.</strong> A monthly summary takes less time than dashboards and a board pack.</li>
    </ul>
    <p>Our <a href="/services/">growth marketing services</a> page shows the range of work that could be in scope. Use it as a checklist with any agency.</p>

    <h2>How to compare two quotes</h2>
    <p>Ask each agency the same questions and put the answers side by side:</p>
    <ol>
      <li><strong>Is GST included?</strong> Convert both prices to the same basis.</li>
      <li><strong>What is billed separately?</strong> Check ad spend, creative, landing pages, tools and setup.</li>
      <li><strong>Is there a minimum fee?</strong> Work out what you would pay at your real ad budget.</li>
      <li><strong>Who does the work, and for how long?</strong> Ask for names and rough hours.</li>
      <li><strong>What happens in month one?</strong> Look for <a href="/insights/first-90-days-new-ad-account/">measurement checks before any increase in spend</a>.</li>
      <li><strong>How will we see what the platform charged?</strong> Google's <a href="https://support.google.com/adspolicy/answer/6086450?hl=en-GB">third-party policy</a> requires agencies that charge a management fee to tell new customers in writing before the first sale. When they share Google cost data, it must show the exact amount Google charged, without their own fees.</li>
      <li><strong>What is the minimum term, and what happens if we leave?</strong> SocialOrange, for example, asks for six months on most retainers. Get the minimum term and notice period in writing, along with who owns the ad accounts, tags and creative files.</li>
    </ol>
    <p>If you're still choosing a provider, see our <a href="/insights/questions-before-hiring-marketing-agency/">questions to ask before hiring a marketing agency</a>. If you aren't sure an agency is the right answer, compare <a href="/insights/agency-vs-freelancer-vs-inhouse/">an agency, a freelancer and an in-house hire</a> first.</p>

    <h2>When a cheap plan is enough</h2>
    <p>A low price usually means a narrow scope, and a narrow scope can be exactly right. A local business that needs one channel looked after has little use for a six-figure retainer.</p>
    <p>The trouble starts when the plan leaves out something you depend on. If nobody is responsible for tracking, a saving on the fee can be lost in ad spend you can't evaluate. Before you sign a low-cost ads plan, <a href="/insights/ga4-conversion-tracking/">check that your conversions are recorded correctly</a> or agree who will do it. The same check belongs in any <a href="/services/performance-marketing/">performance marketing</a> scope, whatever it costs.</p>

    <h2>Setting your own budget</h2>
    <p>Start with the total you can sustain for several months, then divide it between the fee, the media and GST. If you leave after two months, you have paid two months of fees and may have learned nothing.</p>
    <p>Next, check that the media share can produce enough results to judge. When evaluating Smart Bidding, Google recommends a period with <a href="https://support.google.com/google-ads/answer/7065882">at least 30 conversions, or 50 for Target ROAS</a>. If you make a few large sales, look at qualified opportunities instead of the raw count.</p>
    <p>If the budget can't cover both a fee and a fair test, reduce the scope before you haggle over the price. A <a href="/insights/marketing-foundation-audit/">foundation audit</a> can help you decide what to fix first.</p>`
  },
  {
    slug: "marketing-agency-for-d2c-brands",
    section: "Hiring",
    readTime: "8 min read",
    date: "27 Jun 2026",
    h1: `How to choose a marketing agency for your D2C brand in India`,
    standfirst: `D2C marketing fails differently from B2B — and most agencies pitch the same generic deck either way. Here's what actually matters when choosing a marketing agency for a D2C brand in India: what to look for, the questions to ask, and the red flags that should make you walk.`,
    bylineImg: ``,
    bylineWho: `Sarvesh Pandey &middot; Co-Founder | Growth &amp; Strategy`,
    meta: {
      "title": "How to Choose a Marketing Agency for Your D2C Brand in India | Tilth",
      "description": "How to choose a marketing agency for a D2C brand in India — what to look for, the questions that matter, and the red flags to avoid. A founder's honest buyer's guide.",
      "canonical": "https://wearetilth.com/insights/marketing-agency-for-d2c-brands/",
      "robots": "index, follow",
      "ogTitle": "How to choose a marketing agency for your D2C brand in India",
      "ogDescription": "What to look for, the questions that matter, and the red flags to avoid — a founder's honest buyer's guide for D2C brands.",
      "ogType": "article",
      "ogImage": "https://wearetilth.com/assets/insight-cards/marketing-agency-for-d2c-brands.webp",
      "ogLocale": null,
      "twTitle": "How to choose a marketing agency for your D2C brand in India",
      "twDescription": "What to look for, the questions that matter, and the red flags to avoid.",
      "twImage": "https://wearetilth.com/assets/insight-cards/marketing-agency-for-d2c-brands.webp"
},
    schema: [
      {
            "@context": "https://schema.org",
            "@graph": [
                  {
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                              {
                                    "@type": "ListItem",
                                    "position": 1,
                                    "name": "Home",
                                    "item": "https://wearetilth.com/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 2,
                                    "name": "Insights",
                                    "item": "https://wearetilth.com/insights/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 3,
                                    "name": "How to choose a marketing agency for your D2C brand in India",
                                    "item": "https://wearetilth.com/insights/marketing-agency-for-d2c-brands/"
                              }
                        ]
                  },
                  {
                        "@type": "BlogPosting",
                        "headline": "How to choose a marketing agency for your D2C brand in India",
                        "description": "What to look for when choosing a marketing agency for a D2C brand in India — D2C experience, full-funnel and retention focus, honest tracking, transparent reporting, and the red flags to avoid.",
                        "image": "https://wearetilth.com/assets/insight-cards/marketing-agency-for-d2c-brands.webp",
                        "datePublished": "2026-06-27",
                        "dateModified": "2026-12-27",
                        "inLanguage": "en-IN",
                        "url": "https://wearetilth.com/insights/marketing-agency-for-d2c-brands/",
                        "mainEntityOfPage": "https://wearetilth.com/insights/marketing-agency-for-d2c-brands/",
                        "articleSection": "Hiring",
                        "keywords": [
                              "marketing agency for D2C brands",
                              "D2C marketing agency India",
                              "how to choose a marketing agency",
                              "ecommerce marketing agency India",
                              "D2C brand marketing"
                        ],
                        "wordCount": 1120,
                        "author": {
                              "@type": "Person",
                              "name": "Sarvesh Pandey",
                              "jobTitle": "Co-Founder | Growth & Strategy"
                        },
                        "publisher": {
                              "@type": "Organization",
                              "name": "Tilth",
                              "url": "https://wearetilth.com/",
                              "logo": {
                                    "@type": "ImageObject",
                                    "url": "https://wearetilth.com/assets/brand/logo-carbon.png"
                              }
                        }
                  },
                  {
                        "@type": "FAQPage",
                        "mainEntity": [
                              {
                                    "@type": "Question",
                                    "name": "How do I choose a marketing agency for my D2C brand?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Look for genuine D2C experience with similar brands, a full-funnel approach that values retention and repeat purchases (not just acquisition), honest tracking and attribution, reporting tied to revenue and contribution margin rather than vanity metrics, and clear answers on who runs your account and how spend maps to results. Start by auditing whether your own measurement is sound, so you can judge any agency's claims against reality."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "How much should a D2C marketing agency cost in India?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Published figures cluster between roughly ₹25,000 and ₹2,50,000 a month in fees, separate from ad spend, but treat that as the range you are likely to be quoted rather than an established market rate, since no independent survey of Indian agency pricing exists. What actually moves it is the number of channels, creative volume and how much tracking work is in scope."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Should a D2C brand hire a specialist or a full-service agency?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Early on, a specialist (or a small full-funnel agency) is usually enough — paid acquisition plus retention. As you scale across paid, SEO, email, and influencer, an integrated agency or a hybrid setup with an in-house lead becomes more efficient. The deciding factor is breadth of need, not agency size."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "What's the most important thing to check before hiring a D2C agency?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "That your conversion tracking and attribution are accurate. For a D2C brand, every scaling decision rides on whether the reported ROAS and customer acquisition cost are real. If the measurement is broken, even a great agency is optimising toward the wrong numbers."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Does Tilth work with D2C brands?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Yes. Tilth is a foundation-first marketing agency in Bengaluru that works with D2C brands and startups in India and the US. Every engagement starts with a Foundation Audit of tracking, attribution, targeting, and partnerships before any spend is scaled."
                                    }
                              }
                        ]
                  }
            ]
      }
],
    faqHeading: `Choosing a D2C marketing agency — FAQs`,
    faq: [
      { q: `How do I choose a marketing agency for my D2C brand?`,
        a: `<p>Look for genuine D2C experience with similar brands, a full-funnel approach that values retention (not just acquisition), honest tracking and attribution, reporting tied to revenue and margin, and clear answers on who runs your account. Audit your own measurement first so you can judge their claims against reality.</p>` },
      { q: `How much should a D2C marketing agency cost in India?`,
        a: `<p>Fees depend on channel scope, creative production, measurement and team seniority. Compare written quotes and separate agency fees from paid-media budgets. Our pricing guide compares fees that named providers publish, with the date checked. <a href="/insights/marketing-agency-cost-india/">More on pricing here</a>.</p>` },
      { q: `Should a D2C brand hire a specialist or a full-service agency?`,
        a: `<p>Early on, a specialist or small full-funnel agency is usually enough. As you scale across paid, SEO, email, and influencer, an integrated agency or a hybrid setup becomes more efficient. Breadth of need decides it, not agency size.</p>` },
      { q: `What's the most important thing to check before hiring?`,
        a: `<p>That your conversion tracking and attribution are accurate. Every D2C scaling decision rides on whether your reported ROAS and CAC are real — broken measurement means even a great agency optimises toward the wrong numbers.</p>` },
      { q: `Does Tilth work with D2C brands?`,
        a: `<p>Yes — <a href="/marketing-agency-bengaluru/">Tilth</a> is a foundation-first agency in Bengaluru working with D2C brands and startups in India and the US. Every engagement starts with a free conversation.</p>` },
    ],
    bio: { img: ``, html: `<strong>Sarvesh Pandey</strong> is Co-Founder | Growth &amp; Strategy at <a href="/">Tilth</a>. He writes about acquisition, growth strategy and marketing measurement.` },
    cta: { heading: `Choosing a D2C agency? Start with the truth.`, body: `A Foundation Audit gives you an honest read on your tracking, attribution, and channel performance — so you can hire (us or anyone) for the real gap, not a guessed one. No pitch attached.`,
      href: "/contact/", label: `Discuss your growth project` },
    bodyHtml: `<p>For a direct-to-consumer brand, marketing isn't a support function — it <em>is</em> the business. You live and die by acquisition cost, repeat purchase rate and contribution margin, so the wrong <strong>marketing agency for your D2C brand</strong> doesn't just waste a retainer; it burns the ad budget that is your growth. Here's the buyer's guide I'd give a founder choosing one in India.</p>

    <h2>1. Real D2C experience — with brands like yours</h2>
    <p>D2C has its own physics: thin margins, returns, repeat-purchase economics, marketplace versus own-site dynamics. An agency that's only run B2B lead-gen will apply the wrong playbook. Ask for work with <strong>D2C brands at a similar category and stage</strong> — and ask what didn't work, not just the highlight reel.</p>

    <h2>2. They talk in contribution margin, not ROAS</h2>
    <p>ROAS is revenue divided by ad spend and says nothing about whether you made money: a 3x on 25% contribution margin loses cash, a 2x on 60% doesn't. Agencies worth hiring ask for landed cost, shipping, payment fees, returns and discount load in the first conversation, and talk in <strong>break-even ROAS or blended MER</strong>. If nobody asks what a sale is actually worth to you, they're optimising a number that can rise while your bank balance falls.</p>

    <h2>3. New and repeat customers are separated — always</h2>
    <p>The most useful discipline in D2C reporting, and the one most often missing. Blended ROAS flatters you when repeat customers were buying anyway: paid takes credit for revenue it didn't cause and you scale into a wall. Ask to see <strong>new-customer CAC and new-customer contribution</strong> separately from total. An agency that can't split them can't tell you whether acquisition works — and retention is where D2C margin lives, so the second and tenth order need an owner too.</p>

    <h2>4. Tracking they'll fix, and reconcile against your backend</h2>
    <p>Every scaling decision rides on whether reported ROAS and CAC are real. Browser-only tracking misses conversions — how many varies, and anyone quoting a precise loss figure is guessing — and platform totals routinely disagree with Shopify. Some disagreement is normal, since the platforms count differently and claim overlapping credit. What matters is whether somebody <strong>reconciles platform orders against backend orders regularly</strong> and can explain the gap. Fix <a href="/insights/ga4-conversion-tracking/">conversion tracking</a> before handing over a budget; rebuilding it properly is <a href="/services/growth-strategy-measurement/">measurement work</a>, not media work.</p>

    <blockquote>For a D2C brand, the agency's media skill matters less than whether the numbers it's optimising toward are true.</blockquote>

    <h2>5. Creative volume, with a hypothesis behind it</h2>
    <p>On Meta especially, creative is the main lever and fatigue is the normal state. Ask two things: how many new concepts a month, and what happens to the losers. Volume without a hypothesis is churn — you want to hear what was being tested, what it showed, and what came next. Then ask how long brief-to-live takes: a two-week turnaround quietly caps how fast you can learn, whatever the media plan says.</p>

    <h2>6. They can change the page, not just the ad</h2>
    <p>Sending more traffic to a store that doesn't convert is the most expensive way to "scale". Ask who may change the product and checkout pages, and whether CRO is in scope or an excluded extra. Same for merchandising and promotions — bundles, thresholds and discount depth move contribution margin faster than most bid changes, and an agency with no view of them is working one-handed.</p>

    <h2>7. Channel mix chosen for your economics</h2>
    <p>D2C in India spans Meta and Google, but also marketplaces, quick commerce and influencer — and those carry different economics. Marketplace revenue arrives with commission, fulfilment terms and no customer data; owned-store revenue costs more to acquire and gives you the relationship. A serious agency says which mix suits your margin instead of blending both into one ROAS. It should also coordinate Meta and Google rather than running them as rival scoreboards — branded search will happily claim demand that paid social created. Doing that deliberately is the substance of <a href="/services/performance-marketing/">performance marketing</a> for <a href="/industries/d2c-ecommerce/">D2C and ecommerce brands</a>.</p>

    <h2>Red flags worth walking away from</h2>
    <ul>
      <li><strong>Reporting stops at platform ROAS</strong> — no contribution margin, no blended view, no backend reconciliation.</li>
      <li><strong>They can't separate new from repeat customers</strong> — so they can't tell you if acquisition works.</li>
      <li><strong>Accounts and tracking in the agency's name</strong>, or raw data available only through their dashboard.</li>
      <li><strong>Creative with no hypothesis</strong>, or a turnaround too slow for the rate the channel burns assets.</li>
      <li><strong>Guaranteed ROAS</strong>, or one generic deck that could belong to any client.</li>
    </ul>
    <p>For a deeper list, see the <a href="/insights/questions-before-hiring-marketing-agency/">questions to ask before hiring a marketing agency</a> and <a href="/insights/marketing-agency-cost-india/">what a marketing agency costs in India</a>.</p>

    <h2>The shortcut: know your own numbers first</h2>
    <p><strong>Get an independent read on your own setup before you start interviewing.</strong> Once you know whether tracking is sound, what a new customer really costs and which channels clear your margin, you can judge every pitch against reality rather than on faith. That's what a <a href="/insights/marketing-foundation-audit/">foundation audit</a> gives you.</p>`
  },
  {
    slug: "marketing-attribution-explained-simply",
    section: "Attribution",
    readTime: "7 min read",
    date: "18 May 2026",
    h1: `Marketing attribution for small businesses, explained simply`,
    standfirst: `"Attribution" sounds like a word built to confuse founders into hiring someone. It's actually a simple idea: which marketing touchpoint gets the credit when a customer interacted with several before buying? Here's what that means in plain English, why your platforms rarely match exactly, and the one thing attribution can't tell you however good it gets.`,
    bylineImg: ``,
    bylineWho: `Sarvesh Pandey &middot; Co-Founder | Growth &amp; Strategy`,
    meta: {
      "title": "Marketing Attribution for Small Businesses, Explained Simply | Tilth",
      "description": "What marketing attribution actually means, the models GA4 and Meta currently offer, why platform numbers often differ, and why attribution can't prove incrementality.",
      "canonical": "https://wearetilth.com/insights/marketing-attribution-explained-simply/",
      "robots": "index, follow",
      "ogTitle": "Marketing attribution for small businesses, explained simply",
      "ogDescription": "The models GA4 and Meta currently offer, why platform numbers often differ, and why attribution can't prove incrementality.",
      "ogType": "article",
      "ogImage": "https://wearetilth.com/assets/insight-cards/marketing-attribution-explained-simply.webp",
      "ogLocale": null,
      "twTitle": "Marketing attribution for small businesses, explained simply",
      "twDescription": "What attribution means without the jargon — and why it can't prove incrementality.",
      "twImage": "https://wearetilth.com/assets/insight-cards/marketing-attribution-explained-simply.webp"
},
    schema: [
      {
            "@context": "https://schema.org",
            "@graph": [
                  {
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                              {
                                    "@type": "ListItem",
                                    "position": 1,
                                    "name": "Home",
                                    "item": "https://wearetilth.com/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 2,
                                    "name": "Insights",
                                    "item": "https://wearetilth.com/insights/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 3,
                                    "name": "Marketing attribution for small businesses, explained simply",
                                    "item": "https://wearetilth.com/insights/marketing-attribution-explained-simply/"
                              }
                        ]
                  },
                  {
                        "@type": "BlogPosting",
                        "headline": "Marketing attribution for small businesses, explained simply",
                        "description": "What marketing attribution actually means, the models GA4 and Meta currently offer, why platform numbers often differ, and why attribution cannot prove incrementality.",
                        "image": "https://wearetilth.com/assets/insight-cards/marketing-attribution-explained-simply.webp",
                        "datePublished": "2026-05-18",
                        "dateModified": "2026-11-08",
                        "inLanguage": "en-IN",
                        "url": "https://wearetilth.com/insights/marketing-attribution-explained-simply/",
                        "mainEntityOfPage": "https://wearetilth.com/insights/marketing-attribution-explained-simply/",
                        "articleSection": "Attribution",
                        "keywords": [
                              "marketing attribution explained",
                              "attribution model small business",
                              "what is marketing attribution",
                              "last-click vs data-driven attribution",
                              "GA4 attribution"
                        ],
                        "wordCount": 1540,
                        "author": {
                              "@type": "Person",
                              "name": "Sarvesh Pandey",
                              "jobTitle": "Co-Founder | Growth & Strategy"
                        },
                        "publisher": {
                              "@type": "Organization",
                              "name": "Tilth",
                              "url": "https://wearetilth.com/",
                              "logo": {
                                    "@type": "ImageObject",
                                    "url": "https://wearetilth.com/assets/brand/logo-carbon.png"
                              }
                        }
                  },
                  {
                        "@type": "FAQPage",
                        "mainEntity": [
                              {
                                    "@type": "Question",
                                    "name": "What is marketing attribution in simple terms?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Marketing attribution is the method used to decide which marketing touchpoint gets credit for a sale, when a customer interacted with several before buying. It matters because the model you use changes which channels look like they're working — the same customer journey can make Google Ads look great under one model and mediocre under another."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "What attribution model does GA4 use by default?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Data-driven attribution. Google's documentation says that for event-scoped dimensions Analytics uses the model you select, but defaults to data-driven; the other options are paid and organic last click and Google paid channels last click. Note that user-scoped and session-scoped dimensions always use paid and organic last click and are unaffected by that setting. Google removed the first click, linear, time decay and position-based models from GA4 reporting in November 2023, so older guides listing those are out of date. Lookback windows default to 30 days for acquisition key events and 90 days for all other key events, and can be changed."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Is last-click attribution bad for small businesses?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Not inherently, but it systematically undercounts channels that introduce customers earlier in their journey, like content, social, or influencer marketing, and overcredits channels that tend to close the sale, like branded search or retargeting. It's simple to understand but can lead to cutting channels that were actually contributing."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Do I need multi-touch attribution as a small business?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Not a complex custom model. GA4's built-in data-driven attribution already accounts for multiple touchpoints, which is enough for most small businesses. The bigger priority is getting basic tracking accurate first, since no attribution model fixes data that was never captured. It is also worth knowing what no model can do: attribution distributes credit among touchpoints it can see, which is not the same as proving a sale would not have happened anyway."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Why does my attribution data look wrong?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "The most common cause isn't the attribution model — it's incomplete or broken conversion tracking feeding it bad data. Verifying GA4 events fire correctly across channels is a necessary first step before questioning which attribution model to use."
                                    }
                              }
                        ]
                  }
            ]
      }
],
    faqHeading: `Marketing attribution — FAQs`,
    faq: [
      { q: `What is marketing attribution in simple terms?`,
        a: `<p>The method used to decide which marketing touchpoint gets credit for a sale when a customer interacted with several before buying. The model you use changes which channels look like they're working.</p>` },
      { q: `What attribution model does GA4 use by default?`,
        a: `<p>Data-driven attribution. Google's documentation says that for event-scoped dimensions Analytics uses the model you select, but defaults to data-driven; the other options are paid and organic last click and Google paid channels last click. Note that user-scoped and session-scoped dimensions always use paid and organic last click and are unaffected by that setting. Google removed the first-click, linear, time-decay and position-based models from GA4 reporting in November 2023, so older guides listing those are out of date.</p>` },
      { q: `Is last-click attribution bad for small businesses?`,
        a: `<p>Not inherently, but it undercounts channels that introduce customers earlier, like content or influencer marketing, and overcredits channels that close the sale, like branded search or retargeting.</p>` },
      { q: `Do I need multi-touch attribution as a small business?`,
        a: `<p>Not a complex custom model — GA4's data-driven attribution already accounts for multiple touchpoints. Getting basic tracking accurate matters more than the model choice. And it's worth knowing what no model can do: distributing credit among touchpoints isn't the same as proving the sale wouldn't have happened anyway.</p>` },
      { q: `Why does my attribution data look wrong?`,
        a: `<p>Usually it's incomplete or broken conversion tracking feeding it bad data, not the attribution model itself. Verify GA4 events fire correctly across channels first.</p>` },
    ],
    bio: { img: ``, html: `<strong>Sarvesh Pandey</strong> is Co-Founder | Growth &amp; Strategy at <a href="/">Tilth</a>. He writes about acquisition, growth strategy and marketing measurement.` },
    cta: { heading: `Get an honest read on what's actually driving sales`, body: `A Foundation Audit checks whether your tracking captures every channel correctly, so your attribution data reflects reality — not just whichever channel happens to close the sale.`,
      href: "/contact/", label: `Discuss your growth project` },
    bodyHtml: `<p>Ask ten founders what "marketing attribution" means and most will give a vague answer involving dashboards and jargon. The actual idea is simple: a customer rarely buys from the very first ad they see. They might see an Instagram post, search your brand name a week later, click a Google ad, and finally buy after an email reminder. <strong>Marketing attribution</strong> is just the method for deciding which of those touchpoints gets credit for the sale — and that choice changes which channels look like they're working.</p>

    <h2>What "attribution" actually means, in plain English</h2>
    <p>Attribution answers one question: when a sale happens after several marketing touches, how much credit does each one get? It's not a measurement of reality so much as a rule you apply to messy reality, because there's no perfect way to know exactly how much each touchpoint mattered to the customer's decision. Different rules — different attribution models — will hand credit to different channels for the exact same sequence of events.</p>

    <p>It matters because budget decisions get made on which channels "look like" they're working. If the model quietly overcredits one and undercredits another, you cut a channel that was contributing and double down on one that got lucky with the last click.</p>

    <h2>The models, and which ones still exist</h2>
    <h3>Last-click</h3>
    <p>All the credit goes to whatever the customer clicked right before buying. Simple, but it systematically favours channels that close a sale — branded search, retargeting — over the blog post or influencer mention that started things.</p>
    <h3>Data-driven</h3>
    <p>Rather than a fixed rule, it uses patterns in your own conversion data to estimate how much each touchpoint contributed. The most realistic of the common models, provided the data feeding it is accurate.</p>
    <h3>First-click, linear, time-decay, position-based</h3>
    <p>Worth knowing mainly so you don't go hunting for them: Google removed all four from GA4 reporting in November 2023. Plenty of guides still describe them as GA4 options. They aren't.</p>
    <p>So <a href="https://support.google.com/analytics/answer/10596866">GA4 offers three</a>: <strong>data-driven attribution</strong>, <strong>paid and organic last click</strong>, and <strong>Google paid channels last click</strong>. <strong>Data-driven is the default</strong> — <a href="https://support.google.com/analytics/answer/11080067">Google's documentation says that for event-scoped dimensions</a>, Analytics uses the model you select but defaults to data-driven, and you can change that property setting. Lookback defaults to 30 days for acquisition key events and 90 days for everything else.</p>
    <p>One wrinkle catches people out: that model only governs <strong>event-scoped</strong> traffic dimensions. User-scoped and session-scoped dimensions — "Session source", "First user medium" — always use paid and organic last click, and Google states they're unaffected by changes to the attribution model. So switching the property setting moves some of your numbers and leaves others exactly where they were. Not a bug, but a common source of "our own reports disagree with each other".</p>
    <p>Meta works differently again: <strong>standard</strong>, <strong>incremental</strong> and <strong>custom</strong> models at ad set level, where standard counts clicks within 1 or 7 days, views within 1 day of an impression, and engagements within 1 day.</p>

    <blockquote>Attribution doesn't tell you the truth. It tells you a story, consistently, according to a rule. The question is whether that rule is honest about how your customers actually buy.</blockquote>

    <h2>A simple example: one customer, three touchpoints</h2>
    <p>A customer sees an Instagram ad on Monday, searches your brand name and visits on Wednesday without buying, then clicks a Google remarketing ad on Friday and purchases. Under last-click, Google remarketing takes all the credit. Under data-driven, it's split across all three based on how similar journeys tend to convert — probably giving Instagram real credit for starting things, even though it never got the final click.</p>

    <h2>Three things people call "attribution" that aren't the same</h2>
    <p>Most confused measurement conversations are these three used interchangeably.</p>
    <ul>
      <li><strong>The attribution model</strong> — a rule for splitting credit among touchpoints a system can see. An accounting convention, not a discovery.</li>
      <li><strong>The source of truth</strong> — the one system you agree to decide from. Usually the one closest to money, your orders or CRM, with platforms as directional inputs rather than rivals.</li>
      <li><strong>Incrementality</strong> — whether the sale would have happened anyway. No attribution model answers this, because all of them start from conversions that already happened.</li>
    </ul>

    <h2>Attribution can't prove incrementality</h2>
    <p>A channel receiving credit has not been shown to have caused anything. Branded search is the classic case: someone who already decided to buy searches your name, clicks the ad, converts, and the ad takes credit for a sale that was arriving anyway. Retargeting has the same problem in a different coat.</p>
    <p>The platforms know this, which is why incrementality is now a separate product rather than a model setting — Meta's incremental attribution, in its own words, "uses machine learning models that predict whether a conversion is caused by an ad."</p>
    <p>Answering it properly means comparing against something. In rough order of how much you can trust the result: a platform's own incrementality or lift experiment, where one is available to you; a randomised holdout, where some comparable audience is deliberately kept unexposed; or a geographic holdout, where you pause a channel in some regions and keep it running in others, so the two move through the same season and the same news.</p>
    <p>Most small businesses can't run any of those, so the fallback is a planned on/off test: turn a channel off for a defined period and watch total orders rather than that channel's reported conversions. Treat it as directional, not proof — a before-and-after comparison can't separate your change from seasonality, a promotion, a competitor's campaign, shifting demand, something else you altered at the same time, or just a different mix of weekdays. Use comparable periods, change one thing at a time, run it long enough to cover a normal cycle, and write down what else was going on. A pause that coincides with a sales dip hasn't shown causation; it's given you a reason to look harder.</p>

    <h2>Why platform numbers often differ</h2>
    <p>Google Ads, Meta and GA4 will usually report different numbers for the same week, and your accounts can diverge materially from all three. Exact parity shouldn't be expected, and a gap is not by itself evidence of a fault. They use different models and windows; each counts conversions it was involved in, so the same sale gets claimed twice; Meta counts view-through and engage-through conversions GA4 wouldn't attribute the same way; and some data is modelled rather than observed — Google states plainly that it "uses modeling to estimate online key events that can't be observed directly," including for unconsented users under consent mode, and notes GA4 attribution data can keep updating for up to twelve days.</p>
    <p>Consent is the gap underneath all of it: where visitors decline tracking the sale still happens but the touchpoints aren't recorded, and the system either models the gap or drops it — Google notes that without enough traffic to model confidently, key events go unreported or land in "Direct". Pick a source of truth, expect the others to disagree, and be able to explain the gap rather than close it.</p>

    <h2>The prerequisite nobody mentions: tracking has to work first</h2>
    <p>Attribution can only distribute credit among touchpoints it sees. If your Meta pixel is missing events or GA4 undercounts purchases, no model corrects for data that was never captured — it just produces a more convincing wrong answer. Confirm what's measured before debating how credit is split: that's <a href="/insights/ga4-conversion-tracking/">GA4 conversion tracking</a> and a basic <a href="/insights/audit-your-ad-spend/">ad spend audit</a>, and it's why <a href="/services/growth-strategy-measurement/">measurement</a> is architecture rather than a dashboard.</p>`
  },
  {
    slug: "marketing-foundation-audit",
    section: "Foundations",
    readTime: "7 min read",
    date: "22 Jun 2026",
    h1: `What a marketing foundation audit actually checks`,
    standfirst: `Most marketing budgets are scaled on numbers nobody has checked. A marketing foundation audit looks under the spend — at the tracking, attribution, targeting, and partnerships — and tells you honestly what's broken before you put more money behind it. Here's exactly what a marketing audit reviews, and why it comes first.`,
    bylineImg: ``,
    bylineWho: `Sarvesh Pandey &middot; Co-Founder | Growth &amp; Strategy`,
    meta: {
      "title": "What a Marketing Foundation Audit Checks (and Why It's First) | Tilth",
      "description": "A marketing foundation audit checks the tracking, attribution, targeting, and partnerships under your spend — before you scale. Here's exactly what a marketing audit reviews and why it comes first.",
      "canonical": "https://wearetilth.com/insights/marketing-foundation-audit/",
      "robots": "index, follow",
      "ogTitle": "What a marketing foundation audit actually checks",
      "ogDescription": "The tracking, attribution, targeting, and partnerships a real marketing audit reviews — and why it comes before you spend more.",
      "ogType": "article",
      "ogImage": "https://wearetilth.com/assets/insight-cards/marketing-foundation-audit.webp",
      "ogLocale": null,
      "twTitle": "What a marketing foundation audit actually checks",
      "twDescription": "What a real marketing audit reviews — tracking, attribution, targeting, partnerships — and why it's first.",
      "twImage": "https://wearetilth.com/assets/insight-cards/marketing-foundation-audit.webp"
},
    schema: [
      {
            "@context": "https://schema.org",
            "@graph": [
                  {
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                              {
                                    "@type": "ListItem",
                                    "position": 1,
                                    "name": "Home",
                                    "item": "https://wearetilth.com/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 2,
                                    "name": "Insights",
                                    "item": "https://wearetilth.com/insights/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 3,
                                    "name": "What a marketing foundation audit checks",
                                    "item": "https://wearetilth.com/insights/marketing-foundation-audit/"
                              }
                        ]
                  },
                  {
                        "@type": "BlogPosting",
                        "headline": "What a marketing foundation audit actually checks (and why it comes first)",
                        "description": "A marketing foundation audit reviews the tracking, attribution, targeting, channels, and partnerships under your spend before you scale. Here is exactly what a marketing audit checks.",
                        "image": "https://wearetilth.com/assets/insight-cards/marketing-foundation-audit.webp",
                        "datePublished": "2026-06-22",
                        "dateModified": "2026-11-08",
                        "inLanguage": "en-IN",
                        "url": "https://wearetilth.com/insights/marketing-foundation-audit/",
                        "mainEntityOfPage": "https://wearetilth.com/insights/marketing-foundation-audit/",
                        "articleSection": "Foundations",
                        "keywords": [
                              "marketing foundation audit",
                              "marketing audit",
                              "marketing audit cost",
                              "marketing audit checklist",
                              "what does a marketing audit check"
                        ],
                        "wordCount": 1040,
                        "author": {
                              "@type": "Person",
                              "name": "Sarvesh Pandey",
                              "jobTitle": "Co-Founder | Growth & Strategy"
                        },
                        "publisher": {
                              "@type": "Organization",
                              "name": "Tilth",
                              "url": "https://wearetilth.com/",
                              "logo": {
                                    "@type": "ImageObject",
                                    "url": "https://wearetilth.com/assets/brand/logo-carbon.png"
                              }
                        }
                  },
                  {
                        "@type": "FAQPage",
                        "mainEntity": [
                              {
                                    "@type": "Question",
                                    "name": "What is a marketing foundation audit?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "A marketing foundation audit is a structured review of the systems underneath your marketing — tracking, attribution, targeting, channel performance, and partnerships — before any money is spent on scaling. Instead of reviewing creative or copy, it checks whether the data you make decisions on is even true, and whether each channel can be measured honestly."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "How is a marketing foundation audit different from an SEO audit or a regular marketing audit?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "An SEO audit looks at one channel. A typical marketing audit often reviews tactics and creative across channels. A marketing foundation audit goes one layer deeper: it checks the plumbing — conversion tracking, attribution, targeting logic, and how partners are paid — so that everything measured on top of it can be trusted."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "How long does a marketing audit take?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "A focused foundation audit typically takes one to two weeks depending on scope, once you have shared read access to your analytics, ad accounts and tracking setup. The output is a short, honest read on what is broken and what to fix first, not a 60-page report nobody acts on."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "How does the Tilth Foundation Audit work?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "The first conversation is free, with no pitch attached and no obligation. If the problem needs deeper diagnosis, we scope a paid Foundation Audit around it. A typical audit takes one to two weeks, depending on scope."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Do I need to change agencies to get an audit?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "No. A foundation audit is independent of who runs your channels. Many brands use it as a second opinion on an existing agency or in-house team. The goal is to know whether your spend is built on solid ground, not to replace anyone."
                                    }
                              }
                        ]
                  }
            ]
      }
],
    faqHeading: `Marketing foundation audit — FAQs`,
    faq: [
      { q: `What is a marketing foundation audit?`,
        a: `<p>A marketing foundation audit is a structured review of the systems underneath your marketing — tracking, attribution, targeting, channel performance, and partnerships — before any money is spent on scaling. Rather than reviewing creative or copy, it checks whether the data you make decisions on is even true.</p>` },
      { q: `How is it different from an SEO audit or a regular marketing audit?`,
        a: `<p>An SEO audit looks at one channel. A typical marketing audit often reviews tactics and creative across channels. A marketing foundation audit goes a layer deeper — it checks the plumbing (conversion tracking, attribution, targeting logic, and how partners are paid) so everything measured on top of it can be trusted.</p>` },
      { q: `How long does a marketing audit take?`,
        a: `<p>Typically one to two weeks depending on scope, once you've shared read access to your analytics, ad accounts and tracking setup. You get a short, honest read on what's broken and what to fix first — not a report nobody acts on.</p>` },
      { q: `How does the Tilth Foundation Audit work?`,
        a: `<p>The first conversation is free, with no pitch attached and no obligation. If the problem needs deeper diagnosis, we’ll scope a paid Foundation Audit around it. A typical audit takes 1–2 weeks, depending on scope. <a href="/contact/">Start here</a>.</p>` },
      { q: `Do I need to change agencies to get an audit?`,
        a: `<p>No. A foundation audit is independent of who runs your channels — many brands use it as a second opinion on an existing agency or in-house team.</p>` },
    ],
    bio: { img: ``, html: `<strong>Sarvesh Pandey</strong> is Co-Founder | Growth &amp; Strategy at <a href="/">Tilth</a>. He writes about acquisition, growth strategy and marketing measurement.` },
    cta: { heading: `Start with a conversation`, body: `We'll review your tracking, attribution, targeting, and partnerships, and tell you honestly what's broken and what's worth fixing first. No pitch attached.`,
      href: "/contact/", label: `Discuss your growth project` },
    bodyHtml: `<p>Ask ten brands what's in their marketing audit and you'll get ten answers — a creative review here, an SEO crawl there, a slide on competitor positioning. Useful, but all of it sits on top of one assumption: that the data underneath is true. A <strong>marketing foundation audit</strong> tests that assumption first. Before anyone debates a headline or a bid, it asks a blunter question — <em>can you actually trust the numbers you're about to spend against?</em></p>
    <p>This is the audit we run at Tilth, and it's deliberately unglamorous. It checks the plumbing. Below is what a real marketing foundation audit reviews, in the order that matters.</p>

    <h2>1. Measurement — is the data even true?</h2>
    <p>Everything downstream depends on this. The audit confirms conversions actually fire, on the right pages, for the right actions: <a href="/insights/ga4-conversion-tracking/">GA4 events</a>, the Meta pixel and Conversions API, <a href="/insights/server-side-tracking-worth-it/">server-side where it applies</a>, and deduplication between browser and server. Then the unglamorous checks — is a "conversion" defined as the thing you actually sell, do purchase events carry real value and currency, and does platform-reported revenue reconcile against your backend? If tracking is wrong, every report after it is fiction.</p>

    <h2>2. Economics — can you afford the customers you're buying?</h2>
    <p>Measurement tells you what happened; economics tells you whether it was worth it. The audit works out real CAC, contribution margin after returns and discounts, what LTV assumptions are actually evidenced rather than hoped for, repeat-purchase behaviour, and the break-even ROAS or MER that follows. Plenty of accounts are tracked perfectly and still unprofitable, because nobody calculated what a customer could cost. Our <a href="/tools/ltv-cac-calculator/">LTV:CAC calculator</a> covers the arithmetic if you want to sanity-check it yourself first.</p>

    <h2>3. Acquisition — is each channel earning its budget?</h2>
    <p>Channel by channel — paid ads, <a href="/insights/affiliate-program-not-converting/">affiliates</a>, SEO, influencer — the audit looks at campaign structure, what each campaign is optimising toward (an optimisation event pointed at the wrong action is a common and expensive fault), audience and query quality, creative testing cadence, and whether the landing page answers what the ad promised. The point isn't to add channels. It's to find the ones quietly draining budget while looking busy.</p>

    <blockquote>You can't optimise what you can't see. Most "underperforming" marketing isn't a creative problem — it's a measurement problem wearing a creative costume.</blockquote>

    <h2>4. Attribution — and what it can't tell you</h2>
    <p>The audit establishes which system is your source of truth, how platform numbers compare against the backend, and where modelled or consent-limited data is filling gaps. It also sets the limits honestly: attribution distributes credit among touchpoints it can see, which is <a href="/insights/marketing-attribution-explained-simply/">not the same as proving incrementality</a>. Knowing which of your reported wins are probably incremental and which were arriving anyway changes where the next rupee goes.</p>

    <h2>5. Partnerships — paid for results, or paid for reach?</h2>
    <p>Affiliate and influencer partnerships are where attribution gaps turn into real money lost. The audit checks partner quality, how incentives are designed, whether payouts reward activation or just signups, and whether anything in the traffic looks invalid. Are partners being credited for sales they didn't cause? That's a foundation problem, not a performance one.</p>

    <h2>6. Operating system — who decides, and on what?</h2>
    <p>The most-skipped area, and the one that decides whether anything sticks. Who owns each number, how often is it reviewed, what's on the test backlog, what decision rules exist for scaling or killing something, and is any of it written down? A brand with mediocre tracking and a real operating rhythm usually beats one with perfect tracking and no owner.</p>

    <h2>What the output should look like</h2>
    <p>A good audit doesn't end in a 60-page deck. It ends in a list you can act on: <strong>each issue verified rather than suspected</strong>, with a severity, an honest note on the financial or decision impact, a named owner for the fix, and a sequence — because several of these depend on each other and doing them in the wrong order wastes the work. It should also say plainly <strong>what not to scale yet</strong>, which is usually the most valuable line in the document.</p>
    <p>What it shouldn't contain is a promised outcome. An audit tells you what's true and what to fix first; it can't guarantee what happens next. Fixing the foundation is what makes the spend after it measurable — and keeping that layer honest as you scale is the substance of <a href="/services/growth-strategy-measurement/">growth strategy and measurement</a> work.</p>`
  },
  {
    slug: "measure-influencer-marketing-roi",
    section: "Influencer",
    readTime: "7 min read",
    date: "23 May 2026",
    h1: `How to measure influencer marketing ROI properly`,
    standfirst: `"It got a lot of engagement" is not an ROI number. Here's how to measure influencer marketing properly — the metrics that actually predict revenue, the tracking setup that has to happen before you brief anyone, and why attributed revenue still isn't the same as incremental revenue.`,
    bylineImg: ``,
    bylineWho: `Sarvesh Pandey &middot; Co-Founder | Growth &amp; Strategy`,
    meta: {
      "title": "How to Measure Influencer Marketing ROI Properly | Tilth",
      "description": "A practical guide to measuring influencer marketing ROI: which metrics predict revenue, how to set up trackable links before you brief anyone, and a simple ROI formula.",
      "canonical": "https://wearetilth.com/insights/measure-influencer-marketing-roi/",
      "robots": "index, follow",
      "ogTitle": "How to measure influencer marketing ROI properly",
      "ogDescription": "Which metrics predict revenue, how to set up trackable links before you brief anyone, and a simple ROI formula for influencer campaigns.",
      "ogType": "article",
      "ogImage": "https://wearetilth.com/assets/insight-cards/measure-influencer-marketing-roi.webp",
      "ogLocale": null,
      "twTitle": "How to measure influencer marketing ROI properly",
      "twDescription": "A practical guide to measuring influencer ROI, not just reach and likes.",
      "twImage": "https://wearetilth.com/assets/insight-cards/measure-influencer-marketing-roi.webp"
},
    schema: [
      {
            "@context": "https://schema.org",
            "@graph": [
                  {
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                              {
                                    "@type": "ListItem",
                                    "position": 1,
                                    "name": "Home",
                                    "item": "https://wearetilth.com/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 2,
                                    "name": "Insights",
                                    "item": "https://wearetilth.com/insights/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 3,
                                    "name": "How to measure influencer marketing ROI properly",
                                    "item": "https://wearetilth.com/insights/measure-influencer-marketing-roi/"
                              }
                        ]
                  },
                  {
                        "@type": "BlogPosting",
                        "headline": "How to measure influencer marketing ROI properly",
                        "description": "A practical guide to measuring influencer marketing ROI: which metrics predict revenue, how to set up trackable links before you brief anyone, and a simple ROI formula.",
                        "image": "https://wearetilth.com/assets/insight-cards/measure-influencer-marketing-roi.webp",
                        "datePublished": "2026-05-23",
                        "dateModified": "2026-11-08",
                        "inLanguage": "en-IN",
                        "url": "https://wearetilth.com/insights/measure-influencer-marketing-roi/",
                        "mainEntityOfPage": "https://wearetilth.com/insights/measure-influencer-marketing-roi/",
                        "articleSection": "Influencer",
                        "keywords": [
                              "influencer marketing ROI",
                              "how to measure influencer ROI",
                              "influencer marketing tracking",
                              "influencer campaign attribution",
                              "influencer marketing India"
                        ],
                        "wordCount": 1100,
                        "author": {
                              "@type": "Person",
                              "name": "Sarvesh Pandey",
                              "jobTitle": "Co-Founder | Growth & Strategy"
                        },
                        "publisher": {
                              "@type": "Organization",
                              "name": "Tilth",
                              "url": "https://wearetilth.com/",
                              "logo": {
                                    "@type": "ImageObject",
                                    "url": "https://wearetilth.com/assets/brand/logo-carbon.png"
                              }
                        }
                  },
                  {
                        "@type": "FAQPage",
                        "mainEntity": [
                              {
                                    "@type": "Question",
                                    "name": "How do you calculate influencer marketing ROI?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "A simple formula is: (Revenue attributed to the influencer minus total campaign cost) divided by total campaign cost, expressed as a percentage. The hard part isn't the formula — it's accurately attributing revenue to the right influencer, which requires unique tracking links or codes set up before the campaign runs."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "What's a good ROI for influencer marketing in India?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "There is no credible published benchmark for this, and the multiples that circulate are not traceable to any survey worth citing. Judge a campaign against your own break-even instead: the contribution profit it returned against what it cost, including creator fees, product, production and any paid amplification. Awareness-focused campaigns should be judged separately again, on reach and cost per thousand rather than the same formula."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Should I use reach and engagement to judge influencer ROI?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Reach and engagement are useful diagnostic metrics but don't measure return — a post can get thousands of likes and generate zero attributable revenue. They're worth tracking alongside conversion metrics, not instead of them."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "How do I track sales from an influencer if the customer doesn't click a link?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Unique discount codes per influencer capture sales even when someone doesn't click through immediately, since the code is entered at checkout regardless of the path taken. Combining codes with trackable links gives a more complete picture than either alone."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "What attribution model should I use for influencer marketing?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Last-click attribution alone tends to undercount influencer marketing, since the content often introduces a customer who converts later through search or a direct visit. Combine GA4 path and attribution reporting with discount code and link data, and add a post-purchase survey asking how the customer heard about you. For this channel a self-reported answer is often more informative than the analytics, because much of the journey happens where no tag can follow it."
                                    }
                              }
                        ]
                  }
            ]
      }
],
    faqHeading: `Influencer marketing ROI — FAQs`,
    faq: [
      { q: `How do you calculate influencer marketing ROI?`,
        a: `<p>(Revenue attributed to the influencer − total campaign cost) ÷ total campaign cost × 100. The hard part is accurate attribution, which requires unique tracking links or codes set up before the campaign.</p>` },
      { q: `What's a good ROI for influencer marketing in India?`,
        a: `<p>There's no credible published benchmark, and the multiples that circulate aren't traceable to any survey worth citing — so we've removed ours. Judge a campaign against your own break-even: the contribution profit it returned versus what it cost. Awareness campaigns should be judged separately again, on reach and cost per thousand, not the same formula.</p>` },
      { q: `Should I use reach and engagement to judge ROI?`,
        a: `<p>They're useful diagnostics, not proof of return — a post can get thousands of likes and generate zero attributable revenue. Track them alongside conversion metrics, not instead.</p>` },
      { q: `How do I track sales without a link click?`,
        a: `<p>Unique discount codes per influencer capture sales regardless of path — the code is entered at checkout even if the customer didn't click through directly.</p>` },
      { q: `What attribution model should I use?`,
        a: `<p>Last-click alone tends to undercount influencer contribution, since the content often introduces someone who converts later through search or direct. Combine GA4's path and attribution reporting with code and link data, and add a post-purchase "how did you hear about us?" question — for this channel it often beats the analytics.</p>` },
    ],
    bio: { img: ``, html: `<strong>Sarvesh Pandey</strong> is Co-Founder | Growth &amp; Strategy at <a href="/">Tilth</a>. He writes about acquisition, growth strategy and marketing measurement.` },
    cta: { heading: `Set up influencer tracking that actually holds up`, body: `A Foundation Audit checks whether your GA4 and attribution setup can accurately measure influencer, affiliate, and paid campaigns — before your next brief goes out.`,
      href: "/contact/", label: `Discuss your growth project` },
    bodyHtml: `<p>Influencer marketing has a measurement problem that other channels mostly solved years ago. A brand can run five campaigns, get glowing engagement reports from each influencer, and still have no idea which ones actually drove revenue. That's not because influencer ROI is unmeasurable — it's because most campaigns are briefed without the tracking in place to measure it. This guide covers how to <strong>measure influencer marketing ROI</strong> properly, starting before the campaign, not after.</p>

    <h2>Why influencer ROI is hard to measure (and why that's not an excuse to skip it)</h2>
    <p>Unlike a Google or Meta ad, an influencer's content often lives outside a platform you control — a Reel, a story, a YouTube video — and the audience may see it, remember it, and convert days later through an entirely different path. That's a genuinely harder attribution problem than a paid ad click. But "hard to measure precisely" gets used as an excuse to not measure at all, which is a different and more expensive problem.</p>

    <h2>Vanity metrics vs metrics that predict revenue</h2>
    <p>Reach, likes, comments, and story views tell you whether content resonated — useful diagnostic information, not proof of return. A post can rack up 50,000 views and zero attributable sales. The metrics that actually connect to ROI are: unique link clicks, discount code redemptions, and conversions tied to those clicks or codes. If a campaign report leads with follower count and engagement rate and stops there, ROI hasn't actually been measured yet.</p>

    <h2>Setting up trackable links and codes before you brief anyone</h2>
    <p>This is the step campaigns most often skip, and it can't be added retroactively. Before an influencer posts anything:</p>
    <ul>
      <li><strong>Give each influencer a unique UTM-tagged link</strong> (or a link shortener that supports per-influencer tracking), so clicks and downstream conversions are attributable in GA4.</li>
      <li><strong>Assign each influencer a unique discount code</strong>, so sales get captured even from viewers who don't click through immediately and instead search for you or type the URL directly.</li>
      <li><strong>Confirm GA4 conversion tracking is accurate</strong> before the campaign starts — attributing revenue correctly to an influencer link is worthless if the underlying <a href="/insights/ga4-conversion-tracking/">purchase tracking</a> itself isn't firing right.</li>
    </ul>

    <h2>Count the whole cost, then use two numbers</h2>
    <p>Campaign cost is rarely just the fee. Include the creator payment, product sent and not returned, any production or seeding cost, whitelisting or paid amplification behind the creator's handle, and management time if it's material. Amplification in particular gets logged as media spend elsewhere and quietly disappears from the influencer line.</p>
    <p>Then run two calculations, because the first one flatters you:</p>
    <blockquote>Revenue ROAS = attributed revenue ÷ campaign cost<br>Contribution return = attributed contribution profit ÷ campaign cost</blockquote>
    <p>Contribution profit means revenue after cost of goods, shipping, payment fees, the discount the code itself gave away, and refunds or cancellations once the return window has closed. A 3x revenue ROAS on a discounted first order with a 20% return rate can be a loss. Where you can, separate <strong>new-customer revenue</strong> from repeat: a code redeemed by an existing customer who was buying anyway isn't acquisition, it's a discount you volunteered.</p>

    <h2>Attribution for influencer campaigns</h2>
    <p>Last-click alone tends to <strong>undercount</strong> influencer work, because the content often introduces someone who converts days later through search or a direct visit. Use several signals together: GA4's path and attribution reporting, discount code redemptions as an independent signal, the platform's own referral data as a cross-check, and — most underrated for this channel — a <strong>post-purchase "how did you hear about us?" question</strong>. Self-reported answers are messy, but for a channel where much of the journey happens where no tag can follow, they frequently tell you more than the analytics do.</p>

    <h2>Attributed is not the same as incremental</h2>
    <p>The limitation worth stating plainly: revenue attributed to a creator is not proof the creator caused it. A code redeemed by someone who'd already decided, a follower who would have found you anyway, a post that coincided with a sale — all of it lands in the attributed column. Attribution distributes credit among touchpoints it can see; it <a href="/insights/marketing-attribution-explained-simply/">can't establish what wouldn't have happened otherwise</a>. Treat the number as a directional read, be most sceptical of your best-performing creator, and accept that awareness-heavy campaigns can't be judged on the same formula at all — the same reason <a href="/insights/affiliate-program-not-converting/">affiliate programmes</a> need channel-appropriate metrics. Getting this architecture right is <a href="/services/growth-strategy-measurement/">measurement work</a>, and it's what makes <a href="/services/influencer-pr-events/">creator campaigns</a> reportable rather than anecdotal.</p>

    <h2>Common mistakes that skew ROI numbers</h2>
    <ul>
      <li><strong>No pre-campaign tracking setup</strong> — trying to attribute revenue after the fact from platform-reported engagement alone.</li>
      <li><strong>Only counting last-click conversions</strong> — undercounting influencer's real contribution to the funnel.</li>
      <li><strong>Comparing awareness campaigns to performance benchmarks</strong> — apples-to-oranges ROI expectations.</li>
      <li><strong>Ignoring organic lift</strong> — a spike in branded search or direct traffic during a campaign that never gets tied back to it.</li>
      <li><strong>Trusting the influencer's own screenshots</strong> — as the only data source, instead of your own GA4 and code redemption data.</li>
    </ul>`
  },
  {
    slug: "meta-ads-not-converting",
    section: "Paid Ads",
    readTime: "6 min read",
    date: "17 Jun 2026",
    h1: `Meta Ads not converting? A 7-point tracking audit`,
    standfirst: `When Meta Ads stop converting, the instinct is to change the creative or the audience. Sometimes the ads are working but the conversion signal is incomplete. Before you touch anything else, rule out tracking with these seven checks.`,
    bylineImg: ``,
    bylineWho: `Sarvesh Pandey &middot; Co-Founder | Growth &amp; Strategy`,
    meta: {
      "title": "Meta Ads not converting? A 7-point tracking audit | Tilth",
      "description": "Before you blame the creative or the audience, rule out tracking. A 7-point audit of your Meta (Facebook/Instagram) Ads setup — pixel, Conversions API, events, and attribution.",
      "canonical": "https://wearetilth.com/insights/meta-ads-not-converting/",
      "robots": "index, follow",
      "ogTitle": "Meta Ads not converting? A 7-point tracking audit",
      "ogDescription": "Before you blame the creative, rule out tracking. A 7-point audit of your Meta Ads pixel, Conversions API, events, and attribution.",
      "ogType": "article",
      "ogImage": "https://wearetilth.com/assets/insight-cards/meta-ads-not-converting.webp",
      "ogLocale": null,
      "twTitle": "Meta Ads not converting? A 7-point tracking audit",
      "twDescription": "Before you blame the creative, rule out tracking. A 7-point Meta Ads audit.",
      "twImage": "https://wearetilth.com/assets/insight-cards/meta-ads-not-converting.webp"
},
    schema: [
      {
            "@context": "https://schema.org",
            "@graph": [
                  {
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                              {
                                    "@type": "ListItem",
                                    "position": 1,
                                    "name": "Home",
                                    "item": "https://wearetilth.com/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 2,
                                    "name": "Insights",
                                    "item": "https://wearetilth.com/insights/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 3,
                                    "name": "Meta Ads not converting? A 7-point tracking audit",
                                    "item": "https://wearetilth.com/insights/meta-ads-not-converting/"
                              }
                        ]
                  },
                  {
                        "@type": "BlogPosting",
                        "headline": "Meta Ads not converting? A 7-point tracking audit",
                        "description": "Before you blame the creative or the audience, rule out tracking. A 7-point audit of your Meta Ads setup: pixel, Conversions API, events, and attribution.",
                        "image": "https://wearetilth.com/assets/insight-cards/meta-ads-not-converting.webp",
                        "datePublished": "2026-06-17",
                        "dateModified": "2026-12-23",
                        "inLanguage": "en-IN",
                        "url": "https://wearetilth.com/insights/meta-ads-not-converting/",
                        "mainEntityOfPage": "https://wearetilth.com/insights/meta-ads-not-converting/",
                        "articleSection": "Paid Ads",
                        "keywords": [
                              "facebook ads not converting",
                              "meta ads tracking",
                              "conversions api",
                              "meta pixel",
                              "ad tracking audit"
                        ],
                        "wordCount": 900,
                        "author": {
                              "@type": "Person",
                              "name": "Sarvesh Pandey",
                              "jobTitle": "Co-Founder | Growth & Strategy"
                        },
                        "publisher": {
                              "@type": "Organization",
                              "name": "Tilth",
                              "url": "https://wearetilth.com/",
                              "logo": {
                                    "@type": "ImageObject",
                                    "url": "https://wearetilth.com/assets/brand/logo-carbon.png"
                              }
                        }
                  }
            ]
      }
],
    faqHeading: null,
    faq: [
    ],
    bio: { img: ``, html: `<strong>Sarvesh Pandey</strong> is Co-Founder | Growth &amp; Strategy at <a href="/">Tilth</a>. He writes about acquisition, growth strategy and marketing measurement.` },
    cta: { heading: `Want a second pair of eyes on your Meta setup?`, body: `The Foundation Audit checks your pixel, CAPI, events, and attribution — so you know whether it's the tracking or the ads before you spend another rupee. No pitch attached.`,
      href: "/contact/", label: `Discuss your growth project` },
    bodyHtml: `<p>Meta optimises against the conversions you report back to it. If those reports are incomplete, duplicated or pointed at the wrong action, the system cannot find buyers — so it spends the budget on the wrong people, results decay, and it looks like the ads stopped working. Most of the time that is a measurement problem wearing a creative problem's costume. Run the checks in this order.</p>

    <h2>1. Is the purchase event firing — with a value?</h2>
    <p>Use Events Manager or the Pixel Helper to confirm a Purchase event fires on the real confirmation step, carrying <code>value</code> and <code>currency</code>. <a href="https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/">Meta documents both as required for Purchase</a>, with currency as a three-letter ISO 4217 code, and requires <code>value</code> for any event used with value optimisation.</p>
    <p>Two failures are common. A Purchase event sent without value and currency still records that a purchase happened — it simply cannot tell Meta, or your own reporting, what the order was worth. That weakens revenue reporting and takes value optimisation off the table, because every order looks identical in worth. Separately, an event wired to a button click rather than a completed order counts abandoned checkouts as sales, which inflates performance and teaches the system to find people who click buttons.</p>

    <h2>2. Is the Conversions API running alongside the pixel?</h2>
    <p>Browser-side collection is fragile for ordinary technical reasons. <a href="https://developers.facebook.com/docs/marketing-api/conversions-api/">Meta's documentation points to events</a> the pixel may lose to network connectivity issues or page loading errors, plus events that happen offline or later and that a browser tag was never going to capture at all. The Conversions API sends those server-to-server, and Meta recommends running it <em>alongside</em> the pixel rather than instead of it — a redundant setup — so the goal is both sources, deduplicated, not a choice between them.</p>
    <p>One thing it is not: a way around someone's privacy choice. <a href="/insights/server-side-tracking-worth-it/">Server-side collection</a> is still your collection, and it remains subject to whatever consent and data-use obligations apply to you — Meta documents data processing options such as Limited Data Use for exactly that reason, and expects the advertiser to get this right rather than treating the server path as unrestricted. Use the Conversions API to stop losing events you are entitled to measure, not to re-collect events from people who declined.</p>

    <h2>3. Are the two sources actually deduplicated?</h2>
    <p>This is where reported performance most often becomes fiction. Meta's recommended method matches on event identity: the pixel's <code>eventID</code> must equal the Conversions API's <code>event_id</code>, and the pixel's event name must equal the server <code>event_name</code>. Deduplication applies to events received within 48 hours of the first event carrying that ID, and where a server and browser event arrive within about five minutes of each other Meta favours the browser event.</p>
    <p>There is a second method using <code>event_name</code> with <code>fbp</code> and/or <code>external_id</code>, but it is weaker by design: it generally only works browser-first, and a server event is not discarded if no matching browser event arrived in the previous 48 hours. If you are sending the same order through both paths, send a shared event ID. Events Manager reports a deduplication rate and warns when it is too low — check it rather than assuming.</p>

    <h2>4. Is your event match quality good enough to act on?</h2>
    <p>Server events carry customer information parameters that let Meta match an event to an account, and Events Manager scores that as Event Match Quality on a 1 to 10 scale. Meta typically recommends aiming for 6.0 or higher. Sending the client IP address and user agent with every server event is specifically called out as helping matching; include the country even when every customer is in one country, and include a country code on phone numbers or they will not match.</p>
    <p>Mind the hashing rules, because getting them backwards silently destroys matching: contact fields such as email, phone and name must be hashed, while IP address, user agent, <code>fbc</code> and <code>fbp</code> must not be. One more trap worth knowing — an <code>event_time</code> more than seven days old causes Meta to reject the entire request, so a backfill with stale timestamps can fail in full rather than in part.</p>

    <blockquote>An algorithm optimising on bad data does not fail loudly. It quietly spends your money on the wrong people.</blockquote>

    <h2>5. Is your domain verified and your event configuration deliberate?</h2>
    <p>Aggregated Event Measurement is Meta's protocol for measuring web and app events from people on iOS 14 and later, with identifiers removed and data aggregated before it is used. Events sent through the Conversions API may also be processed within its limits, so this is not a browser-only concern. Practically: verify your domain, then open your web event configuration and look at which events are present and how they are prioritised rather than trusting whatever was set up when the pixel was installed. Meta publishes the current slot and priority rules in Events Manager for your own domain — read them there, because the limits have changed before and the number you remember may be out of date.</p>

    <h2>6. Are you optimising for the right event?</h2>
    <p>If a campaign optimises for Add to Cart or Lead because those fire more often and make the dashboard look healthier, Meta will buy carts and leads — not customers. Optimise toward the event that represents revenue, and accept the smaller, truer number. The exception is genuine volume starvation: if the revenue event fires too rarely for the system to learn from, fix the funnel or widen the offer rather than quietly optimising for a cheaper action and calling it growth.</p>

    <h2>7. Are you comparing like with like on attribution?</h2>
    <p>Meta reports on the attribution setting applied to the campaign, which includes a view-through component that a last-click model in GA4 or your backend does not count at all. The numbers should not be expected to match exactly, and chasing the gap usually means rebuilding campaigns that were fine. Check the attribution setting on the campaign you are actually judging rather than assuming a default, pick one source as your decision-making truth, and compare periods on the same basis. If the whole picture is unclear, <a href="/insights/marketing-attribution-explained-simply/">attribution models explained simply</a> covers why the discrepancy is expected rather than broken.</p>

    <h2>8. Is the landing page answering the ad?</h2>
    <p>Measurement integrity tells you whether the data is real. It does not tell you whether the destination deserves the click. Check that the offer, price framing and proof on the page match the promise in the creative, that the page loads quickly on a mid-range phone, and that the next step is visible without scrolling or searching. A mismatch here looks exactly like a creative problem in the dashboard, because conversion rate falls while click-through holds.</p>
    <p>Then look for leakage further down: a checkout that asks for an account, a form that fails validation silently, a shipping cost revealed late. These cost more conversions than most creative tests recover.</p>

    <h2>9. Only now, test creative and audience</h2>
    <p>Once the purchase event is correct and valued, the Conversions API is live and deduplicated, match quality is acceptable, you are optimising on revenue and reading attribution consistently, a drop in conversions is a real signal worth chasing. Test in that order and change one thing at a time — creative against creative, audience against audience — so the result is attributable to the change rather than to the week.</p>
    <p>That order is the point. We run it as a diagnostic before touching campaigns in <a href="/services/paid-media/">paid media</a>, and when the measurement layer itself is the thing that needs rebuilding, as <a href="/services/growth-strategy-measurement/">growth strategy and measurement</a>. If you want to check the other half of the stack while you are here, <a href="/insights/ga4-conversion-tracking/">setting up GA4 conversion tracking properly</a> is the companion piece.</p>`
  },
  {
    slug: "questions-before-hiring-marketing-agency",
    section: "Hiring",
    readTime: "9 min read",
    date: "23 Jun 2026",
    h1: `12 questions to ask before hiring a marketing agency`,
    standfirst: `The pitch always sounds good. The questions below are how you find out what's underneath it — on strategy, reporting, team, and terms. For each one, here's the answer you want to hear, and the red flag that should make you pause.`,
    bylineImg: ``,
    bylineWho: `Sarvesh Pandey &middot; Co-Founder | Growth &amp; Strategy`,
    meta: {
      "title": "12 Questions to Ask Before Hiring a Marketing Agency (+ Red-Flag Answers) | Tilth",
      "description": "The 12 questions to ask before hiring a marketing agency — on strategy, reporting, team, and terms — plus the red-flag answers that tell you to walk away. A founder's checklist.",
      "canonical": "https://wearetilth.com/insights/questions-before-hiring-marketing-agency/",
      "robots": "index, follow",
      "ogTitle": "12 questions to ask before hiring a marketing agency (+ red-flag answers)",
      "ogDescription": "The questions to ask before hiring a marketing agency — and the red-flag answers that tell you to walk away.",
      "ogType": "article",
      "ogImage": "https://wearetilth.com/assets/insight-cards/questions-before-hiring-marketing-agency.webp",
      "ogLocale": null,
      "twTitle": "12 questions to ask before hiring a marketing agency",
      "twDescription": "The questions to ask — and the red-flag answers that tell you to walk away.",
      "twImage": "https://wearetilth.com/assets/insight-cards/questions-before-hiring-marketing-agency.webp"
},
    schema: [
      {
            "@context": "https://schema.org",
            "@graph": [
                  {
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                              {
                                    "@type": "ListItem",
                                    "position": 1,
                                    "name": "Home",
                                    "item": "https://wearetilth.com/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 2,
                                    "name": "Insights",
                                    "item": "https://wearetilth.com/insights/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 3,
                                    "name": "Questions to ask before hiring a marketing agency",
                                    "item": "https://wearetilth.com/insights/questions-before-hiring-marketing-agency/"
                              }
                        ]
                  },
                  {
                        "@type": "BlogPosting",
                        "headline": "12 questions to ask before hiring a marketing agency (and the red-flag answers)",
                        "description": "The 12 questions to ask before hiring a marketing agency — strategy, reporting, team, and terms — plus the red-flag answers that tell you to walk away.",
                        "image": "https://wearetilth.com/assets/insight-cards/questions-before-hiring-marketing-agency.webp",
                        "datePublished": "2026-06-23",
                        "dateModified": "2026-11-08",
                        "inLanguage": "en-IN",
                        "url": "https://wearetilth.com/insights/questions-before-hiring-marketing-agency/",
                        "mainEntityOfPage": "https://wearetilth.com/insights/questions-before-hiring-marketing-agency/",
                        "articleSection": "Hiring",
                        "keywords": [
                              "questions to ask before hiring a marketing agency",
                              "how to choose a marketing agency",
                              "marketing agency red flags",
                              "hiring a digital marketing agency",
                              "vet a marketing agency"
                        ],
                        "wordCount": 1080,
                        "author": {
                              "@type": "Person",
                              "name": "Sarvesh Pandey",
                              "jobTitle": "Co-Founder | Growth & Strategy"
                        },
                        "publisher": {
                              "@type": "Organization",
                              "name": "Tilth",
                              "url": "https://wearetilth.com/",
                              "logo": {
                                    "@type": "ImageObject",
                                    "url": "https://wearetilth.com/assets/brand/logo-carbon.png"
                              }
                        }
                  },
                  {
                        "@type": "FAQPage",
                        "mainEntity": [
                              {
                                    "@type": "Question",
                                    "name": "What questions should I ask before hiring a marketing agency?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "The ones that are hard to answer from a script: who owns the ad accounts and analytics during and after the contract, which system is the source of truth when it disagrees with platform reporting, what is excluded from the fee, what the first 30, 60 and 90 days produce, how they decide what to test and when to stop a test, who actually does the work day to day, and how any result they show you was measured."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "What are red flags when hiring a marketing agency?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Red flags include jumping straight to tactics with no discovery process, reporting only vanity metrics like impressions and reach, refusing to fix tracking before scaling spend, a senior salesperson who disappears after signing, vague or punitive cancellation terms, guaranteed rankings or results, and bundling ad spend into the fee so you can't see what's media versus management."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Should a marketing agency fix tracking before running ads?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Yes. If conversion tracking and attribution are wrong, every campaign decision is based on bad data, and scaling spend just wastes money faster. A good agency audits and fixes the measurement foundation before scaling any channel."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "How long should a marketing agency contract be?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "There is no standard, and notice periods vary between agencies. What matters more than the number is that the exit is clear, that there are no hidden off-boarding fees, and that the accounts, data and creative files come with you when you leave. Be cautious of long lock-ins with punitive cancellation clauses agreed before anything has been proven."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "How do I check if a marketing agency's results are real?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Ask for results from businesses similar to yours, tied to revenue or qualified pipeline rather than impressions, and ask how those numbers were tracked. If they can't explain the measurement behind a result, treat the result as marketing, not proof."
                                    }
                              }
                        ]
                  }
            ]
      }
],
    faqHeading: `Hiring a marketing agency — FAQs`,
    faq: [
      { q: `What questions should I ask before hiring a marketing agency?`,
        a: `<p>The ones that are hard to answer from a script: who owns the ad accounts and analytics during and after the contract, which system is the source of truth when it disagrees with the platform, what is excluded from the fee, what the first 30/60/90 days produce, how they decide what to test and when to stop, who actually does the work, and how any result they show you was measured.</p>` },
      { q: `What are the biggest red flags?`,
        a: `<p>Jumping straight to tactics with no discovery, reporting only vanity metrics, refusing to fix tracking before scaling, a salesperson who disappears after signing, guaranteed results, and bundling ad spend into the fee so you can't see what's media versus management.</p>` },
      { q: `Should an agency fix tracking before running ads?`,
        a: `<p>Yes. If tracking and attribution are wrong, every decision is based on bad data and scaling spend wastes money faster. A good agency fixes the <a href="/insights/marketing-foundation-audit/">measurement foundation</a> first.</p>` },
      { q: `How long should the contract be?`,
        a: `<p>There's no standard, and notice periods vary. What matters more than the number is that the exit is clear, there are no hidden off-boarding fees, and the accounts, data and creative files come with you. Be cautious of long lock-ins with punitive cancellation clauses before anything's been proven.</p>` },
      { q: `How do I check if their results are real?`,
        a: `<p>Ask for results from similar businesses, tied to revenue rather than impressions, and ask how they were tracked. If they can't explain the measurement, treat the result as marketing, not proof.</p>` },
    ],
    bio: { img: ``, html: `<strong>Sarvesh Pandey</strong> is Co-Founder | Growth &amp; Strategy at <a href="/">Tilth</a>. He writes about acquisition, growth strategy and marketing measurement.` },
    cta: { heading: `Want a benchmark before you choose?`, body: `A Foundation Audit gives you an independent, honest read on your current setup — so you can judge any agency's answers against what's actually true. No pitch attached.`,
      href: "/contact/", label: `Discuss your growth project` },
    bodyHtml: `<p>Choosing a marketing agency is mostly an exercise in seeing past a good deck. Almost every agency presents well; far fewer do the unglamorous foundation work that decides whether your spend is measurable. These are the questions I'd ask before hiring a marketing agency — grouped by what they reveal — with the green-flag answer and the red flag for each.</p>

    <h2>Questions about process</h2>

    <h3><span class="qn">01.</span>What exactly will exist at day 30, 60 and 90?</h3>
    <p class="flag good"><strong>Green flag:</strong> named deliverables with dates — measurement verified, a tested hypothesis list, a first read on <a href="/insights/first-90-days-new-ad-account/">which channel clears your economics</a>.</p>
    <p class="flag bad"><strong>Red flag:</strong> "we'll launch campaigns in week one", or a timeline made of activity rather than outputs you could check.</p>

    <h3><span class="qn">02.</span>How will you verify my tracking before you scale anything?</h3>
    <p class="flag good"><strong>Green flag:</strong> they treat <a href="/insights/ga4-conversion-tracking/">tracking and attribution</a> as step one and describe <em>how</em> — a test transaction, event-by-event checks, reconciliation against your backend.</p>
    <p class="flag bad"><strong>Red flag:</strong> a blank look, or "tracking's already fine" without looking. Scaling on broken measurement just wastes money faster.</p>

    <h3><span class="qn">03.</span>How do you decide what to test, and what would make you stop a test?</h3>
    <p class="flag good"><strong>Green flag:</strong> a hypothesis, a decision rule agreed in advance, and a willingness to call something dead. Ask what they killed last quarter.</p>
    <p class="flag bad"><strong>Red flag:</strong> "we're always testing" with no example of a test that failed and what it changed.</p>

    <h2>Questions about measurement &amp; ownership</h2>

    <h3><span class="qn">04.</span>Whose name is on the ad accounts, analytics, pixels and creative files?</h3>
    <p class="flag good"><strong>Green flag:</strong> yours, with the agency given access. Confirmed in writing, including what happens on exit.</p>
    <p class="flag bad"><strong>Red flag:</strong> accounts in the agency's name, or raw platform data available only through their dashboard. That's leverage, not convenience.</p>

    <h3><span class="qn">05.</span>Which system is the source of truth — and what do you do when it disagrees with the platform?</h3>
    <p class="flag good"><strong>Green flag:</strong> one named system, usually the one closest to money, and a calm explanation that platforms over-claim and some gap is normal.</p>
    <p class="flag bad"><strong>Red flag:</strong> whichever number looks best that month, or surprise that the two don't match.</p>

    <h3><span class="qn">06.</span>What metrics will you report, and how often?</h3>
    <p class="flag good"><strong>Green flag:</strong> outcomes tied to revenue or qualified pipeline, on a regular cadence, with the "so what" explained.</p>
    <p class="flag bad"><strong>Red flag:</strong> impressions, reach and follower counts — metrics that move without the business moving.</p>

    <h2>Questions about the team</h2>

    <h3><span class="qn">07.</span>Who actually works on my account day to day?</h3>
    <p class="flag good"><strong>Green flag:</strong> you're introduced to the real account manager and can gauge their seniority.</p>
    <p class="flag bad"><strong>Red flag:</strong> the work quietly drops to junior staff the moment you sign.</p>

    <h3><span class="qn">08.</span>Is the person in this pitch the one managing the work?</h3>
    <p class="flag good"><strong>Green flag:</strong> yes, or a clear, named handover to someone you've met.</p>
    <p class="flag bad"><strong>Red flag:</strong> the impressive strategist vanishes after the contract is signed.</p>

    <h3><span class="qn">09.</span>What happens when something underperforms?</h3>
    <p class="flag good"><strong>Green flag:</strong> a calm description of how they diagnose, reallocate, and communicate bad weeks.</p>
    <p class="flag bad"><strong>Red flag:</strong> the implication that nothing ever underperforms.</p>

    <h2>Questions about terms &amp; fit</h2>

    <h3><span class="qn">10.</span>What's the contract length, and what comes with me if I leave?</h3>
    <p class="flag good"><strong>Green flag:</strong> a clear exit, no hidden off-boarding fees, and accounts, data, documentation and creative files that transfer.</p>
    <p class="flag bad"><strong>Red flag:</strong> long lock-ins, punitive cancellation clauses, or a shrug about what you keep. Notice periods vary; what you walk away with matters more than the number of days.</p>

    <h3><span class="qn">11.</span>What's excluded from the fee?</h3>
    <p class="flag good"><strong>Green flag:</strong> a straight list — media spend, creative production, landing pages, tools, tracking work — and who pays for each. (More in <a href="/insights/marketing-agency-cost-india/">what a marketing agency costs in India</a>.)</p>
    <p class="flag bad"><strong>Red flag:</strong> spend bundled into the fee so you can't see media versus management. If the fee is a percentage of spend, ask directly how they handle advising you to spend less — the honest ones have already thought about it.</p>

    <h3><span class="qn">12.</span>Can you show results from businesses like mine, and how were they measured?</h3>
    <p class="flag good"><strong>Green flag:</strong> relevant examples tied to revenue, and a straight explanation of the measurement behind them.</p>
    <p class="flag bad"><strong>Red flag:</strong> big numbers with no context, no similar businesses, and no answer on how anything was tracked. An unexplained result is a claim, not evidence.</p>

    <blockquote>The best answers all point the same way: foundation first, honesty about measurement, and the same senior people after the ink dries.</blockquote>

    <p>You don't need all twelve, and a polished agency will answer several well. The ones that separate firms are 04, 05 and 11 — ownership, source of truth, and what the fee excludes — because they're hard to answer from a script and checkable later. If you're still weighing the model rather than the firm, we've compared <a href="/insights/agency-vs-freelancer-vs-inhouse/">agency, freelancer and in-house</a>; and if nobody yet knows what's broken, that diagnosis is <a href="/services/growth-strategy-measurement/">measurement work</a> before it's a hiring decision.</p>`
  },
  {
    slug: "seo-not-bringing-leads",
    section: "SEO",
    readTime: "7 min read",
    date: "28 May 2026",
    h1: `Why your SEO isn't bringing leads (and how to fix it)`,
    standfirst: `Traffic is climbing in Search Console. Leads aren't. This is one of the most common complaints we hear, and it's almost never "SEO doesn't work" — it's usually one of five specific, fixable problems. Here's how to find which one you have.`,
    bylineImg: ``,
    bylineWho: `Sarvesh Pandey &middot; Co-Founder | Growth &amp; Strategy`,
    meta: {
      "title": "Why Your SEO Isn't Bringing Leads (And How to Fix It) | Tilth",
      "description": "Ranking and getting traffic but no leads? The real reasons SEO traffic doesn't convert — intent mismatch, weak CTAs, broken tracking — and how to diagnose and fix each one.",
      "canonical": "https://wearetilth.com/insights/seo-not-bringing-leads/",
      "robots": "index, follow",
      "ogTitle": "Why your SEO isn't bringing leads (and how to fix it)",
      "ogDescription": "The real reasons SEO traffic doesn't convert — intent mismatch, weak CTAs, broken tracking — and how to diagnose and fix each one.",
      "ogType": "article",
      "ogImage": "https://wearetilth.com/assets/insight-cards/seo-not-bringing-leads.webp",
      "ogLocale": null,
      "twTitle": "Why your SEO isn't bringing leads (and how to fix it)",
      "twDescription": "Ranking and getting traffic but no leads? Here's the real diagnosis, and how to fix it.",
      "twImage": "https://wearetilth.com/assets/insight-cards/seo-not-bringing-leads.webp"
},
    schema: [
      {
            "@context": "https://schema.org",
            "@graph": [
                  {
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                              {
                                    "@type": "ListItem",
                                    "position": 1,
                                    "name": "Home",
                                    "item": "https://wearetilth.com/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 2,
                                    "name": "Insights",
                                    "item": "https://wearetilth.com/insights/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 3,
                                    "name": "Why your SEO isn't bringing leads (and how to fix it)",
                                    "item": "https://wearetilth.com/insights/seo-not-bringing-leads/"
                              }
                        ]
                  },
                  {
                        "@type": "BlogPosting",
                        "headline": "Why your SEO isn't bringing leads (and how to fix it)",
                        "description": "Ranking and getting traffic but no leads? The real reasons SEO traffic doesn't convert, and how to diagnose and fix each one.",
                        "image": "https://wearetilth.com/assets/insight-cards/seo-not-bringing-leads.webp",
                        "datePublished": "2026-05-28",
                        "dateModified": "2026-11-08",
                        "inLanguage": "en-IN",
                        "url": "https://wearetilth.com/insights/seo-not-bringing-leads/",
                        "mainEntityOfPage": "https://wearetilth.com/insights/seo-not-bringing-leads/",
                        "articleSection": "SEO",
                        "keywords": [
                              "SEO not bringing leads",
                              "SEO traffic not converting",
                              "why is my SEO not working",
                              "SEO leads",
                              "organic traffic not converting"
                        ],
                        "wordCount": 1250,
                        "author": {
                              "@type": "Person",
                              "name": "Sarvesh Pandey",
                              "jobTitle": "Co-Founder | Growth & Strategy"
                        },
                        "publisher": {
                              "@type": "Organization",
                              "name": "Tilth",
                              "url": "https://wearetilth.com/",
                              "logo": {
                                    "@type": "ImageObject",
                                    "url": "https://wearetilth.com/assets/brand/logo-carbon.png"
                              }
                        }
                  },
                  {
                        "@type": "FAQPage",
                        "mainEntity": [
                              {
                                    "@type": "Question",
                                    "name": "Why is my website getting SEO traffic but no leads?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "The most common causes are ranking for informational keywords that don't match buying intent, landing pages that don't answer the searcher's actual question, weak or missing calls to action, and conversion tracking that isn't measuring leads correctly in the first place. Traffic volume and lead quality are separate problems."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "How long does SEO take to generate leads?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Google does not publish a timeframe for leads. On its own timing it says changes can take anywhere from a few hours to several months to be reflected in Search, suggests waiting a few weeks before assessing whether a change had a beneficial effect, and notes that not all changes produce a noticeable impact. If traffic has existed for months with no leads, the cause is more likely intent mismatch or conversion friction than simply needing more time."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Does more SEO traffic always mean more leads?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "No. Traffic from keywords with low buying intent — broad informational searches, for example — can grow steadily while leads stay flat, because the visitors were never close to a purchase decision. Keyword intent matters more than raw volume for lead generation."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "How do I check if my SEO conversion tracking is accurate?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "In GA4, segment your organic traffic and confirm that form submissions, calls, or other lead actions are firing as distinct conversion events tied to that channel — not just pageviews. Submit a real test lead and verify it appears correctly before trusting the numbers."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Should I stop investing in SEO if it's not generating leads yet?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Usually not immediately — first diagnose whether the issue is intent mismatch, page experience, tracking, or genuinely needing more time, since each has a different fix. Stopping SEO before you've diagnosed the actual problem often means abandoning it right before it would have started working."
                                    }
                              }
                        ]
                  }
            ]
      }
],
    faqHeading: `SEO not bringing leads — FAQs`,
    faq: [
      { q: `Why is my website getting SEO traffic but no leads?`,
        a: `<p>Common causes are ranking for informational keywords that don't match buying intent, landing pages that don't answer the searcher's question, weak or missing CTAs, and conversion tracking that isn't measuring leads correctly.</p>` },
      { q: `How long does SEO take to generate leads?`,
        a: `<p>Google doesn't publish a figure for leads. On its own timing, it says changes can take anywhere from a few hours to several months to be reflected, suggests waiting a few weeks before judging whether a change helped, and notes that not every change produces a noticeable effect. If traffic has existed for months with no leads, the cause is more likely intent mismatch or conversion friction than needing more time.</p>` },
      { q: `Does more SEO traffic always mean more leads?`,
        a: `<p>No. Traffic from low buying-intent keywords can grow while leads stay flat, because those visitors were never close to a purchase decision. Intent matters more than raw volume.</p>` },
      { q: `How do I check if my SEO conversion tracking is accurate?`,
        a: `<p>In GA4, segment organic traffic and confirm lead actions fire as distinct conversion events tied to that channel, not just pageviews. Submit a real test lead to verify.</p>` },
      { q: `Should I stop investing in SEO if it's not generating leads yet?`,
        a: `<p>Usually not immediately. Diagnose whether it's intent mismatch, page experience, tracking, or time first — stopping before diagnosing often means quitting right before it would have worked.</p>` },
    ],
    bio: { img: ``, html: `<strong>Sarvesh Pandey</strong> is Co-Founder | Growth &amp; Strategy at <a href="/">Tilth</a>. He writes about acquisition, growth strategy and marketing measurement.` },
    cta: { heading: `Find out exactly where your SEO is leaking leads`, body: `A Foundation Audit checks keyword intent, landing page match, tracking accuracy, and technical health — so you know precisely what to fix first, not just that "something's wrong."`,
      href: "/contact/", label: `Discuss your growth project` },
    bodyHtml: `<p>"Our organic traffic is up and leads haven't moved" is one of the most common things founders tell us. It feels like proof that SEO doesn't work. In almost every case we've looked at, it isn't — it's one or two specific, diagnosable problems between the traffic and the lead form. Search Console makes it easy to watch a number rise and assume the business is growing, but a visitor who arrived hasn't bought anything. This guide covers why <strong>SEO traffic isn't converting into leads</strong>, and how to work out which cause is yours.</p>

    <h2>The most common reasons SEO traffic isn't converting</h2>

    <h3>1. You're ranking for the wrong keywords</h3>
    <p>"What is [category]" brings researchers; "[category] pricing" or "best [category] for [use case]" brings people near a decision. If your top pages by traffic are informational rather than commercial, growing traffic won't grow leads proportionally.</p>

    <h3>2. Your landing pages don't match the query</h3>
    <p>Someone who searched "pricing" and lands on a generic homepage bounces, even if pricing is mentioned somewhere on it. Pages need to answer the specific question the keyword implies, quickly.</p>

    <h3>3. No clear next step</h3>
    <p>Plenty of well-ranking pages don't ask for anything. If an interested visitor has to hunt for how to contact you, most won't.</p>

    <h3>4. Broken or missing conversion tracking</h3>
    <p>Sometimes SEO is generating leads — they're just not being counted. If form submissions, calls or WhatsApp clicks from organic traffic aren't tagged as conversions in GA4, the "no leads" problem may be a <a href="/insights/ga4-conversion-tracking/">measurement problem</a>, not a marketing one. Rule this out before changing anything else.</p>

    <h3>5. Branded traffic is masking everything else</h3>
    <p>If a decent share of your organic clicks are people searching your company name, they were already coming. Branded search is demand you created elsewhere, arriving through organic. Split branded from non-branded in Search Console before concluding anything: total organic can rise handsomely while the non-branded traffic that's supposed to find <em>new</em> customers sits flat.</p>

    <h3>6. The traffic is real but it isn't yours to sell to</h3>
    <p>Rankings that pull visitors from countries you don't serve inflate sessions and convert nothing. And sometimes the right person asks the right question, finds the page, and simply isn't persuaded — a positioning problem no amount of content fixes.</p>

    <h3>7. Your content and your commercial pages never meet</h3>
    <p>A blog that ranks and a service page that sells, with nothing linking them, is two websites sharing a domain. Internal links from articles to the commercial page that answers the next question are the cheapest conversion fix available, and the most commonly skipped.</p>

    <h3>8. Technical drag</h3>
    <p>Slow pages and poor mobile experience suppress rankings and conversions at once. Google's Core Web Vitals are <strong>Largest Contentful Paint</strong> (within 2.5s), <strong>Interaction to Next Paint</strong> (under 200ms) and <strong>Cumulative Layout Shift</strong> (under 0.1). Google doesn't call them a ranking factor — it says it highly recommends good scores for success in Search. Treat them as conversion hygiene with a possible ranking benefit.</p>

    <blockquote>Traffic answers "are people finding us?" Leads answer "are we useful once they do?" They're different questions, and a rising traffic chart can hide a flat answer to the second one.</blockquote>

    <h2>How to diagnose it: a simple process</h2>
    <ol>
      <li><strong>Split branded from non-branded</strong> in Search Console first — it reframes everything else.</li>
      <li><strong>Segment organic by page and keyword intent</strong>, separating informational pages from commercial ones.</li>
      <li><strong>Check conversion rate by landing page</strong>, not overall — a few high-traffic, low-converting pages skew the picture.</li>
      <li><strong>Verify tracking fires</strong> for organic leads specifically, with a real test submission.</li>
      <li><strong>Read your top commercial pages as a stranger</strong> — is the query answered in the first screen, and is the next step obvious?</li>
    </ol>

    <h2>How to fix it once you know the cause</h2>
    <ul>
      <li><strong>Wrong keywords:</strong> shift content investment toward commercial and transactional intent, not raw search volume.</li>
      <li><strong>Intent mismatch:</strong> build dedicated landing pages for your highest-intent keywords instead of routing everything to the homepage.</li>
      <li><strong>Weak CTAs:</strong> a specific, visible next step above the fold and repeated down the page — not just in the footer.</li>
      <li><strong>Branded masking:</strong> report non-branded organic separately and set targets against that, not the total.</li>
      <li><strong>Disconnected content:</strong> add internal links from ranking articles to the commercial page that answers the next question.</li>
      <li><strong>Tracking gaps:</strong> fix GA4 conversion events for organic leads first, so you can measure whether the other fixes worked.</li>
      <li><strong>Technical drag:</strong> prioritise Core Web Vitals on your highest-traffic commercial pages.</li>
    </ul>
    <p>A broader <a href="/insights/marketing-foundation-audit/">marketing foundation audit</a> covers these at once, which is usually faster than fixing them one at a time by trial and error. If the underlying problem is that content and commercial intent were never joined up, that's what <a href="/services/seo-ai-search/">SEO and AI search</a> work is for — and if you can't yet trust the lead numbers at all, start with <a href="/services/growth-strategy-measurement/">measurement</a>.</p>

    <h2>What about AI results?</h2>
    <p>Founders increasingly ask whether AI Overviews and AI Mode have taken the clicks. There's a lot of confident noise, so be precise: <a href="https://developers.google.com/search/docs/fundamentals/ai-optimization-guide">Google says its generative AI features</a> are "rooted in our core Search ranking and quality systems", that optimising for them "is optimising for the search experience, and thus still SEO", and that they show clickable links. Google doesn't publish a claim that they reduce clicks. Search Console has a generative AI performance report — measure your own rather than arguing from headlines. For B2B sites, an <a href="/insights/ai-visibility-audit-b2b/">AI visibility audit</a> goes a step further and checks what assistants say about you.</p>

    <h2>On timing</h2>
    <p>Google doesn't publish how long SEO takes to produce leads, and anyone quoting a precise figure is guessing. What it does say is narrower and more useful: some changes take effect within hours, others several months; wait a few weeks before judging whether one helped; and not every change produces a noticeable effect. It also states plainly that nobody can guarantee a number-one ranking. Give real changes weeks rather than days — but months of traffic that converts nothing isn't a patience problem.</p>`
  },
  {
    slug: "shopify-conversion-tracking-ga4-meta-pixel",
    section: "Tracking",
    readTime: "8 min read",
    date: "12 Jun 2026",
    h1: `How to set up conversion tracking on Shopify (GA4 + Meta Pixel)`,
    standfirst: `Most Shopify stores have "tracking installed" and still can't trust the numbers. Here's how GA4, the Meta pixel and the Conversions API are actually supposed to be set up on Shopify today — including the theme-code method that stopped working, and how to verify each step.`,
    bylineImg: ``,
    bylineWho: `Sarvesh Pandey &middot; Co-Founder | Growth &amp; Strategy`,
    meta: {
      "title": "How to Set Up Conversion Tracking on Shopify (GA4 + Meta Pixel) | Tilth",
      "description": "A step-by-step guide to GA4, Meta pixel and Conversions API tracking on Shopify using the methods Shopify currently supports — plus how to verify every event before you scale ad spend.",
      "canonical": "https://wearetilth.com/insights/shopify-conversion-tracking-ga4-meta-pixel/",
      "robots": "index, follow",
      "ogTitle": "How to set up conversion tracking on Shopify (GA4 + Meta Pixel)",
      "ogDescription": "GA4, Meta pixel and Conversions API on Shopify using the methods Shopify currently supports — and how to verify every event before scaling spend.",
      "ogType": "article",
      "ogImage": "https://wearetilth.com/assets/insight-cards/shopify-conversion-tracking-ga4-meta-pixel.webp",
      "ogLocale": null,
      "twTitle": "How to set up conversion tracking on Shopify (GA4 + Meta Pixel)",
      "twDescription": "GA4, Meta pixel and Conversions API on Shopify — the currently supported methods, and how to verify them.",
      "twImage": "https://wearetilth.com/assets/insight-cards/shopify-conversion-tracking-ga4-meta-pixel.webp"
},
    schema: [
      {
            "@context": "https://schema.org",
            "@graph": [
                  {
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                              {
                                    "@type": "ListItem",
                                    "position": 1,
                                    "name": "Home",
                                    "item": "https://wearetilth.com/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 2,
                                    "name": "Insights",
                                    "item": "https://wearetilth.com/insights/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 3,
                                    "name": "How to set up conversion tracking on Shopify (GA4 + Meta Pixel)",
                                    "item": "https://wearetilth.com/insights/shopify-conversion-tracking-ga4-meta-pixel/"
                              }
                        ]
                  },
                  {
                        "@type": "BlogPosting",
                        "headline": "How to set up conversion tracking on Shopify (GA4 + Meta Pixel)",
                        "description": "A step-by-step guide to GA4, Meta pixel and Conversions API tracking on Shopify using the methods Shopify currently supports, plus how to verify every event before scaling ad spend.",
                        "image": "https://wearetilth.com/assets/insight-cards/shopify-conversion-tracking-ga4-meta-pixel.webp",
                        "datePublished": "2026-06-12",
                        "dateModified": "2026-12-23",
                        "inLanguage": "en-IN",
                        "url": "https://wearetilth.com/insights/shopify-conversion-tracking-ga4-meta-pixel/",
                        "mainEntityOfPage": "https://wearetilth.com/insights/shopify-conversion-tracking-ga4-meta-pixel/",
                        "articleSection": "Tracking",
                        "keywords": [
                              "Shopify conversion tracking",
                              "GA4 Shopify setup",
                              "Meta Pixel Shopify",
                              "Shopify Conversions API",
                              "Shopify e-commerce tracking"
                        ],
                        "wordCount": 1700,
                        "author": {
                              "@type": "Person",
                              "name": "Sarvesh Pandey",
                              "jobTitle": "Co-Founder | Growth & Strategy"
                        },
                        "publisher": {
                              "@type": "Organization",
                              "name": "Tilth",
                              "url": "https://wearetilth.com/",
                              "logo": {
                                    "@type": "ImageObject",
                                    "url": "https://wearetilth.com/assets/brand/logo-carbon.png"
                              }
                        }
                  },
                  {
                        "@type": "FAQPage",
                        "mainEntity": [
                              {
                                    "@type": "Question",
                                    "name": "Does Shopify have GA4 tracking built in?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Not by default, but it is a setting rather than a development job. You install the Google & YouTube sales channel and connect your GA4 property through it. Shopify's documentation says that once GA4 tags are set up, certain ecommerce events are tracked automatically - there is no separate switch labelled enhanced ecommerce to find. One thing that does catch people out: Shopify notes that Google Analytics cannot track events until password protection, its private mode for the online store, is deactivated."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Do I need Meta Conversions API if I already have the Meta pixel on Shopify?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "On Shopify this is not a separate installation. In the Facebook & Instagram channel you choose a customer data-sharing level, and Shopify's documentation states that the Enhanced level uses the Conversions API as well as the Meta pixel, while Maximum adds Meta's latest advertising technology on top. Standard is pixel only. Meta describes the Conversions API as a server-side connection used to improve attribution and delivery optimisation, and recommends running it alongside the pixel rather than instead of it."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Why is my Shopify GA4 purchase value different from my actual revenue?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Some difference is normal, because GA4 and Shopify count differently and GA4 depends on a tag firing in a browser. Large or growing gaps usually have a specific cause: a purchase event firing more than once, tax or shipping being included inconsistently, a currency mismatch between the GA4 property and the store's checkout currency, or duplicate tracking left behind in theme code. Each of those is checkable in GA4's DebugView against a single real order."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Can I set up Shopify conversion tracking myself, or do I need a developer?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "For a standard store, no developer is needed. The Google & YouTube channel and the Facebook & Instagram channel are both admin settings, and the Conversions API is part of choosing a data-sharing level. A developer becomes worthwhile when you need events the standard integrations do not send, which means a custom pixel in the Customer events section of the admin, or a Google Tag Manager container loaded through one."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "How do I know if my Shopify tracking is actually working?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Place one real test order and follow it through both platforms. In GA4 DebugView, confirm exactly one purchase event with the correct value, currency and transaction ID. In Meta Events Manager, confirm one Purchase event showing both Browser and Server sources rather than two separate events. Then reload the order confirmation page and confirm the purchase event does not fire again."
                                    }
                              }
                        ]
                  }
            ]
      }
],
    faqHeading: `Shopify conversion tracking — FAQs`,
    faq: [
      { q: `Does Shopify have GA4 tracking built in?`,
        a: `<p>Not by default, but it's a setting rather than a build. Install the Google &amp; YouTube sales channel and connect your GA4 property through it. Shopify says that once GA4 tags are set up, certain ecommerce events are tracked automatically — there's no separate "enhanced ecommerce" switch to hunt for. One catch: Shopify notes Google Analytics can't track events until private mode (password protection) is deactivated.</p>` },
      { q: `Do I need Meta Conversions API if I already have the pixel?`,
        a: `<p>On Shopify, the native Meta channel can send browser and server events together. <a href="https://help.shopify.com/en/manual/promoting-marketing/analyze-marketing/meta-data-sharing">Since 11 November 2026 the three previous sharing levels are no longer selectable</a>. A saved Standard or disabled setting from before that date can prevent server events; check your dataset in Events Manager rather than assuming the API is active.</p>` },
      { q: `Why is my GA4 purchase value different from my actual revenue?`,
        a: `<p>Some difference is normal — GA4 and Shopify count differently, and GA4 depends on a tag firing in a browser. Large or growing gaps usually have a specific cause: a purchase event firing more than once, inconsistent tax/shipping, a currency mismatch, or duplicate tracking left in theme code. Each is checkable in DebugView.</p>` },
      { q: `Do I need a developer to set this up?`,
        a: `<p>Not for a standard store. Both sales channels can be configured in the Shopify admin. Verify whether your Meta channel is sending server events, especially on older installations. A developer becomes worthwhile when you need events the standard integrations don't send — a custom pixel in the Customer events section, or GTM loaded through one.</p>` },
      { q: `How do I know if my Shopify tracking is actually working?`,
        a: `<p>Place one real test order. In GA4 DebugView, confirm exactly one purchase event with the right value, currency and transaction ID. In Meta Events Manager, confirm one Purchase event showing both Browser and Server sources rather than two events. Then reload the confirmation page and check it doesn't fire again.</p>` },
    ],
    bio: { img: ``, html: `<strong>Sarvesh Pandey</strong> is Co-Founder | Growth &amp; Strategy at <a href="/">Tilth</a>. He writes about acquisition, growth strategy and marketing measurement.` },
    cta: { heading: `Get your Shopify tracking checked properly`, body: `A Foundation Audit verifies GA4, the Meta pixel and the Conversions API end to end on your live store — so you know exactly what's measured correctly before you scale spend.`,
      href: "/contact/", label: `Discuss your growth project` },
    bodyHtml: `<p>Almost every Shopify store we audit has GA4 and the Meta pixel "installed." Fewer have them installed the way Shopify currently supports. Apps report a green tick, events appear somewhere in a dashboard, and everyone assumes the numbers are right — until platform revenue and Shopify's own reports stop agreeing and nobody can say which one is wrong. This guide covers <strong>Shopify conversion tracking</strong> as it works today: GA4, the Meta pixel, the Conversions API, and the older method that no longer reaches checkout at all.</p>

    <h2>Four ways tracking gets onto a Shopify store</h2>
    <p>Most confusion here comes from mixing these up, so separate them before touching anything:</p>
    <ul>
      <li><strong>Native sales channels</strong> — the Google &amp; YouTube and Facebook &amp; Instagram channels in your admin. Configuration, not code, and the right default for a standard store.</li>
      <li><strong>App pixels and custom pixels</strong> — Shopify's pixel system, managed in the <strong>Customer events</strong> section. App pixels arrive with an app; custom pixels are added manually by a developer.</li>
      <li><strong>Google Tag Manager</strong> — loaded through a custom pixel, subscribing to Shopify's customer events and pushing them into the data layer. Still runs inside the pixel sandbox.</li>
      <li><strong>Server-side</strong> — Meta's Conversions API, available through Shopify's native Meta channel integration; check whether server events actually arrive.</li>
    </ul>
    <p>Shopify runs app and custom pixels in a sandbox: an isolated environment that can't render UI and can't scrape the DOM for things like email addresses or scroll depth. Worth knowing before someone promises you an event the sandbox can't produce.</p>

    <h2>The theme-code method that stopped working</h2>
    <p>If someone set your tracking up by pasting snippets into <code>theme.liquid</code> or into checkout customisations, there's a good chance it no longer reaches the part of the funnel that matters. Shopify has deprecated <code>checkout.liquid</code>; additional scripts and script tags on the Thank you and Order status pages were sunset for Shopify Plus stores on <strong>28 August 2025</strong>, and script tags on those pages are being sunset for non-Plus stores on <strong>26 August 2026</strong>. The supported replacement is apps, checkout UI extensions and web pixels.</p>
    <p>The current architecture is better than what it replaced. <a href="https://help.shopify.com/en/manual/promoting-marketing/pixels/overview">Shopify's documentation states that pixels automatically load</a> on the storefront, checkout, Thank you page and Order status page — exactly the coverage hand-pasted theme code could never reliably achieve. The fix for a legacy setup isn't more script; it's moving to the channels and the pixel manager.</p>

    <blockquote>A pixel that fires on your homepage but not at checkout isn't broken. It's telling you nothing about whether ads convert, confidently.</blockquote>

    <h2>What you need before you start</h2>
    <ul>
      <li>Admin access to your store (Sales channels, and the Customer events section)</li>
      <li>A GA4 property and its tag ID</li>
      <li>A Meta Business account with a pixel created</li>
      <li>One real test order you're willing to place and refund</li>
    </ul>

    <h2>Setting up GA4 on Shopify</h2>
    <h3>1. Connect through the Google &amp; YouTube channel</h3>
    <p>Install the <strong>Google &amp; YouTube</strong> sales channel and connect your GA4 property through it rather than pasting a gtag snippet into theme code. You don't need a Google Merchant Center account to complete GA4 setup — <a href="https://help.shopify.com/en/manual/reports-and-analytics/google-analytics/google-analytics-setup">Shopify says so explicitly</a>, which saves a step people often think is mandatory.</p>
    <h3>2. Don't go looking for an "enhanced ecommerce" switch</h3>
    <p>This is where older guides send people in circles. <a href="https://help.shopify.com/en/manual/reports-and-analytics/google-analytics/google-analytics-setup">Shopify's current documentation doesn't use that phrase</a> and doesn't describe a toggle: once your GA4 tags are set up, certain ecommerce events are tracked automatically — product views, add-to-cart, purchase. What <em>will</em> silently block everything is private mode: Shopify notes that Google Analytics can't track events until password protection on your online store is deactivated.</p>
    <h3>3. Verify in DebugView, not Realtime</h3>
    <p>Place a test order and watch GA4's DebugView. Confirm exactly one <code>purchase</code> event, with the correct value, currency and transaction ID. This is the step almost everyone skips, and it's where <a href="/insights/ga4-conversion-tracking/">most GA4 tracking problems</a> actually surface.</p>

    <h2>Setting up the Meta pixel and Conversions API</h2>
    <h3>1. Install through the Facebook &amp; Instagram channel</h3>
    <p>Add the <strong>Facebook &amp; Instagram</strong> sales channel (the app is listed as Facebook and Instagram by Meta) and connect your pixel there. If a pixel was previously added to theme code, Shopify is explicit that you must remove it first: leaving both means more than one pixel on the store, "which can result in duplicate or incorrect data in your reports."</p>
    <h3>2. Verify customer data sharing and server events</h3>
    <p>Shopify <a href="https://help.shopify.com/en/manual/promoting-marketing/analyze-marketing/meta-data-sharing">removed the Standard, Enhanced and Maximum choices on 11 November 2026</a>. New connections generally use both the Meta pixel and Conversions API. Existing installations with a saved Standard or disabled sharing choice retain it and do not send server events; reconnecting a dataset does not reset that choice. Shopify documents a channel reinstall as the route to server events for those installations, but assess the impact on your connected catalog and shopping features before making that change. Confirm browser and server activity in Meta Events Manager, and review your privacy and consent requirements first.</p>
    <h3>3. Understand what the server-side send does and doesn't do</h3>
    <p>Meta describes the Conversions API as a connection from your server to the systems that optimise targeting and measure outcomes, and recommends implementing it <em>alongside</em> the pixel. That's the accurate framing. It is not a way around consent and it doesn't change what you're allowed to collect — Shopify's own pixel documentation is blunt that merchants remain responsible for consent requirements. In markets configured to require consent, typically the EEA and UK, Shopify states that web pixels run only when visitors have given the required permissions, and that new pixels require Marketing and Analytics permissions by default.</p>

    <h2>Deduplication: the part that's genuinely specific</h2>
    <p>Running the pixel and the Conversions API together means the same purchase can be reported twice, so Meta's deduplication rules matter. Meta documents two methods. The recommended one matches on event ID and name: the pixel's <code>eventID</code> must match the API's <code>event_id</code>, and the pixel's <code>event</code> must match <code>event_name</code>. The alternative uses <code>event_name</code> with <code>fbp</code> and/or <code>external_id</code> consistently across browser and server — and Meta notes that generally only works when the browser event arrives first. There's a window too: Meta discards subsequent duplicates received within <strong>48 hours</strong> of the first event with a given ID, and where events don't differ meaningfully it prefers whichever arrived first. For a Shopify store the practical test is simple — one Purchase event showing both Browser and Server as sources is healthy; two separate Purchase events are not.</p>

    <h2>How to verify everything</h2>
    <ol>
      <li>Place one real test order end to end — a near-zero discount code is fine if you'd rather not refund a full order.</li>
      <li>Confirm a single <code>purchase</code> event in GA4 DebugView with the correct value, currency and transaction ID — not zero, not twice.</li>
      <li>Confirm a single Purchase event in Meta Events Manager with both Browser and Server sources present.</li>
      <li>Compare GA4 revenue against Shopify's own reports for that order. They should be close; don't expect them to match exactly, because the two count differently and GA4 depends on a browser executing a tag.</li>
      <li>Reload the order confirmation page and confirm the purchase event does <em>not</em> fire again.</li>
    </ol>

    <h2>The failures we see most often</h2>
    <ul>
      <li><strong>Two pixels firing</strong> — a leftover theme snippet plus the native channel, doubling events. Shopify warns about this directly.</li>
      <li><strong>Purchase firing on reload</strong> — the confirmation page re-fires on every load, inflating both platforms.</li>
      <li><strong>Currency mismatch</strong> — GA4 property currency set differently from the store's checkout currency, skewing reported revenue quietly.</li>
      <li><strong>Legacy checkout scripts</strong> — tracking that was added through methods Shopify has since sunset, now missing the checkout stage entirely.</li>
      <li><strong>Trusting the dashboard tick</strong> — "connected" confirms a tag loaded, not that the right event fired once with the right value.</li>
    </ul>
    <p>None of this is exotic, but it's the layer most <a href="/industries/d2c-ecommerce/">D2C and ecommerce brands</a> scale spend on top of without ever verifying. Once tracking is confirmed end to end, run the same sanity check on the campaigns themselves with a quick <a href="/insights/audit-your-ad-spend/">ad spend self-audit</a> — and if the store's measurement needs rebuilding rather than patching, that's <a href="/services/growth-strategy-measurement/">tracking and measurement architecture</a> work, not an app install.</p>`
  },
  {
    slug: "startup-marketing-budget-india",
    section: "Strategy",
    readTime: "8 min read",
    date: "28 Jun 2026",
    h1: `Marketing budget for an early-stage startup in India`,
    standfirst: `"What percentage should we spend on marketing?" is the question every founder asks first — and it's the wrong one to start with. Here's how to actually set a marketing budget for an early-stage startup in India: what the budget is really made of, the numbers that should size it, and how to budget without setting fire to your runway.`,
    bylineImg: ``,
    bylineWho: `Sarvesh Pandey &middot; Co-Founder | Growth &amp; Strategy`,
    meta: {
      "title": "Marketing Budget for an Early-Stage Startup in India: How to Set It | Tilth",
      "description": "How to set a marketing budget for an early-stage startup in India — what the budget is actually made of, why margin, CAC and payback beat a flat percentage, and how to split test from scale.",
      "canonical": "https://wearetilth.com/insights/startup-marketing-budget-india/",
      "robots": "index, follow",
      "ogTitle": "Marketing budget for an early-stage startup in India: how to set it",
      "ogDescription": "What a marketing budget is actually made of, why margin, CAC and payback beat a flat percentage, and how to split test from scale.",
      "ogType": "article",
      "ogImage": "https://wearetilth.com/assets/insight-cards/startup-marketing-budget-india.webp",
      "ogLocale": null,
      "twTitle": "Marketing budget for an early-stage startup in India",
      "twDescription": "What the budget is really made of, and why margin, CAC and payback beat a flat percentage.",
      "twImage": "https://wearetilth.com/assets/insight-cards/startup-marketing-budget-india.webp"
},
    schema: [
      {
            "@context": "https://schema.org",
            "@graph": [
                  {
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                              {
                                    "@type": "ListItem",
                                    "position": 1,
                                    "name": "Home",
                                    "item": "https://wearetilth.com/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 2,
                                    "name": "Insights",
                                    "item": "https://wearetilth.com/insights/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 3,
                                    "name": "Marketing budget for an early-stage startup in India",
                                    "item": "https://wearetilth.com/insights/startup-marketing-budget-india/"
                              }
                        ]
                  },
                  {
                        "@type": "BlogPosting",
                        "headline": "Marketing budget for an early-stage startup in India: how to set it",
                        "description": "How to set a marketing budget for an early-stage startup in India: what the budget is actually made of, why margin, CAC and payback period beat a flat percentage, and how to split test from scale.",
                        "image": "https://wearetilth.com/assets/insight-cards/startup-marketing-budget-india.webp",
                        "datePublished": "2026-06-28",
                        "dateModified": "2026-11-08",
                        "inLanguage": "en-IN",
                        "url": "https://wearetilth.com/insights/startup-marketing-budget-india/",
                        "mainEntityOfPage": "https://wearetilth.com/insights/startup-marketing-budget-india/",
                        "articleSection": "Strategy",
                        "keywords": [
                              "marketing budget for startup India",
                              "startup marketing budget",
                              "how much should a startup spend on marketing",
                              "marketing budget percentage of revenue",
                              "CAC LTV ratio"
                        ],
                        "wordCount": 1250,
                        "author": {
                              "@type": "Person",
                              "name": "Sarvesh Pandey",
                              "jobTitle": "Co-Founder | Growth & Strategy"
                        },
                        "publisher": {
                              "@type": "Organization",
                              "name": "Tilth",
                              "url": "https://wearetilth.com/",
                              "logo": {
                                    "@type": "ImageObject",
                                    "url": "https://wearetilth.com/assets/brand/logo-carbon.png"
                              }
                        }
                  },
                  {
                        "@type": "FAQPage",
                        "mainEntity": [
                              {
                                    "@type": "Question",
                                    "name": "How much should an early-stage startup spend on marketing in India?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "There is no percentage that answers this honestly. Published rules of thumb circulate widely but none is evidenced for early-stage Indian startups specifically, and a percentage of revenue is circular for a company trying to create revenue. Size the budget from your contribution margin, your target cost per customer and how long you can wait to get that money back, then cap it at what you can afford to lose while you are still learning which channels work."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "What percentage of revenue should go to marketing for a startup?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Percentage-of-revenue rules are a planning convention borrowed from established companies, not a finding about startups, and the figures quoted vary widely between sources. They are most useful late, as a sanity check on a number you reached another way. Early on, revenue is the thing you are trying to create, so anchoring spend to a percentage of it under-invests exactly when you most need to find a channel."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Is ad spend separate from the agency or tools budget?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Yes. Your marketing budget is really several numbers: the media/ad spend paid to Google, Meta and others; any agency or freelancer fees; and tools. When you plan a budget, separate the ad spend from the management fee so you know exactly what's buying reach versus what's buying help."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "What is a good LTV to CAC ratio?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "A ratio of about 3:1 is the convention most often quoted, meaning a customer is worth roughly three times what they cost to acquire. Treat it as a widely used rule of thumb rather than an established threshold, and pair it with payback period, which is usually the more useful number for a startup: how many months of margin it takes to earn back the acquisition cost. A healthy ratio with a payback period longer than your runway is still a cash problem."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "How do I set my first marketing budget?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Pick a realistic target number of customers per month, estimate what each costs to acquire (CAC), multiply the two, add any agency or tool costs, and cap the total at an amount you can afford to treat as a learning experiment. Before you spend it, make sure your tracking is accurate — otherwise you can't tell which part of the budget is working."
                                    }
                              }
                        ]
                  }
            ]
      }
],
    faqHeading: `Startup marketing budget — FAQs`,
    faq: [
      { q: `How much should an early-stage startup spend on marketing in India?`,
        a: `<p>No percentage answers this honestly. Size it from your contribution margin, your target cost per customer and how long you can wait to get that money back — then cap it at what you can afford to lose while you're still learning which channels work.</p>` },
      { q: `What percentage of revenue should go to marketing?`,
        a: `<p>Percentage-of-revenue rules are a planning convention borrowed from established companies, and the figures quoted vary widely between sources. They're most useful late, as a sanity check on a number you reached another way. Early on, revenue is the thing you're trying to create — anchoring spend to a share of it under-invests exactly when you most need to find a channel.</p>` },
      { q: `Is ad spend separate from the agency or tools budget?`,
        a: `<p>Yes — separate the media spend (paid to Google, Meta, etc.) from any agency/freelancer fee and tools, so you know what's buying reach versus help. More on fees in <a href="/insights/marketing-agency-cost-india/">what a marketing agency costs in India</a>.</p>` },
      { q: `What is a good LTV to CAC ratio?`,
        a: `<p>About 3:1 is the convention most often quoted — a widely used rule of thumb rather than an established threshold. Pair it with <strong>payback period</strong>, usually the more useful number for a startup: how many months of margin it takes to earn the acquisition cost back. A healthy ratio with a payback longer than your runway is still a cash problem.</p>` },
      { q: `How do I set my first marketing budget?`,
        a: `<p>Target customers/month × estimated CAC, plus fees and tools, capped at what you can afford to lose while learning — and fix your tracking before you spend it.</p>` },
    ],
    bio: { img: ``, html: `<strong>Sarvesh Pandey</strong> is Co-Founder | Growth &amp; Strategy at <a href="/">Tilth</a>. He writes about acquisition, growth strategy and marketing measurement.` },
    cta: { heading: `Not sure your numbers can be trusted yet?`, body: `A Foundation Audit checks whether your tracking and attribution are sound — so the budget you set is measured against reality, not a guess. No pitch attached.`,
      href: "/contact/", label: `Discuss your growth project` },
    bodyHtml: `<p>Every early-stage founder wants a clean answer: "spend X% of revenue and you're done." The benchmarks exist, and they're a useful gut-check — but if you set your <strong>marketing budget</strong> off a percentage alone, you'll either starve a channel that was about to work or pour money into one you can't even measure. This is how to set a startup marketing budget that's tied to reality, not a rule of thumb.</p>

    <h2>First: a marketing budget isn't one number</h2>
    <p>Most budget arguments are really definition arguments, because "we spend ₹2 lakh a month on marketing" can mean five different things:</p>
    <ul>
      <li><strong>Media spend</strong> — paid to Google, Meta and others to buy reach. The only line that scales roughly with growth.</li>
      <li><strong>People and agency cost</strong> — salaries, retainers, freelancers. Mostly fixed, and slowest to change.</li>
      <li><strong>Creative and production</strong> — the assets the media spend needs. Routinely forgotten, then raided when something has to give.</li>
      <li><strong>Tools</strong> — analytics, automation, SEO, design. Small individually, surprising in aggregate.</li>
      <li><strong>Experimentation reserve</strong> — money allocated to finding out rather than performing. If it isn't named, it doesn't exist.</li>
    </ul>
    <p>Media spend isn't the marketing budget; it's one line inside the marketing operating cost. Teams that conflate the two usually discover their real spend is well above what they thought, in the month they try to cut it.</p>

    <h2>Why "% of revenue" is the wrong place to start</h2>
    <p>Percentage-of-revenue rules get quoted constantly and the quoted figures vary widely, because they're a planning convention borrowed from established companies rather than a finding about startups. The deeper problem is structural: a budget is an input you control, revenue is an output you're trying to grow. Anchoring one to the other means under-investing exactly when you most need to find a channel, and over-investing the moment a good month tempts you to scale something unproven. A percentage is a late-stage sanity check on a number you reached another way — not the method.</p>

    <blockquote>Don't budget a percentage of revenue you don't have yet. Budget the number of customers you want — and what each one actually costs.</blockquote>

    <h2>The three numbers that should size it</h2>
    <p><strong>Contribution margin</strong> comes first: what's left from a sale after the costs of delivering it. That's the money available to buy a customer, and it's why two businesses with identical revenue can afford very different budgets.</p>
    <p><strong>Target CAC</strong> follows from it — the most you can pay to win a customer and still be building something. Multiply your realistic monthly customer target by that figure, add people, creative and tools, and you have a budget grounded in your own economics.</p>
    <p><strong>Payback period</strong> is the one founders skip and later regret: how many months of margin it takes to earn that acquisition cost back. The 3:1 LTV:CAC ratio everyone quotes is a useful convention rather than an established threshold, and it says nothing about timing. A healthy ratio with a payback period longer than your runway is still a cash problem. Our <a href="/tools/ltv-cac-calculator/">LTV:CAC calculator</a> works both through quickly if you want to pressure-test the numbers before committing them.</p>

    <h2>The catch: a budget is only as good as your tracking</h2>
    <p>Here's where most early-stage marketing budgets quietly fail. You can size everything perfectly around margin and CAC — but if your <a href="/insights/ga4-conversion-tracking/">conversion tracking</a> is wrong, your CAC is fiction and every allocation decision after it is a guess. Measurement readiness isn't a nice-to-have at this stage; it's the difference between a budget and a gamble, and getting it right is <a href="/services/growth-strategy-measurement/">measurement work</a> before it's a spending decision. It's exactly what a <a href="/insights/marketing-foundation-audit/">foundation audit</a> checks first.</p>

    <h2>Test budget and scale budget are different money</h2>
    <p>A test budget buys information: enough spend, concentrated enough, to find out whether a channel can work. A scale budget buys customers from a channel you've already proven. They have different success criteria and shouldn't be reported together — a test that produces a clear "no" has done its job, and judging it on CAC will teach you to stop testing.</p>
    <p>Practically: go deep on one or two channels rather than thin across six, <a href="/insights/paid-media-testing-budget/">ring-fence a smaller amount for genuine experiments</a>, and keep a modest consistent line for things that compound slowly. Proportions depend on your stage, whether demand for your category already exists, and your sales cycle — a sixty-day cycle means a thirty-day test measures leads, not customers. Deciding that deliberately rather than by default is the core of <a href="/services/performance-marketing/">performance marketing planning</a>. (Fees are broken down in <a href="/insights/marketing-agency-cost-india/">what a marketing agency costs in India</a>, and whether to hire at all in <a href="/insights/agency-vs-freelancer-vs-inhouse/">agency vs freelancer vs in-house</a>.)</p>

    <h2>Mistakes that waste an early budget</h2>
    <ul>
      <li><strong>Spending before tracking works</strong> — you scale on numbers you can't trust.</li>
      <li><strong>Copying a percentage</strong> from a blog without checking your own margin, CAC and runway.</li>
      <li><strong>No ring-fenced test budget</strong> — so you never learn, or one bad test scares you off the channel.</li>
      <li><strong>Scaling on an unproven CAC</strong> after one good week.</li>
      <li><strong>Spreading thin</strong> across every channel instead of proving one.</li>
    </ul>

    <h2>A simple way to set your first budget</h2>
    <p>Work out your contribution margin. Set a target cost per customer inside it. Pick a realistic monthly customer target and multiply. Add people, creative and tools. Name an experimentation reserve. Check the payback period against your runway, cap the total at what you can afford to lose while learning, and fix tracking before you spend any of it. That's a budget grounded in your business — not someone else's percentage.</p>`
  },
  {
    slug: "what-is-performance-marketing",
    section: "Strategy",
    readTime: "6 min read",
    date: "13 May 2026",
    h1: `What is performance marketing (and how it differs from digital marketing)?`,
    standfirst: `The two terms get used interchangeably, and that mix-up leads to real budgeting mistakes. Here's a plain definition of performance marketing, how it fits inside the wider umbrella of digital marketing, and why the entire approach depends on tracking you can actually trust.`,
    bylineImg: ``,
    bylineWho: `Sarvesh Pandey &middot; Co-Founder | Growth &amp; Strategy`,
    meta: {
      "title": "What Is Performance Marketing? (And How It Differs from Digital Marketing) | Tilth",
      "description": "What performance marketing actually means, how it differs from digital marketing generally, what counts and what doesn't, and why it lives or dies on tracking.",
      "canonical": "https://wearetilth.com/insights/what-is-performance-marketing/",
      "robots": "index, follow",
      "ogTitle": "What is performance marketing (and how it differs from digital marketing)?",
      "ogDescription": "What performance marketing actually means, what counts and what doesn't, and why it lives or dies on tracking.",
      "ogType": "article",
      "ogImage": "https://wearetilth.com/assets/insight-cards/what-is-performance-marketing.webp",
      "ogLocale": null,
      "twTitle": "What is performance marketing (and how it differs from digital marketing)?",
      "twDescription": "A plain-English definition, and why performance marketing lives or dies on tracking.",
      "twImage": "https://wearetilth.com/assets/insight-cards/what-is-performance-marketing.webp"
},
    schema: [
      {
            "@context": "https://schema.org",
            "@graph": [
                  {
                        "@type": "BreadcrumbList",
                        "itemListElement": [
                              {
                                    "@type": "ListItem",
                                    "position": 1,
                                    "name": "Home",
                                    "item": "https://wearetilth.com/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 2,
                                    "name": "Insights",
                                    "item": "https://wearetilth.com/insights/"
                              },
                              {
                                    "@type": "ListItem",
                                    "position": 3,
                                    "name": "What is performance marketing (and how it differs from digital marketing)?",
                                    "item": "https://wearetilth.com/insights/what-is-performance-marketing/"
                              }
                        ]
                  },
                  {
                        "@type": "BlogPosting",
                        "headline": "What is performance marketing (and how it differs from digital marketing)?",
                        "description": "What performance marketing actually means, how it differs from digital marketing generally, what counts and what doesn't, and why it lives or dies on tracking.",
                        "image": "https://wearetilth.com/assets/insight-cards/what-is-performance-marketing.webp",
                        "datePublished": "2026-05-13",
                        "dateModified": "2026-11-08",
                        "inLanguage": "en-IN",
                        "url": "https://wearetilth.com/insights/what-is-performance-marketing/",
                        "mainEntityOfPage": "https://wearetilth.com/insights/what-is-performance-marketing/",
                        "articleSection": "Strategy",
                        "keywords": [
                              "what is performance marketing",
                              "performance marketing vs digital marketing",
                              "performance marketing meaning",
                              "performance marketing explained",
                              "digital marketing vs performance marketing"
                        ],
                        "wordCount": 1280,
                        "author": {
                              "@type": "Person",
                              "name": "Sarvesh Pandey",
                              "jobTitle": "Co-Founder | Growth & Strategy"
                        },
                        "publisher": {
                              "@type": "Organization",
                              "name": "Tilth",
                              "url": "https://wearetilth.com/",
                              "logo": {
                                    "@type": "ImageObject",
                                    "url": "https://wearetilth.com/assets/brand/logo-carbon.png"
                              }
                        }
                  },
                  {
                        "@type": "FAQPage",
                        "mainEntity": [
                              {
                                    "@type": "Question",
                                    "name": "What is performance marketing in simple terms?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Performance marketing is marketing managed against measurable business outcomes, where spend and optimisation decisions are tied to tracked performance. It describes how the work is managed rather than how the media is priced: most paid search and paid social is bought per click or per thousand impressions and is still performance marketing. The defining feature is that decisions answer to measured results."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Is performance marketing the same as digital marketing?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "No. Digital marketing is the broader umbrella covering everything done through digital channels: SEO, social media, email, content, and performance marketing itself. Performance marketing is the part of it managed against measurable business outcomes, where spend and optimisation decisions answer to tracked performance. That is a question of how the work is run rather than how the media is priced, so CPC and CPM buys both qualify when they are managed that way."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "What channels count as performance marketing?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Paid search, paid social, affiliates and some creator or partner programmes, plus the work that makes those channels pay back: landing-page and conversion-rate optimisation, and the measurement and analytics underneath them. Those last two are routinely left off the list, which is why so many programmes end up optimising toward a number nobody has verified."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Does SEO count as performance marketing?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "It sits awkwardly. You do not buy organic placement, so SEO is usually treated separately. But SEO managed against leads and revenue, with the same measurement discipline, has more in common with performance marketing than with brand work. The useful question is not which label applies but whether anyone is accountable for the outcome."
                                    }
                              },
                              {
                                    "@type": "Question",
                                    "name": "Why is tracking so important for performance marketing specifically?",
                                    "acceptedAnswer": {
                                          "@type": "Answer",
                                          "text": "Because the whole approach rests on decisions answering to measured outcomes. If the measurement is wrong, broken tracking does not just distort your reporting, it breaks the mechanism the approach depends on. A performance campaign running on inaccurate conversion data is optimising toward numbers that do not reflect reality."
                                    }
                              }
                        ]
                  }
            ]
      }
],
    faqHeading: `What is performance marketing — FAQs`,
    faq: [
      { q: `What is performance marketing in simple terms?`,
        a: `<p>Marketing managed against measurable business outcomes, where spend and optimisation decisions are tied to tracked performance. Note that it's about how the work is <em>managed</em>, not how the media is priced — most paid search and paid social is bought per click or per thousand impressions, and it's still performance marketing.</p>` },
      { q: `Is performance marketing the same as digital marketing?`,
        a: `<p>No. Digital marketing is the broader umbrella covering SEO, social, email, content, and performance marketing itself. Performance marketing is the part of it managed against measurable business outcomes, where spend and optimisation decisions answer to tracked performance. That's a question of how the work is run, not how the media is priced — CPC and CPM buys both qualify when they're managed that way.</p>` },
      { q: `What counts as performance marketing?`,
        a: `<p>Paid search, paid social, affiliates and some creator or partner programmes — plus the work that makes them pay back: landing-page and conversion-rate optimisation, and the measurement and analytics underneath. The last two are often left off the list, which is why so many programmes optimise a number nobody has verified.</p>` },
      { q: `Does SEO count as performance marketing?`,
        a: `<p>It sits awkwardly. You don't buy organic placement, so it's usually treated separately — but SEO managed against leads and revenue, with the same measurement discipline, has more in common with performance marketing than with brand work. The useful question isn't which label applies; it's whether anyone is accountable for the outcome.</p>` },
      { q: `Why is tracking so important for performance marketing?`,
        a: `<p>Because the whole approach rests on decisions answering to measured outcomes. If the measurement is wrong, the mechanism is broken at the root — a campaign optimising on inaccurate data is chasing numbers that don't reflect reality, confidently.</p>` },
    ],
    bio: { img: ``, html: `<strong>Sarvesh Pandey</strong> is Co-Founder | Growth &amp; Strategy at <a href="/">Tilth</a>. He writes about acquisition, growth strategy and marketing measurement.` },
    cta: { heading: `Make sure your performance marketing is measuring the truth`, body: `A Foundation Audit checks whether your tracking is accurate enough to trust the "performance" in performance marketing — before you scale spend on numbers that might be wrong.`,
      href: "/contact/", label: `Discuss your growth project` },
    bodyHtml: `<p>"We want to focus on performance marketing" and "we want to do digital marketing" get said as if they mean the same thing, and they don't quite. The mix-up matters because it shapes what a founder expects an agency or hire to deliver. Here's a clear, plain-English answer to <strong>what performance marketing actually is</strong> and how it's different from digital marketing generally.</p>

    <h2>The definition worth using</h2>
    <p>Performance marketing is <strong>marketing managed against measurable business outcomes, where spend and optimisation decisions are tied to tracked performance.</strong></p>
    <p>You'll often see a narrower version — "marketing where you only pay when a result happens". Tidy, and wrong: almost all paid search and paid social is bought per click or per thousand impressions, so you pay whether or not anyone converts. Affiliate deals do pay per outcome, but that's one model inside the discipline, not its definition. <strong>The payment model doesn't make something performance marketing; the management model does.</strong> A CPM campaign with a revenue target, verified tracking and a decision rule qualifies; a cost-per-lead deal nobody reviews doesn't.</p>

    <h2>Digital marketing vs performance marketing</h2>
    <p>Worth saying once: the term is used inconsistently across the industry. The older definition ties payment directly to an action — you pay when a sale or lead happens. The broader modern usage, which is the one we use throughout this guide, includes paid media bought on CPC or CPM when it's managed and optimised against measurable business outcomes. Neither is wrong; they're just different scopes, and most arguments about what "counts" are really two people using different definitions.</p>

    <p><strong>Digital marketing</strong> is the umbrella for everything done through digital channels: SEO, social, email, content, PR, and performance marketing itself. <strong>Performance marketing</strong> is the slice managed against outcomes with measurement attached. Every performance marketing activity is digital marketing; plenty of digital marketing isn't performance marketing.</p>

    <h2>What it covers</h2>
    <ul>
      <li><strong>Paid search</strong> — capturing demand that already exists, with spend answering to a cost per acquisition.</li>
      <li><strong>Paid social</strong> — creating demand, where creative is the main lever and the same accountability applies.</li>
      <li><strong>Affiliates and partner programmes</strong> — commission tied to a verified outcome, which makes verification part of the job.</li>
      <li><strong>Some creator programmes</strong> — where there's a measurement plan rather than a flat fee and a screenshot.</li>
      <li><strong>Landing pages and CRO</strong> — often left out, which is odd given conversion rate is half the equation.</li>
      <li><strong>Measurement and analytics</strong> — the part that makes the other five mean anything.</li>
    </ul>

    <h2>What performance marketing is not</h2>
    <ul>
      <li><strong>Not just paid ads.</strong> Media buying is the visible part; measurement and conversion work decide whether it pays.</li>
      <li><strong>Not defined by CPC or CPA pricing.</strong> That's a billing arrangement, not a discipline.</li>
      <li><strong>Not "anything measurable".</strong> A dashboard of tracked metrics nobody acts on is reporting.</li>
      <li><strong>Not a guarantee of return.</strong> Measurable means you'll find out, not that the answer will be good.</li>
      <li><strong>Not the platform dashboards.</strong> Those are vendor reports from interested parties.</li>
    </ul>

    <h2>Three caveats that separate good from busy</h2>
    <p><strong>Measurable isn't incremental.</strong> A channel can be credited with revenue that was arriving anyway — branded search is the standard example. Attribution shares out credit; it doesn't establish cause.</p>
    <p><strong>Platform ROAS isn't profitability.</strong> It's revenue over spend before cost of goods, returns and discounts, so it can look healthy on a business losing money. Judge against contribution margin and <a href="/insights/break-even-roas/">a break-even you calculated</a>.</p>
    <p><strong>Measurement quality sets the ceiling.</strong> Everything here rests on tracked outcomes, so if the tracking is wrong the whole thing is confidently wrong. <a href="/services/growth-strategy-measurement/">Measurement</a> isn't a support function here; it's load-bearing.</p>

    <h2>Brand and performance aren't opponents</h2>
    <p>Brand marketing, organic social and PR don't fit this definition — you're investing in awareness that compounds rather than converting one-to-one. A <em>different kind</em> of investment with a different horizon, not a lesser one, and the two feed each other: stronger brand demand can make performance channels convert more efficiently, which then shows up in the performance metrics. Expecting attributable ROI from every rupee of brand work mostly guarantees it looks like it's failing.</p>

    <blockquote>Performance marketing answers "did this specific spend produce this specific result?" Brand marketing answers a slower, harder question: "does more of the world trust us than it did last year?" Both matter. Only one fits neatly into a spreadsheet.</blockquote>

    <h2>Why it lives or dies on tracking</h2>
    <p>A campaign optimising toward broken conversion tracking isn't underperforming marketing — it's a well-functioning algorithm chasing the wrong number, because <a href="/insights/ga4-conversion-tracking/">the tracking underneath it</a> was never verified. That's why "performance marketing" and "foundation work" aren't competing priorities: the second makes the first mean what it claims. Running the channels well once that's true is what <a href="/services/performance-marketing/">performance marketing</a> and <a href="/services/paid-media/">paid media</a> actually involve.</p>

    <h2>When a startup should lean into performance marketing</h2>
    <p>Performance marketing tends to make the most sense once you have a validated offer and can afford to spend on discovering what converts — trackable, results-based spend is a genuinely efficient way to learn quickly. It's a natural fit for the early spend decisions covered in a <a href="/insights/startup-marketing-budget-india/">startup marketing budget</a>, precisely because every rupee is meant to be traceable to an outcome.</p>

    <h2>The risk of over-indexing on performance marketing too early</h2>
    <p>Because performance marketing is measurable, it's tempting to treat it as the whole strategy — if you can't measure brand awareness as cleanly, why fund it at all? In practice, a business that only ever does performance marketing tends to hit a ceiling: paid channels get more expensive as you scale, and without any brand or organic presence building underneath, every single sale has to be bought fresh, every time. The measurability of performance marketing is a strength for learning fast, not a complete substitute for a broader marketing foundation.</p>`
  },
];

// Editorial metadata stays derived from the actual page content. The existing
// hub taxonomy is authoritative; reading time covers standfirst, main article
// and visible FAQs, excluding the author bio, navigation and conversion CTA.
// 230 words/minute is an editorial estimate, not an observed user metric.
function editorialWords(html) {
  const plain = String(html).replace(/<[^>]*>/g, " ")
    .replace(/&(?:#x[0-9a-f]+|#\d+|[a-z][a-z0-9]+);/gi, m => {
      if (m === "&rsquo;" || m === "&apos;" || m === "&#39;") return "'";
      return " ";
    });
  return (plain.match(/[\p{L}\p{N}]+(?:[’'.,-][\p{L}\p{N}]+)*/gu) || []).length;
}
const insightCardsBySlug = new Map(insightHub.cards.map(c => [c.slug, c]));
const postNodes = [];
for (const article of insightArticles) {
  const card = insightCardsBySlug.get(article.slug);
  if (!card) throw new Error("Missing Insights card: " + article.slug);
  article.section = card.catLabel.replace(/&amp;/g, "&");
  const words = editorialWords([article.standfirst, article.bodyHtml,
    article.faqHeading || "", ...article.faq.flatMap(f => [f.q, f.a])].join(" "));
  article.readTime = Math.max(1, Math.ceil(words / 230)) + " min read";
  card.meta = article.readTime + " &middot; " + article.date;
  const post = article.schema.flatMap(g => g["@graph"] || [g])
    .find(n => n["@type"] === "BlogPosting");
  if (!post) throw new Error("Missing BlogPosting schema: " + article.slug);
  post.author = { "@type": "Person", name: "Sarvesh Pandey", jobTitle: "Co-Founder | Growth & Strategy" };
  post.articleSection = article.section;
  post.wordCount = words;
  postNodes.push(post);
}
const blogSchema = insightHub.schema.flatMap(g => g["@graph"] || [g])
  .find(n => n["@type"] === "Blog");
if (!blogSchema) throw new Error("Missing Insights Blog schema");
blogSchema.blogPost = postNodes.map(post => ({
  "@type": "BlogPosting",
  headline: post.headline,
  url: post.url,
  datePublished: post.datePublished,
  dateModified: post.dateModified,
  author: post.author
}));
for (const category of insightHub.cats) {
  category.count = String(category.id === "all" ? insightHub.cards.length :
    insightHub.cards.filter(c => c.cat === category.id).length);
}
export const insightArticleBySlug = new Map(insightArticles.map(a => [a.slug, a]));
