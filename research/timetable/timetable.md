# Timetable — `02 Timetable` — C2 research handoff

**Status:** Research complete; ready for implementation after the owner decisions below.
**Scope:** Timetable page section `02 Timetable` only, across EN/AR, Desktop/Mobile, Dark/Light.
**Does not include:** shared `PageHero` (`01 Hero`), `00 Header`, CTA band, `08 Footer`, application source edits, Figma edits, or the "View full timetable" navigation from the Home Schedule section / Classes dropdown (out of scope; reported as integration context only).

---

## Figma source of truth

- File: `ey0NSc6JhioBxCabm4aXux` — ANAN Gym Concepts — After changes
- Pages: C2 Hi-Fi EN `2098:4045`, C2 Hi-Fi AR `2098:9874`, C2 Prototype `2042:23483`, C2 Assets `2:24`
- Section name in Figma: `02 Timetable`

## Method / evidence limits

- All geometry, copy, typography, fills, strokes, effects, image hashes, reactions, and animation data below were read read-only from C2 Figma via Figma MCP / Plugin API. No Figma nodes were edited.
- `get_screenshot` and `download_assets` were blocked by Figma with `Looks like you don't have edit access to this file.` Full-frame screenshots were therefore unavailable.
- No new image exports were needed for this task: the Timetable section uses only inline vectors, text, and CSS gradients — no image/SVG assets are referenced. This matches the task constraint that no new images are required.
- Figma defines only **390px Mobile** and **1440px Desktop**. Intermediate/tablet and 1920px+ behavior below is explicitly **Derived (implementation choice)**.
- Typography values are **Figma evidence**, not the approved project font set. See D1.
- Figma exposes no keyframe/section animations; only prototype chip CHANGE_TO transitions (SMART_ANIMATE 0.25s) are authored. See section 7 and D4.

---

## 1. TL;DR for the implementer

1. `02 Timetable` sits below `01 Hero` and above the CTA band. It has two parts on desktop and three on mobile.
2. **Week nav:** a pill-shaped container (radius `999px`) with left/right arrow buttons (40×40, chevron icons) and a centered "This week" + date range label ("Dec 13 – 19, 2026"). In AR the chevron directions are swapped (left arrow = next week, right arrow = previous week) and text is right-aligned.
3. **Desktop grid:** a glass card (radius `32px`, backdrop blur `24px`, drop shadow) containing a head row (TIME column + 7 day columns, TODAY column highlighted pink) and a body that is currently in an **empty state** (icon + "No classes are scheduled this week." + subtext). No populated class rows are authored in the inspected frames.
4. **Mobile:** week nav (smaller), then a horizontally scrollable row of day chips (`SUN 13` … `TODAY 19`, radius `999px`, each `ON_CLICK → CHANGE_TO` with `SMART_ANIMATE / EASE_OUT / 0.25s` to switch day view), then an empty state with a gradient-ring icon and centered text.
5. All copy, geometry, and vectors are identical across Dark/Light; only colors/glass/shadow tokens and reaction destinations change by theme. AR has its own typography (Tajawal/Changa), alignment (right), RTL column order (TODAY → Sat), and arrow directions.
6. Figma uses Montserrat + Poppins (EN) and Changa + Tajawal (AR); the repo only has Rubik, Caveat Brush, and Marhey. Do not add fonts or remote loads without approval. See D1.
7. No image assets are used; the mobile empty-state ring uses a linear-gradient stroke (`#ff2e87 → #9e66ff`). No new image exports needed.
8. Navigation TO the timetable page exists from the Home Schedule section ("View full timetable →") and the Classes dropdown ("Timetable" item). Those are out of scope for this section but are the only approved entry points.

---

## 2. Scope and node IDs

### 2.1 Section roots, placement, and prototype frames

All page positions are relative to the Timetable Hi-Fi frame. Root sizes are Figma exact at 1440 and 390.

| Variant | Hi-Fi page frame | Page bg | 02 Timetable root | Page y | Root size | Prototype frame |
| --- | --- | --- | --- | --- | --- | --- |
| EN Desktop Dark | `4303:122207` | `#140a24` | `4303:122242` | `475.45` | `1440 × 725` | `4276:11664` / sec `4276:11699` |
| EN Desktop Light | `4303:122342` | `#fff6ee` | `4303:122377` | `475.45` | `1440 × 725` | `4276:11798` / sec `4276:11833` |
| EN Mobile Dark | `4303:122477` | `#140a24` | `4303:122500` | `311.56` | `390 × 530` | `4276:11952` / sec `4276:11997` |
| EN Mobile Light | `4303:122577` | `#fff6ee` | `4303:122600` | `311.56` | `390 × 530` | `4276:12107` / sec `4276:12130` |
| AR Desktop Dark | `4303:136948` | `#140a24` | `4303:136983` | `497.45` | `1440 × 728` | `4276:14362` / sec … |
| AR Desktop Light | `4303:137083` | `#fff6ee` | `4303:137118` | `497.45` | `1440 × 728` | … |
| AR Mobile Dark | `4303:137218` | `#140a24` | `4303:137241` | `323.56` | `390 × 533` | … |
| AR Mobile Light | `4303:137318` | `#fff6ee` | `4303:137341` | `323.56` | `390 × 533` | … |

