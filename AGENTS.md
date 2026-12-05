# Project instructions

## Objective

Recreate `https://tharwainfra.com/` as a complete frontend replica. Match its public pages, navigation, visual hierarchy, content, responsive layouts, forms, and interactions. Do not invent pages or content; use the audit and the live public site as evidence. Respect the site's public-access boundary and do not bypass authentication.

## Before changing code

Read this file first. Then read only the relevant page-specific records in `documentation/` for the route or component being changed; consult the full audit only when shared behavior or an unresolved question requires it. Preserve the original audit files and findings. The available audit summary recorded seven working routes, `robots.txt` allowing crawling, a form on `/contact`, no linked subdomain microsites, and external WhatsApp and Google Maps links. It reported no failed routes. If detailed audit artifacts are absent, do not treat this summary as a substitute for missing details or claim that a file was reviewed.

## Route inventory

- `/` — Home
- `/services` — Services
- `/services/land-aggregators` — Land Aggregators
- `/services/builders` — Builders & Developers
- `/about` — About Us
- `/about/how-we-work` — How We Work
- `/contact` — Contact and inquiry form

Implement these routes only unless new public routes are verified from the site or audit. Keep shared header, navigation, footer, and page shell consistent across routes.

## Fidelity and responsive behavior

- Reproduce the audited page section order, headings, copy, imagery, typography, colors, spacing, and page-specific layouts. Treat screenshots and recorded DOM data as the reference; do not fill gaps with guessed content.
- Match desktop at 1440px and mobile at 390px, including navigation, content order, image crop, forms, and overflow behavior. Preserve touch-friendly controls and readable text at narrow widths.
- Implement observable interactions such as menu open/close, navigation, calls to action, links, form validation, and submission feedback. Never send a real inquiry while developing or verifying the form.
- Keep semantic HTML, accessible names, keyboard operation, visible focus, and appropriate labels for controls.

## Stack and architecture

- The repository uses Vite with vanilla JavaScript ES modules and CSS; extend this stack rather than adding a UI framework without a concrete need. `src/main.js` holds route data and shared rendering helpers, `src/styles.css` holds design and responsive rules, and public files live in `public/assets/`.
- Keep shared layout/navigation/footer and page rendering helpers reusable. Keep each route's page content organized by route. Prefer existing design tokens and component patterns; avoid duplicating shared markup or adding unnecessary dependencies.

## Assets

- Prefer supplied project assets. Use audited asset URLs and screenshots as identification/reference evidence; obtain only assets that are publicly accessible and needed for the replica.
- Keep assets in the project's established asset directory, use descriptive filenames, preserve appropriate formats, and reference them locally where practical. Do not hotlink third-party assets without a clear project reason or fabricate replacement imagery that implies factual site content.
- Preserve image aspect ratio and use deliberate responsive sizing/cropping. Record any unavailable asset as an implementation gap.

## Verification

- `npm run dev` starts the Vite development server, `npm run build` creates the production bundle, and `npm run test:e2e` runs the Playwright route checks. The test runner reads completed routes from `documentation/implementation-checklist.md`; see `tests/README.md` for viewport coverage, browser options, and output locations. No separate lint command is configured.
- Verify all seven routes directly, internal navigation, mobile menu, outbound contact links, and contact form required-field/error/success states without transmitting a real submission.
- Check desktop at 1440px and mobile at 390px against the audit captures when available. Fix console errors, missing assets, broken links, horizontal overflow, and visual regressions before completion.

## Definition of done

- All seven verified routes render and link correctly, with the shared site shell and footer present where the reference has them.
- Desktop and mobile layouts match the reference structure and visual treatment; audited controls and forms behave accessibly and reliably.
- Project build and applicable checks pass, or missing verification tooling is explicitly documented.
- The route checklist is current, audit evidence remains preserved, and no page content or route was invented.
