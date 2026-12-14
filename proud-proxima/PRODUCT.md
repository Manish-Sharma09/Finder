# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

People who need a frontend built and are deciding whether to hire Manish, with no single audience ranked first (confirmed: "all equally"):

- **D2C and Shopify brand owners** who need a store, product pages or a landing page built, fixed or sped up.
- **Startups and SaaS teams** who need a React or Next.js frontend contractor for dashboards, web apps or component work.
- **Agencies** outsourcing frontend builds or Figma-to-code work.

They arrive from a shared link, LinkedIn or search, often on a phone, and want to know within a minute whether he has built this kind of thing before, whether the work is good, and how to start.

## Product Purpose

A one-page freelance site for Manish, a frontend developer in Faridabad, India (IST, UTC+5:30). It exists to turn a visitor into a sent project brief. Success is a brief arriving on WhatsApp or by email.

## Positioning

The client briefs the person who writes the code: no account manager in between. Four years inside agency teams building for named brands (Mufti Jeans, Honeywell, Azentio, VelocityX, WebsiteRanking.ai, CheckBrand), now taking projects directly. Frontend only, stated plainly: for servers and databases the client needs a backend developer, and he will work alongside one.

## Operating Context

- Contact has no server: the brief form builds a prefilled message and opens WhatsApp or the visitor's mail app. Without JavaScript it falls back to a `mailto:` post, and the direct email/WhatsApp/LinkedIn links still work.
- All copy and data live in `src/data/site.ts`; sections render from it and hide themselves when their list is empty.
- Dev-only stress-test pages (`/dev/worst`, `/dev/empty`, `/dev/one`) render the page with fixture data through the same props. Only `index.html` is built.

## Capabilities and Constraints

- Stack: Astro 7 + Tailwind CSS 4, static output, one small TypeScript file for progressive enhancement. No UI library.
- Services offered: Shopify stores, landing pages and business sites, React and Next.js frontends, Figma to code, WordPress themes, animation and speed work.
- Process steps in `site.ts` describe how he plans to work (written, not resume facts); he may change them.
- Copy may be rewritten freely to fit the design (confirmed); every fact (clients, years, stats, roles, dates, contact details) stays as in `site.ts`.

## Brand Commitments

- **The brand is Manish** (confirmed). His name leads the page. The domain stays fontfinderai.com; "Font Finder AI" appears only in the footer and metadata, never as the headline brand.
- Contact details: manishsharma6501@gmail.com, WhatsApp +91 85956 84896, LinkedIn profile in `site.ts`.

## Evidence on Hand

- Real: resume facts in `src/data/site.ts` (4+ years, 60+ websites shipped, 5 Shopify stores launched, five-role employment history, six named client projects with stacks, 14 tools).
- Coming later (confirmed): real project screenshots, public live links for some projects, and real client reviews. The site must have slots for all three that stay graceful while empty.
- Absent today: no screenshots, no live links, no testimonials, no case-study metrics, no prices. Never invent reviews, client quotes, outcome numbers or prices. Illustrative project visuals are allowed only while labelled as illustrations.

## Product Principles

1. Proof before promise: show what he built and for whom before asking for anything.
2. One person, plainly: the visitor should feel they are talking to the developer, not a studio front.
3. Every route ends at a brief: each section leaves the visitor one obvious next step toward contact.
4. Fast on a phone is the product: the site itself must load quickly and work flawlessly on small screens, because that is what he sells.
5. Grow with real evidence: empty slots stay invisible or quietly honest until real screenshots, links and reviews arrive.

## Accessibility & Inclusion

WCAG 2.2 AA. Visitors are often on phones: 16px inputs, 44px hit areas, safe-area padding, zoom never disabled, reduced-motion respected, fully usable without JavaScript.