- Every section root uses `VERTICAL` auto-layout, gap `56` desktop / `28` mobile, padding `120,80,120,80` desktop / `64,20,64,20` mobile, `overflow: hidden`, transparent fill.
- AR root heights are slightly taller (`728`/`533` vs `725`/`530`) due to Changa/Tajawal text metrics; AR root cross-axis alignment is `MAX` (end/right).
- Page order on the Timetable frames is `00 Header → 01 Hero → 02 Timetable → CTA → 08 Footer`; only `02 Timetable` is in scope.
- Prototype page frames: `Desktop · EN · Dark · Timetable` `4276:11664`, `Desktop · EN · Light · Timetable` `4276:11798`, `Mobile · EN · Dark · Timetable` `4276:11952`, `Mobile · EN · Light · Timetable` `4276:12107`; AR equivalents under `Inner pages · AR`.

### 2.2 Layer node IDs (Hi-Fi)

Representative IDs from EN Desktop Dark timetable root `4303:122242`:

**Section root** `4303:122242` — kids:
- `4303:122243` "Week nav" (x80, y120, 1280 × 66)
  - `4303:122244` "Arrow" left (x13, y13, 40 × 40) → `4303:122245` icon → `4303:122246` Vector (chevron-left `M 4.5 0 L 0 4.5 L 4.5 9`)
  - `4303:122247` center frame (x564, y14, 152 × 38) → `4303:122248` "This week", `4303:122249` "Dec 13 – 19, 2026"
  - `4303:122250` "Arrow" right (x1227, y13, 40 × 40) → `4303:122251` icon → `4303:122252` Vector (chevron-right `M 0 0 L 4.5 4.5 L 0 9`)
- `4303:122253` "Grid" (x80, y242, 1280 × 363)
  - `4303:122254` "Head row" (x1, y1, 1278 × 76): TIME col `4303:122255`; day cols `4303:122257`(SUN 13) … `4303:122275`(TODAY 19, pink fill)
  - `4303:122278` "Body" (x1, y77, 1278 × 285): `4303:122279` Icon (60×60) → `4303:122282` "No classes are scheduled this week.", `4303:122283` subtext

Representative IDs from EN Mobile Dark timetable root `4303:122500` — kids:
- `4303:122501` "Week nav" (x20, y64, 350 × 58): left arrow `4303:122502`, center `4303:122505` ("This week" `4303:122506`, date `4303:122507`), right arrow `4303:122508`
- `4303:122511` "Chips" INSTANCE (x20, y150, 350 × 40, overflow HORIZONTAL): chips `SUN 13`…`TODAY 19` (IDs `I4303:122511;4303:8774`…`8787`), each with `ON_CLICK → CHANGE_TO` SMART_ANIMATE 0.25s
- `4303:122512` "Empty state" (x20, y218, 350 × 248): `4303:122513` Ring icon (84×84, gradient stroke) → `4303:122516` "No classes this week", `4303:122517` subtext

AR Desktop Dark timetable root `4303:136983` — kids:
- `4303:136984` "Week nav": left arrow `4303:136985` (chevron-right vector = next), center `4303:136988` ("هذا الأسبوع" `4303:136989`, date `4303:136990`), right arrow `4303:136991` (chevron-left vector = previous)
- `4303:136994` "Grid": head row RTL order — TODAY col `4303:136996` (pink, "اليوم"/"19") at inline-start, then الجمعة/الخميس/الأربعاء/الثلاثاء/الاثنين/الأحد, TIME col `4303:137017` ("الوقت") at inline-end; body `4303:137019` with Arabic empty-state text

All Light variants share the same layer structure/geometry as their Dark counterparts; only fills/effects and reaction destinations differ. AR variants swap photo/body positions not applicable here (no photos), but swap text alignment, arrow direction, and column order.

---

## 3. Layout and measurements — Figma evidence

### 3.1 Section shell

| Property | EN Desktop | AR Desktop | EN Mobile | AR Mobile |
| --- | --- | --- | --- | --- |
| Root | `1440 × 725`, transparent, `overflow: hidden` | `1440 × 728`, transparent | `390 × 530`, transparent | `390 × 533`, transparent |
| Root padding | `120px` block / `80px` inline | same | `64px` block / `20px` inline | same |
| Root auto-layout | vertical, gap `56`, cross-axis start (left) | vertical, gap `56`, cross-axis end (right) | vertical, gap `28`, cross-axis start (left) | vertical, gap `28`, cross-axis end (right) |

### 3.2 Week nav

