<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

# ANAN Gym — C2 Agent Guide

`AGENTS.md` defines **how to work**. `DESIGN_SYSTEM.md` defines the **approved C2 design**. Read both; never rely on chat history.

## 1. Project rules

- Work only on **Concept 2 (C2 / Afterglow)**. C1 and C3 are not design, code, copy, token, or asset references. C1 may only inform the general research/implementation workflow.
- Figma file: [ANAN Gym Concepts](https://www.figma.com/design/ey0NSc6JhioBxCabm4aXux/Anan-Gym-Landing-Concepts---After-changes--), key `ey0NSc6JhioBxCabm4aXux`.
- C2 pages: Moodboard `2:14`, Wireframes `2:15`, Design System `3:3` (frame `2042:2225`), Hi-Fi EN `2098:4045`, Hi-Fi AR `2098:9874`, Prototype `2042:23483`, Assets `2:24`.
- Never edit Figma. Do not invent copy, tokens, measurements, prices, schedules, policies, routes, or business behavior.
- Only `AGENTS.md` and `DESIGN_SYSTEM.md` are authoritative project-wide docs. Put section handoffs in `research/<page>/<section>.md`. Do not create `DESIGN_REFERENCES.md`, `PROJECT_PROGRESS.md`, or `ASSETS_NEEDED.md`.
- Follow the owner's approved scope. A request may approve one section or a bundle; complete the whole approved bundle, but do not start unrelated work.

## 2. C2 codebase

- Stack: Next.js `16.5.1` App Router, React `19.3.1`, TypeScript 5 strict, Tailwind v4 installed, CSS Modules used by existing sections.
- Read the installed Next.js guides in `node_modules/next/dist/docs/` before using potentially changed APIs.
- C2 has its own locale/theme logic in `src/components/providers/site-preferences.tsx`. Preserve it. Do not add `next-intl`, `/en` or `/ar` routes, or C1 providers.
- Root layout `src/app/layout.tsx` already mounts `SitePreferencesProvider → Navbar → page content → GlobalCTA → Footer`. Reuse this shell; never duplicate or move these components into pages.
- Home is already implemented in `src/app/page.tsx`: Hero, Services, Offer, Classes, Coaches, Plans, App, Reviews, FAQ. Preserve it unless explicitly in scope. Inspect the relationship between `hero.tsx` and `cinematic-hero.tsx` before changing the Hero.
- Shared inner-page Hero (owner decision): create and reuse one PageHero component at src/components/shared/page-hero.tsx with styles in page-hero.module.css. Every non-Home page must use this same Hero component and visual structure; vary only page content through props. Do not create separate page-specific Hero implementations or styles. Home is the sole exception: preserve its existing cinematic Hero and do not replace it with PageHero. Base the shared design on C2 references and DESIGN_SYSTEM.md; if a required visual difference conflicts with this rule, raise it as an owner decision rather than silently adding variants.
- Existing RTL-aware drag hook: `src/hooks/use-horizontal-drag.ts` (`useHorizontalDrag(locale)`). Reuse it for horizontal dragging; never create another hook or custom drag implementation.
- Use the actual project scripts: `npm run dev`, `npm run lint`, `npm run typecheck`, `npm run build`, `npm run start`. Keep the existing package manager and build configuration.

## 3. Session startup

1. Read `AGENTS.md` and the relevant parts of `DESIGN_SYSTEM.md`.
2. Identify the task as **RESEARCH**, **IMPLEMENTATION**, or **DOCS/MAINTENANCE**.
3. For implementation, read the relevant completed research handoff(s).
4. Inspect `git status`, relevant source files, dependencies, shared components/hooks, and asset paths before editing.
5. Preserve uncommitted work and all approved work outside the task.

## 4. Researcher and Implementer

**Researcher owns preparation:** inspect the exact C2 Figma frames/prototype; compare EN/AR, Desktop/Mobile, and Light/Dark where available; record node IDs, copy, measurements, states, interactions, responsive behavior, and evidence; export and verify required C2 assets under `public/`; write a complete handoff.

**Implementer owns execution:** read the handoff, implement only the approved scope, reuse existing C2 code and verified local assets, and verify the result. Do not repeat Figma research or search/download/generate/substitute assets. Report incomplete handoffs and missing assets; continue only with independent work.

Each `research/<page>/<section>.md` must include: scope/node IDs; Desktop/Mobile specs; EN/AR and Light/Dark differences; layout/typography/interactions; verified asset paths and dimensions; responsive and RTL guidance; motion/reduced-motion guidance; dependencies/integration notes; owner decisions; and acceptance criteria. Clearly distinguish Figma evidence from derived implementation choices.

## 5. Implementation standards

- Keep components server-rendered by default; use client components only for actual interactivity or browser APIs. Follow existing C2 component and CSS Module patterns; use strict TypeScript and avoid `any`.
- Use C2 tokens and fonts from `DESIGN_SYSTEM.md`. Primary font: Rubik; English display accent: Caveat Brush; Arabic display accent: Marhey. Preserve local font loading and local assets.
- Researcher prepares assets; Implementer uses verified local files only. No C1/C3 assets, hotlinks, temporary Figma URLs, generated substitutes, or broken asset requests. Record outstanding assets in `DESIGN_SYSTEM.md`.
- Every page and section needs intentional, section-appropriate animation. Follow verified C2 prototype motion; otherwise treat motion as an implementation decision. Respect `prefers-reduced-motion`, keep content visible, clean up animations/listeners, and avoid unnecessary dependencies. Do not add GSAP/Framer Motion or other packages without owner approval.
- Preserve the shared root shell. Reuse the existing C2 drag hook for all applicable horizontal dragging.
- Do not invent routes or action destinations. Keep unsupported actions safely unbound and report the missing destination.
- No preview/demo routes, unrelated refactors, dependency changes, or token changes outside scope.

## 6. RTL and responsive behavior

- Arabic is an independently designed C2 layout, not a translated or mirrored English page. Inspect and follow its own Figma frames.
- Preserve the existing locale/theme provider and ensure language and theme switching remain independent.
- Prefer logical CSS properties (`margin-inline`, `padding-inline`, `inset-inline-*`, `text-align: start/end`). Check ordering, alignment, icons, arrows, mixed Arabic/Latin text, numbers, phone/email, and gestures independently.
- Avoid fixed text heights and clipping. Verify Arabic typography, wrapping, and direction-aware motion at mobile and desktop.
- Support all widths, not only Figma's 390px Mobile and 1440px Desktop. Derive tablet/intermediate behavior deliberately; label it as an implementation choice. Prevent overflow, overlap, clipping, and unreachable controls.
- Test representative widths where practical: 320–430px, 768–1024px, 1280–1440px, and 1920px+. Check EN/AR and Light/Dark independently.

## 7. Decisions, verification, and safety

- Raise unresolved owner decisions when they become relevant. Give clear options and a recommendation; continue independent work and use only isolated, reversible assumptions when necessary. Summarize remaining decisions at the end.
- Use semantic HTML, accessible names, keyboard operation, visible focus, accessible menus/accordions/carousels, and meaningful image alt text. Respect reduced motion and check contrast in both themes.
- For implementation, run `npm run lint`, `npm run typecheck`, and `npm run build`. Run the site and inspect it in a browser where possible. Check the approved scope across locales, themes, viewports, interactions, RTL, motion, assets, and overflow. Report exact results and anything not tested; never claim a blocked check passed. The owner performs final manual acceptance.
- For docs-only tasks, do not change application code; browser QA is unnecessary unless requested.
- Inspect diffs and `git status`; do not overwrite unrelated changes. Never commit, push, reset, rebase, or switch branches unless explicitly asked. Do not modify Figma, secrets, `node_modules`, generated files, or lockfiles without explicit need and approval.
- Preserve the generated Next.js instruction blocks at the top of this file.

## Definition of done

**Research:** C2 evidence and node IDs documented; assets exported and verified; locale/theme, responsive, RTL, interaction, and motion requirements captured; decisions and acceptance criteria recorded.

**Implementation:** only approved scope changed; shared shell and C2 drag hook reused; local verified assets used; responsive, RTL, accessibility, and reduced-motion behavior checked; lint/typecheck/build and browser results reported; remaining assumptions and owner decisions listed.
