# Blog — `02 Posts` — C2 research handoff

**Status:** Research complete; ready for implementation after the owner decisions below.
**Target confirmed:** the Blog **listing** page section `02 Posts` (Figma page frames named `Blog`), not the separate `Blog Post` article page frames (`Desktop/Mobile · EN/AR · Dark/Light · Blog Post`).
**Scope:** Blog page section `02 Posts` only, across EN/AR, Desktop/Mobile, Dark/Light.
**Does not include:** shared `01 Hero` (`PageHero`), `00 Header`, `CTA`, `08 Footer`, the separate `Blog Post` article page sections, application source edits, or Figma edits. Those are referenced only as integration context.

---

## Figma source of truth

- File: `ey0NSc6JhioBxCabm4aXux` — ANAN Gym Concepts — After changes
- Pages: C2 Hi-Fi EN `2098:4045`, C2 Hi-Fi AR `2098:9874`, C2 Prototype `2042:23483`, C2 Assets `2:24`
- Section name in Figma: `02 Posts`
- Hi-Fi frames inspected: `Desktop · EN · Dark · Blog` `4303:123737`, `Desktop · EN · Light · Blog` `4303:123865`, `Mobile · EN · Dark · Blog` `4303:123993`, `Mobile · EN · Light · Blog` `4303:124110`, `Desktop · AR · Dark · Blog` `4303:138478`, `Desktop · AR · Light · Blog` `4303:138606`, `Mobile · AR · Dark · Blog` `4303:138734`, `Mobile · AR · Light · Blog` `4303:138851`

## Method / evidence limits

- All geometry, copy, typography, fills, strokes, effects, image hashes, reactions, and prototype transitions below were read read-only from C2 Figma via Figma MCP / Plugin API. No Figma nodes were edited.
- `get_screenshot` and `download_assets` remain blocked by Figma with `Looks like you don't have edit access to this file.` Full-frame screenshots were therefore unavailable; the complete layer trees were read instead.
- **No image exports are needed for this task.** The three cover image hashes match existing verified local assets (section 6). No new assets were exported.
- Figma defines only **390px Mobile** and **1440px Desktop**. Intermediate/tablet and 1920px+ behavior below is explicitly **Derived (implementation choice)**.
- Typography values are **Figma evidence**, not the approved project font set. See D1.
- Figma authors no section animations/keyframes and no hover/focus/pressed variants. The only authored interaction is click navigation with a prototype `DISSOLVE / EASE_OUT / 0.35s` transition. See section 7 and D3.
- No `Post card` component or blog-specific component was found on the Assets page `2:24`; the section uses plain frames.

---

## 1. TL;DR for the implementer

1. `02 Posts` sits below `01 Hero` and above `CTA` on the Blog listing page. It has a header block and a post-card collection:
   - **Header:** an eyebrow (`FROM THE BLOG` / `من المدونة`) with an 8px pink dot, then a two-line display title `Stories to keep\nyou moving.` / `قصص تبقيك\nفي حركة.` where the second line is pink accent.
   - **Posts:** exactly **3 post cards**. Desktop = 3-column horizontal row (cards top-aligned, heights hug content); Mobile = single-column stack.
2. **Card anatomy:** glass card (`radius 32` desktop / `28` mobile, `backdrop-blur 24`, drop shadow) → image cover (`379.33×240` desktop / `320×190` mobile, `radius 24` / `20`, image `scaleMode: FILL`) with a category tag pill at `12,12` → body containing date, 20/18px title (AR 19/17px), description, and pink `Read more  →` / `اقرأ المزيد ←` link. There is **no author, read time, excerpt label, arrow icon file, filter, pagination, or load-more**.
3. **Interactions:** every card surface and its `Read more` text have `ON_CLICK → NAVIGATE` with `DISSOLVE / EASE_OUT / 0.35s`. In each of the 8 variants, **all 3 cards navigate to that variant's single `Blog Post` frame** (no per-article frames/routes exist). Category tags are static labels, not filters.
4. **Assets:** the three covers reuse existing verified local files under `public/images/services/`: `flexibility.png` (Mental Health), `strength-training.png` (Fitness), `personal-coaching.png` (Nutrition). Exact hash mapping is in section 6. No new image exports.
5. **Themes:** all geometry/copy is identical between Dark and Light. Dark uses white glass `6%` fill / `14%` stroke, `#140533` 18% shadow, `#1E1033` tag pill, `#FFF6EE` primary text, `#FF2E88` pink; Light uses white glass `62%` fill / `95%` stroke, `#592173` 12% shadow, `#140A24` tag pill, `#140A24` primary text, `#E0156F` pink.
6. **AR** is its own RTL layout: right-aligned header and card text, pink eyebrow dot on the right (inline-start), cards mirrored in visual order (Mental Health at inline-start/right on desktop; same top-to-bottom order on mobile), left-pointing arrow `←` in the link, Arabic dates with Western digits. Note the AR cover tag remains at physical top-left (`x=12`) in Figma — see D4.
7. **Typography:** Figma uses Montserrat + Poppins (EN) and Changa + Tajawal (AR). The repo has only Rubik, Caveat Brush, and Marhey. Do not add fonts or remote loads without approval. See D1.
8. **Routes:** `/blog` is the Footer "Our Blog" link, but no `/blog` route or blog components exist yet in the app; the `[section]` route whitelist does not include `blog`. Do not invent destinations/slugs; see D2.

---

## 2. Scope and node IDs

### 2.1 Section roots, placement, and prototype frames

All page positions are relative to the Blog Hi-Fi frame. Root sizes are Figma exact at 1440 and 390.

| Variant | Hi-Fi page frame | Page bg | `02 Posts` root | Page y | Root size | Prototype frame / `02 Posts` root |
| --- | --- | --- | --- | --- | --- | --- |
| EN Desktop Dark | `4303:123737` | `#140a24` | `4303:123772` | `475.45` | `1440 × 891` | `4276:16436` / `4276:16471` |
| EN Desktop Light | `4303:123865` | `#fff6ee` | `4303:123900` | `475.45` | `1440 × 891` | `4276:16563` / `4276:16598` |
| EN Mobile Dark | `4303:123993` | `#140a24` | `4303:124016` | `311.56` | `390 × 1472` | `4276:16710` / `4276:16755` |
| EN Mobile Light | `4303:124110` | `#fff6ee` | `4303:124133` | `311.56` | `390 × 1472` | `4276:16868` / `4276:16891` |
| AR Desktop Dark | `4303:138478` | `#140a24` | `4303:138513` | `497.45` | `1440 × 864` | `4276:19682` / `4276:19717` |
| AR Desktop Light | `4303:138606` | `#fff6ee` | `4303:138641` | `497.45` | `1440 × 864` | `4276:19829` / `4276:19864` |
| AR Mobile Dark | `4303:138734` | `#140a24` | `4303:138757` | `323.56` | `390 × 1404` | `4276:19976` / `4276:20021` |
| AR Mobile Light | `4303:138851` | `#fff6ee` | `4303:138874` | `323.56` | `390 × 1404` | `4276:20144` / `4276:20167` |