| Property | EN Desktop | AR Desktop | EN Mobile | AR Mobile |
| --- | --- | --- | --- | --- |
| Container | `x80, y120, 1280 × 66`, HORIZONTAL `SPACE_BETWEEN`, gap `12`, pad `12`, radius `999` | same | `x20, y64, 350 × 58`, gap `12`, pad `8`, radius `999` | same |
| Fill | `#ffffff` 6% (Dark) / 62% (Light) | same | same | same |
| Stroke | 1px inside `#ffffff` 14% (Dark) / 95% (Light) | same | same | same |
| Arrow (each) | `40 × 40`, radius `999`, pad `10`, stroke 1px inside `#4a3468` (Dark) / `#d6c3b0` (Light) | same | `40 × 40`, same | same |
| Chevron vector | 4.5×9, white `#fff6ee` (Dark) / `#140a24` (Light), stroke 1.8 | left-arrow chevron points RIGHT (`M 0 0…`); right-arrow chevron points LEFT (`M 4.5 0…`) | same vectors | same vectors |
| Center label | "This week", Montserrat SemiBold 12/120%, `#ff5ba3` (D) / `#c8125f` (L) | "هذا الأسبوع", Tajawal Bold 12/120%, `#ff5ba3` | "This week", 12/120% | "هذا الأسبوع", Tajawal Bold 12/120% |
| Center date | "Dec 13 – 19, 2026", Montserrat Bold 18/120%, `#fff6ee` (D) / `#140a24` (L) | "13 – 19 ديسمبر 2026", Changa Bold 18/120%, `#fff6ee` | "Dec 13 – 19, 2026", Montserrat Bold 15/120% | "13 – 19 ديسمبر 2026", Changa Bold … |
| Center align | LEFT | RIGHT | LEFT | RIGHT |

**AR arrow direction note:** In AR the arrow positioned on the left carries a chevron pointing right (next week), and the arrow positioned on the right carries a chevron pointing left (previous week) — because in RTL the logical "future" direction is leftward. Do not mirror the arrow containers with `scaleX(-1)`; swap the chevron path direction instead.

### 3.3 Desktop grid head row

| Property | EN Desktop | AR Desktop |
| --- | --- | --- |
| Container | `x1, y1, 1278 × 76`, HORIZONTAL, fill `#ffffff` 8% (D) / `#140a24` 6% (L) | same |
| TIME column | `159.75 × 76`, "TIME", Montserrat SemiBold 12/120%, tracking `10%`, `#8e7fa8` (D) / `#7a6a8e` (L) | `159.75 × 50` (no number), "الوقت", Tajawal Bold 12/120%, `#8e7fa8`, RIGHT-aligned, at inline-end |
| Day columns | seven `159.75 × 76`, day abbr Montserrat SemiBold 12/120% tracking `10%` `#8e7fa8`, date Montserrat Bold 20/120% `#fff6ee` | seven `159.75 × 76`, day name Tajawal Bold 12/120% `#8e7fa8`, date Changa Bold 20/120% `#fff6ee`, RIGHT-aligned |
| Column order (EN) | TIME, SUN 13, MON 14, TUE 15, WED 16, THU 17, FRI 18, TODAY 19 | TODAY 19 (pink), الجمعة 18, الخميس 17, الأربعاء 16, الثلاثاء 15, الاثنين 14, الأحد 13, الوقت |
| TODAY column | fill `#ffffff` 8%, text white, at inline-end (right) | fill `#ff2e88` (pink), text white, at inline-start (right in RTL) |

### 3.4 Desktop grid body (empty state)

| Property | EN Desktop | AR Desktop | EN Mobile | AR Mobile |
| --- | --- | --- | --- | --- |
| Container | `x1, y77, 1278 × 285`, VERTICAL gap `14`, pad `72,0,72,0` | `x1, y77, 1278 × 288` | `x20, y218, 350 × 248`, VERTICAL gap `16`, pad `28`, radius `28` | same |
| Fill | transparent | transparent | `#ffffff` 6% (D) / 62% (L) | same |
| Stroke | none | none | 1px inside `#ffffff` 14% (D) / 95% (L) | same |
| Effects | none | none | backdrop blur `24`, drop shadow `#140533` 18% / `#592173` 12% | same |
| Icon | 60×60, radius `999`, pad `19`, fill `#ff2e88` (D) / `#e0156f` (L), 22×22 vector white | same icon/pink | 84×84 ring, radius `999`, pad `22`, **linear-gradient stroke** `#ff2e87 → #9e66ff`, sw `4`, inside; inner 32×32 white fill + 24×24 vector `#ff5ba3` stroke | same ring |
| Heading | "No classes are scheduled this week.", Montserrat Bold 20/130%, `#fff6ee`, LEFT | "لا توجد حصص مجدولة هذا الأسبوع.", Changa Bold 20/130%, `#fff6ee`, RIGHT | "No classes this week", Montserrat Bold 20/130%, `#fff6ee`, CENTER | Arabic equivalent, Changa Bold 20/130%, CENTER |
| Subtext | "New sessions appear here as soon as coaches publish them.", Poppins Regular 17/160%, `#cfc3e0`, LEFT | "تظهر الحصص الجديدة هنا بمجرد نشرها من المدربين.", Tajawal Regular 17/175%, `#cfc3e0`, RIGHT | same, Poppins Regular 15/160%, CENTER | Arabic equivalent, Tajawal Regular 15/175%, CENTER |

