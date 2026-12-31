# Blog Post — `02 Article` — C2 research handoff

**Status:** Research complete; ready for implementation after the owner decisions below.
**Scope:** Blog Post page section `02 Article` only, across EN/AR, Desktop/Mobile, Dark/Light.
**Does not include:** shared `01 Hero` (`PageHero`), `00 Header`, `CTA`, `08 Footer`, the Blog listing page `02 Posts`, application source edits, or Figma edits. Those are referenced only as integration context.

---

## Figma source of truth

- File: `ey0NSc6JhioBxCabm4aXux` — ANAN Gym Concepts — After changes
- Pages: C2 Hi-Fi EN `2098:4045`, C2 Hi-Fi AR `2098:9874`, C2 Prototype `2042:23483`, C2 Assets `2:24`
- Section name in Figma: `02 Article`
- Hi-Fi page frames inspected (all eight Blog Post variants):
  - EN Desktop Dark `4303:124227` · EN Desktop Light `4303:124378`
  - EN Mobile Dark `4303:124529` · EN Mobile Light `4303:124669`
  - AR Desktop Dark `4303:138968` · AR Desktop Light `4303:139119`
  - AR Mobile Dark `4303:139270` · AR Mobile Light `4303:139410`
- Prototype page frames inspected (all eight Blog Post variants):
  - EN Desktop Dark `4276:17036` · EN Desktop Light `4276:17186`
  - EN Mobile Dark `4276:17356` · EN Mobile Light `4276:17537`
  - AR Desktop Dark `4276:20312` · AR Desktop Light `4276:20482`
  - AR Mobile Dark `4276:20652` · AR Mobile Light `4276:20843`

## Method / evidence limits

- All geometry, copy, typography, fills, strokes, effects, image hashes, reactions, and prototype transitions below were read read-only from C2 Figma via Figma MCP / Plugin API (`use_figma`, read-only queries). No Figma nodes were edited.
- `get_screenshot` / `download_assets` failed with `Looks like you don't have edit access to this file.` Full-frame screenshots were therefore unavailable. The complete layer tree (24 text layers per variant, all frames/auto-layout properties, paints, effects, reactions) was read instead.
- Prototype `02 Article` subtree geometry, copy, and styling are structurally identical to the matching Hi-Fi variants (verified by recursive node signature for all 8 pairs). Only the Back-button navigation reaction was authored, on Prototype nodes.
- **No image exports were needed or performed.** All three images in this section match existing verified local assets under `public/images/services/` (see §6).
- Each statement below is marked **[Figma]** (observed directly in C2) or **[Derived]** (implementation choice, not authored in Figma).

---

## 1. TL;DR for the implementer