- Placement in every Blog frame: `00 Header → 01 Hero → 02 Posts → CTA → 08 Footer`. Only `02 Posts` is in scope.
- Every section root is transparent, `VERTICAL` auto-layout, `overflow: hidden`:
  - Desktop: padding `120, 80, 120, 80`, gap `56`, cross-axis `MIN` (EN, start/left) / `MAX` (AR, end/right).
  - Mobile: padding `64, 20, 64, 20`, gap `28`, cross-axis `MIN` (EN) / `MAX` (AR).
- Height differences: EN desktop `891` / AR desktop `864`; EN mobile `1472` / AR mobile `1404` — driven by Arabic font metrics and shorter card text; do not force AR heights to match EN.
- Hi-Fi section root sizes recompute from content: `120 + header + 56 + posts + 120` desktop; `64 + header + 28 + posts + 64` mobile.

### 2.2 Layer node IDs — representative EN Desktop Dark (`4303:123772`)

- `4303:123773` **header wrapper** (`x80, y120, 1280 × 126`) — `HORIZONTAL | SPACE_BETWEEN | MAX | gap 24`; contains one fill-width block.
  - `4303:123774` **header block** (`1280 × 126`) — `VERTICAL | MIN | MIN | gap 14`.
    - `4303:123775` **Eyebrow** (`0, 0, 154 × 18`) — `HORIZONTAL | MIN | CENTER | gap 10`:
      - `4303:123776` Ellipse (`8 × 8`, `#ff2e88`)
      - `4303:123777` text `FROM THE BLOG`
    - `4303:123778` **Title** (`0, 32, 1280 × 94`) — text `Stories to keep\nyou moving.`
- `4303:123779` **Posts** (`x80, y302, 1280 × 469`) — `HORIZONTAL | MIN | MIN | gap 20`, `NO_WRAP`.
  - `4303:123780` **Post card 1** (`x0, 413.33 × 469`, Mental Health) — click target `4303:124227`
    - `4303:123781` Cover (`17, 17, 379.33 × 240`) → `4303:123782` Tag (`12, 12, 121 × 25`) → `4303:123783` label `MENTAL HEALTH`
    - `4303:123784` body (`17, 271, 379.33 × 181`): `4303:123785` date, `4303:123786` title, `4303:123787` description, `4303:123788` `Read more  →`
  - `4303:123789` **Post card 2** (`x433.33, 413.33 × 447`, Fitness) — click target `4303:124227`
    - `4303:123790` Cover → `4303:123791` Tag (`72 × 25`) → `4303:123792` `FITNESS`
    - `4303:123793` body (`17, 271, 379.33 × 159`): `4303:123794` date, `4303:123795` title, `4303:123796` description, `4303:123797` link
  - `4303:123798` **Post card 3** (`x866.67, 413.33 × 447`, Nutrition) — click target `4303:124227`
    - `4303:123799` Cover → `4303:123800` Tag (`88 × 25`) → `4303:123801` `NUTRITION`
    - `4303:123802` body (`height 159`): `4303:123803` date, `4303:123804` title, `4303:123805` description, `4303:123806` link

### 2.3 Layer node IDs — representative EN Mobile Dark (`4303:124016`)

- `4303:124017` **header wrapper** (`20, 64, 350 × 93`) — `HORIZONTAL | SPACE_BETWEEN | MAX | gap 24`.
  - `4303:124018` **header block** (`350 × 93`) — `VERTICAL | MIN | MIN | gap 14`.
    - `4303:124019` **Eyebrow** (`144 × 17`): `4303:124020` Ellipse (`8 × 8`, y4.5), `4303:124021` `FROM THE BLOG`
    - `4303:124022` **Title** (`0, 31, 350 × 62`) — `Stories to keep\nyou moving.`
- `4303:124023` **Posts** (`20, 185, 350 × 1223`) — `VERTICAL | MIN | MIN | gap 20`.
  - `4303:124024` **Post card 1** (`350 × 409`, Mental Health) — click target `4303:124529`
    - `4303:124025` Cover (`15, 15, 320 × 190`) → `4303:124026` Tag (`12, 12, 121 × 25`) → `4303:124027` `MENTAL HEALTH`
    - `4303:124028` body (`15, 219, 320 × 175`): `4303:124029` date, `4303:124030` title, `4303:124031` desc, `4303:124032` link
  - `4303:124033` **Post card 2** (`y429, 350 × 387`, Fitness) — cover `4303:124034`, tag `4303:124035`/`4303:124036`, body `4303:124037` (`date 124038`, `title 124039`, `desc 124040`, `link 124041`)
  - `4303:124042` **Post card 3** (`y836, 350 × 387`, Nutrition) — cover `4303:124043`, tag `4303:124044`/`4303:124045`, body `4303:124046` (`date 124047`, `title 124048`, `desc 124049`, `link 124050`)

### 2.4 Layer node IDs — representative AR Desktop Dark (`4303:138513`)

- `4303:138514` **header wrapper** (`80, 120, 1280 × 142`) — `HORIZONTAL | SPACE_BETWEEN | MAX | gap 24`.
  - `4303:138515` **header block** (`1280 × 142`) — `VERTICAL | MIN | MAX | gap 14`.
    - `4303:138516` **Eyebrow** (`x1199, 81 × 20`): `4303:138517` text `من المدونة` (Tajawal Bold 13), `4303:138518` Ellipse (`x73, y6, 8 × 8`, `#ff2e88`) — visually the dot is on the right of the label.
    - `4303:138519` **Title** (`0, 34, 1280 × 108`, RIGHT-aligned) — `قصص تبقيك\nفي حركة.`
- `4303:138520` **Posts** (`80, 318, 1280 × 426`) — `HORIZONTAL | MIN | MIN | gap 20`.
  - Visual x order in Figma is RTL-mirrored: `x0` Nutrition → `x433.33` Fitness → `x866.67` Mental Health.
  - `4303:138521` **Post card — Nutrition** (`x0, 413.33 × 401`): Cover `4303:138522` (image `055ff6e0…`), Tag `4303:138523` (`59 × 25`) text `4303:138524` `التغذية`; body `4303:138525` (`h113`): date `4303:138526`, title `4303:138527`, desc `4303:138528`, link `4303:138529`
  - `4303:138530` **Post card — Fitness** (`x433.33, 413.33 × 401`): Cover `4303:138531` (image `8ca70ee7…`), Tag `4303:138532` (`56 × 25`) text `4303:138533` `اللياقة`; body `4303:138534` (`h113`): date `4303:138535`, title `4303:138536`, desc `4303:138537`, link `4303:138538`
  - `4303:138539` **Post card — Mental Health** (`x866.67, 413.33 × 426`): Cover `4303:138540` (image `305f0c7c…`), Tag `4303:138541` (`99 × 25`) text `4303:138542` `الصحة النفسية`; body `4303:138543` (`h138`): date `4303:138544`, title `4303:138545`, desc `4303:138546`, link `4303:138547`
  - All three cards and all three links in this variant navigate to `4303:138968` (Desktop AR Dark Blog Post).