### 3.5 Mobile day chips (scrollable row)

| Property | EN Mobile | AR Mobile |
| --- | --- | --- |
| Container | `x20, y150, 350 × 40`, HORIZONTAL, gap `8`, overflow `HORIZONTAL`, no wrap, INSTANCE component | same structure |
| Chips | `SUN 13` (76×40), `MON 14` (82×40), `TUE 15` (74×40), `WED 16` (80×40), `THU 17` (75×40), `FRI 18` (69×40), `TODAY 19` (92×40) | Arabic day names + dates, RTL order, `TODAY 19` at inline-start |
| Chip style | radius `999`, pad `11,16`, fill `#ffffff` 8%, stroke 1px inside `#2e1d48` (Dark), text Poppins Medium 13/120% `#cfc3e0` | Tajawal …, fill `#ffffff` 8% / `#2e1d48` stroke |
| TODAY chip | fill `#ff2e88` (pink), text `#ffffff` | fill `#e0156f` Light / `#ff2e88` Dark |
| Chip reaction | `ON_CLICK → CHANGE_TO`, `SMART_ANIMATE`, `EASE_OUT`, `0.25s`, dest `4303:8692`…`4303:8772` (per-day variant switches) | same reaction type |

---

## 4. Typography and exact copy — Figma evidence

### 4.1 Text styles

Letter spacing values are Figma percent units of font size.

| Element | EN (Montserrat/Poppins) | AR (Changa/Tajawal) |
| --- | --- | --- |
| Week nav label "This week" | Montserrat SemiBold 600; `12px/120%`, tracking `0` desktop & mobile | Tajawal Bold; `12px/120%`, tracking `0` |
| Week nav date | Montserrat Bold 700; `18px/120%` desktop; `15px/120%` mobile | Changa Bold 700; `18px/120%` desktop; mobile … |
| Head row "TIME" / day label | Montserrat SemiBold 600; `12px/120%`, tracking `10%` | Tajawal Bold 700; `12px/120%`, tracking `0` |
| Head row date number | Montserrat Bold 700; `20px/120%` | Changa Bold 700; `20px/120%` |
| Empty-state heading | Montserrat Bold 700; `20px/130%` desktop & mobile | Changa Bold 700; `20px/130%` |
| Empty-state subtext | Poppins Regular; `17px/160%` desktop; `15px/160%` mobile | Tajawal Regular; `17px/175%` desktop; `15px/175%` mobile |
| Mobile chip text | Poppins Medium 500; `13px/120%` | Tajawal …; `13px/120%` |

All text uses `textAlignVertical: TOP`; boxes are `HEIGHT`/`WIDTH_AND_HEIGHT` auto-resize. Line heights are percent values, not fixed pixel heights. Avoid fixed text heights.

### 4.2 Exact EN copy

| Slot | Exact text |
| --- | --- |
| Week nav label | `This week` |
| Week nav date | `Dec 13 – 19, 2026` (en dash `–`) |
| Head row | `TIME`; `SUN`, `MON`, `TUE`, `WED`, `THU`, `FRI`; dates `13`–`19`; `TODAY` + `19` |
| Empty-state heading | `No classes are scheduled this week.` (desktop) / `No classes this week` (mobile) |
| Empty-state subtext | `New sessions appear here as soon as coaches publish them.` |

### 4.3 Exact AR copy

| Slot | Exact text |
| --- | --- |
| Week nav label | `هذا الأسبوع` |
| Week nav date | `13 – 19 ديسمبر 2026` |
| Head row | `الوقت`; `الأحد`, `الاثنين`, `الثلاثاء`, `الأربعاء`, `الخميس`, `الجمعة`, `اليوم`; dates `13`–`19`; `اليوم` + `19` |
| Empty-state heading | `لا توجد حصص مجدولة هذا الأسبوع.` |
| Empty-state subtext | `تظهر الحصص الجديدة هنا بمجرد نشرها من المدربين.` |

Preserve Arabic diacritics, the en dash `–`, Western digits `13`–`19`, and right alignment for all AR text. Do not convert dates to Arabic-Indic numerals.

---

## 5. Visual, theme, and glass specification — Figma evidence

### 5.1 Page background and token mapping

The section root is transparent; the Timetable page frame is `#140A24` in Dark and `#FFF6EE` in Light, matching `bg/base`. Every Figma color maps to an existing C2 token:

