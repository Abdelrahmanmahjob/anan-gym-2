<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# ANAN Sustainability — Concept 2

## Project rules

- This is the independent Concept 2 implementation. Use only the C2 Figma pages and assets. Never borrow visual styling, tokens, layouts, or motion from C1 or C3.
- `DESIGN_SYSTEM.md` records verified design values and what still needs confirmation. Treat the C2 Figma file as the source of truth.
- Implement one approved task at a time. Do not start another page or section until the user approves it.
- Do not create preview routes, preview pages, temporary demos, or component showcase pages. Implement directly in the official app structure.
- Do not start the development server, open a browser, create screenshots, or perform browser previews. The user tests the site manually. Run requested automated checks and report their actual results.
- The user supplies all website images and visual assets. Never generate, download, search for, or export assets from Figma without permission. Never recreate the official logo. Track every required asset in `ASSETS_NEEDED.md`.
- Do not invent business policies, pricing, answers, or other unsupported gym facts. Report missing content.

## Localization and themes

- English/Arabic and light/dark are independent settings. Keep language changes from resetting theme and theme changes from resetting language.
- Set correct `lang` and `dir` attributes. Arabic page composition must follow its own C2 Arabic frames rather than mirror English.
- Prefer CSS logical properties (`margin-inline`, `padding-inline`, `inset-inline`, `text-align: start/end`) for directional layouts.
- Use the actual C2 Arabic type and generous font-specific line heights. Avoid fixed-height text wrappers, clipping, and accidental overlap. Check long Arabic lines and responsive wrapping; keep navigation and buttons vertically centered.
- Theme-dependent vectors use `currentColor`, semantic variables, or official theme-specific assets. Preserve multicolor logo artwork; do not apply broad CSS filters.

## Components, imagery, and motion

- When adding a carousel, build one shared implementation and test drag direction in LTR/RTL, mouse/touch parity, pointer capture/release, `pointerup`, `pointercancel`, `lostpointercapture`, and reset of grab state before reusing it.
- Card images default to `object-fit: cover; object-position: center top` (`object-cover object-top`). Use another crop only when the specific C2 composition requires it.
- Keep clear space between labels, headings, descriptions, controls, and cards. Avoid cramped layouts and layout shifts.
- FAQ answers must be complete and localized, with reliable accessible accordion behavior and appropriate motion.
- Motion should suit C2, remain performant, follow RTL direction, and respect reduced-motion preferences.
- Fix repeated defects at their shared component or utility when practical, rather than adding unrelated local patches.

## Project architecture

- Next.js App Router, React, TypeScript strict mode, Tailwind CSS v4.
- Every website section must have its own independent component file and dedicated style file. Never place multiple website sections in one component file or combine unrelated section styles in one CSS file. Keep the Home page as a composition of independent section components. Shared UI components are allowed only when genuinely reusable. Apply this architecture to every future page and section.
- Keep UI modular and component based. Add dependencies only when they solve a concrete requirement.
- Keep semantic design values centralized in CSS custom properties. Do not duplicate palettes in components.
- Do not load remote or placeholder fonts/assets. Add the user-supplied C2 font files at the paths listed in `ASSETS_NEEDED.md` when provided.