### 2.5 Layer node IDs — representative AR Mobile Dark (`4303:138757`)

- `4303:138758` **header wrapper** (`20, 64, 350 × 104`) → `4303:138759` block `VERTICAL MIN MAX gap 14`
  - `4303:138760` **Eyebrow** (`x274, 76 × 18`): `4303:138761` `من المدونة`, `4303:138762` Ellipse (`x68, y5`)
  - `4303:138763` **Title** (`0, 32, 350 × 72`) — `قصص تبقيك\nفي حركة.`
- `4303:138764` **Posts** (`20, 196, 350 × 1144`) — `VERTICAL | MIN | MAX | gap 20`.
  - `4303:138765` **Post card 1** (`350 × 369`, Mental Health): cover `4303:138766`, tag `4303:138767` text `4303:138768`; body `4303:138769`: date `4303:138770`, title `4303:138771`, desc `4303:138772`, link `4303:138773`
  - `4303:138774` **Post card 2** (`y389, 350 × 391`, Fitness): cover `4303:138775`, tag `4303:138776` text `4303:138777`; body `4303:138778`: date `4303:138779`, title `4303:138780`, desc `4303:138781`, link `4303:138782`
  - `4303:138783` **Post card 3** (`y800, 350 × 344`, Nutrition): cover `4303:138784`, tag `4303:138785` text `4303:138786`; body `4303:138787`: date `4303:138788`, title `4303:138789`, desc `4303:138790`, link `4303:138791`
  - All three cards and links navigate to `4303:139270` (Mobile AR Dark Blog Post).

### 2.6 Light variant IDs and targets

Light variants mirror the Dark layer structure/geometry exactly; only colors/effects and destinations differ. Key roots:
- EN Desktop Light `4303:123900`: header `4303:123901`; eyebrow `4303:123903`; title `4303:123906`; Posts `4303:123907`; cards `4303:123908`, `4303:123917`, `4303:123926`; target `4303:124378`.
- EN Mobile Light `4303:124133`: header `4303:124134`; eyebrow `4303:124136`; title `4303:124139`; Posts `4303:124140`; cards `4303:124141`, `4303:124150`, `4303:124159`; target `4303:124669`.
- AR Desktop Light `4303:138641`: header `4303:138642`; eyebrow `4303:138644`; title `4303:138647`; Posts `4303:138648`; cards `4303:138649` (Nutrition), `4303:138658` (Fitness), `4303:138667` (Mental Health); target `4303:139119`.
- AR Mobile Light `4303:138874`: header `4303:138875`; eyebrow `4303:138877`; title `4303:138880`; Posts `4303:138881`; cards `4303:138882`, `4303:138891`, `4303:138900`; target `4303:139410`.

---

## 3. Layout and measurements — Figma evidence

### 3.1 Section shell

| Property | EN Desktop | AR Desktop | EN Mobile | AR Mobile |
| --- | --- | --- | --- | --- |
| Root | `1440 × 891`, transparent, `overflow: hidden` | `1440 × 864`, transparent | `390 × 1472`, transparent | `390 × 1404`, transparent |
| Root padding | `120` block / `80` inline | same | `64` block / `20` inline | same |
| Root auto-layout | vertical, gap `56`, cross start | vertical, gap `56`, cross end (right) | vertical, gap `28`, cross start | vertical, gap `28`, cross end (right) |
| Header | `x80, y120, 1280 × 126` | `x80, y120, 1280 × 142` | `x20, y64, 350 × 93` | `x20, y64, 350 × 104` |
| Posts container | `x80, y302, 1280 × 469` | `x80, y318, 1280 × 426` | `x20, y185, 350 × 1223` | `x20, y196, 350 × 1144` |

### 3.2 Header block

| Property | EN Desktop | AR Desktop | EN Mobile | AR Mobile |
| --- | --- | --- | --- | --- |
| Wrapper | horizontal `SPACE_BETWEEN`, cross `MAX`, gap `24`, no background | same | same | same |
| Inner block | vertical, gap `14`, cross `MIN` (left), width fill `1280` | vertical, gap `14`, cross `MAX` (right), width fill `1280` | vertical, gap `14`, cross `MIN`, width `350` | vertical, gap `14`, cross `MAX`, width `350` |
| Eyebrow | `154 × 18`, horizontal gap `10`, center aligned; `8 × 8` dot then label | `81 × 20`, right-aligned at `x1199`; label then `8 × 8` dot visually at right (`x73`) | `144 × 17`, gap `10`; dot `8 × 8` y4.5 then label | `76 × 18`, right-aligned at `x274`; label then dot at `x68, y5` |
| Title | `1280 × 94`, `x0, y32`, two lines, LEFT | `1280 × 108`, `x0, y34`, two lines, RIGHT | `350 × 62`, `x0, y31`, two lines, LEFT | `350 × 72`, `x0, y32`, two lines, RIGHT |

The line break after `keep` / `تبقيك` is part of the Figma string; the accent color applies only to the second line `you moving.` / `في حركة.`.

### 3.3 Posts container and card dimensions

| Property | EN Desktop | AR Desktop | EN Mobile | AR Mobile |
| --- | --- | --- | --- | --- |
| Layout | horizontal, gap `20`, `NO_WRAP`, align start | horizontal, gap `20`, `NO_WRAP`, align start | vertical, gap `20` | vertical, gap `20`, cross end |
| Card width | `413.33` (3 × `413.33` + 2 × `20` = `1280`) | `413.33` (visually mirrored order) | `350` | `350` |
| Card heights (top→bottom or x order) | `469`, `447`, `447` | `401` (Nutrition, x0), `401` (Fitness, x433.33), `426` (Mental Health, x866.67) | `409`, `387`, `387` | `369` (Mental Health), `391` (Fitness), `344` (Nutrition) |
| Card padding | `16` all sides | `16` | `14` | `14` |
| Card radius | `32` | `32` | `28` | `28` |
| Card gap (cover → body) | `14` | `14` | `14` | `14` |
| Card cross alignment | `MIN` (left) | `MAX` (right) | `MIN` (left) | `MAX` (right) |
| Cover | `379.33 × 240`, radius `24` | `379.33 × 240`, radius `24` | `320 × 190`, radius `20` | `320 × 190`, radius `20` |
| Cover position in card | `x17, y17` (1px stroke + 16 padding) | `x17, y17` | `x15, y15` | `x15, y15` |
| Tag pill | `h25`, pad `6, 12, 6, 12`, radius `999`, at `x12, y12` inside cover | same, at `x12, y12` (physical top-left) | same | same, at `x12, y12` |
| Body frame | `379.33` wide, pad `0, 6, 6, 6`, gap `8`, vertical | same, cross `MAX` | `320` wide, pad `0, 6, 6, 6`, gap `8` | same, cross `MAX` |
| Text column width | `367.33` (title/desc fill) | `367.33` | `308` | `308` |
| Text alignment | LEFT | RIGHT | LEFT | RIGHT |
| Link alignment | left at `x6` | right at `x292.33` (within body) | left at `x6` | right at `x233` (within body) |