| Role | Dark | Light | Token / note |
| --- | --- | --- | --- |
| Section root | transparent | transparent | page `bg/base` visible |
| Week nav / mobile empty-state fill | `#FFFFFF` 6% | `#FFFFFF` 62% | glass; theme-dependent custom value |
| Week nav / mobile empty-state stroke | `#FFFFFF` 14% | `#FFFFFF` 95% | glass; theme-dependent custom value |
| Week nav arrow stroke | `#4A3468` | `#D6C3B0` | `--c2-border-strong` (Dark) / custom Light |
| Week nav chevron | `#FFF6EE` | `#140A24` | `--c2-text-primary` / `--c2-bg-base` |
| "This week" label | `#FF5BA3` | `#C8125F` | `--c2-accent-text` |
| Date range text | `#FFF6EE` | `#140A24` | `--c2-text-primary` |
| Head row bg | `#FFFFFF` 8% | `#140A24` 6% | custom |
| Head row day/TIME label | `#8E7FA8` | `#7A6A8E` | `--c2-text-muted` |
| Head row date number | `#FFF6EE` | `#140A24` | `--c2-text-primary` |
| TODAY chip fill | `#FF2E88` | `#E0156F` | `--c2-accent-pink` |
| TODAY chip text | `#FFFFFF` | `#FFFFFF` | `--c2-accent-on-accent` |
| Other chip fill | `#FFFFFF` 8% | (Light variant) | custom |
| Other chip stroke | `#2E1D48` | (Light variant) | `--c2-border-subtle` (Dark) |
| Other chip text | `#CFC3E0` | (Light variant) | `--c2-text-secondary` |
| Empty-state icon bg (desktop) | `#FF2E88` | `#E0156F` | `--c2-accent-pink` |
| Empty-state ring stroke (mobile) | linear-gradient `#FF2E87 → #9E66FF` | same | CSS `linear-gradient`; not a semantic token |
| Empty-state ring inner icon | `#FFFFFF` | `#FFFFFF` | fixed white |
| Empty-state ring inner vector | `#FF5BA3` stroke | `#FF5BA3` stroke | `--c2-accent-text` |
| Empty-state heading | `#FFF6EE` | `#140A24` | `--c2-text-primary` |
| Empty-state subtext | `#CFC3E0` | `#4B3A63` | `--c2-text-secondary` |
| Drop shadow (glass) | `#140533` 18%, radius `50`, spread `-10`, offset `0 20` | `#592173` 12%, radius `50`, spread `-10`, offset `0 20` | theme-dependent custom value |
| Backdrop blur | radius `24` | same | `backdrop-filter: blur(24px)` |

Notes:
- Glass fill/stroke/shadow and the head-row/other-chip colors are exact Figma values with no corresponding global token; declare component-scoped custom properties in a CSS Module rather than editing `globals.css` or scattering raw colors through JSX.
- The mobile empty-state ring uses a **linear gradient stroke** (`#ff2e87 → #9e66ff`, inside, 4px wide). Implement with CSS `border-image`/gradient or an SVG; do not export an image.
- Card radius `32px` desktop grid / `28px` mobile empty-state; week nav pill radius `999px`; arrow `40×40` radius `999px`; day-chip radius `999px`.
- `overflow: hidden` on section root, week nav, grid, chips row; keep border/fill/blur/shadow on the shells.
- There is no separate hover/focus/pressed visual variant in Figma. Any hover/focus enhancement is derived (section 7).
- No image assets are referenced anywhere in the section; all icons are inline vectors.

---

## 6. Verified local assets

No image or SVG assets are used by the Timetable section. All iconography is inline vector geometry with white strokes, and the mobile empty-state ring is a CSS-reproducible linear-gradient stroke. Therefore:

- No new image exports are needed (consistent with the task constraint).
- No assets under `public/images/` are referenced by this section.
- No hotlinks, temporary Figma URLs, generated substitutes, or C1/C3 assets.

If the implementer needs a standalone icon file for the empty-state ring or chevrons, that is an implementation decision and must be raised as an owner decision (do not generate substitutes without approval).

---

## 7. Interactions, motion, and reduced motion

### 7.1 Interactions — Figma evidence

- **Mobile day chips:** Each chip (`SUN 13` … `TODAY 19`) has `ON_CLICK → CHANGE_TO`, `transition: SMART_ANIMATE`, `easing: EASE_OUT`, `duration: 0.25s`, switching to the selected day variant (destinations `4303:8692` … `4303:8772` in EN Mobile Dark; per-day variant switches within the same component). This is a component variant toggle, not a page navigation.
- **Desktop week-nav arrows:** No reactions authored in Hi-Fi (static). No hover/pressed/focus states authored anywhere in the section.
- **No other interactions:** No scroll-to, overlay, URL, or page-navigation actions within `02 Timetable`. `get_motion_context` returned no authored keyframe animations for this section.
- **Navigation TO the timetable:** The Home `03 Schedule` section has a "View full timetable →" button and the Classes dropdown has a "Timetable" item (Prototype evidence). Those are page-entry interactions, out of scope for this section; do not invent additional destinations.

### 7.2 Motion — derived implementation decision

Figma exposes no section animation; only the 250ms ease-out smart-animate on mobile chip selection is authored. Per project rules, add intentional, subtle motion without new dependencies:

