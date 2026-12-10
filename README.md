# Medora — The Field Guide to Everyday Health

A Tanzania-rooted bilingual brand website with an editorial, field-note-inspired art direction. This iteration replaces the earlier one-page concept with five real routes, a first-visit branded preloader, and GSAP / ScrollTrigger motion: a page-transition wipe, responsive hero/pack details, reading progress, chapter reveals, and restrained image parallax. Awwwards animation references informed the motion discipline, without copying another site's layout or identity.

## Routes

- `/` — Home / the Medora point of view
- `/story` — Our story and Tanzania-rooted intent
- `/focus` — Conceptual focus areas (not approved products or claims)
- `/standards` — Clarity, consideration, and accountability
- `/contact` — Location context and an email action (verify the inbox before launch)

Client-side navigation is configured with React Router. `vercel.json` rewrites clean routes to the Vite entry point for direct visits and refreshes.

## Run locally

```bash
npm install
npm run dev
```

Create a production build with `npm run build`.

## Motion and accessibility

- The branded preloader runs once per tab/session and is bypassed for `prefers-reduced-motion`.
- GSAP handles the branded route wipe, hero sequence, responsive pointer offsets on fine pointers, and selected once-only ScrollTrigger reveals/parallax. Scroll progress provides a quiet reading cue. Route contexts and triggers are cleaned up on navigation.
- Reduced-motion users get the complete content without motion; the mobile navigation supports Escape; routes have a skip link, focus management, and semantic headings/landmarks.

## Before public launch

- Confirm the brand name, trademark, and domain availability in Tanzania; this project does not perform a legal or registry check.
- Replace `hello@medora.co.tz` with a monitored, working address.
- The focus-area copy and packaging illustration are conceptual. Replace them with the real portfolio and verify product names, indications, regulatory details, and approved claims before publication.
- Review all Swahili copy with a Tanzanian language editor.
- Confirm the Vercel project is publicly accessible if that is intended; team SSO may currently protect the deployment.

## Photography and implementation brief

All photographs are locally stored Pexels search-result assets. See [`public/image-credits.md`](public/image-credits.md) for currently known source pages; exact creator and usage details still need verification before production. The packaging graphic is original CSS artwork and is labelled conceptual. The detailed art-direction and implementation prompt used for this rebuild is in [`REDESIGN_BRIEF.md`](REDESIGN_BRIEF.md).