Important layout facts:
- Desktop cards are **top-aligned and hug their own content**; they are NOT equal-height. Card 1 in EN is `469` because its description wraps to 3 lines while the other two are `447`. In AR, the Mental Health card is `426` because its description wraps to 2 lines while the other two are `401`.
- CSS grid default `stretch` would equalize card heights and diverge from Figma. Use `align-items: start` (or flex row with natural heights) if matching exact Figma; equal-height cards are an implementation choice that must be flagged.
- Mobile cards are stacked vertically and each hugs its content (`350 × 409/387/387` EN; `350 × 369/391/344` AR).
- The tag pill is positioned at physical `x12, y12` relative to the cover in **both EN and AR** Figma variants; see D4.
- No fixed text heights; all text boxes are `HEIGHT`/`HUG` and must wrap naturally.
- Figma `card heights` include the 1px inside stroke offset; implement with border-box sizing and visual verification.

---

## 4. Typography and exact copy — Figma evidence

### 4.1 Text styles

Figma font families are **not** the approved project fonts (see D1). Line heights below are Figma percentages with computed px in parentheses.

| Element | EN (Montserrat / Poppins) | AR (Changa / Tajawal) |
| --- | --- | --- |
| Eyebrow | Montserrat SemiBold, `13px / 140%` (18.2), tracking `14%` desktop; `12px / 140%` (16.8), tracking `14%` mobile; uppercase | Tajawal Bold, `13px / 150%` (19.5), tracking `0` desktop; `12px / 150%` (18), tracking `0` mobile |
| Display title | Montserrat ExtraBold, desktop `48px / 98%` (47.04), tracking `-2%`; mobile `30px / 102%` (30.6), tracking `-2%` | Changa ExtraBold, desktop `46px / 118%` (54.28), tracking `0`; mobile `29px / 125%` (36.25), tracking `0` |
| Cover tag | Montserrat SemiBold, `11px / 120%` (13.2), tracking `0` | Tajawal Bold, `11px / 120%` (13.2), tracking `0` |
| Card date | Poppins Medium, `13px / 120%` (15.6), tracking `0` | Tajawal Medium, `13px / 120%` (15.6), tracking `0` |
| Card title | Montserrat Bold, desktop `20px / 130%` (26); mobile `18px / 130%` (23.4); tracking `0` | Changa Bold, desktop `19px / 130%` (24.7); mobile `17px / 130%` (22.1); tracking `0` |
| Card description | Poppins Regular, `14px / 160%` (22.4), tracking `0` (same desktop & mobile) | Tajawal Regular, `14px / 175%` (24.5), tracking `0` (same desktop & mobile) |
| Read more link | Poppins SemiBold, `14px / 120%` (16.8), tracking `0` | Tajawal Bold, `14px / 120%` (16.8), tracking `0` |

All text uses `textAlignVertical: TOP`. Titles/descriptions are `HEIGHT` auto-resize; eyebrow/date/link/tag are hug width-and-height. Do not impose fixed text heights.

### 4.2 Exact EN copy

| Slot | Exact text |
| --- | --- |
| Eyebrow | `FROM THE BLOG` (source text; CSS `text-transform` optional) |
| Title | `Stories to keep` + line break + `you moving.` |
| Post 1 tag | `MENTAL HEALTH` |
| Post 1 date | `07 Dec 2026` |
| Post 1 title | `Benefits of Daily Exercise for Mental Health` |
| Post 1 description | `Learn how daily exercise reduces stress, improves mood, boosts focus, and supports mental well-being.` |
| Post 2 tag | `FITNESS` |
| Post 2 date | `04 Dec 2026` |
| Post 2 title | `Home Workout Routine for Beginners (No Equipment)` |
| Post 2 description | `A simple full-body routine you can do anywhere, no gear needed.` |
| Post 3 tag | `NUTRITION` |
| Post 3 date | `01 Dec 2026` |
| Post 3 title | `Nutrition for Fitness: What to Eat for Better Performance` |
| Post 3 description | `What to eat before and after training to recover faster.` |
| Read more link (all 3) | `Read more  →` — Figma source has **two spaces** before the right arrow `→` (U+2192). HTML collapses consecutive spaces; reproduce the visual gap with CSS `gap`/flex or `&nbsp;` rather than relying on literal double space. |

### 4.3 Exact AR copy

Preserve all Arabic diacritics, the Latin parentheses in the Fitness title, and Western digits `01`–`07`.

| Slot | Exact text |
| --- | --- |
| Eyebrow | `من المدونة` |
| Title | `قصص تبقيك` + line break + `في حركة.` |
| Post 1 (Mental Health) tag | `الصحة النفسية` |
| Post 1 date | `07 ديسمبر 2026` |
| Post 1 title | `فوائد التمرين اليومي للصحة النفسية` |
| Post 1 description | `تعرّف كيف يقلل التمرين اليومي التوتر ويحسّن المزاج ويرفع التركيز ويدعم صحتك النفسية.` |
| Post 2 (Fitness) tag | `اللياقة` |
| Post 2 date | `04 ديسمبر 2026` |
| Post 2 title | `روتين تمارين منزلية للمبتدئين (بدون أدوات)` |
| Post 2 description | `روتين بسيط لكامل الجسم تقدر تسويه بأي مكان بدون أدوات.` |
| Post 3 (Nutrition) tag | `التغذية` |
| Post 3 date | `01 ديسمبر 2026` |
| Post 3 title | `التغذية للياقة: ماذا تأكل لأداء أفضل` |
| Post 3 description | `ماذا تأكل قبل وبعد التمرين لتستشفي أسرع.` |
| Read more link (all 3) | `اقرأ المزيد ←` — left arrow `←` (U+2190) at the end of the string, no double space |

### 4.4 Post data mapping (logical order)