- **Section entry:** one-time fade + `8–14px` upward translate for the week nav and grid/chips, opacity/transform only, roughly `420–520ms` ease-out; optionally stagger week nav before grid.
- **Mobile chip selection:** mirror the authored `SMART_ANIMATE / EASE_OUT / 0.25s` with a CSS opacity/scale transition on the selected chip (e.g., subtle ring/background emphasis); no continuous motion.
- **Empty state:** optional gentle one-time fade-in of icon + text; no looping pulse.
- Keep `backdrop-filter: blur(24px)` static; do not animate `filter`/blur.
- No hover/focus authored; if interactive chip/arrow behavior is added, use transform/opacity only, `180–240ms` ease-out, with visible focus-visible ring (`2px solid var(--c2-accent-orange)`, `3px` offset).

### 7.3 Reduced motion

`@media (prefers-reduced-motion: reduce)` must show week nav, grid, chips, and empty-state text immediately at final state (`opacity: 1`, no transform/animation), with no staggered delays, no chip-selection motion (color changes without movement acceptable), and no smooth scrolling. If a JS observer is used for entry motion, keep a no-JS fallback where all content is visible and clean up observers/listeners on unmount. No content may remain hidden.

---

## 8. Responsive and RTL guidance

### 8.1 Figma vs derived responsive behavior

**Figma evidence:** exact `390px` Mobile and `1440px` Desktop only. No formal C2 breakpoint tokens exist.

**Derived implementation choices (recommended):**
- **Mobile (`< 768px`):** inline padding `20px`, week nav width `calc(100% - 40px)` (at 390 = `350px`), chips row width `calc(100% - 40px)` with `overflow-x: auto`, `overscroll-behavior-inline: contain`, `display: flex`, gap `8px`, hidden scrollbar, chips `flex: 0 0 auto` sized to content. Empty-state card width `calc(100% - 40px)` (at 390 = `350px`), radius `28px`. Section padding `64px` block / `20px` inline, gap `28px`.
- **Tablet / small desktop (`768px–1279px`, derived):** keep the desktop grid structure but scale inline padding from `40px` at 768 to `80px` at 1440; the grid head-row columns (`159.75px` at 1440) may need to shrink or the TIME column dropped at narrow tablet widths — verify no title/date wrapping overflow. This is a derived choice; label it as such.
- **Desktop (`≥1280px` / resolve to 1440):** grid `1280px` max centered; head row 8 columns (TIME + 7 days) each `159.75px`; gap `0` between columns; section inline padding resolves to `80px` at 1440 using fluid padding (`clamp(40px, 5.56vw, 80px)`); block padding `120px` desktop / `64px` mobile, gap `56px` desktop / `28px` mobile.
- **`1920px+`:** keep full-bleed background, center max `1440px` stage / max `1280px` content grid; do not stretch cards beyond Figma sizes; keep base-color gutters visible.
- **Card body responsiveness:** never set fixed text heights; the empty-state body wraps naturally. Use logical properties (`padding-inline`, `margin-inline`, `inset-inline-*`, `text-align: start/end`) and ensure no horizontal page overflow at any width.
- **Chips row:** keep all day chips reachable by touch swipe, wheel/trackpad, and keyboard/AT (native scroll container or scroll buttons). Do not clamp/hide chips.

### 8.2 RTL requirements

- Use the existing provider (`data-locale`, `dir`, `lang`); do not mirror the section with `scaleX(-1)`. Use logical CSS so AR naturally flips alignment while preserving exact AR typography.
- **Week nav AR:** text right-aligned ("هذا الأسبوع", date). Arrow chevron directions swapped: left-positioned arrow uses chevron-right (next), right-positioned arrow uses chevron-left (previous). Do not `scaleX(-1)` the arrow containers.
- **Desktop grid AR:** column order RTL — TODAY column at inline-start (right), then Fri→Sat, TIME column at inline-end (left). Day names/dates right-aligned with Changa/Tajawal metrics. TODAY chip pink fill at inline-start.
- **Mobile chips AR:** day chips read right-to-left; `TODAY 19` chip at inline-start (right). Natural `dir="rtl"` flex row with DOM order TODAY→Sat places the logical current day first.
- **Mixed text/digits:** dates stay Western `13`–`19`; do not convert to Arabic-Indic numerals.
- Test Arabic shaping, RTL arrow direction, column order, right-aligned wrapping at 320–430, 768–1024, 1280–1440, 1920+, and both themes with locale/theme switching independent through `SitePreferencesProvider`.

---

## 9. Dependencies and integration notes

