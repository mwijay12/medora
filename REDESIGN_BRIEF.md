# Medora redesign brief — build spec for this implementation

## Role and outcome

Act as a senior digital art director, brand designer, motion designer, and frontend engineer. Rebuild Medora as a distinctive, production-minded, Tanzania-rooted pharmaceutical brand website. This is a substantial response to feedback that the previous site felt generic, boring, and too much like a one-page template. Do not stop at writing a concept or prompt: implement the complete experience in this repository, run it, validate it, and report honestly what was and was not tested.

## Reference pages reviewed

- [Awwwards homepage](https://www.awwwards.com/) — a clear editorial hierarchy, featured work, and distinct sections.
- [Awwwards Animation category](https://www.awwwards.com/websites/animation/) — motion used to enhance content and interface interaction, not as decoration alone.
- [Nova Pharmaceuticals on Awwwards](https://www.awwwards.com/sites/nova-pharmaceuticals) and its [homepage interaction / scroll element](https://www.awwwards.com/inspiration/homepage-interaction-scroll-nova-pharmaceuticals) — pharmacy-sector motion tagged with GSAP, WebGL, transitions, and microinteractions; use the discipline and pacing as inspiration, never copy its layout, product presentation, assets, or visual identity.

## The brand idea

Create **“The Medora Field Guide”**: an editorial, tactile, optimistic point of view on everyday health in Tanzania. The feeling is thoughtful and locally grounded—not a generic hospital, clinic, pharmacy, or supplement storefront. Use visual language of field notes, specimen labels, coastal light, cartographic marks, annotated photography, and confident typography. Local context should feel specific and contemporary without leaning on flags, stock African motifs, or stereotypes.

Use the supplied core tokens as anchors: navy `#0B2A8F`, action blue `#0B5CFF`, soft blue-grey `#E5EEF9`, the original easing `cubic-bezier(0.16, 1, 0.3, 1)`, and the Articulat CF direction where available. Work with bundled fonts already in the project if Articulat CF is not licensed or present. A warm paper neutral, a restrained citrus/lime accent, and a small coral annotation accent may support the palette. Maintain readable contrast and use bright colour as a deliberate accent rather than decoration everywhere.

## Information architecture: actual multi-page site

Build real client-side routes with working browser history, direct route loads, active navigation, and an English / Kiswahili switch that persists while navigating:

1. `/` — Home: a memorable editorial cover, one clear primary action, a short brand point of view, and entry points into the other pages.
2. `/story` — Our story: explain the people-first, Tanzania-rooted intention and what Medora stands for without inventing company history, staff, facilities, products, or outcomes.
3. `/focus` — Focus areas / portfolio: present everyday care, personal wellbeing, and family health as **conceptual areas of focus**, not approved products or medical claims. Keep the disclaimer adjacent and unmissable.
4. `/standards` — Our standard: communicate clarity, responsibility, and respect for real lives with specific, human language.
5. `/contact` — Contact: provide a genuine, functional email action and Dar es Salaam context. Do not build a fake form or imply a monitored inbox unless verified.

Use concise, editorial content. Preserve the caveat that portfolio imagery is conceptual; verify all product names, indications, and regulatory claims before public launch. Keep the existing address `hello@medora.co.tz` visibly marked as needing confirmation in launch notes rather than presenting it as verified.

## Reference synthesis: Awwwards

Study the craft signals from the supplied Awwwards homepage and animation collection: a strong visual hierarchy, work that feels authored rather than templated, purposeful motion that supports visual content and interface interaction, and pacing that rewards scrolling. Treat these as quality cues only. Do not copy Awwwards' layout, artwork, copy, site cards, or another submitted site's visual identity. Translate the motion principle into Medora-specific behaviors: the branded first-load sequence, a tactile route wipe, responsive hero details, controlled scroll reveals, and a few intentional parallax moments. Motion must remain optional, concise, and reduced-motion aware.

## Art direction and composition

- Avoid the familiar pharmaceutical landing-page formula: no standard centered hero plus three identical cards, no generic blue gradient, no rows of rounded tiles, no fake clinical statistics, no unsupported benefit claims, and no copy that could belong to any health company.
- Create a recognizable visual signature using asymmetry, oversized serif/sans typography, strong scale contrast, deliberate whitespace, short typographic annotations, section numbering, and a purposeful photo composition. Bring the user's reference photos into the layout rather than leaving them as decorative thumbnails.
- Use the existing local photography (`public/images/clinic-conversation.jpg`, `hero-researcher.jpg`, `lab-scientist.jpg`, and `pills-in-hand.jpg`) with crop, mask, framing, overprint, and caption treatments. Keep credits in the project and do not claim creator/license verification that has not happened.
- Make the first viewport feel authored and memorable at both desktop and mobile sizes. The mobile layout should be art-directed, not just the desktop stack squeezed down.
- Use a coherent component and spacing system. The header, footer, navigation, language control, image treatment, chapter label, and annotation style should read as one brand.

## Motion direction: use GSAP for a reason

Install and use **GSAP and ScrollTrigger** for a restrained, intentional motion system—not merely list them as inspiration and not use animation as a substitute for art direction:

- First-visit branded preloader: a short logo/field-mark or line-drawing sequence, an editorial location / issue label, then a clean reveal. Do not fake a network percentage. Keep it brief (about 1–1.4 seconds), show it only once per tab/session, and skip it when reduced motion is requested.
- Route entrance: a tactile, consistent colour wipe plus position reveal on actual page changes; preserve keyboard focus, browser back/forward, scroll reset, and content visibility.
- Home hero: a deliberate, sequenced reveal for headline, supporting copy, action, and photo annotation; add a restrained pointer-responsive image/stamp offset on fine pointers only.
- Scroll feedback: a thin global reading-progress line paired with ScrollTrigger chapter reveals and restrained image parallax on a few photographs. Use once-only triggers for reveals, clean up contexts/triggers on route unmount, and avoid scroll hijacking, pinning every section, or excessive motion.
- Interactions: menu, accordion, and links have clear state changes. Motion should feel responsive and polished, not bouncy or repetitive.
- Honor `prefers-reduced-motion`: bypass the preloader, parallax, and entrance/reveal movement; never hide essential content when animation is disabled or JavaScript is unavailable.

## Accessibility, resilience, and quality

- Use semantic landmarks, one clear `h1` per route, descriptive image alt text, labelled controls, visible focus states, keyboard-operable navigation and accordion, and a skip link.
- Ensure the mobile menu opens/closes accessibly and closes on route selection and Escape.
- Avoid layout shift from images; lazy-load below-the-fold imagery and prioritize the actual home hero image.
- Support 320px-wide screens, tablet, desktop, and reduced-motion settings. Avoid horizontal overflow and obscured focus.
- Use React Router for actual pages and GSAP for animation. No heavy page-builder, fake contact form, or unverified health claims.
- Validate with a production build, route and asset smoke checks, and keyboard/reduced-motion code review. If an automated visual browser is unavailable, state that limitation rather than claiming visual QA.

## Definition of done

The result must feel materially different from the rejected generic iteration; contain five real routes; have a useful branded preloader and purposeful GSAP/ScrollTrigger motion; keep the English/Kiswahili experience and Tanzania context; build cleanly; pass route/asset smoke checks; and leave launch caveats explicit. Do not merge or deploy a new iteration until the implementation and checks are ready.