| # | Category (EN / AR) | Date (EN / AR) | EN title | AR title | Cover image hash | Local asset |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | `MENTAL HEALTH` / `الصحة النفسية` | `07 Dec 2026` / `07 ديسمبر 2026` | Benefits of Daily Exercise for Mental Health | فوائد التمرين اليومي للصحة النفسية | `305f0c7c3d94e20722a922f0b9c67e0b74082510` | `public/images/services/flexibility.png` |
| 2 | `FITNESS` / `اللياقة` | `04 Dec 2026` / `04 ديسمبر 2026` | Home Workout Routine for Beginners (No Equipment) | روتين تمارين منزلية للمبتدئين (بدون أدوات) | `8ca70ee7c17c1753daaab59c67d3bc2f3aa42c9e` | `public/images/services/strength-training.png` |
| 3 | `NUTRITION` / `التغذية` | `01 Dec 2026` / `01 ديسمبر 2026` | Nutrition for Fitness: What to Eat for Better Performance | التغذية للياقة: ماذا تأكل لأداء أفضل | `055ff6e0151e9924b39c810e1bb4ea04fa9a28d2` | `public/images/services/personal-coaching.png` |

- Use the same logical post order in both locales (`[Mental Health, Fitness, Nutrition]`). Desktop RTL naturally renders the first post at inline-start (right) and the third at inline-end (left), matching AR Figma x positions (`Nutrition` at x0 → `Mental Health` at x866.67). Mobile stacks the same logical order top-to-bottom.
- Both EN and AR variants use these same three cover images per post; do not swap image assignments for AR.

---

## 5. Visual, theme, and glass specification — Figma evidence

Section root is transparent; the Blog page frame background is `#140A24` (Dark) / `#FFF6EE` (Light), matching `bg/base`.

| Role | Dark | Light | Token / note |
| --- | --- | --- | --- |
| Page background behind section | `#140A24` | `#FFF6EE` | `--c2-bg-base` |
| Eyebrow dot | `#FF2E88` | `#E0156F` | `--c2-accent-pink` |
| Eyebrow text | `#FF5BA3` | `#C8125F` | `--c2-accent-text` |
| Title line 1 (`Stories to keep` / `قصص تبقيك`) | `#FFF6EE` | `#140A24` | `--c2-text-primary` |
| Title line 2 (`you moving.` / `في حركة.`) | `#FF2E88` | `#E0156F` | `--c2-accent-pink` |
| Card glass fill | `#FFFFFF` 6% | `#FFFFFF` 62% | component-scoped custom value |
| Card glass stroke | `#FFFFFF` 14%, 1px inside | `#FFFFFF` 95%, 1px inside | component-scoped custom value |
| Card backdrop blur | `24` | `24` | `backdrop-filter: blur(24px)` (static; do not animate) |
| Card drop shadow | `#140533` 18%, radius `50`, spread `-10`, offset `0 20` | `#592173` 12%, same geometry | component-scoped custom value |
| Tag pill fill | `#1E1033` | `#140A24` | dark = `bg/surface`; light = inverse/dark pill (kept dark in both themes) |
| Tag text | `#FFF6EE` | `#FFF6EE` | fixed cream on dark pill |
| Date | `#8E7FA8` | `#7A6A8E` | `--c2-text-muted` |
| Card title | `#FFF6EE` | `#140A24` | `--c2-text-primary` |
| Card description | `#CFC3E0` | `#4B3A63` | `--c2-text-secondary` |
| Read more link | `#FF5BA3` | `#C8125F` | `--c2-accent-text` |
| Cover tag text color | `#FFF6EE` | `#FFF6EE` | as above |

Notes:
- No stroke on the tag pill; only fill. No tag/date icon. Dot is a plain `8 × 8` circle; arrows are Unicode glyphs in the link text, not vector icons.
- Cover has only the image fill (`scaleMode: FILL`), radius `24` desktop / `20` mobile, clipped. No overlay gradient or darkening layer is authored. Verify text/tag legibility against each image.
- Card glass fill/stroke/shadow values have no exact global semantic token; keep them as component-scoped custom properties in the Posts CSS Module rather than editing `globals.css`.
- No hover/focus/pressed/active visual variants are authored in Figma; derived interaction styling is a decision (section 7 / D3).

---

## 6. Verified local assets

No new image exports were made (per task instruction). All three cover hashes resolve to byte-identical existing verified local files:

| Figma image hash | Local path | Dimensions / bytes | Local SHA-256 | Used by |
| --- | --- | --- | --- | --- |
| `305f0c7c3d94e20722a922f0b9c67e0b74082510` | `public/images/services/flexibility.png` | `1024 × 1024` PNG, 1,531,074 bytes | `d640976cc0b2888962bf6bc4def13538901354acc5801e58d3c67d60cdd52519` | Mental Health post (all 8 variants) |
| `8ca70ee7c17c1753daaab59c67d3bc2f3aa42c9e` | `public/images/services/strength-training.png` | `1024 × 1024` PNG, 1,367,449 bytes | `bbb81095d0773db8644ffa4cac721387b995ec71d1e3769bc3643e74ead4eb1d` | Fitness post (all 8 variants) |
| `055ff6e0151e9924b39c810e1bb4ea04fa9a28d2` | `public/images/services/personal-coaching.png` | `1024 × 1024` PNG, 1,526,894 bytes | `a4b3d0b0ea8ea12d98da14bcdc0143e1a4131a03b928d7e14523f93187252da7` | Nutrition post (all 8 variants) |

- Cover usage: `scaleMode: FILL`, `379.33 × 240` desktop / `320 × 190` mobile, `overflow: hidden`, radius `24` / `20`; images are square `1024 × 1024`, so they are cropped to the cover box. Implement with `object-fit: cover` / `next/image` fill and crop positions preserving the subject; cover image content is identical EN/AR.
- Existing files are shared with Services/About pages; reference them directly. Do not duplicate them into a blog folder, re-export, hotlink, or generate substitutes.
- No SVG/icon/image files are required beyond these three covers. No `public/images/blog/` assets currently exist; none are needed.
- All three images are opaque RGB PNGs from prior verified exports; no Figma assets were missing.

---

## 7. Interactions, motion, and reduced motion

### 7.1 Interactions — Figma evidence

- **Card click:** each `Post card` frame has `ON_CLICK → NODE`, `navigation: NAVIGATE`, `transition: DISSOLVE`, `easing: EASE_OUT`, `duration: 0.35s`. Destination is **the same single Blog Post frame for all 3 posts in that variant**:
  - EN Desktop Dark `4303:124227`; EN Desktop Light `4303:124378`; EN Mobile Dark `4303:124529`; EN Mobile Light `4303:124669`
  - AR Desktop Dark `4303:138968`; AR Desktop Light `4303:139119`; AR Mobile Dark `4303:139270`; AR Mobile Light `4303:139410`