- **Shell:** `src/app/layout.tsx` already mounts `SitePreferencesProvider → Navbar → page content → GlobalCTA → Footer`. Place `02 Timetable` inside the Timetable page content; never duplicate Header, Footer, or GlobalCTA.
- **Current route state:** `src/app/[section]/page.tsx` and the shared `PageHero` (`src/components/shared/page-hero.tsx`) exist. This research does not modify routes. The Timetable page will compose PageHero + `02 Timetable` + CTA per the owner's scope.
- **Navigation TO timetable (integration context only):** Home `03 Schedule` "View full timetable →" and Classes dropdown "Timetable" item are the approved entry points; do not invent additional destinations/routes.
- **CSS tokens:** reuse `src/app/globals.css` variables (`--c2-bg-base`, `--c2-text-primary`, `--c2-text-secondary`, `--c2-text-muted`, `--c2-accent-pink`, `--c2-accent-text`, `--c2-accent-on-accent`, `--c2-border-subtle`, `--c2-border-strong`, focus ring). Glass/head-row/chip colors are component-scoped custom properties; do not edit `globals.css`.
- **Fonts:** `public/fonts` contains only Rubik, Caveat Brush, and Marhey. Montserrat, Poppins, Changa, Tajawal absent. Do not add fonts/remote loads without approval. See D1.
- **Client boundary:** section can be server-rendered (no clicks needed except mobile chip variant toggle). Use a client boundary only if chip selection state or viewport-triggered JS motion is required. No GSAP/Framer Motion; use CSS transitions and inline SVGs if needed.
- **Assets:** none required. No `next/image` needed for this section.
- **Figma evidence artifacts:** no frame screenshots available; verify glass/gradient-ring/AR-RTL in browser during implementation.

---

## 10. Owner decisions required

### D1 — Typography conflict (blocking typography choice)

**Evidence:** `DESIGN_SYSTEM.md` and `globals.css` approve Rubik, Caveat Brush (EN accent), and Marhey (AR accent). Figma uses Montserrat SemiBold/Bold + Poppins Regular/Medium (EN) and Changa Bold + Tajawal Bold/Regular (AR). None of those font files exist locally. Do not use remote Google Fonts.

**Options / recommendation:**
- **Option A (recommended, consistent with PageHero/About/services D1):** use the approved local stack — map headings/display to Rubik ExtraBold/Black and labels/body/CTA to Rubik Medium/SemiBold/Regular; use Marhey only if the owner expands its role. Let heights auto-size and re-verify wrapping since line metrics differ from Figma. Record the visual divergence; update `DESIGN_SYSTEM.md` only if the owner approves.
- **Option B:** owner approves locally supplied woff2 files for Montserrat 600/700, Poppins 400/500, Changa 700, Tajawal 400/700 with OFL licenses, updates `@font-face` in `globals.css`, and updates `DESIGN_SYSTEM.md`. Required for closest Figma text metrics and exact wrapping.
- **Option C (not recommended):** mixing an unapproved display font with Rubik body.

Do not silently choose a font stack. Re-check mobile chip/empty-state wrapping under the chosen fonts.

### D2 — Populated class rows not authored (implementation/scope decision)

**Evidence:** All inspected Hi-Fi and Prototype `02 Timetable` frames show an **empty state** (icon + "No classes are scheduled this week." / subtext). No populated class schedule rows (time slots, class names, coaches, booking buttons) are authored in Figma. The mobile chips switch day variants via CHANGE_TO but no class-row component is visible.

**Options / recommendation:**
- **Option A (recommended for this research scope):** implement only the authored empty-state section as documented. Report that populated class rows are not defined in Figma; do not invent class data, times, prices, or booking behavior. Update the section once class-row design/approve data is supplied.
- **Option B:** owner supplies approved class-row design (Figma frame or spec) and class data source, then implement rows within the grid body (desktop) / chip-day views (mobile). This may require additional assets and interactions not yet researched.
- **Option C (not recommended):** invent placeholder class rows/times/coaches. That invents unapproved business behavior and copy.

### D3 — Mobile chip selection behavior (implementation choice)

**Evidence:** Mobile chips use `ON_CLICK → CHANGE_TO / SMART_ANIMATE / EASE_OUT / 0.25s` to switch day variants. The app has no equivalent client state management authored.

**Recommendation:** implement chips as a scrollable row with a selected-day state; on chip click, update the selected day and re-render the empty-state (or class rows once D2 is resolved) with a CSS opacity/scale transition mirroring `EASE_OUT / 0.25s`. Use the existing `useHorizontalDrag` only if pointer drag on the chips row is approved; otherwise native horizontal scroll. No new drag hook.

### D4 — Motion and hover states (implementation decision)

**Evidence:** No Figma animations/keyframes or hover/focus variants exist in `02 Timetable`; only the 250ms ease-out smart-animate on mobile chip selection.

**Recommendation:** approve the subtle one-time section entry and optional chip-selection transition in section 7.2, using opacity/transform only, no continuous motion, no new dependency, and explicit `prefers-reduced-motion` final state. If chips stay non-interactive, keep them presentational with no hover lift/cursor; still apply entry reveal (or keep static if the owner prefers).

---

## 11. Acceptance criteria for implementation