- `02 Article` is a two-column article body: **Main column** (cover → category/date meta → pull-quote callout → one intro paragraph → Share row with Copy link → Next post card → Back to blog button) and **Sidebar** (Categories card with 3 rows + Recent posts card with 2 rows).
- Desktop: `1440 × 1310` section (AR `1263`), padded `120 / 80`, inner row `1280` wide with `56` gap: main `864`, sidebar `360` (sidebar sits at x `920` in EN; x `0` in AR).
- Mobile: `390 × 1560` section (AR `1473`), padded `64 / 20`, inner stack `350` wide with `32` gap: main then sidebar below; AR main `869` tall, sidebar `444`.
- All surfaces are glass cards: white fill with `6%` (Dark) / `62%` (Light) alpha, subtle stroke (`14%` / `95%`), `24px` background blur, one soft purple shadow. Quote, Next post, Categories and Recent share this treatment.
- Only **one interaction** is authored anywhere in the section: **`Back to blog` → `ON_CLICK → NAVIGATE` `DISSOLVE · EASE_OUT · 0.35s`** to the matching Blog listing frame. Every other button/row/card has no authored reaction (see D2/D3/D6).
- One authored article only: **“Benefits of Daily Exercise for Mental Health”** (Mental health, 07 Dec 2026 · 1 min read). Category counts are all `1`; next post is a Fitness article; recent list points at Fitness and Nutrition. No article data model, slugs, or loading states are authored (D5).
- Reuse existing local images: `flexibility.png` (cover + current post in listing), `strength-training.png` (next post + recent #1), `personal-coaching.png` (recent #2). `next/image` from `/public`; no new assets.
- Typography conflict: Figma uses Montserrat / Poppins / Changa / Tajawal; approved C2 fonts are Rubik / Caveat Brush / Marhey (D1).

---

## 2. Scope and node IDs

### 2.1 Section roots, placement, and prototype frames

Section order on the Blog Post page (page-level y, top to bottom):

| Variant | Header | `01 Hero` | `02 Article` | `CTA` | Footer |
| --- | --- | --- | --- | --- | --- |
| EN Desktop | `111.45` | `326` | `1310` | `508` | `456` |
| EN Mobile | status bar `47` + Header `68.56` | `211` | `1560` | `340` | `845.85` + home indicator `34` |
| AR Desktop | `111.45` | `342` | `1263` | `520` | `457` |
| AR Mobile | status bar `47` + Header `68.56` | `190` | `1473` | `321` | `811.85` + home indicator `34` |

`02 Article` roots (geometry identical in Hi-Fi and Prototype; Prototype root IDs listed in §2.6):

| Variant | Hi-Fi article root | Page y | Size (W×H) | Root auto-layout | Cross-axis align |
| --- | --- | --- | --- | --- | --- |
| EN Desktop Dark | `4303:124264` | `437.45` | `1440 × 1310` | VERTICAL, gap `56`, pad `120 / 80 / 120 / 80` | `MIN` |
| EN Desktop Light | `4303:124415` | `437.45` | `1440 × 1310` | same | `MIN` |
| EN Mobile Dark | `4303:124554` | `326.56` | `390 × 1560` | VERTICAL, gap `28`, pad `64 / 20 / 64 / 20` | `MIN` |
| EN Mobile Light | `4303:124694` | `326.56` | `390 × 1560` | same | `MIN` |
| AR Desktop Dark | `4303:139005` | `453.45` | `1440 × 1263` | VERTICAL, gap `56`, pad `120 / 80 / 120 / 80` | `MAX` |
| AR Desktop Light | `4303:139156` | `453.45` | `1440 × 1263` | same | `MAX` |
| AR Mobile Dark | `4303:139295` | `305.56` | `390 × 1473` | VERTICAL, gap `28`, pad `64 / 20 / 64 / 20` | `MAX` |
| AR Mobile Light | `4303:139435` | `305.56` | `390 × 1473` | same | `MAX` |

- All roots `clip = true`; **no background fill** on the section or columns — the page `bg/base` shows through. **[Figma]**
- Root sizing modes **[Figma]**: section `FILL / HUG`; inner Layout `FILL / HUG`; Main `FILL / HUG`; Sidebar `FIXED / HUG` on desktop, `FILL / HUG` on mobile.
- Because root cross-axis is `MIN` (EN) or `MAX` (AR) and inner content fills width, content aligns left in EN and right in AR. **[Figma]**

### 2.2 Layer node IDs — EN Desktop Dark (`4303:124264`)

| Node | ID |
| --- | --- |
| Layout row (`1280 × 1070`) | `4303:124265` |
| Main column (`864 × 1070`) | `4303:124266` |
| Cover (`864 × 440`) | `4303:124267` |
| Meta row | `4303:124268` |
| − Category chip | `4303:124269` |
| − Chip text | `4303:124270` |
| − Date/read-time text | `4303:124271` |
| Quote card | `4303:124272` |
| − Quote text | `4303:124273` |
| Intro paragraph | `4303:124274` |
| Share row | `4303:124275` |
| − Share label | `4303:124277` (group `4303:124276`) |
| − `X` button / glyph | `4303:124278` / `4303:124279` |
| − `in` button / glyph | `4303:124280` / `4303:124281` |
| − `f` button / glyph | `4303:124282` / `4303:124283` |
| − Copy link button / text | `4303:124284` / `4303:124285` |
| Next post card | `4303:124286` |
| − Next photo (`90 × 90`) | `4303:124287` |
| − Next text frame (label + title) | `4303:124288` |
| − Next label / title text | `4303:124289` / `4303:124290` |
| Back to blog button | `4303:124291` |
| Sidebar (`360 × 447`) | `4303:124293` |
| − Categories card | `4303:124294` |
| − Recent posts card | `4303:124308` |

### 2.3 Layer node IDs — EN Mobile Dark (`4303:124554`)

Same subtree as desktop, re-flowed (see §2.6 for Light and §2.7 for AR):

| Node | ID |
| --- | --- |
| Layout stack (`350 × 1432`) | `4303:124555` |
| Main (`350 × 956`) | `4303:124556` |
| Cover / Meta / Chip | `4303:124557` / `4303:124558` / `4303:124559` |
| Chip text / Date | `4303:124560` / `4303:124561` |
| Quote / quote text / intro | `4303:124562` / `4303:124563` / `4303:124564` |
| Share row | `4303:124565` |
| Share label and icons | `4303:124567`–`4303:124573` (mirrors desktop order) |
| Copy link button / text | `4303:124574` / `4303:124575` |
| Next post card / photo / text frame | `4303:124576` / `4303:124577` / `4303:124578` |
| Next label / title | `4303:124579` / `4303:124580` |
| Back button | `4303:124581` |
| Sidebar (`350 × 444`) | `4303:124583` |
| Categories / Recent | `4303:124584` / `4303:124598` |

### 2.4 Layer node IDs — AR Desktop Dark (`4303:139005`)

| Node | ID |
| --- | --- |
| Layout row | `4303:139006` |
| Sidebar (left, x `0`, `360 × 447`) | `4303:139007` |
| − Categories | `4303:139008` |
| − Recent | `4303:139022` |
| Main (right, x `416`, `864 × 970`) | `4303:139034` |
| Cover | `4303:139035` |
| Meta row | `4303:139036` (Date `4303:139037` at left, Chip `4303:139038` at right) |
| Chip text | `4303:139039` |
| Quote / quote text / intro | `4303:139040` / `4303:139041` / `4303:139042` |
| Share row | `4303:139043` |
| Copy link button | `4303:139044` (left side) |
| Next post card | `4303:139054` (text frame `4303:139055`, photo `4303:139058` at right) |
| Back button | `4303:139059` |

### 2.5 Layer node IDs — AR Mobile Dark (`4303:139295`)

Same subtree as AR desktop, stacked:

| Node | ID |
| --- | --- |
| Layout stack | `4303:139296` |
| Main (`350 × 869`) | `4303:139297` |
| Cover / Meta / Date / Chip | `4303:139298` / `4303:139299` / `4303:139300` / `4303:139301` |
| Quote / quote text / intro | `4303:139303` / `4303:139304` / `4303:139305` |
| Share row / Copy link | `4303:139306` / `4303:139307` |
| Next post / photo / text frame | `4303:139317` / `4303:139318` / `4303:139319` |
| Back button | `4303:139322` |
| Sidebar (`350 × 444`) | `4303:139324` |
| Categories / Recent | `4303:139325` / `4303:139339` |

### 2.6 Light variant IDs

| Node | EN Desktop Light (`4303:124415`) | EN Mobile Light (`4303:124694`) | AR Desktop Light (`4303:139156`) | AR Mobile Light (`4303:139435`) |
| --- | --- | --- | --- | --- |
| Layout | `4303:124416` | `4303:124695` | `4303:139157` | `4303:139436` |
| Main | `4303:124417` | `4303:124696` | `4303:139185` | `4303:139437` |
| Sidebar | `4303:124444` | `4303:124723` | `4303:139158` | `4303:139464` |
| Cover | `4303:124418` | `4303:124697` | `4303:139186` | `4303:139438` |
| Meta | `4303:124419` | `4303:124698` | `4303:139187` | `4303:139439` |
| Chip | `4303:124420` | `4303:124699` | `4303:139189` (text `4303:139190`) | `4303:139441` |
| Date | `4303:124422` | `4303:124701` | `4303:139188` | `4303:139440` |
| Quote / text | `4303:124423` | `4303:124702` | `4303:139191` | `4303:139443` |
| Intro | `4303:124425` | `4303:124704` | `4303:139193` | `4303:139445` |
| Share row | `4303:124426` | `4303:124705` | `4303:139194` | `4303:139446` |
| Copy link | `4303:124435` | `4303:124714` | `4303:139195` | `4303:139447` |
| Next post | `4303:124437` | `4303:124716` | `4303:139205` | `4303:139457` |
| Back button | `4303:124442` | `4303:124721` | `4303:139210` | `4303:139462` |
| Categories | `4303:124445` | `4303:124724` | `4303:139159` | `4303:139465` |
| Recent | `4303:124459` | `4303:124738` | `4303:139173` | `4303:139479` |

### 2.7 Prototype node IDs

| Variant | Prototype frame | `02 Article` root | Back button | Back destination (Blog listing frame) |
| --- | --- | --- | --- | --- |
| EN Desktop Dark | `4276:17036` | `4276:17073` | `4276:17100` | `4276:16436` |
| EN Desktop Light | `4276:17186` | `4276:17223` | `4276:17250` | `4276:16563` |
| EN Mobile Dark | `4276:17356` | `4276:17403` | `4276:17430` | `4276:16710` |
| EN Mobile Light | `4276:17537` | `4276:17562` | `4276:17589` | `4276:16868` |
| AR Desktop Dark | `4276:20312` | `4276:20349` | `4276:20376` | `4276:19682` |
| AR Desktop Light | `4276:20482` | `4276:20519` | `4276:20573` | `4276:19829` |
| AR Mobile Dark | `4276:20652` | `4276:20699` | `4276:20726` | `4276:19976` |
| AR Mobile Light | `4276:20843` | `4276:20868` | `4276:20895` | `4276:20144` |

Hi-Fi Back destinations (same-variant Blog listing frames): EN Desk Dark `4303:123737`, EN Desk Light `4303:123865`, EN Mobile Dark `4303:123993`, EN Mobile Light `4303:124110`, AR Desk Dark `4303:138478`, AR Desk Light `4303:138606`, AR Mobile Dark `4303:138734`, AR Mobile Light `4303:138851`.

---

## 3. Layout and measurements — Figma evidence

All dimensions below are in px. Coordinates are relative to the node's parent unless noted. Distances are taken from auto-layout (`gap`, `padding`) and child `x/y` in Figma. **[Figma]**

### 3.1 Section shell and two-column row

| Property | EN Desktop | EN Mobile | AR Desktop | AR Mobile |
| --- | --- | --- | --- | --- |
| Section pad (T/R/B/L) | `120 / 80 / 120 / 80` | `64 / 20 / 64 / 20` | `120 / 80 / 120 / 80` | `64 / 20 / 64 / 20` |
| Section gap | `56` | `28` | `56` | `28` |
| Layout size | `1280 × 1070` | `350 × 1432` | `1280 × 1023` | `350 × 1345` |
| Layout direction | HORIZONTAL, gap `56` | VERTICAL, gap `32` | HORIZONTAL, gap `56` | VERTICAL, gap `32` |
| Layout children (visual) | Main (`0,0` `864 × 1070`) → Sidebar (`920,0` `360 × 447`) | Main (`0,0` `350 × 956`) → Sidebar (`0,988` `350 × 444`) | Sidebar (`0,0` `360 × 447`) → Main (`416,0` `864 × 1023`) | Main (`0,0` `350 × 869`) → Sidebar (`0,901` `350 × 444`) |
| Main column | VERTICAL, gap `22`, cross `MIN` | VERTICAL, gap `22`, cross `MIN` | VERTICAL, gap `22`, cross `MAX` | VERTICAL, gap `22`, cross `MAX` |
| Sidebar | VERTICAL, gap `20`, cross `MIN`, FIXED `360` | VERTICAL, gap `20`, cross `MIN`, FILL `350` | VERTICAL, gap `20`, cross `MAX`, FIXED `360` | VERTICAL, gap `20`, cross `MAX`, FILL `350` |

- Logical DOM order to use for both viewports/locales: **Main, then Sidebar**, with a single `dir="rtl"` container for AR. In a horizontal row, RTL renders Sidebar left / Main right (matches AR Desktop); in a vertical stack, Main is on top / Sidebar below (matches AR Mobile). No separate AR markup order is needed. **[Derived]**
- Mobile gap between Main and Sidebar is `32` (`988 − 956` EN; `901 − 869` AR); main's internal child gap is `22`. **[Figma]**

### 3.2 Main column children (top to bottom)

| Child | EN Desktop (x, y, w×h) | EN Mobile (x, y, w×h) | AR Desktop (x, y, w×h) | AR Mobile (x, y, w×h) |
| --- | --- | --- | --- | --- |
| Cover | `0, 0`, `864 × 440` | `0, 0`, `350 × 220` | `0, 0`, `864 × 440` | `0, 0`, `350 × 220` |
| Meta row | `0, 462`, `320 × 35` | `0, 242`, `312 × 34` | `558, 462`, `306 × 35` (end-aligned) | `51, 242`, `299 × 34` (end-aligned) |
| Quote card | `0, 519`, `864 × 146` | `0, 298`, `350 × 222` | `0, 519`, `864 × 120` | `0, 298`, `350 × 175` |
| Intro paragraph | `0, 687`, `864 × 81` | `0, 542`, `350 × 144` | `0, 661`, `864 × 60` | `0, 495`, `350 × 104` |
| Share row | `0, 790`, `864 × 52` | `0, 708`, `350 × 50` | `0, 743`, `864 × 52` | `0, 621`, `350 × 50` |
| Next post card | `0, 864`, `864 × 132` | `0, 780`, `350 × 104` | `0, 817`, `864 × 132` | `0, 693`, `350 × 104` |
| Back button | `0, 1018`, `153 × 52` | `0, 906`, `141 × 50` | `709, 971`, `155 × 52` | `207, 819`, `143 × 50` |

- Main children sizing: Cover `FILL / FIXED` (fixed height); Meta `HUG / HUG`; Quote `FILL / HUG`; Intro `FILL / HUG`; Share row `FILL / HUG`; Next post `FILL / HUG`; Back button `HUG / HUG` (EN) / `HUG / HUG` right-aligned in AR via parent `MAX`. **[Figma]**
- All vertical gaps between main children are `22`. **[Figma]**

### 3.3 Cover

- Desktop `864 × 440`, radius `36`; Mobile `350 × 220`, radius `24`. Image fill mode `FILL`, no overlay, no gradient, no border. **[Figma]**

### 3.4 Meta row (category chip + date/read time)

- Horizontal auto-layout, gap `10`, primary axis `MIN`, counter axis `CENTER`; chip and date vertically centered. **[Figma]**
- EN visual order: chip left, date right. AR visual order: date left, chip right (logical order chip → date under `dir="rtl"`). **[Figma / Derived RTL]**
- Category chip: radius `999`, padding `9 / 16 / 9 / 16`, horizontal with gap `8` (text-only content), `HUG / HUG`. Desktop chip height `35`, mobile `34`. EN width `109` desktop / `101` mobile; AR width `91` desktop / `84` mobile. **[Figma]**
- Date/read-time string is plain text, no icon. **[Figma]**

### 3.5 Quote card

- Card `FILL` width × `HUG` height; radius `24`; padding desktop `28` all sides, mobile `20` all sides. **[Figma]**
- Vertical auto-layout; EN cross-axis `MIN` (left), AR cross-axis `MAX` (right). **[Figma]**
- Accent border `4px` **inside** stroke, only on one side: EN **left** (`0 / 0 / 0 / 4`), AR **right** (`0 / 4 / 0 / 0`). Other corners/edges have no border stroke. **[Figma]**
- Text frame width: `804` desktop (`864 − 28 − 28 − 4`), mobile `306` (`350 − 20 − 20 − 4`), i.e. the `4px` accent border is included in the inner padding box. **[Figma]**

### 3.6 Intro paragraph

- Single text block, `FILL` width × `HUG` height, no card/surface, no padding. **[Figma]**
- Text alignment: EN `LEFT`; AR `RIGHT`. **[Figma]**

### 3.7 Share row

- Row `FILL` width, fixed height `52` desktop / `50` mobile; horizontal, `SPACE_BETWEEN`, cross `CENTER`, gap `10`. **[Figma]**
- EN: share group (label `SHARE` + 3 circular buttons) at left, Copy link button at right. Total share group width `166` (desktop and mobile). **[Figma]**
- AR: Copy link button at left (x `0`), share group at right width `154` — visual order from left to right in row: Copy, then `f`, `in`, `X`, then label `شارك` at far right. Logical order under RTL: group (label → X → in → f) then Copy. **[Figma / Derived RTL]**
- Share group: horizontal, gap `10`, centered cross-axis; label `SHARE` (`44 × 14`) or `شارك` (`32 × 14`) sits first (left in EN, right in AR), followed by three buttons in order **X, in, f** (EN) / **f, in, X** visually (AR), i.e. same logical order under RTL. **[Figma]**
- Social buttons: height `32`, radius `999`, padding `8 / 11`, no fill, `1px` stroke. Widths: X `33`, `in` `36`, `f` `29`. Cross-axis centered. **[Figma]**

### 3.8 Copy link button

- Outline/glass pill, radius `999`, no icon, text only. EN `105 × 52` desktop (`padding 16`) / `105 × 50` mobile (`padding 15 / 16`); AR `112 × 52` desktop / `112 × 50` mobile, x `0` in both AR variants. **[Figma]**
- Background blur `20` (note: `20`, not `24`, unlike glass cards). **[Figma]**

### 3.9 Next post card

- Card `FILL` width, `HUG` height. Desktop `864 × 132` with padding `20`; mobile `350 × 104` with padding `16`. Radius `24`. Horizontal auto-layout, gap `16`, primary `MIN`, cross `CENTER`. **[Figma]**
- Photo: desktop `90 × 90` at x `21` EN (padding `20` + `1px`? in Figma it reports x21 due to stroke alignment/outer box; treat as 20px padding + 1px inset) / x `753` AR; mobile `70 × 70`. Radius `18`. Image fill `FILL`. **[Figma]** (x `21`/`17` reflects the card's 1px inner stroke; layout padding remains `20`/`16`.)
- Text block: vertical, gap `4`, `FILL` width. Desktop inner text width `716` (`864 − 20 − 20 − 90 − 16 − 2 × 1 ≈ 716`), mobile `230` (`350 − 16 − 16 − 70 − 16 − 2 = 230`). EN text left-aligned, AR right-aligned. **[Figma]**
- Visual order EN: photo left → text right. AR: text left → photo right (logical: photo then text under RTL). **[Figma / Derived RTL]**

### 3.10 Back button

- Outline pill, text only, radius `999`, no fill, `1px` inside stroke. Desktop height `52`, padding `16 / 28`; mobile height `50`, padding `15 / 22`. `HUG / HUG`. **[Figma]**
- EN aligned to main column start (left, x `0`); AR aligned to main column end (right, x `709` desktop / `207` mobile). Same logical alignment (`flex-start` in LTR = left, `flex-end` in RTL = right). **[Figma]**

### 3.11 Sidebar

Sidebar `360` wide on desktop / `350` on mobile; vertical, gap `20`. **[Figma]**

**Categories card**

- Desktop `360 × 211` at `(0, 0)`; mobile `350 × 208` at `(0, 0)`. Padding `24` all sides; radius `28`; vertical, gap `12`. EN cross-axis `MIN`, AR cross-axis `MAX`. **[Figma]**
- Heading text, then 3 rows. Row width: desktop `310` (`360 − 24 − 24 − 2`), mobile `300` (`350 − 24 − 24 − 2`). Height `37` desktop / `36` mobile. Row y positions: desktop `y 51 / 100 / 149` (gap `12`), mobile `y 51 / 99 / 147` (gap `12`). Rows are horizontal `SPACE_BETWEEN`, cross `CENTER`, gap `8`. **[Figma]**
- Row content EN: category label left, count chip right. AR: count chip left, label right (logical label → count under RTL). **[Figma / Derived RTL]**
- Count chip: fixed-ish pill `39 × 37` desktop / `39 × 36` mobile; radius `999`; contains centered count text `1`. **[Figma]**
- No row chevrons, icons, dividers or hover fills authored. **[Figma]**

**Recent posts card**

- Desktop `360 × 216` at `(0, 231)`; mobile `350 × 216` at `(0, 228)`. Padding `24` all sides; radius `28`; vertical, gap `16`. **[Figma]**
- Heading text, then 2 rows. Row width desktop `310`, mobile `300`; row height `60`; gap between rows `16`; each row horizontal, gap `12`, cross `CENTER`. **[Figma]**
- Row thumbnail `60 × 60`, radius `14`. Text block vertical, gap `4`, width `238` desktop / `228` mobile. **[Figma]**
- EN: thumbnail left, text right. AR: text left, thumbnail right (thumbnail x `250` desktop / `240` mobile). Logical order: thumbnail → text. **[Figma / Derived RTL]**
- No reactions on rows. **[Figma]**

---

## 4. Typography and exact copy — Figma evidence

> **Conflict:** Figma uses Montserrat, Poppins, Changa and Tajawal. Approved C2 fonts per `DESIGN_SYSTEM.md` are **Rubik** (body/UI), **Caveat Brush** (English display accent), **Marhey** (Arabic display accent). Sizes, weights, line-heights and tracking below are Figma values; see **D1** for the approved-stack mapping and reflow caveat. **[Figma / Owner decision]**

### 4.1 Text styles

| Element | Locale | Figma font & size | Line height | Tracking | Theme color (Dark / Light) |
| --- | --- | --- | --- | --- | --- |
| Category chip label | EN | Poppins Medium `14px` desktop / `13px` mobile | `120%` | `0` | `#FFFFFF` / `#FFFFFF` |
| Category chip label | AR | Tajawal Medium `14px` desktop / `13px` mobile | `120%` | `0` | `#FFFFFF` / `#FFFFFF` |
| Date · read time | EN | Poppins Medium `14px` | `120%` | `0` | `#8E7FA8` / `#7A6A8E` |
| Date · read time | AR | Tajawal Medium `14px` | `120%` | `0` | `#8E7FA8` / `#7A6A8E` |
| Quote text | EN | Montserrat Bold `20px` desktop / `17px` mobile | `150%` | `0` | `#FFF6EE` / `#140A24` |
| Quote text | AR | Changa Bold `19px` desktop / `16px` mobile | `170%` | `0` | `#FFF6EE` / `#140A24` |
| Intro paragraph | EN | Poppins Regular `17px` desktop / `15px` mobile | `160%` | `0` | `#CFC3E0` / `#4B3A63` |
| Intro paragraph | AR | Tajawal Regular `17px` desktop / `15px` mobile | `175%` | `0` | `#CFC3E0` / `#4B3A63` |
| Share label | EN | Montserrat SemiBold `12px` | `120%` | `0` | `#8E7FA8` / `#7A6A8E` |
| Share label | AR | Tajawal Bold `12px` | `120%` | `0` | `#8E7FA8` / `#7A6A8E` |
| Social glyphs `X` `in` `f` | both | Montserrat Bold `12px` (Latin glyphs remain Latin in AR) | `120%` | `0` | `#FFF6EE` / `#140A24` |
| Copy link label | EN | Poppins SemiBold `15px` | `120%` | `0` | `#FFF6EE` / `#140A24` |
| Copy link label | AR | Tajawal Bold `15px` | `120%` | `0` | `#FFF6EE` / `#140A24` |
| Next post label | EN | Montserrat SemiBold `12px` | `120%` | `0` | `#FF5BA3` / `#C8125F` |
| Next post label | AR | Tajawal Bold `12px` | `120%` | `0` | `#FF5BA3` / `#C8125F` |
| Next post title | EN | Montserrat Bold `18px` desktop / `15px` mobile | `130%` | `0` | `#FFF6EE` / `#140A24` |
| Next post title | AR | Changa Bold `18px` desktop / `15px` mobile | `130%` | `0` | `#FFF6EE` / `#140A24` |
| Back button label | EN | Poppins SemiBold `15px` | `120%` | `0` | `#FFF6EE` / `#140A24` |
| Back button label | AR | Tajawal Bold `15px` | `120%` | `0` | `#FFF6EE` / `#140A24` |
| Sidebar heading (both) | EN | Montserrat SemiBold `12px` | `120%` | `12%` (`0.12em`) | `#FF5BA3` / `#C8125F` |
| Sidebar heading (both) | AR | Tajawal Bold `12px` | `120%` | `0` | `#FF5BA3` / `#C8125F` |
| Category row label | EN | Poppins Medium `15px` | `130%` | `0` | `#FFF6EE` / `#140A24` |
| Category row label | AR | Tajawal Medium `15px` | `130%` | `0` | `#FFF6EE` / `#140A24` |
| Category count text | EN | Poppins Medium `14px` desktop / `13px` mobile | `120%` | `0` | `#CFC3E0` / `#4B3A63` |
| Category count text | AR | Tajawal Medium `14px` desktop / `13px` mobile | `120%` | `0` | `#CFC3E0` / `#4B3A63` |
| Recent title | EN | Montserrat Bold `14px` | `135%` | `0` | `#FFF6EE` / `#140A24` |
| Recent title | AR | Changa Bold `14px` | `135%` | `0` | `#FFF6EE` / `#140A24` |
| Recent date | EN | Poppins Regular `12px` | `120%` | `0` | `#8E7FA8` / `#7A6A8E` |
| Recent date | AR | Tajawal Regular `12px` | `120%` | `0` | `#8E7FA8` / `#7A6A8E` |

- Tracking is `0` everywhere except sidebar headings, which use `12%` letter spacing in EN. AR sidebar headings (and AR carousel of headings generally) use `0`. **[Figma]**
- All text is single-style segments (no mixed-color spans, no runs). No underlines, no italics, no uppercase transforms in CSS except literal uppercase copy. **[Figma]**
- Text alignment: every text layer is left-aligned in EN and right-aligned in AR. **[Figma]**

### 4.2 Exact EN copy

- Category chip: `MENTAL HEALTH`
- Date/read time: `07 Dec 2026 · 1 min read` (middle dot `U+00B7` with single spaces around)
- Quote: `“Mental health has become a major concern in today’s fast-paced world. Work pressure, academic stress, financial responsibilities, and constant screen time can affect mood, focus, and emotional stability.”` (curly open/close double quotes `U+201C`/`U+201D`, apostrophe `U+2019` in `today’s`)
- Intro paragraph: `Exercise is often seen as a way to stay physically fit, but its impact on mental health is just as powerful. Regular physical activity helps the brain function better, improves emotional balance, and supports a positive mindset.`
- Share label: `SHARE`
- Social buttons: `X`, `in`, `f`
- Copy link button: `Copy link`
- Next post label: `NEXT POST  →` (**two spaces** between `POST` and the right arrow `U+2192`, per Figma text layer `4303:124289`; render with `white-space: pre` or an arrow span)
- Next post title: `Home Workout Routine for Beginners (No Equipment)`
- Back button: `Back to blog`
- Sidebar Categories heading: `CATEGORIES`
- Category rows: `Fitness` (count `1`), `Nutrition` (count `1`), `Mental health` (count `1`)
- Sidebar Recent heading: `RECENT POSTS`
- Recent row 1: `Home Workout Routine for Beginners (No Equipment)` · `04 Dec 2026`
- Recent row 2: `Nutrition for Fitness: What to Eat for Better Performance` · `01 Dec 2026`

### 4.3 Exact AR copy

- Category chip: `الصحة النفسية`
- Date/read time: `07 ديسمبر 2026 · دقيقة قراءة` (Western digits `07` and `2026`, middle dot `U+00B7`; **no numeral `1`** before `دقيقة` — Figma reads `دقيقة قراءة`, not `1 دقيقة قراءة`)
- Quote: `«أصبحت الصحة النفسية مصدر قلق كبير في عالمنا السريع. ضغط العمل والدراسة والمسؤوليات المالية والوقت الطويل أمام الشاشات تؤثر على المزاج والتركيز والاستقرار العاطفي.»` (guillemets `«»` `U+00AB`/`U+00BB`; Arabic comma `،`)
- Intro paragraph: `يُنظر للتمرين غالبًا كوسيلة للياقة البدنية، لكن أثره على الصحة النفسية لا يقل قوة. النشاط البدني المنتظم يساعد الدماغ على العمل بشكل أفضل ويحسّن التوازن العاطفي ويدعم التفكير الإيجابي.` (preserve diacritics/hamza as written, including `يُنظر`, `غالبًا`, `يحسّن`)
- Share label: `شارك`
- Social buttons (visual left→right): `f`, `in`, `X` (logical order `X`, `in`, `f` in RTL)
- Copy link button: `نسخ الرابط`
- Next post label: `المقال التالي ←` (left arrow `U+2190`; appears left of the label in RTL line flow — Figma layer shows text `المقال التالي ←`)
- Next post title: `روتين تمارين منزلية للمبتدئين (بدون أدوات)`
- Back button: `العودة للمدونة`
- Sidebar Categories heading: `التصنيفات`
- Category rows: `اللياقة` (count `1`), `التغذية` (count `1`), `الصحة النفسية` (count `1`)
- Sidebar Recent heading: `أحدث المقالات`
- Recent row 1: `روتين تمارين منزلية للمبتدئين (بدون أدوات)` · `04 ديسمبر 2026`
- Recent row 2: `التغذية للياقة: ماذا تأكل لأداء أفضل` · `01 ديسمبر 2026`

### 4.4 Copy parity notes

- EN and AR contain 24 text layers each, with identical structure and logical order. AR version is an authored translation, not a mechanical mirror.
- Dark and Light variants have identical copy in every locale/viewport (verified). Desktop and mobile have identical copy in EN and AR (verified). **[Figma]**
- There are **no other authored article headings, subheadings, bullet lists, inline links, image captions, author bylines, breadcrumbs, or additional body paragraphs** inside `02 Article`. The full article body is the quote + one intro paragraph. Do not invent body content; the page hero (`01 Hero`) carries the article title/breadcrumb outside this section. **[Figma]**

---

## 5. Visual, theme, and glass specification — Figma evidence

### 5.1 Theme tokens used in `02 Article`

All values correspond to existing C2 semantic tokens in `DESIGN_SYSTEM.md` / `src/app/globals.css`. **[Figma]**

| Role in section | Dark | Light | Existing C2 token |
| --- | --- | --- | --- |
| Page/section background | `#140A24` | `#FFF6EE` | `bg/base` (shows through; section itself has no fill) |
| Primary text (quote, buttons, titles, labels) | `#FFF6EE` | `#140A24` | `text/primary` |
| Secondary text (intro paragraph, count text) | `#CFC3E0` | `#4B3A63` | `text/secondary` |
| Muted text (date, share label, recent dates) | `#8E7FA8` | `#7A6A8E` | `text/muted` |
| Accent fill (category chip) | `#FF2E88` | `#E0156F` | `accent/pink` |
| Accent text (eyebrows, next-post label, quote accent border) | `#FF5BA3` / `#FF2E88` | `#C8125F` / `#E0156F` | `accent/text`, `accent/pink` |
| Outline button stroke | `#4A3468` | `#D6C3B0` | `border/strong` |
| Count chip fill | `#FFFFFF` @ `8%` | `#140A24` @ `6%` | derived surface tint |
| Count chip stroke | `#2E1D48` | `#EADCCD` | `border/subtle` |
| Chip label text | `#FFFFFF` | `#FFFFFF` | `accent/on-accent` (check contrast: white on `#E0156F` ≈ 4.4:1; acceptable only at ≥ 13px bold/medium per WCAG large-ish threshold; keep 13–14px Medium as designed) |

> **Note on accent border color:** Figma stroke on the Quote card is `#FF2E88` (Dark) / `#E0156F` (Light) — the `accent/pink` fill token, not `accent/text`. Next-post label and sidebar headings use `#FF5BA3` (Dark) / `#C8125F` (Light) — the `accent/text` token. Implement both distinctly. **[Figma]**

### 5.2 Glass surfaces

“Glass” here means a translucent fill with background blur and one soft drop shadow. Exact values by component: **[Figma]**

| Component | Radius | Fill (Dark / Light) | Stroke (Dark / Light) | Background blur | Drop shadow |
| --- | --- | --- | --- | --- | --- |
| Quote card | `24` | `#FFFFFF` `6%` / `62%` | only accent side (`4px`, see §5.3) | `24` | Dark: `#140533` `18%`, radius `50`, spread `-10`, offset `0, 20`; Light: `#592173` `12%`, same geometry |
| Next post card | `24` | `#FFFFFF` `6%` / `62%` | `#FFFFFF` `14%` / `95%`, `1px` inside | `24` | same as Quote |
| Sidebar Cards (Categories, Recent) | `28` | `#FFFFFF` `6%` / `62%` | `#FFFFFF` `14%` / `95%`, `1px` inside | `24` | same as Quote |
| Copy link button | `999` | `#FFFFFF` `6%` / `62%` | `#FFFFFF` `14%` / `95%`, `1px` inside | `20` | none |
| Back button | `999` | none | `#4A3468` / `#D6C3B0`, `1px` inside | none | none |
| Social buttons (X, in, f) | `999` | none | `#4A3468` / `#D6C3B0`, `1px` inside | none | none |
| Category chip (top meta) | `999` | `#FF2E88` / `#E0156F` | none | none | none |
| Category count pill | `999` | `#FFFFFF` `8%` / `#140A24` `6%` | `#2E1D48` / `#EADCCD`, `1px` | none | none |

- CSS approximations: `backdrop-filter: blur(24px)` (or `blur(20px)` on Copy link) with `-webkit-backdrop-filter`; shadow `0 20px 50px -10px rgba(20, 5, 51, 0.18)` Dark / `0 20px 50px -10px rgba(89, 33, 115, 0.12)` Light. Because the section sits on `bg/base` with no decorative image behind it, the glass reads as a slightly lighter card over the page background. **[Derived from Figma values]**
- No grain/noise, no second glow, no inset shadow authored. **[Figma]**
- Stroke is `INSIDE` alignment; with `border: 1px solid`, card content boxes in Figma measure 1px smaller per side than raw width minus padding, hence photo x `21` (desktop) / `17` (mobile). Achieve the same by using `box-sizing: border-box` and letting the border sit on the card. **[Figma / Derived]**

### 5.3 Quote accent border

- `4px` inside stroke, single side: EN **left**, AR **right**. Color `#FF2E88` Dark / `#E0156F` Light. Radius `24` clips the border at the corners. **[Figma]**
- Implementation: `border-inline-start: 4px solid var(--c2-accent-pink)` on the quote card (logical property automatically gives left in LTR, right in RTL). Set padding to `28` desktop / `20` mobile *inside* that border (i.e. CSS `padding: 28px` plus the 4px border gives the observed text inset of `28 + 4 = 32` at the accent side). **[Derived from Figma]**

### 5.4 Cover and thumbnails

- Cover has only the image fill (`FILL`), no darkening scrim. Therefore text over image never occurs and no overlay is required. **[Figma]**
- Next post photo and Recent thumbnails have no overlay, no border, no shadow. Radius `18` on next-post photo, `14` on recent thumbnails. **[Figma]**

---

## 6. Verified local assets

All three images used by `02 Article` **already exist locally** and match the Figma image hashes in the C2 file. No new export or download is required. **[Figma + local hash check]**

| Usage | Node(s) | Figma imageHash | Local file | Local dimensions / size | Local SHA-256 |
| --- | --- | --- | --- | --- | --- |
| Article cover (all 8 variants) | e.g. `4303:124267` | `305f0c7c3d94e20722a922f0b9c67e0b74082510` | `public/images/services/flexibility.png` | `1024 × 1024`, `1,531,074` bytes | `d640976cc0b2888962bf6bc4def13538901354acc5801e58d3c67d60cdd52519` |
| Next post photo (all 8 variants) | e.g. `4303:124287` | `8ca70ee7c17c1753daaab59c67d3bc2f3aa42c9e` | `public/images/services/strength-training.png` | `1024 × 1024`, `1,367,449` bytes | `bbb81095d0773db8644ffa4cac721387b995ec71d1e3769bc3643e74ead4eb1d` |
| Recent row 1 thumbnail | e.g. `4303:124312` | (same as next post) | `public/images/services/strength-training.png` | same as above | same as above |
| Recent row 2 thumbnail | e.g. `4303:124317` | (matches `personal-coaching.png`) | `public/images/services/personal-coaching.png` | `1024 × 1024`, `1,526,894` bytes | `a4b3d0b0ea8ea12d98da14bcdc0143e1a4131a03b928d7e14523f93187252da7` |

- Verified hashes are the local file SHA-256 checksums listed above; Figma `imageHash` values are Figma's own content hashes of the same artwork, matching how existing Services/Service Details/Blog listing handoffs map them.
- **No other images, illustrations, icons, SVGs, or logos are authored inside `02 Article`.** Social glyphs (`X`, `in`, `f`) and arrows (`→`, `←`) are text glyphs, not icon assets. **[Figma]**
- No blog-specific asset folder exists or is needed. Use `next/image` with `src="/images/services/…"` and appropriate `sizes` / intrinsic `1024 × 1024` (see §8/§9). **[Derived]**
- Suggested alt text for the cover: the article title as authored in the shared `01 Hero` / Blog listing copy (EN listing title: `Benefits of Daily Exercise for Mental Health`; take the AR title from the Blog Post hero copy, do not translate or invent it here). Decorative thumbnails inside Next post / Recent rows can be `alt=""` because the adjacent text names the article; the Next-post thumbnail is decorative alongside its title. **[Derived accessibility choice; flag under D5 if images should be content-bearing]**

---

## 7. Interactions, motion, and reduced motion

### 7.1 Interactions — Figma evidence

Only **one** interaction is authored anywhere in `02 Article` (all 8 Hi-Fi and 8 Prototype variants): **[Figma]**

| Trigger node | Reaction | Destination | Transition |
| --- | --- | --- | --- |
| `Back to blog` / `العودة للمدونة` button (e.g. Hi-Fi `4303:124291`, Prototype `4276:17100`) | `ON_CLICK → NAVIGATE` | Matching same-locale, same-viewport, same-theme Blog listing frame (e.g. Hi-Fi EN Desk Dark `4303:123737`; Prototype EN Desk Dark `4276:16436`; full list in §2.7) | `DISSOLVE`, easing `EASE_OUT`, duration `0.35s` |

- **No reactions are authored on:** social buttons (`X`, `in`, `f`), `Copy link` / `نسخ الرابط`, Next post card, category rows, count pills, or recent post rows. No hover, focus, pressed, drag, or keyframe animation appears on any node in the section. **[Figma]**
- No prototype overlay, back action, or scroll behavior is authored inside `02 Article`. **[Figma]**

### 7.2 Interaction behavior — derived / owner decisions

- **Back button:** the Figma destination is the Blog listing page. In the app, the corresponding route is `/blog` (the Footer links `/blog`; the existing dynamic route `src/app/[section]/page.tsx` currently renders `BlogPosts` for section `"blog"`). Use a Next `Link` to `/blog` (not a hardcoded frame ID). Locale and theme are handled by the existing `SitePreferencesProvider`, not route segments. **[Derived integration]**
- **Social buttons, Copy link, Next post, category/recent rows:** no destinations or behaviors are authored. Per `AGENTS.md`, keep unsupported actions unbound (e.g. render as inert `<button type="button">` / non-link containers, or semantic static rows) and report the missing destinations; do not invent social URLs, article slugs, category filter routes, or copy-to-clipboard behavior without approval (see D2/D6). If implemented as controls they must have clear accessible names, keyboard operation and visible focus; if non-functional, prefer non-interactive markup so users are not promised actions that do nothing. **[Owner decision]**
- **Do not** wire Next post to a guessed slug. The Blog listing handoff notes routes/slugs are unavailable; keep it as a card until article routing/content model is approved (D2/D5). **[Derived / blocked]**

### 7.3 Motion — derived implementation decision

Figma authors no motion except the Back-navigation `0.35s ease-out dissolve`; the rest is open. Follow the project convention used by other C2 sections (e.g. `useScrollReveal` + `scroll-reveal.module.css` in `src/components/about/`): **[Derived]**

- One subtle scroll-reveal entrance for the section content: opacity `0 → 1` and translate-y `16–24px → 0`, `400–600ms`, ease-out, staggered lightly between Main children (cover/meta → quote → intro → share → next post → back) and sidebar cards; small distances only. No parallax, scale, blur, or looping motion.
- Do not animate the category count, copy/share, or rows beyond optional hover/active styling if they become interactive. If they remain inert, do not give them hover/focus states that imply interactivity.
- If interactive states are approved later: subtle opacity/background/border-color transitions (`150–200ms`) on buttons/links; use `:focus-visible` outlines (e.g. `2px` accent ring with offset) and meet contrast in both themes. Prefer tokens.
- **Reduced motion:** honor `prefers-reduced-motion: reduce` — skip reveal/hover transitions and show all content fully visible immediately. Clean up observers/listeners on unmount and on motion-preference change (existing `useScrollReveal` already does; reuse it rather than creating a new motion system). No new animation dependencies.
- Next.js App Router note: if navigation uses `Link`, the Figma transition is a cross-fade; Next route transitions are not authored, so default navigation is acceptable unless the owner wants a view transition (do not add dependencies).

### 7.4 Semantics and accessibility (derived)

- Section: `<section aria-labelledby=…>` (or a heading associated with the article); the article body container can be `<article>`. The quote is a `<blockquote>` (with optional `<p>`); intro is a `<p>`.
- Category chip is a static tag, not a link (no reaction authored): render as `<span>`/non-interactive pill. Category and recent rows: if not linked, use list items (`<ul>/<li>`) without link semantics.
- Share group: if social buttons remain unbound, render as a labelled group of inert items or omit interactive roles; when approved as links, use `<a>` with accessible names (`Share on X`, `Share on LinkedIn`, `Share on Facebook`) and `rel="noopener noreferrer"` where applicable. The visible glyph is not enough as an accessible name for screen readers (verbosity/symbols); include an `aria-label` in the active locale.
- `Copy link`: accessible name is the visible label; if clipboard behavior is approved, expose status via `aria-live` (e.g. "Link copied" — copy not authored; needs owner copy).
- Cover image alt: article title; decorative thumbnails `alt=""`. No meaningful info is conveyed only by color (category count has text; quote accent is decorative).
- Heading levels: section headings visually are `CATEGORIES` / `RECENT POSTS` (12px eyebrow style); as real headings use a sensible outline (e.g. `h2` for the section title if present in the article body, `h2`/`h3` for sidebar cards). The article title is in the shared `01 Hero` (`h1`) outside this section; do not add a duplicate `h1` here. If the article body needs an accessible label, use an `aria-label` or visually hidden heading rather than inventing visible copy. **[Derived; coordinate with PageHero handoff]**
- The Figma section contains no interactive "article body" links; do not fabricate missing article content. Contrast: check `#FFFFFF` on `#E0156F` (`≈ 4.4:1`) and `#FF5BA3` / `#C8125F` on both backgrounds; existing tokens are approved, but verify small text in Light mode (accent text `#C8125F` on `#FFF6EE` ≈ 5.2:1; Dark `#FF5BA3` on `#140A24` ≈ 6.5:1) during QA.

---

## 8. Responsive and RTL guidance

### 8.1 Figma viewports vs derived responsive behavior

Figma only authors **two widths**: Desktop at `1440` and Mobile at `390`. All intermediate and wider widths are implementation decisions. No rules are defined by Figma outside those widths. **[Figma fact / Derived rules below]**

| Range | Derived layout recommendation |
| --- | --- |
| `≥ 1280px` (including `1440`, `1920+`) | Center a `max-width: 1280px` inner row with the section's `120px` block / `80px` inline padding (optionally scale inline padding fluidly via `clamp(40px, 5.56vw, 80px)` as in existing `BlogPosts`, but keep the `1280` content cap). Two columns: Main `minmax(0, 1fr)` (at 1280 row = `864`) + Sidebar `360px`, gap `56`. At `1920+`, the row stays capped so the main column doesn't stretch to unreadable line lengths; background `bg/base` fills the viewport. |
| `1024–1279px` (small laptop/tablet landscape) | Keep two columns if space allows: reduce inline padding (`40–64px`), gap (`32–40px`), and Sidebar (`300–320px`), Main takes remaining width. Below the point where Main would be narrower than ~`560px` (roughly `< 1000–1024px`), switch to stacked layout. A simpler safe rule: two columns `≥ 1024px`, stacked `< 1024px`. Label as derived. |
| `768–1023px` (tablet) | Stacked layout: Main then Sidebar, gap `32–40px`, centered container up to ~`720–760px`; keep desktop type sizes down to `≥ 1024px`, then switch to mobile type sizes below `1024px` (or use `clamp()` between 390 and 1440 for quote/intro/title sizes). Cover keeps its aspect ratio (`864:440 ≈ 1.96:1`) and `border-radius: 24px` at tablet (or `28–32px`); mobile uses `350:220 ≈ 1.59:1`, so switch aspect-ratio and radius on the same breakpoint (`~768–1024px`). |
| `320–767px` (mobile, incl. `390`) | Single column stack, section padding `64px 20px`, gap `28px` between root sections, `32px` between Main and Sidebar; Main internal gap `22px`. Sidebar below Main. Cover `aspect-ratio: 350 / 220`, radius `24px`. Type sizes: mobile column of §4.1. |

- **Do not hard-code section/column heights.** Figma heights are `HUG` results from the authored copy; allow all cards, quote, paragraphs and rows to grow with translated/wrapped text and at narrower widths (e.g. 320px). In particular Next post card, Quote card and Recent/Categories cards are `HUG` height in Figma. **[Derived]**
- **Narrow-width pressure points (320–360px, derived):**
  - Meta row at 390 is `312` wide in a `350` container; at 320 content is `280`. Add `flex-wrap: wrap; row-gap: 8px` (or allow the date to wrap under the chip) and keep chip/date heights `min-height` rather than fixed. Chip should not shrink its text.
  - Share row: at 320, EN group `166` + Copy `105` + gap `10` = `281 > 280`. Allow `flex-wrap: wrap; row-gap: 12px` or let the row wrap Copy onto a second line; AR `154 + 112 + 10 = 276` fits, but keep wrap as a safety.
  - Next post card: allow title to wrap to 3 lines; don't clamp/fix card height; photo stays `70 × 70` on mobile (or `60 × 60` only if owner approves — Figma mobile is `70 × 70`, keep it at 320 to preserve design).
  - Quote/intro: line lengths simply grow taller; `padding 20` mobile; keep the `4px` accent border.
  - Sidebar rows: labels `Fitness`, `Nutrition`, `Mental health` and Arabic labels fit `280`; use `min-width: 0` on text and let long titles wrap (Recent title width `228` at 390 → at 320, `280 − 60 − 12 = 208` fluid). No truncation authored; prefer wrapping (`overflow-wrap: anywhere` only as last resort).
- **Fluid type option (derived):** if interpolating, clamp between mobile and desktop values by viewport (`clamp(mobile, calc(...vw...), desktop)`) for quote (`17 → 20` EN, `16 → 19` AR), intro (`15 → 17`), next title (`15 → 18`); keep button/meta/chip sizes fixed per breakpoint (chip `13 → 14`). Verify wrapping at 320/768/1024/1280/1440/1920 in both locales and themes.
- **Images:** `next/image` with `fill` inside the sized cover container (`sizes="(min-width: 1024px) 864px, (min-width: 768px) 720px, calc(100vw - 40px)"`), `object-fit: cover`, priority for the cover (above/top of the page content; it's near the fold after Hero), thumbnails `width={90|70|60}` or `fill` in fixed square boxes with `sizes` matching their display sizes. Existing PNGs are 1024×1024 and are cropped by `object-fit: cover` for the wide cover rect — matches Figma `FILL`. **[Derived]**

### 8.2 RTL requirements

- **Use one logical DOM order** and set `dir="rtl"` / `lang="ar"` from the existing locale (`useSitePreferences` in client components or `[locale]` logic in server wrappers). Do **not** author separate AR structural DOM/order. Under RTL, flex/grid mirror automatically:
  - Layout row → Sidebar left, Main right (matches AR Desktop).
  - Stacked mobile → Main top, Sidebar bottom (matches AR Mobile).
  - Meta row (logical chip → date) → date left, chip right (matches AR).
  - Share row (logical group → Copy) → Copy left, group right; group (logical label → X → in → f) → visual `f`, `in`, `X`, `شارك` from left to right (matches AR).
  - Next post (logical photo → text) → text left, photo right (matches AR).
  - Sidebar category row (logical label → count) → count left, label right (matches AR).
  - Recent row (logical thumbnail → text) → text left, thumbnail right (matches AR).
  - Back button aligned to main start (`margin-inline-start: 0` / `justify-content: flex-start`) sits at right in AR (matches AR x `709`/`207`). **[Figma / Derived logical CSS]**
- **Text alignment:** set `text-align: start` globally on the section and text blocks (EN left, AR right) and do not hard-code `left`/`right` in CSS. Use `margin-inline`, `padding-inline`, `inset-inline`, `border-inline-start` etc. Only the quote accent border needs logical `border-inline-start: 4px solid var(--c2-accent-pink)`, which renders left in EN and right in AR exactly as Figma. **[Derived]**
- **Arabic typography:** AR uses Changa/Tajawal in Figma; after D1, Rubik Arabic (`rubik-arabic.woff2`) covers the glyphs. Preserve Arabic line heights (`170%` quote, `175%` intro) so diacritics (`يُنظر`, `غالبًا`, `يحسّن`) are not clipped; never apply negative letter-spacing or uppercase to Arabic; sidebar heading tracking is `0` in AR (`12%` only in EN). Do not force `dir="ltr"` on mixed AR strings; keep AR date `07 ديسمبر 2026 · دقيقة قراءة` in RTL flow so the number/day/month order matches Figma, and do not add a numeral `1` to the read time. Wrap pure-Latin social glyphs individually in `<span dir="ltr">X</span>` etc. if bidi reordering occurs (they render as Latin glyphs in AR). **[Figma + Derived]**
- **Arrows:** EN next label uses `→` (`U+2192`), AR uses `←` (`U+2190`), both authored as literal text. Keep the exact character per locale; do not auto-flip characters with CSS transforms (they are already locale-specific). Note the local Rubik Latin `unicode-range` does not include `U+2190`/`U+2192`, so arrows fall back to the next font (`Arial`/system); if that visual mismatch matters, wrap the arrow in a span with an explicit fallback or use an `aria-hidden` inline arrow glyph — flag as cosmetic (do not introduce an icon library). **[Derived]**
- **Dates and numbers:** Western digits `07`, `04`, `01`, `2026`, counts `1` are authored in both locales. Do not localise to Arabic-Indic digits unless owner asks (Figma uses Western). Keep `·` middle dot separators with spaces. **[Figma]**
- **Motion in RTL:** reveals use vertical translate (`translateY`) only, not horizontal; avoid direction-sensitive transforms. **[Derived]**

### 8.3 Width/state QA matrix (derived)

Test at minimum: widths `320, 360, 390, 430, 768, 1024, 1280, 1440, 1920`; locales `EN, AR`; themes `Light, Dark`; reduced motion on/off; keyboard-only focus visibility; blog post route direct load and Back navigation to `/blog`.

---

## 9. Dependencies and integration notes

- **Shared root shell:** `src/app/layout.tsx` already mounts `SitePreferencesProvider → Navbar → page content → GlobalCTA → Footer`. Do not duplicate/move Navbar, GlobalCTA, Footer, or providers inside this section. Use the locale/theme from existing provider/hooks. **[Application context]**
- **`01 Hero`:** the shared `PageHero` (`src/components/shared/page-hero.tsx`) is the required Hero for non-Home pages and already exposes `compactTitle` ("Compact typography for the two-line Blog Post title"). The Blog Post page should render `PageHero` above `02 Article` (out of scope here; coordinate with the Blog Post Hero research/owner). The article title/breadcrumb/hero copy is **not** authored in `02 Article` and must not be duplicated inside it. **[Application context / Derived]**
- **Blog listing (`02 Posts`) integration:** the Back button targets the Blog listing (Figma destination frames listed in §2.7); in the app this should resolve to `/blog`. Existing Footer link `/blog` and the current `src/app/[section]/page.tsx` includes `"blog"` and renders `BlogPosts` (`src/components/blog/BlogPosts.tsx`, pre-existing untracked implementation with `blog-posts.module.css`). Do not modify that work; note it exists and shares the article/card data visually. **[Application context]**
- **Article detail route does not exist yet:** `src/app/` currently has `page.tsx` (Home), `home/page.tsx`, `services/[service]/page.tsx` (pattern for dynamic detail routes with `generateStaticParams` + `notFound()`), `[section]/page.tsx` (static section list including `"blog"`), and `not-found.tsx`. There is no `blog/[slug]` route or article data module, and no authored slug. **Do not invent routes/slugs** (D2/D5). When approved, the `services/[service]` pattern is the closest C2 precedent. **[Application context / Owner decision]**
- **Data:** the section currently has one authored article with fixed copy and static related content (next post + two recent posts + category counts all `1`). Keep copy in locale-keyed content objects or typed data aligned with the existing listing (`src/components/blog/BlogPosts.tsx` uses an inline `posts` array with `en`/`ar` fields). Do not scrape Figma at runtime. Prefer a typed article model only if D5 approves; otherwise implement the single article statically (content duplicated between locales is fine and matches existing C2 pattern). **[Derived]**
- **Motion utility:** reuse `useScrollReveal` (`src/components/about/use-scroll-reveal.ts`) + `scroll-reveal.module.css` conventions (as `BlogPosts.tsx` does) rather than creating a new reveal hook. If the section is a server component, only the reveal wrapper needs to be client; keep the content server-rendered where possible. Ensure IntersectionObserver fallback leaves content visible with JS disabled (existing hook leaves content visible if observer is unavailable / motion reduced). **[Application context / Derived]**
- **Tokens/fonts:** consume `--c2-*` semantic tokens from `src/app/globals.css`; use `--c2-font-rubik` (variable `300–900`) and locale display tokens only if D1 approves display accents. No new fonts, packages, or lockfile changes. Local font files in `public/fonts/`. **[Application context]**
- **Sibling research handoffs:** `research/blog/posts.md` (listing page, image/asset mappings and card vocabulary), `research/timetable/timetable.md`, `research/services/service-details.md`, etc. follow the same conventions. Images referenced in §6 are already verified in `public/images/services/` and used by Services/Service Details/listing work. **[Repo context]**
- **Glass blur cost:** four glass surfaces with `backdrop-filter: blur(24px)` (Quote, Next post, Categories, Recent) plus Copy link (`20px`); acceptable. Provide solid-ish fallback color where `backdrop-filter` unsupported (`@supports not (backdrop-filter: blur(1px))` can raise fill opacity) — derived, optional. Keep the section background plain `bg/base` (Figma has no decorative background in this section; any page-level background belongs to the shared shell/Hero, not this section). **[Derived]**
- **Uncommitted workspace:** this task only adds `research/blog/article.md`. Existing modified/untracked files (including `BlogPosts.tsx` / `blog-posts.module.css`, shared components, assets, other research docs) belong to prior approved work; do not overwrite or revert them. **[Process]**

---

## 10. Owner decisions required

Each decision lists options and a recommendation. These are blockers or confirmations for implementation; none were resolved by Figma evidence alone. **[Owner decision]**

### D1 — Typography conflict (blocking)

**Issue:** Figma authors Montserrat (Bold/SemiBold), Poppins (Regular/Medium/SemiBold), Changa Bold and Tajawal (Regular/Medium/Bold). Approved C2 fonts per `DESIGN_SYSTEM.md` are **Rubik** (variable `300–900`, Latin + Arabic), **Caveat Brush** (English display accent) and **Marhey** (Arabic display accent); only Rubik/Caveat Brush/Marhey local files exist in `public/fonts/`.

**Options:**
1. **Use approved local stack (recommended):** map all `02 Article` text to Rubik:
   - Montserrat Bold / Changa Bold → Rubik `700` (quote, next-post title, recent titles).
   - Montserrat SemiBold / Poppins SemiBold / Tajawal Bold → Rubik `600` (eyebrows/sidebar headings, share label, Copy link, Back button, next label: `600`–`700`; keep 600 for 12px labels unless weight looks too light).
   - Poppins Medium / Tajawal Medium → Rubik `500` (category chip, date, sidebar row labels, counts).
   - Poppins Regular / Tajawal Regular → Rubik `400` (intro, recent dates).
   - Keep sizes, line heights, tracking (`12%` EN headings, `0` AR headings), and colors from §4.1 exactly. Keep AR line heights (`170%`/`175%`) to protect diacritics. Caveat Brush / Marhey are not used in this Figma section; do not introduce them unless a display accent is wanted.
   - Expected effect: Rubik is slightly wider/taller than Poppins/Tajawal at same size; quote/intro/next-title wrap points and `HUG` heights will differ from Figma by a line in some viewports — verify at 1440, 1024, 390, 320 in EN/AR and allow cards to grow.
2. Use Figma fonts (Montserrat/Poppins/Changa/Tajawal): **not recommended** — requires new font files/family declarations, violates approved C2 typography convention, and diverges from existing implemented sections.

**Recommendation:** Option 1 (Rubik mapping), with desktop/mobile sizes per §4.1 and a visual wrap review in both locales/themes. This is the only option that stays within `DESIGN_SYSTEM.md`.

### D2 — Destinations and unbound controls (blocking for routing/link wiring)

**Issue:** The only authored reaction is Back to blog → matching Blog listing frame. Social buttons (`X`, `in`, `f`), `Copy link`, Next post card, category rows and recent-post rows have **no** authored destinations/reactions/routes. There is no `blog/[slug]` route, no article slug, and no category-filter route in the repo. Slugs/URLs must not be invented.

**Options:**
1. **Render only the authored link; keep everything else non-interactive (recommended for initial implementation):** Back button links to `/blog`; social glyphs render as static pills or inert `<span>`s; Copy link renders as a static pill (or omitted until approved); Next post card renders as a non-link `<article>` card; category/recent rows render as static rows (no `<Link>`). No dead links or fake buttons.
2. Make non-back elements interactive with owner-supplied real URLs/slugs/behaviors (e.g. approved social share URLs, article slug for “Home Workout Routine for Beginners (No Equipment)”, category query routes `/blog?category=…`). Requires owner content/routing decisions and may also need article pages for the linked posts.
3. Minimal partial wiring: e.g. only Back button + Next post as link if owner supplies/approves the next-post slug; others unbound. Must be explicitly approved.

**Recommendation:** Option 1 until owner supplies destinations. Record each unbound control in the implementation report; ensure inert items are not focusable and don't look clickable on hover. If social/copy are later approved, see D6.

**Note on Back:** `/blog` exists as a Footer link and section route (`BlogPosts` in `src/app/[section]/page.tsx`), so linking `href="/blog"` with locale/theme preserved by the provider is the natural in-app destination; confirm the listing page is the approved Back target (Figma destination is the Blog listing). If the listing route changes, update accordingly.

### D3 — Hover / focus / pressed states and motion (confirmation)

**Issue:** Figma authors no hover/focus/pressed states and no keyframes/animations inside `02 Article`; only the Back `DISSOLVE · EASE_OUT · 0.35s` prototype transition exists. Project rule requires intentional, section-appropriate motion and accessible focus.

**Options:**
1. **Derived minimal motion/states (recommended):** subtle scroll-reveal entrance for main children/sidebar cards (opacity + small translateY, ~0.5s ease-out, staggered, reduced-motion off), reusing `useScrollReveal`; interactive controls (currently only Back, plus any later-approved links/buttons) get subtle `150–200ms` hover/active/focus-visible styles using tokens. Inert elements get no hover affordance.
2. Static section with no reveal; only global focus-visible outline on the Back link.
3. Larger choreography (please specify; not recommended without a motion reference).

**Recommendation:** Option 1. Do not add dependencies (no GSAP/Framer Motion). Respect `prefers-reduced-motion`; content must be visible without JS/IntersectionObserver. Back link uses Next `Link`; if a view transition is desired, specify separately (do not add dependency).

### D4 — AR mirrored layout and quote accent border (confirmation)

**Issue:** AR variants are independently designed: sidebar on the **left** and main on the **right** on desktop; main on top and sidebar below on mobile; quote accent `4px` border on the **right** (not left); text right-aligned; meta/show/share/next/sidebar row contents mirrored visually as detailed in §8.2.

**Options:**
1. **Follow AR Figma exactly via logical CSS/RTL (recommended):** one logical DOM order (Main → Sidebar; chip → date; group → Copy; photo → text; label → count; thumbnail → text) with `dir="rtl"` and logical properties; `border-inline-start` yields the right-side accent in AR and left-side in EN. Displays match AR Figma desktop/mobile.
2. Keep the accent border on the left in AR (or force LTR component order): would contradict AR Figma — not recommended.
3. Custom AR-only structural overrides: unnecessary if Option 1 is followed; avoid duplicating markup.

**Recommendation:** Option 1; verify AR Desktop (sidebar left/main right), AR Mobile (main top/sidebar below), right-border quote, and mirrored row orders in browser. Confirm this is the approved interpretation of “AR is independently designed, not mirrored” (the content/typography is authored independently; the structural mirror above is what AR Figma actually shows).

### D5 — Static content vs data model, counts, and related items (blocking for data architecture)

**Issue:** Only one article page is authored: **“Benefits of Daily Exercise for Mental Health”** (category `MENTAL HEALTH` / `الصحة النفسية`, date `07 Dec 2026`, `1 min read`). Its “Next post” card is **“Home Workout Routine for Beginners (No Equipment)”** (Fitness, `04 Dec 2026`) and sidebar Recent posts are that Fitness article plus **“Nutrition for Fitness: What to Eat for Better Performance”** (Nutrition, `01 Dec 2026`). All three category counts are `1` (even though Mental health/Fitness/Nutrition each appear in listings). There are no empty/loading/error states, pagination, author, tags, article body beyond quote + one intro paragraph, or per-slug data authored. There is no article detail route/slug.

**Options:**
1. **Implement one static, locale-keyed article page (recommended):** all copy and related items exactly as Figma for the authored article; no dynamic fetching, no loading/error states, no invented slugs; counts hard-coded `1` per Figma. Route wiring (if any) defined in D2; if only the one article exists, Back is the only navigation.
2. Build a dynamic article content model / routes for the three listed posts and category counts; requires owner-supplied slugs, full article copy/body (currently missing), counts, and real category destinations. Do not fabricate missing article bodies.
3. Implement the section as a reusable presentational component with article data passed from a minimal static data file (same visible result as Option 1, easier future reuse). Compatible with D1–D4; recommended if owner expects a detail route later.

**Recommendation:** Option 1 now (or Option 3 if a `blog/[slug]` route is approved this cycle); do not invent article bodies, slugs, dynamic category counts, or author info. Confirm whether the single article is the only Blog Post page in scope for now and whether the `1` counts/related items are final for the authored design.

### D6 — Copy link and social share behavior (confirmation / owner copy)

**Issue:** `Copy link` is styled as a button but has **no** Figma reaction. Social pills show only glyphs `X`, `in`, `f` with no URLs, no tooltips, no success/error states, and no post-copy label. If implemented functionally, we need destinations, accessible names, and possibly localized status copy (not authored in Figma).

**Options:**
1. **Keep unbound/static** until approved (recommended with D2 Option 1): render as presentational pills matching Figma; no click handlers.
2. Implement real behavior: Copy link uses `navigator.clipboard.writeText(window.location.href)` with fallback and a localized `aria-live` confirmation (copy needs owner approval; no Figma copy authored — e.g. `Link copied` / `تم نسخ الرابط` would be an implementation-added string); social pills link to approved share URLs (e.g. X/LinkedIn/Facebook share endpoints using current URL) with accessible names (`Share on X`, etc.). Requires approval of added copy/endpoints and handling when clipboard is unavailable.
3. Omit Copy link/social row until behavior is approved (changes visual parity from Figma; not recommended if visual parity is required).

**Recommendation:** Option 1 now; approve Option 2 with explicit copy/destinations if functional sharing is desired. Do not invent share URLs or status copy silently.

---

## 11. Acceptance criteria

**Content and structure [Figma parity]**
- [ ] Section renders exactly the authored hierarchy: Cover → Meta (category chip + date/read time) → Quote card → intro paragraph → Share row (label + X/in/f + Copy link) → Next post card (photo + label + title) → Back to blog button; Sidebar = Categories card (heading + 3 rows with count `1`) then Recent posts card (heading + 2 rows with 60×60 thumbnails, title, date).
- [ ] EN copy matches §4.2 character-for-character (including curly quotes `“ ” ’`, middle dot `·`, `NEXT POST  →` double space and arrow, title punctuation).
- [ ] AR copy matches §4.3 character-for-character (guillemets `« »`, Arabic comma `،`, diacritics `يُنظر`, `غالبًا`, `يحسّن`, date `07 ديسمبر 2026 · دقيقة قراءة` without added `1`, labels/titles/dates exactly as listed).
- [ ] No invented article body sections, headings, authors, breadcrumbs, CTAs, logos, or icons inside `02 Article`; article title/breadcrumb remain outside in the shared `01 Hero`.
- [ ] Dark/Light copy identical; Desktop/Mobile copy identical per locale.

**Layout and visual [Figma parity]**
- [ ] Desktop ≥ 1280: inner content max `1280px`; two-column row with `56px` gap; Main flexible (864 at 1440) and Sidebar `360px`; EN Sidebar right of Main; AR Sidebar left of Main.
- [ ] Mobile 390: single column `350px` content (`20px` inline padding), Main above Sidebar, `32px` gap, `22px` Main internal gap; Cover `350×220` radius `24`; cards radius `24`/`28` as specified.
- [ ] Cover fills its box (`object-fit: cover`) with radius `36px` desktop / `24px` mobile and no overlay.
- [ ] Quote card uses glass fill (`6%` white Dark / `62%` Light), blur `24px`, shadow per §5.2, radius `24`, padding `28`/`20`, and `4px` inside accent border `#FF2E88`/`#E0156F` on the left in EN and right in AR.
- [ ] Next post card, sidebar cards, Copy link button use exact glass/blur/shadow/stroke values from §5.2; social/Back buttons use `1px` `border/strong` outline with no fill; category chip uses `#FF2E88`/`#E0156F` fill with white text; count pills use the tinted fill/stroke from §5.2.
- [ ] Exact assets: `flexibility.png` cover; `strength-training.png` next post + recent row 1; `personal-coaching.png` recent row 2; no remote/hotlinked/temporary Figma URLs, no broken requests.
- [ ] All text colors match §4.1/§5.1 in both themes; Dark is default look on dark page base and Light on light page base; theme switches without layout shift.
- [ ] Typography follows the approved decision D1: Rubik weights/sizes/line-heights/alignment per §4.1/§8.2 (or approved alternative), tracking `12%` only on EN sidebar headings, `0` on AR headings; no Arabic letter-spacing.

**Responsive / RTL**
- [ ] Verified at 320, 360, 390, 430, 768, 1024, 1280, 1440, 1920: no horizontal overflow, no clipped/overlapped text, no unreachable controls; cards HUG their content and grow when text wraps.
- [ ] At 320: Meta and Share rows wrap gracefully; Next post title wraps without clipping; Recent titles wrap without truncation; Back button remains reachable.
- [ ] AR uses `dir="rtl"` + logical properties; layout mirrors as in AR Figma (Sidebar left/Main right desktop; Main top/Sidebar below mobile; quote border right; meta/share/next/sidebar rows mirrored); Arabic wraps/line-heights without clipping diacritics; dates/numerals render in intended order.
- [ ] EN and AR, Light and Dark each verified independently (not inferred from one another).

**Interaction / motion / accessibility**
- [ ] Back button navigates to the Blog listing (`/blog` per D2), preserves locale/theme via existing provider, and is keyboard-operable with visible `:focus-visible` ring in both themes.
- [ ] Unbound elements (social, Copy link, Next post, category/recent rows) behave per D2/D6 with no dead links/fake focus targets; if wired, all links have correct destinations and accessible names.
- [ ] Scroll reveal (if implemented per D3) is subtle, runs once, respects `prefers-reduced-motion`, leaves content fully visible with JS disabled/observer unavailable, and cleans up observers/listeners.
- [ ] Semantics: sensible landmark/heading outline (no duplicate `h1`), quote marked up as `<blockquote>`, lists as lists, cover has meaningful alt (article title) and decorative thumbnails `alt=""`; accessible names for all interactive elements.
- [ ] Contrast checked in both themes (chip white on `#E0156F`, muted dates, accent labels, button labels); focus ring visible on dark and light backgrounds.

**Quality gates**
- [ ] `npm run lint`, `npm run typecheck`, `npm run build` pass after implementation (not run for this research-only task).
- [ ] Browser inspection in EN/AR × Light/Dark × desktop/mobile widths, including Back navigation, theme toggle, locale toggle, reduced-motion mode, keyboard tab order.
- [ ] `git status` / diff reviewed: only approved implementation scope touched; existing uncommitted work preserved; no Figma edits, new dependencies, new fonts, lockfile changes, or invented routes/copy.

---

## Evidence coverage summary

| Evidence | Coverage |
| --- | --- |
| Hi-Fi variants read (structure, geometry, copy, styles, paints, effects, assets) | 8 / 8 (EN/AR × Desktop/Mobile × Dark/Light) |
| Prototype variants compared + reactions | 8 / 8 (structurally identical to Hi-Fi + Back navigate/dissolve) |
| Text layers compared across variants | 24 per variant; identical EN/AR copy across Desktop/Mobile/Dark/Light; AR layer traversal order differs (RTL child order) but logical copy matches |
| Dark vs Light diff | Only 49 color/effect/reaction-target differences per paired variant (fills, strokes, shadow color, destination frame IDs); geometry, fonts, spacing, copy identical; no size changes |
| Assets | 3 local PNGs SHA-256 verified, matching Figma image hashes; no exports performed |
| Screenshots | Blocked (`Looks like you don't have edit access to this file.`); structural read-only extraction used instead |