- **Read more click:** each link text has an identical `ON_CLICK → NAVIGATE / DISSOLVE / EASE_OUT / 0.35s` to the same target as its parent card. In Prototype frames, cards and links repeat the same destinations in every variant. There are no per-post destinations or unique slugs authored.
- **Tags:** static labels only; no reactions, no filter behavior. Do not make them interactive unless the owner approves (no invented filtering).
- **No other interactions:** no arrows/buttons, no pagination, no filters, no load-more, no overlays, no scroll actions, no hover/focus/pressed states, no keyframe animations in the section. `get_motion_context` was not needed; reactions are only the click navigations above.
- Navigation to the Blog page itself (Navbar/Footer links such as Footer `Our Blog → /blog`) is outside `02 Posts` and not documented here beyond integration notes.

### 7.2 Motion — derived implementation decision

Figma authors only the `0.35s ease-out dissolve` navigation transition; there is no section animation or hover effect. Per project rules, add intentional, section-appropriate motion without dependencies:

- **Section entrance:** one-time fade + `8–14px` upward translate for the header block and post cards with a subtle stagger (e.g., header first, then cards ~60–80ms apart), opacity/transform only, total ~`420–560ms` ease-out. No looping/continuous motion.
- **Card hover (desktop, derived):** subtle lift `translateY(-4px)` and border/shadow emphasis over `180–240ms` ease-out; keep layout size stable to avoid reflow. The whole card is one interactive element; don't animate `backdrop-filter`/blur or image scale excessively.
- **Read more affordance:** if the link is a separate focusable target, avoid duplicate/nested anchors; prefer the card as a single link with the visual `Read more` inside it, or make one anchor stretch over the card. Arrow may nudge `2–4px` on hover in the reading direction (right in EN, left in AR) over `180ms` ease-out.
- **Focus-visible:** visible ring using `2px solid var(--c2-accent-orange)` (theme-aware accent) with `3px` offset; ensure contrast on glass in both themes.
- **No-JS/CSS-only preferred:** if using a JS scroll-reveal observer, guard SSR and clean up observers/listeners on unmount; never leave content hidden if JS fails.
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` must render all content immediately (`opacity: 1`, no transforms), disable card hover lifts/arrow nudges/stagger, and keep instant color/focus changes. No smooth-scroll behavior. The `0.35s` prototype dissolve is a design-tool navigation transition; implementation route transitions (if any) must respect reduced motion.

---

## 8. Responsive and RTL guidance

### 8.1 Figma vs derived responsive behavior

**Figma evidence:** exact `390px` Mobile and `1440px` Desktop only. No formal C2 breakpoint tokens exist.

**Derived implementation choices (recommended):**

- **Section stage:** full-bleed page background (`#140A24` / `#FFF6EE`); center content with a `1280px` max inner width and section inline padding `80px` at 1440 (`1440 − 2×80 = 1280`). At 1920px+, keep the stage capped (e.g., `max-width: 1440px` centered or inner `max-width: 1280px` with auto margins) and keep base-color gutters; do not stretch cards beyond ~413px.
- **Mobile (`< 768px`):** use the 390px spec as the base: inline padding `20px`, root block padding `64px`, gap `28px`, header width fluid `100%`, cards single column width `100%` (350 at 390), padding `14px`, radius `28px`, cover `aspect-ratio: 320 / 190`, radius `20px`, title 30px/29px, card title 18px/17px, same 20px gap between cards. Test 320, 360, 375, 390, 414, 430px. At 320px keep `20px` inline padding (card 280px wide); titles wrap naturally with no fixed heights.
- **Tablet (`768px–1279px`, derived):**
  - Two-column grid with `gap: 20px` and `align-items: start`; third card wraps to the next row (left/inline-start column). Inline padding fluid between `32px` and `80px` (e.g., `clamp(32px, 5.56vw, 80px)`); block padding `clamp(64px, 8.33vw, 120px)` or fixed `96px`.
  - Use desktop card tokens (padding `16px`, radius `32px`, cover `aspect-ratio: 379.33 / 240`, radius `24px`, desktop typography) or a fluid clamp; verify cards do not become too narrow at 768 (`(768−64−20)/2 ≈ 342px`, inner text ~308px — workable). Section gap `56px`.
  - Switch to 3 columns at `≥ 1280px` when the `1280px` content max is feasible; at `1280px` with 80px inline padding inner is `1120px` and cards are `360px` each. If card text feels cramped between 1280–1360, a 2-column layout until 1366 is an acceptable derived tuning choice; verify with the approved font stack.
  - No horizontal scrolling/carousel is authored for this section; do not turn the desktop grid into a drag track.
- **Desktop (`1440px`):** exact Figma geometry: root padding `120px 80px`, gap `56px`, header `1280 × 126` (EN) / `142` (AR), 3-column grid `413.33px` cards with `20px` gap, top-aligned with natural heights. At widths 1280–1439, scale padding fluidly (`5.56vw`) and allow cards to shrink in their 3 columns; everything wraps.
- **Card internals:** use `aspect-ratio` for covers rather than fixed heights below 1440 so images do not distort; use logical padding/margins; never set fixed text heights; keep tags inside the cover at `top/inset 12px`. Long Arabic/Latin mixed text must wrap without clipping.
- **1920px+:** center the capped stage; page background continues full width; block padding may stay 120px or scale slightly; do not upscale cover art beyond its natural crop.
- **No mobile-specific re-layout** exists for cards (same stacked card anatomy as desktop, only smaller sizes); no horizontal drag hook is needed. Reuse the existing `useHorizontalDrag` only if the owner later approves a carousel — not part of this section.

### 8.2 RTL requirements