**Scope / architecture**
- [ ] Only the approved Timetable `02 Timetable` scope is implemented; shared shell, shared PageHero, CTA, Footer, Home Schedule "View full timetable", Classes dropdown, and unrelated uncommitted work are untouched.
- [ ] Reusable Timetable section component + CSS Module following existing C2 conventions; no duplicate Header/Footer/GlobalCTA.
- [ ] No new dependencies, fonts/font files without approval, invented class data/times/prices, or `globals.css` token changes outside approved scope.

**Fidelity and copy**
- [ ] EN copy matches section 4 exactly: `This week`; `Dec 13 – 19, 2026`; `TIME`; day abbrs `SUN`–`FRI`; dates `13`–`19`; `TODAY 19`; `No classes are scheduled this week.` (desktop) / `No classes this week` (mobile); `New sessions appear here as soon as coaches publish them.`
- [ ] AR copy matches section 4 exactly: `هذا الأسبوع`; `13 – 19 ديسمبر 2026`; `الوقت`; day names `الأحد`–`الجمعة`; dates `13`–`19`; `اليوم 19`; `لا توجد حصص مجدولة هذا الأسبوع.`; `تظهر الحصص الجديدة هنا بمجرد نشرها من المدربين.`; all AR text right-aligned; Western digits preserved.
- [ ] Desktop 1440 reproduces root `1440 × 725` (EN) / `1440 × 728` (AR), `120/80px` padding, gap `56px`; week nav `1280 × 66` radius `999` pad `12`, arrows `40×40`, center label+date; grid `1280 × 363` radius `32`, head row `1278 × 76` with 8 columns `159.75px` each, TODAY pink at inline-end (EN) / inline-start (AR), body empty state.
- [ ] Mobile 390 reproduces root `390 × 530` (EN) / `390 × 533` (AR), `64/20px` padding, gap `28px`; week nav `350 × 58` pad `8`; chips row `350 × 40` gap `8` overflow horizontal; chips `SUN 13`…`TODAY 19` radius `999` pad `11,16`, TODAY pink; empty-state card `350 × 248` radius `28` pad `28`, ring icon 84×84 gradient stroke, centered text.
- [ ] Theme tokens match section 5: glass fill `#FFFFFF` 6% Dark / 62% Light, stroke `#FFFFFF` 14% Dark / 95% Light; "This week"/TODAY chip `#FF5BA3` Dark / `#C8125F` Light; arrow stroke `#4A3468` Dark / `#D6C3B0` Light; chevron `#FFF6EE` Dark / `#140A24` Light; heading `#FFF6EE` Dark / `#140A24` Light; subtext `#CFC3E0` Dark / `#4B3A63` Light; drop shadow `#140533` 18% Dark / `#592173` 12% Light `50px` blur `-10px` spread `0 20px` offset; backdrop blur `24px`.
- [ ] Mobile empty-state ring uses linear-gradient stroke `#ff2e87 → #9e66ff` (CSS/SVG, no image asset).
- [ ] No fixed text heights; empty-state text wraps naturally.

**Assets**
- [ ] No image/SVG assets required by this section; no hotlinks/temp URLs/generated substitutes/C1/C3 assets. Inline vectors only.

**Responsive / RTL / accessibility**
- [ ] 320–430px, 768–1024px, 1280–1440px, and 1920px+ verified in EN/AR and Light/Dark with no overflow, overlap, clipping, or unreachable controls; mobile chips row scrolls and all chips reachable by touch, keyboard, and AT.
- [ ] AR uses logical/direction-aware layout, correct arrow chevron directions (left arrow = next), correct column order (TODAY → Sat, TIME at inline-end), right-aligned Arabic text with Tajawal/Changa metrics, natural RTL chips row; theme/locale switching independent through the provider.
- [ ] Semantic heading for empty-state (`h2`/`h3` as appropriate), week nav label as non-heading label, day numbers not headings, readable focus-visible states on any added controls, contrast verified in both themes; glass text legible in both themes.
- [ ] D2 decision honored: only authored empty state implemented; no invented class rows/data.

**Motion / verification**
- [ ] D4 motion applied with opacity/transform only, one-time entry, optional chip-selection transition, no continuous motion, cleanup of any JS observers/listeners.
- [ ] `prefers-reduced-motion: reduce` shows week nav/grid/chips/empty state immediately at final state with no transforms/animations/smooth scrolling and no hidden content.
- [ ] Implementer runs `npm run lint`, `npm run typecheck`, `npm run build`; runs the site and inspects EN/AR × Light/Dark at representative widths (including 320, 390, 768, 1024, 1280, 1440, 1920), chip row scrolling, and reports exact results and anything not tested. This research task itself does not modify application code.

---

## 12. Research-only delivery summary

- Added this research handoff at `research/timetable/timetable.md`.
- No new image exports were needed; the Timetable section uses no image/SVG assets (inline vectors + CSS gradient ring).
- No application source files were modified; no Figma edits; existing uncommitted work preserved.
- Outstanding owner decisions: D1 typography, D2 populated class rows not authored, D3 mobile chip selection behavior, D4 motion/hover. Browser verification of glass/gradient-ring/AR-RTL and final fonts remains an implementation step.