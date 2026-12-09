# Project progress

## Current milestone: Concept 2 Home sections

- [x] Confirmed the workspace was empty before setup.
- [x] Initialized Next.js App Router, React, strict TypeScript, and Tailwind CSS v4.
- [x] Audited official Figma page names and confirmed C2 references: moodboard, wireframes, design system, EN/AR high fidelity, prototype, and shared sitemap/content.
- [x] Read the C2 `Color v2` light/dark variables directly from Figma.
- [x] Read representative EN/AR desktop/mobile type samples and C2 button variant geometry from C2 pages.
- [x] Added independent theme and locale preference state, semantic theme variables, Tailwind aliases, and the C2 button foundation.
- [x] Added local Arabic and Latin variable font subsets for Rubik and Marhey from Google Fonts, with OFL license files.
- [x] Added permanent project and engineering rules.
- [x] Added the permanent one-component-and-style-file-per-section architecture rule to `AGENTS.md`.
- [x] Implemented the C2 Navbar for English/Arabic and light/dark, with responsive desktop/mobile layouts, locale/theme controls, section navigation, mobile menu, and login/sign-up presentation surfaces.
- [x] Recorded exact C2 Navbar frame and Prototype overlay node IDs in `DESIGN_REFERENCES.md`.
- [x] Added the missing user-supplied Google sign-in vector to `ASSETS_NEEDED.md`.
- [x] User supplied the official C2 monochrome logo mark; Google sign-in mark is still needed.
- [x] Implemented the responsive C2 Home Hero in English and Arabic with theme-aware desktop five-scene cinematic story, story navigation/autoplay, scene-specific overlays/cards/metrics/plans, and the Hi-Fi mobile composition.
- [x] Tuned the Arabic desktop story scenes to the provided compositions, including text, athlete, cards, class tickets, metrics, plans, and background glows.
- [x] Recorded all eight Hero Hi-Fi frame IDs, Design System button set, and Prototype references in `DESIGN_REFERENCES.md`.
- [x] Added the four BUILD-scene photos at the paths in `ASSETS_NEEDED.md`.
- [x] Implemented the C2 Services section with six localized offerings, the responsive mobile carousel, and theme-aware cards.
- [x] Implemented the C2 Offer ticket with localized deal copy and a ticking countdown.
- [x] Implemented the C2 Classes schedule with all seven localized day tabs, the matching daily sessions, and booking / waitlist actions.
- [x] Recorded Services, Offer, and Classes frame, Design System component, and Prototype references in `DESIGN_REFERENCES.md`.
- [x] Recorded all six supplied Services PNGs at their exact paths in `ASSETS_NEEDED.md`; Offer and Classes require no images.
- [x] Matched the Services cards to the user-provided polaroid reference, including the pink tape, collage rotation, compact 4:3 photos, price treatment, and round booking arrows.
- [x] Replaced direct Riyal image rendering with a shared CSS-mask symbol that follows semantic text color in both the Services cards and Hero plan cards.
- [x] Fixed service-card hover jumps by separating the entrance scale/fade animation from hover transforms and removing hover-triggered animation cancellation.
- [x] Updated all section eyebrow labels to the shared pink pill treatment from the latest user reference.
- [x] Reworked Classes into the four-card schedule layout and details shown in the latest user reference, with responsive two-column and mobile layouts.
- [x] Added the shared pink-to-violet hover gradient, lift, and glow to all C2 primary buttons.
- [x] ESLint passed (`npm run lint`) after the Classes and shared styling updates.
- [x] TypeScript passed (`npm run typecheck`) after the Classes and shared styling updates.
- [x] ESLint passed (`npm run lint`) after adding Services, Offer, and Classes.
- [x] TypeScript passed (`npm run typecheck`) after adding Services, Offer, and Classes.
- [x] Refactored Services, Offer, and Classes from `home-sections.tsx` into independent section component and CSS module files without intentionally changing their layouts or behavior.
- [x] Implemented Coaches, Plans, and App on the official Home page in English/Arabic and light/dark using C2 section frames and the existing preference architecture.
- [x] Added a monthly/yearly plan control, localized pricing and features, and sign-up actions for coaches and plan choices.
- [x] Added an App phone preview using CSS and localized copy, plus user-supplied local App Store / Google Play badge slots.
- [x] Matched the user-provided mobile phone scale and applied the shared starburst sticker shape to the Plans popularity badge and App streak badge.
- [x] Recorded all Coaches, Plans, and App Hi-Fi frame nodes, relevant Design System components, and Prototype interaction references in `DESIGN_REFERENCES.md`.
- [x] Listed the four missing coach portraits and two missing store badge assets with exact paths and recommended dimensions in `ASSETS_NEEDED.md`.
- [x] ESLint passed (`npm run lint`) after the section refactor and additions.
- [x] TypeScript passed (`npm run typecheck`) after the section refactor and additions.
- [x] Re-ran ESLint and TypeScript after the Services polaroid and theme-aware Riyal refinements; both passed.
- [ ] Add remaining official brand assets when supplied.
- [x] ESLint passed (`npm run lint`).
- [x] TypeScript passed (`npm run typecheck`).
- [x] Production build passed (`npm run build`, webpack).

- [x] Implemented the five C2 Reviews notes with the exact EN/AR quotes, names, membership dates, and 4.9 / 860 rating; the mobile variant uses a draggable snap carousel.
- [x] Configured local Caveat Brush for English review quotations; Arabic review text continues to use Rubik.
- [x] Implemented the six localized FAQ items with a keyboard-accessible accordion and complete responses, using only the supplied answer, C2 hours/schedule facts, and contact prompts for unconfirmed policies.
- [x] Added independent Global CTA and Footer components to the root layout after page content.
- [x] Added a shared RTL-aware pointer drag hook and adopted it for Services and Reviews carousels.
- [x] Recorded C2 Hi-Fi EN/AR, Design System, and Prototype references and listed required CTA/social/payment assets.
- [x] ESLint passed (`npm run lint`) after adding Reviews, FAQ, Global CTA, and Footer.
- [x] TypeScript passed (`npm run typecheck`) after adding Reviews, FAQ, Global CTA, and Footer.

The starter's Turbopack CSS child process could not open a sandbox-blocked localhost socket. The project uses the standard Tailwind v4 PostCSS adapter and webpack production build script so the requested build completes without forcing Next.js worker threads on this Node.js version.

## Scope boundary

The Navbar, Home Hero, Services, Offer, Classes, Coaches, Plans, App, Reviews, and FAQ are implemented. The reusable Global CTA and Footer are integrated in the root layout after page content. The desktop Hero story auto-advances every 3.6 seconds, pauses while hovered or focused, and supports scene selection and replay; reduced-motion preferences disable autoplay and entrance effects. No preview routes or component showcase pages were created. See `ASSETS_NEEDED.md` for required user-supplied assets.