- Use the existing provider (`data-locale`, `data-theme`, `dir`, `lang`); do not mirror the section with `scaleX(-1)` or hard-code LTR. Use logical properties (`margin-inline`, `padding-inline`, `inset-inline-*`, `text-align: start/end`) and direction-aware layout.
- **AR header:** title right-aligned, line break preserved (`قصص تبقيك` / `في حركة.`); pink dot sits at the **right** (inline-start) of `من المدونة` (i.e., dot first in logical order, label to its left). This is the natural result of a flex row with `dir="rtl"` if DOM order is `[dot, label]`.
- **AR desktop card order:** visual left→right is Nutrition → Fitness → Mental Health; logical reading order is Mental Health (inline-start/right) → Fitness → Nutrition (inline-end/left). Keep the same logical array `[Mental Health, Fitness, Nutrition]` and let RTL place the first item at right; do not reverse the data array for AR. **AR mobile** stacks Mental Health → Fitness → Nutrition top-to-bottom, same logical order.
- **AR card text:** all text right-aligned (`text-align: end`), card cross-axis right, body columns fill width. Link `اقرأ المزيد ←` right-aligned with left arrow at the logical end; preserve order and do not replace with `→`.
- **AR tag placement:** Figma keeps the tag pill at physical `x=12, y=12` (top-left) of every cover in AR too, while tag text is right-aligned. If matching Figma exactly, implement top-left in both locales (in RTL that is logical `inset-inline-end`). This is flagged for owner confirmation (D4) because auto-mirroring with logical `inset-inline-start` would move the AR tag to top-right and diverge from Figma.
- **AR dates:** keep Western digits and Arabic month names exactly (`07 ديسمبر 2026`, `04 ديسمبر 2026`, `01 ديسمبر 2026`); do not convert to Arabic-Indic numerals. Use `dir="rtl"` / `lang="ar"` context so bidi ordering renders correctly. The Latin parentheses in `(بدون أدوات)` must not reorder awkwardly; test at 320–430 and 1440.
- **Mixed text:** `FROM THE BLOG` is EN only; AR uses `من المدونة`. No letter-spacing on Arabic (Figma tracking `0`) to avoid broken joins. Verify Arabic shaping/diacritics (`تعرّف`, `يحسّن`, `تستشفي`) at all widths.
- Locale and theme switch independently through `SitePreferencesProvider`; verify both themes in both locales at 320–430, 768–1024, 1280–1440, 1920+.

---

## 9. Dependencies and integration notes

- **Shell:** `src/app/layout.tsx` already mounts `SitePreferencesProvider → Navbar → page content → GlobalCTA → Footer`. Place `02 Posts` inside the Blog page content; never duplicate Header, Footer, or GlobalCTA.
- **Route state (current):** no `/blog` route or blog components exist yet. `src/app/[section]/page.tsx` whitelists `about`, `services`, `plans`, `classes`, `timetable`, `trainers`, `contact`, `login`, `join`; `blog` is not included. `src/components/footer/Footer.tsx` already links `Our Blog / مدونتنا` to `/blog`. `src/components/shared/page-hero.tsx` has a comment referencing the Blog Post title, and shared PageHero is the required non-Home hero. This research task does not modify routes or source.
- **Out-of-scope siblings:** shared `PageHero` renders `01 Hero` above; `CTA` and `08 Footer` sit below; separate `Blog Post` frames/sections are out of scope. Do not alter them.
- **CSS tokens:** reuse `src/app/globals.css` variables (`--c2-bg-base`, `--c2-text-primary`, `--c2-text-secondary`, `--c2-text-muted`, `--c2-accent-pink`, `--c2-accent-text`, `--c2-accent-orange`, `--c2-bg-surface`, plus focus ring). Glass fill/stroke/shadow and tag pill colors are component-scoped custom properties; do not edit `globals.css` without approval.
- **Fonts:** `public/fonts` contains only Rubik, Caveat Brush, and Marhey. Montserrat, Poppins, Changa, Tajawal are absent. Do not add fonts/remote loads without approval; see D1.
- **Client boundary:** section can be server-rendered. Use a client boundary only if needed for JS scroll-reveal or interactive card state; CSS-only hover/focus and entrance animation are preferred. No GSAP/Framer Motion or new dependencies. No `useHorizontalDrag` needed.
- **Assets:** three existing verified PNGs under `public/images/services/`; use `next/image` or plain `<img>` consistent with existing C2 sections. Images need meaningful alt text that reflects the visual (per existing convention) or decorative `alt=""` if title nearby fully conveys context — choose consistent with project accessibility; do not invent alt text that contradicts the asset. See acceptance criteria.
- **Interactions / destinations:** card links must not navigate until destinations are approved (D2). Current Footer `/blog` link is the only known page entry; no invented `/blog/[slug]` paths.
- **Figma evidence artifacts:** no screenshots available; verify glass, shadows, crop framing, and AR RTL details in browser during implementation.

---

## 10. Owner decisions required

### D1 — Typography conflict (blocking typography choice)

**Evidence:** `DESIGN_SYSTEM.md` and `globals.css` approve Rubik, Caveat Brush (EN accent), and Marhey (AR accent). Figma `02 Posts` uses Montserrat ExtraBold/Bold/SemiBold + Poppins Regular/Medium/SemiBold (EN) and Changa ExtraBold/Bold + Tajawal Bold/Medium/Regular (AR). None of those font files exist locally.

