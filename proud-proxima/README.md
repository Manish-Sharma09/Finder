# Font Finder AI — fontfinderai.com

Freelance portfolio for Manish. Astro 7 + Tailwind CSS 4, styled from `DESIGN.md` (Geist type, ink on near-white, hairline cards, one gradient in the hero). One static page, no UI library, one small script.

## Run it

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # static site in dist/
npm run preview    # serve the build
```

## Edit the content

All copy lives in `src/data/site.ts`: contact details, stats, projects, services, process steps, experience and tools. Section headings that count things ("Six projects…") update themselves.

- **Client reviews:** add real feedback to `testimonials` (`quote`, `name`, optional `role`). The section stays hidden while the list is empty.
- **Contact:** `email`, and `whatsapp` as digits only, with country code.
- **Share image:** `public/og.png` (1200×630). Re-make it if the headline changes.

## Where things are

| Path | What |
| --- | --- |
| `src/pages/index.astro` | The page: renders `Page.astro` with the real content |
| `src/components/Page.astro` | Section order |
| `src/components/` | One file per section; `HeroMock.astro` is the store window in the hero, `ProjectArt.astro` the project sketches |
| `src/styles/global.css` | Design tokens (`@theme`), easing curves, buttons, cards, chips, the hero entrance |
| `src/scripts/main.ts` | Header hairline, mobile menu, sketch entrances, copy email, the project-brief form |
| `src/lib/format.ts` | Number words, plurals, stagger delays |
| `src/data/fixtures.ts` | Stress-test data for the dev pages below |

## Stress-test pages (dev only)

While `npm run dev` runs, a switch at the bottom of the page opens the site with other data through the same props:

- `/dev/worst`: very long names, emails and stacks, a 4-digit stat, three reviews.
- `/dev/empty`: no projects, clients, experience or reviews. Those sections disappear.
- `/dev/one`: one of everything.

These pages are not built: `npm run build` outputs only `index.html`.

## Motion and interaction rules

Keep to these when adding anything:

- **Curves:** `--ease-out` for things entering or answering a press, `--ease-in-out` for things moving on screen, plain `ease` for hover colour. Never `ease-in`.
- **Durations:** press about 160ms, menus and toggles 150–200ms (closing is faster than opening), the one-time hero entrance and project sketches 500–900ms.
- **Only `transform`, `opacity` and `clip-path` move** (plus `stroke-dashoffset` drawing the score ring). Never `transition: all`, never width, height or top.
- **Buttons** scale to 0.97 when pressed. Hover effects run only on devices with a real pointer (`hover:` is redefined in `global.css` for that).
- **What doesn't animate:** stats (no count-up), cards (no hover lift), section headings (no reveal on scroll). Each section is just there.
- **Interruptible:** the menu and the copy button use CSS transitions, so a second tap reverses from wherever they are.
- **Reduced motion:** entrances become a short fade, nothing slides, smooth scrolling is off. Press feedback stays.
- **No layout shift:** error messages have reserved space, the Copy/Copied label keeps its width, SVGs carry width and height, fonts use matched fallbacks.
- **Phones:** inputs are 16px (no iOS zoom), every control has a hit area of at least 44px, the page respects the notch (`viewport-fit=cover` + safe-area padding), zoom is never disabled.
- **Without JavaScript** the menu button hides, the sketches show finished, and every action is still a plain link.
