---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/components/Page.astro"]
---

# Surface: home (index)

Scope: the one-page freelance site at `/` (also rendered by the dev fixture pages through the same `Page.astro` props). Visitor mode: **Persuade**.

Audience: D2C/Shopify brand owners, startup and SaaS teams, and agencies, weighted equally, often on a phone from a shared link. Job: decide whether to hire Manish for a frontend build. Action: send a brief on WhatsApp or by email. Proof: six named client projects, resume stats, employment history; screenshots, live links and reviews arrive later and need graceful empty slots. Constraints: static Astro + Tailwind 4, no backend, works without JS, WCAG 2.2 AA.

Memorable moment: the project fan deck spreading open under the headline.

## Direction contract

THESIS: The whole page is one paint-shop shade card. You bring the shade code and he mixes exactly that colour; you bring the Figma file or the rough idea and he builds exactly that site. Refuses the developer-portfolio default (name, subtitle, button over a grid of screenshot cards) and the dark terminal look.

OWN-WORLD: Bright white card stock, one ink (#16181D) for every letter, hierarchy from size, width and position, never a grey ladder. Six flat paint shades (indigo, rani pink, turmeric, peacock, vermilion, slate), each a four-step tint ladder with hard edges, no gradients, no transparency. Components: die-cut chips with a white printed label band; long fan-deck strips on a black rivet; a punched hole as the one mark for "chosen"; ink pill for the primary action. Archivo variable: expanded heavy display, normal-width body, condensed tabular for printed figures.

STORY: Visitor reads who (Manish, frontend developer) and the offer, sees six named client projects fanned out as proof, opens a strip to read what was built, ticks the services they need (the same selection follows them down the page), sees the four-step process deepen like a tint ladder, reads the maker's spec on the card's back, and sends a prefilled brief.

FIRST VIEWPORT: Header: expanded wordmark "Manish" left, plain nav links, ink "Send brief" pill right. Expanded heavy headline, two lines, top-left, ~70% width. Under it the order slip as a sentence, "I need" + service chips (toggle, punch hole on select) + "Send brief" ink pill: the primary action. One printed fact line. Below the headline at ≥1024px: lede, slip and facts in the left column; six project strips fanned symmetrically from a rivet at the bottom of the right column, whole fan inside the first screen. Narrower: the deck centred under the slip. Each tip prints the project name and kind.

FORM: Shade card and fan deck, position 7 of 7 on the ordered list. seed:662c7b1be39b92de. Signature interaction: the fan deck opens on load (staggered rotation, ease-out); a strip slides out on hover and jumps to its project. Motion grammar: rotation and slide along the strip axis, the punch on select; nothing else moves (a scroll-linked fill on the process ladder was cut in the build because it hid step text until scrolled into place). Reduced motion shows the deck open.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved

- Real screenshots, live links and client reviews: slots exist and stay hidden or honest until `site.ts` carries them.