**Options / recommendation:**
- **Option A (recommended, consistent with prior C2 handoffs):** use the approved local stack — map headings/display to Rubik ExtraBold/Black, labels/body/links/date to Rubik Medium/SemiBold/Regular; keep Arabic tracking `0`. Do not apply Caveat Brush/Marhey unless the owner expands their role (Figma's display is geometric sans/heavy Arabic, closer to Rubik than to script accents). Let heights auto-size and re-check wrapping/line breaks; record visual divergence.
- **Option B:** owner supplies locally licensed woff2 files for Montserrat 600/700/800, Poppins 400/500/600, Changa 700/800, Tajawal 400/500/700 with OFL licenses, updates `@font-face` and `DESIGN_SYSTEM.md`. Closest to Figma metrics/wrapping.
- **Option C (not recommended):** mixing unapproved display fonts with Rubik. Do not silently choose a stack or add remote Google Fonts.

### D2 — Destinations/routes for cards (blocking links)

**Evidence:** every `Post card` and `Read more` has `ON_CLICK → NAVIGATE` to that variant's single `Blog Post` frame; all 3 posts in a variant target the **same** frame, and no per-post pages/slugs/URLs are authored. On the app side, `/blog` is not yet implemented in `[section]` and no `/blog/[slug]` route or article content exists; Footer only links to `/blog`.

**Options / recommendation:**
- **Option A (recommended under current rules):** implement the posts section as static display with cards/links kept safely unbound (no `href`, not clickable, no fake routes). Report missing `/blog/[slug]` destinations to the owner. If a page-entry link is needed, `/blog` is the only known path but is itself not implemented yet.
- **Option B:** owner supplies the per-post route/slug mapping and approved Blog Post implementation/data; then make each card one accessible link to its own approved destination (do not point all three to one article, and do not use prototype target IDs as content IDs).
- **Option C (not recommended):** point all three cards to one Blog Post frame/page or invent slugs. That would misrepresent content.

### D3 — Card interaction states and motion (implementation decision)

**Evidence:** no hover/focus/pressed states are authored; only click navigation with `DISSOLVE / EASE_OUT / 0.35s` exists. No section entrance animation, no filter/pagination behavior.

**Recommendation:** approve derived visual hover/focus states on cards/links and one-time entrance reveal per section 7.2, using opacity/transform only, no new dependencies, no animated blur, and explicit `prefers-reduced-motion` final state. Implement the card as a single interactive target (not nested card + link anchors); if links remain unbound per D2, keep cards non-interactive (no pointer/lift) and only reveal them. Note tags are static, not filters.

### D4 — AR cover tag placement

**Evidence:** in all AR variants, the tag pill sits at `x=12, y=12` relative to the cover — physical **top-left**, same as EN — even though the AR layout is otherwise RTL/right-aligned. Figma does not auto-mirror.

**Options / recommendation:**
- **Option A (recommended for fidelity):** match Figma exactly — tag at physical top-left in AR as well (in RTL that means `inset-inline-end: 12px`), with right-aligned tag text. No guessing.
- **Option B:** owner confirms the AR tag should move to inline-start (top-right) for RTL convention; implement logical `inset-inline-start: 12px` and record divergence from Figma. Do not mirror silently.

### D5 — Content scope and states

**Evidence:** only 3 posts are authored with fixed Dec 2026 dates, categories, copy, and covers. There is no pagination, load-more, filter, category page link, empty state, loading state, error state, or archive link in `02 Posts`.

**Recommendation:** implement exactly the authored three-post static layout as documented; do not add filters/pagination/extra posts. If the blog later needs dynamic content or those states, the owner should supply the content source and approved designs first.

---

## 11. Acceptance criteria for implementation

**Scope / architecture**
- [ ] Only the approved Blog `02 Posts` scope is implemented; shared shell, shared `PageHero` (`01 Hero`), Header, CTA, Footer, separate `Blog Post` pages/sections, and unrelated uncommitted work are untouched.
- [ ] Section component + CSS Module follow existing C2 conventions; no duplicate Header/Footer/GlobalCTA; no new dependencies, fonts/font files, or global token edits without approval.
- [ ] `/blog` route integration is only done if explicitly included in the approved implementation scope; unsupported destinations remain unbound and are reported (D2).

**Fidelity and copy**
- [ ] Section root matches desktop mobile/desktop geometry: desktop padding `120/80`, gap `56`, header `1280` wide, 3-column row gap `20`; mobile padding `64/20`, gap `28`, single column gap `20`.
- [ ] Header renders `FROM THE BLOG` / `من المدونة` with `8×8` accent dot (left in EN, right in AR), and the two-line title `Stories to keep` / `you moving.` and `قصص تبقيك` / `في حركة.` with second line in accent pink.
- [ ] Exactly three post cards render the exact EN and AR copy from section 4: tags, dates, titles, descriptions, and links (`Read more  →` visual spacing; `اقرأ المزيد ←`). Do not paraphrase or translate differently; preserve Arabic diacritics, Latin parentheses, Western digits, and date month names.
- [ ] Logical post order is Mental Health → Fitness → Nutrition in both locales; AR desktop renders Mental Health at inline-start/right and Nutrition at inline-end/left; AR mobile stacks in the same top-to-bottom order.
- [ ] Desktop cards: cover `379.33×240` radius `24`, card radius `32`, padding `16`, gap `14`, glass fill `#FFFFFF` 6%/62%, stroke 14%/95% 1px inside, backdrop blur `24`, drop shadow `#140533` 18% / `#592173` 12% radius `50` spread `-10` offset `0 20`. Cards are top-aligned with content-hugging heights (not forced equal heights) unless an owner-approved change is recorded.
- [ ] Mobile cards: width fluid (350 at 390), padding `14`, card radius `28`, gap `14`, cover `320×190` radius `20`, same glass/shadow tokens; title sizes `18px` EN / `17px` AR; section spacing matches section 3.
- [ ] Tag pill `25px` high, padding `6px 12px`, radius `999`, fill `#1E1033` Dark / `#140A24` Light, text `#FFF6EE`, positioned per D4 (Figma: `12,12`).
- [ ] All colors/typography map per sections 4–5 (subject to D1 font decision); no fixed text heights; Arabic/Latin text wraps naturally without clipping.
- [ ] Cards and links support keyboard/focus and reduced-motion as approved; tags are not clickable filters; no invented pagination/filter/load-more.

**Assets**
- [ ] Covers reference the three existing verified local files exactly (`flexibility.png`, `strength-training.png`, `personal-coaching.png`) in the documented Mapping (Mental Health / Fitness / Nutrition), displayed with cover crop (`object-fit: cover`), no hotlinks/temp URLs/generated substitutes, no new exports or duplicated files.
- [ ] No other image/SVG assets are required; ellipse and arrows are CSS/text glyphs.

**Responsive / RTL / accessibility**
- [ ] Verified at 320–430px, 768–1024px, 1280–1440px, and 1920px+ in EN/AR and Light/Dark with no overflow, overlap, clipping, or unreachable controls; long titles/descriptions wrap; AR mixed text/dates/parentheses render correctly.
- [ ] RTL uses direction-aware layout: AR title/card text right-aligned, AR eyebrow dot at right, AR link arrow `←`, AR card order mirrored on desktop per logical order, AR tag placement per D4; locale and theme switch independently through `SitePreferencesProvider`.
- [ ] Semantic structure: section labelled by its display title (`h2` appropriate under shared PageHero's heading hierarchy), each post an `article`/list item with meaningful heading (`h3`), dates marked up without changing visible copy, logical DOM order, meaningful image alt text or decorative handling consistent with C2 accessibility, visible focus ring on interactive cards/links, color contrast verified in both themes (glass text, muted date, accent link, tag).
- [ ] No nested interactive elements/duplicate focus stops on a single card; whole-card + Read more behavior is reconciled with one accessible link target (or unbound per D2).

**Motion / verification**
- [ ] Motion follows approved D3: one-time opacity/transform reveal, subtle hover/focus if approved, no continuous motion, no animated blur, clean-up of any JS observers/listeners.
- [ ] `prefers-reduced-motion: reduce` shows header and all cards immediately at final state with no transforms/stagger/smooth transitions and no hidden content.
- [ ] Implementer runs `npm run lint`, `npm run typecheck`, `npm run build`; runs the site and inspects EN/AR × Light/Dark at representative widths (including 320, 390, 768, 1024, 1280, 1440, 1920), verifies cover crop, glass/shadow, RTL, and reports exact results and anything not tested. This research task itself does not modify application code.

---

## 12. Research-only delivery summary

- Added this handoff at `research/blog/posts.md`.
- Confirmed target section is the Blog listing page's `02 Posts` (not the separate `Blog Post` article page).
- No new image exports were needed or performed; all 3 cover hashes match existing verified assets under `public/images/services/`.
- No application source files were modified; no Figma edits; existing uncommitted work preserved.
- Outstanding owner decisions: D1 typography, D2 card destinations/routes, D3 card hover/focus/motion, D4 AR tag placement, D5 static content/state scope. Browser verification, lint/typecheck/build, and final font selection remain implementation steps.
