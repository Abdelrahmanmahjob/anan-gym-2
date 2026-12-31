# Services — `02 Services` — C2 research handoff

**Status:** Research complete; ready for implementation after the owner decisions below.
**Scope:** Services page section `02 Services` only, across EN/AR, Desktop/Mobile, Dark/Light.
**Does not include:** shared `PageHero` (`01 Hero`), `00 Header`, Global `CTA`, `08 Footer`, Service Details pages, application source edits, or Figma edits. `02 Services` is the only Services section found on the C2 inner Services frames.

**Figma source of truth**
- File: `ey0NSc6JhioBxCabm4aXux` — ANAN Gym Concepts — After changes
- Pages: C2 Hi-Fi EN `2098:4045`, C2 Hi-Fi AR `2098:9874`, C2 Prototype `2042:23483`, C2 Assets `2:24`
- Section name in Figma: `02 Services`

**Method / evidence limits**
- All geometry, copy, typography, fills, strokes, effects, image hashes, reactions, and animation data below were read read-only from C2 Figma via Figma MCP / Plugin API. No Figma nodes were edited.
- `get_screenshot` and `download_assets` were blocked by Figma with `Looks like you don't have edit access to this file.` Full-frame screenshots were therefore unavailable. The fourth service photo and four icon SVGs were obtained from `get_design_context` temporary URLs, copied locally, and verified; three other photos match already-verified About assets by byte hash. Temporary Figma URLs are not valid runtime references.
- Figma defines only **390px Mobile** and **1440px Desktop**. Intermediate/tablet and 1920px+ behavior below is explicitly **Derived (implementation choice)**.
- Typography values are **Figma evidence**, not the approved project font set. See D1.
- Figma exposes no animations/keyframes for this section (`get_motion_context` returned `nodes: []`). Only prototype click navigation with a 350ms dissolve transition is authored. See section 7 and D4.

---

## 1. TL;DR for the implementer

1. `02 Services` is a transparent section over `bg/base` with a two-part header (pink-dot eyebrow + two-tone title) and four glass service cards. There is no header description/body copy and no section-level CTA.
2. Desktop uses a 2×2 grid of `630×258` horizontal cards (photo + text body). Mobile uses a clipped horizontal rail of `276px`-wide vertical cards. In AR, desktop cards flow RTL (01 top-right → 04 bottom-left) and mobile cards read 01→04 from right to left.
3. Copy is fixed and exact for each of four services. All copy, geometry, and photos are identical across Dark/Light; **only colors/glass/shadow tokens and prototype destination IDs change by theme**. AR has its own typography metrics and alignment.
4. Mobile Hi-Fi frames fix every card to `361px` EN / `362px` AR, which clips the bottom of card 01's CTA (`View details  →`) because its two-line description makes the body `161px` tall. The Prototype frames resolve this by giving all EN mobile cards equal height `385px` (AR stays `362px`). See D5. Do not ship the clipped Hi-Fi height.
5. Every card and its CTA text have `ON_CLICK → NODE NAVIGATE` with `DISSOLVE / EASE_OUT / 350ms / resetScrollPosition: true`. All four cards go to the **same generic Service Details frame** in a given variant/theme; Figma does not assign four distinct destinations. No routes exist for service details in the app. See D2.
6. Figma uses Montserrat + Poppins (EN) and Changa + Tajawal (AR); the repo only has Rubik, Caveat Brush, and Marhey. Do not add fonts or remote loads without approval. See D1.
7. All required assets are verified locally under `public/images/services/` (4 PNG photos + 4 SVG icons). Use only those paths.

---

## 2. Scope and node IDs

### 2.1 Section roots, placement, and prototype frames

All page positions are relative to the Services Hi-Fi frame. Root sizes are Figma exact at 1440 and 390.

| Variant | Hi-Fi page frame | Section root | Page y | Root size | Prototype frame / section | Card click destination (Hi-Fi / Prototype) |
| --- | --- | --- | --- | --- | --- | --- |
| EN Desktop Dark | `4303:120525` | `4303:120560` | `475.45` | `1440 × 958` | `4276:4291` / `4276:4326` | `4303:121083` / `4276:4959` |
| EN Desktop Light | `4303:120670` | `4303:120705` | `475.45` | `1440 × 958` | `4276:4435` / `4276:4470` | `4303:121261` / `4276:5136` |
| EN Mobile Dark | `4303:120815` | `4303:120838` | `311.56` | `390 × 610` | `4276:4599` / `4276:4644` | `4303:121439` / `4276:5333` |
| EN Mobile Light | `4303:120949` | `4303:120972` | `311.56` | `390 × 610` | `4276:4774` / `4276:4797` | `4303:121606` / `4276:5541` |
| AR Desktop Dark | `4303:135266` | `4303:135301` | `497.45` | `1440 × 974` | `4276:9572` / `4276:9607` | `4303:135824` / `4276:10270` |
| AR Desktop Light | `4303:135411` | `4303:135446` | `497.45` | `1440 × 974` | `4276:9736` / `4276:9771` | `4303:136002` / `4276:10467` |
| AR Mobile Dark | `4303:135556` | `4303:135579` | `323.56` | `390 × 622` | `4276:9900` / `4276:9945` | `4303:136180` / `4276:10664` |
| AR Mobile Light | `4303:135690` | `4303:135713` | `323.56` | `390 × 622` | `4276:10085` / `4276:10108` | `4303:136347` / `4276:10882` |

- Every destination above resolves to the matching `… · Services` frame's `… · Service Details` frame (e.g., `Desktop · EN · Dark · Service Details`), not to a service-specific page.
- Prototype EN Mobile Services frames are `390 × 634` (not `610`) because their cards are `385px` tall instead of `361px`; AR Mobile Prototype frames remain `390 × 622`. See D5.
- Page order on the Services frames is `00 Header → 01 Hero → 02 Services → CTA → 08 Footer`; all except `02 Services` are out of scope.

### 2.2 Layer node IDs (Hi-Fi)

Cards are listed as **logical service 01 / 02 / 03 / 04**. In AR Desktop and AR Mobile, Figma's layer order inside `Cards` is reversed/coordinate-based; use the logical card map below.

| Variant root | Header | Eyebrow | Title | Cards | 01 | 02 | 03 | 04 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `4303:120560` EN D | `4303:120561` | `4303:120563` | `4303:120566` | `4303:120567` | `4303:120568` | `4303:120579` | `4303:120590` | `4303:120601` |
| `4303:120705` EN L | `4303:120706` | `4303:120708` | `4303:120711` | `4303:120712` | `4303:120713` | `4303:120724` | `4303:120735` | `4303:120746` |
| `4303:120838` EN MD | `4303:120839` | `4303:120841` | `4303:120844` | `4303:120845` | `4303:120846` | `4303:120857` | `4303:120868` | `4303:120879` |
| `4303:120972` EN ML | `4303:120973` | `4303:120975` | `4303:120978` | `4303:120979` | `4303:120980` | `4303:120991` | `4303:121002` | `4303:121013` |
| `4303:135301` AR D | `4303:135302` | `4303:135304` | `4303:135307` | `4303:135308` | `4303:135320` | `4303:135309` | `4303:135342` | `4303:135331` |
| `4303:135446` AR L | `4303:135447` | `4303:135449` | `4303:135452` | `4303:135453` | `4303:135465` | `4303:135454` | `4303:135487` | `4303:135476` |
| `4303:135579` AR MD | `4303:135580` | `4303:135582` | `4303:135585` | `4303:135586` | `4303:135587` | `4303:135598` | `4303:135609` | `4303:135620` |
| `4303:135713` AR ML | `4303:135714` | `4303:135716` | `4303:135719` | `4303:135720` | `4303:135721` | `4303:135732` | `4303:135743` | `4303:135754` |

Representative card internals (EN Desktop Dark card `4303:120568`): `Photo` `4303:120569`; body `4303:120570`; top row `4303:120571`; index `4303:120572`; `Icon` `4303:120573`; inner vector `4303:120575`; title `4303:120576`; description `4303:120577`; CTA `4303:120578`. Icon vector nodes by logical card for the remaining variants:

| Variant | 01 vector | 02 vector | 03 vector | 04 vector |
| --- | --- | --- | --- | --- |
| EN D | `4303:120575` | `4303:120586` | `4303:120597` | `4303:120608` |
| EN L | `4303:120720` | `4303:120731` | `4303:120742` | `4303:120753` |
| EN MD | `4303:120853` | `4303:120864` | `4303:120875` | `4303:120886` |
| EN ML | `4303:120987` | `4303:120998` | `4303:121009` | `4303:121020` |
| AR D | `4303:135325` | `4303:135314` | `4303:135347` | `4303:135336` |
| AR L | `4303:135470` | `4303:135459` | `4303:135492` | `4303:135481` |
| AR MD | `4303:135593` | `4303:135604` | `4303:135615` | `4303:135626` |
| AR ML | `4303:135727` | `4303:135738` | `4303:135749` | `4303:135760` |

All Light variants have the same layer structure and geometry as their Dark counterparts (`compare` found zero geometry/text-style diffs across all 52 nodes per variant); only fills/effects and reaction destinations differ (section 5).

---

## 3. Layout and measurements — Figma evidence

### 3.1 Section shell and header

| Property | EN Desktop | AR Desktop | EN Mobile | AR Mobile |
| --- | --- | --- | --- | --- |
| Root | `1440 × 958`, transparent, `overflow: hidden` | `1440 × 974`, transparent, `overflow: hidden` | `390 × 610` (proto `634`), transparent, `overflow: hidden` | `390 × 622`, transparent, `overflow: hidden` |
| Root padding | `120px` block / `80px` inline | same | `64px` block / `20px` inline | same |
| Root auto-layout | vertical, gap `56`, cross-axis start (left) | vertical, gap `56`, cross-axis end (right) | vertical, gap `28`, cross-axis start (left) | vertical, gap `28`, cross-axis end (right) |
| Header wrapper | `x80, y120, 1280 × 126` | `x80, y120, 1280 × 142` | `x20, y64, 350 × 93` | `x20, y64, 350 × 104` |
| Header wrapper layout | horizontal `SPACE_BETWEEN`, gap `24`; one inner frame | same | same | same |
| Inner header frame | vertical, gap `14`, cross-axis start; `1280 × 126` | vertical, gap `14`, cross-axis end; `1280 × 142` | vertical, gap `14`, cross-axis start; `350 × 93` | vertical, gap `14`, cross-axis end; `350 × 104` |
| Eyebrow frame | `177 × 18`; horizontal, gap `10`, cross-axis center; dot left | `86 × 20`; horizontal, gap `10`, cross-axis center; dot right; frame pushed to x`1194` | `165 × 17`; horizontal, gap `10`, cross-axis center; dot left | `81 × 18`; horizontal, gap `10`, cross-axis center; dot right; frame pushed to x`269` |
| Eyebrow dot | 8×8 circle at `x0, y5` | 8×8 circle at `x78, y6` (right of label) | 8×8 circle at `x0, y4.5` | 8×8 circle at `x73, y5` (right of label) |
| Title box | `x0, y32, 1280 × 94`; left | `x0, y34, 1280 × 108`; right | `x0, y31, 350 × 62`; left | `x0, y32, 350 × 72`; right |
| Gap to Cards | `56` | `56` | `28` | `28` |

### 3.2 Cards layout — Desktop (1440px)

| Property | EN Desktop | AR Desktop |
| --- | --- | --- |
| `Cards` frame | `x80, y302, 1280 × 536` | `x80, y318, 1280 × 536` |
| Layout | horizontal, `WRAP`, gap `20px`, clips content | same |
| Card size | four fixed `630 × 258` | four fixed `630 × 258` |
| Visual positions | 01 `(0,0)`, 02 `(650,0)`, 03 `(0,278)`, 04 `(650,278)` | 01 `(650,0)`, 02 `(0,0)`, 03 `(650,278)`, 04 `(0,278)` |
| Reading order | row-major left→right: 01, 02, 03, 04 | RTL row-major right→left: 01, 02, 03, 04 |
| Card shell | radius `36`, padding `18` all sides, border inside `1px`, clips content, horizontal auto-layout gap `24`, fixed `630 × 258` | same |
| Photo | `x19, y19, 240 × 220`, radius `26`, image `FILL` (`object-fit: cover`) at left | `x371, y19, 240 × 220`, radius `26`, at right (body first at left) |
| Body | `x283, y57.5, 328 × 143`; vertical auto-layout, gap `10` | `x19, y57, 328 × 144`; vertical auto-layout, gap `10`, cross-axis end (right) |
| Top row | `328 × 42`; horizontal `SPACE_BETWEEN`, center aligned; index left, icon right | `328 × 42`; index right, icon left |
| Index | `x0, y6` inside row | `x289, y6` inside row (visible width depends on digits) |
| Icon circle | `x286, y0, 42 × 42`, radius `999`, padding `10`; 22×22 vector centered | `x0, y0, 42 × 42` |
| Title | `y52, 328 × 30` (`h=29` AR) | `y52, 328 × 29`; right-aligned |
| Description | `y92, 328 × 24` (EN) | `y91, 328 × 26` (AR) |
| CTA | `y126, 107 × 17` (EN) | `y127, x217, 111 × 17` (AR) |
| Body vertical centering | card inner height `220`; body `143` → y`57.5` | card inner height `220`; body `144` → y`57` |

### 3.3 Cards layout — Mobile (390px)

| Property | EN Mobile | AR Mobile |
| --- | --- | --- |
| `Cards` rail | `x20, y185, 350 × 361` (proto `385`), clips content, overflow `HORIZONTAL`, gap `14`, no wrap | `x20, y196, 350 × 362`, clips content, overflow `HORIZONTAL`, gap `14`, no wrap |
| Card size | four fixed `276 × 361` Hi-Fi (Prototype `276 × 385`) | four fixed `276 × 362` |
| Visual positions | 01 `x0`, 02 `x290`, 03 `x580`, 04 `x870` (LTR) | 04 `x0`, 03 `x290`, 02 `x580`, 01 `x870` (visual left→right; logical 01→04 reads right→left) |
| Card shell | radius `28`, padding `14` all sides, border inside `1px`, clips content; vertical auto-layout gap `14`; fixed `276 × 361` | same; fixed `276 × 362` |
| Photo | `x15, y15, 246 × 180`, radius `20`, image `FILL` | same |
| Body | `x15, y209, 246 × 161` for card 01 (two-line EN description); `246 × 137` for 02–04; vertical gap `10` | `x15, y209, 246 × 138` for all four; vertical gap `10`, cross-axis end (right) |
| Top row | `246 × 42`; index left, icon right | `246 × 42`; index right, icon left |
| Icon circle | `42 × 42`, radius `999`, padding `10`, `x204` | `42 × 42`, `x0` |
| Title | `y52, 246 × 24` | `y52, 246 × 23`; right-aligned |
| Description | `y86, 246 × 48` for card 01; `246 × 24` for 02–04 | `y85, 246 × 26` for all four; right-aligned |
| CTA | `y144` in card 01 body; `y120` in 02–04 | `y121, x135, 111 × 17`; right-aligned |

**Hi-Fi vs Prototype height discrepancy (evidence):** Hi-Fi EN cards are fixed `361px` (`layoutSizingVertical: FIXED`), but card 01's body is `161px`, so `209 + 161 = 370` extends `9px` past the `361px` clipped card; the `View details  →` line (`card y 353–370`) is clipped at the bottom. Prototype EN cards are all `385px` (`Cards` `350 × 385`, section `634px`), so card 01 fits fully and cards 02–04 receive extra bottom whitespace. AR Prototype cards match Hi-Fi (`362px`) because all AR bodies are `138px`. See D5 for the derived resolution.

---

## 4. Typography and exact copy — Figma evidence

### 4.1 Text styles

Letter spacing values below are Figma percent units of font size (e.g., `-2%` = `-0.02em`; `14%` = `0.14em`).

| Element | EN (Montserrat/Poppins) | AR (Changa/Tajawal) |
| --- | --- | --- |
| Eyebrow label | Montserrat SemiBold 600; `13px / 140%`, letter spacing `14%` desktop; `12px / 140%`, `14%` mobile | Tajawal Bold; `13px / 150%`, letter spacing `0` desktop; `12px / 150%`, `0` mobile |
| Title | Montserrat ExtraBold 800; `48px / 98%`, letter spacing `-2%` desktop; `30px / 102%`, `-2%` mobile; left-aligned, two lines | Changa ExtraBold 800; `46px / 118%`, letter spacing `0` desktop; `29px / 125%`, `0` mobile; right-aligned, two lines |
| Card index | Montserrat ExtraBold 800; `30px / 100%` desktop; `22px / 100%` mobile; Western digits `01`–`04` | Montserrat ExtraBold 800; `30px / 100%` desktop; `22px / 100%` mobile; Western digits `01`–`04` |
| Card title | Montserrat Bold 700; `24px / 125%` desktop; `19px / 125%` mobile; left | Changa Bold 700; `23px / 125%` desktop; `18px / 125%` mobile; right |
| Card description | Poppins Regular; `15px / 160%` desktop & mobile; left | Tajawal Regular; `15px / 175%` desktop & mobile; right |
| CTA label | Poppins SemiBold 600; `14px / 120%`; left | Tajawal Bold 700; `14px / 120%`; right |

All text uses `textAlignVertical: TOP`; title text boxes are `HEIGHT` auto-resize in Figma. Line heights are percent values in Figma, not fixed pixel heights.

### 4.2 Exact EN copy

| Slot | Exact text |
| --- | --- |
| Eyebrow | `CHOOSE OUR PATH` |
| Title (two runs) | `Choose our path` + line break + `to fitness.` (accent run `to fitness.`) |
| 01 | `Strength Training` / `Build muscle and increase stamina.` |
| 02 | `Cardio Blast` / `Heart health and weight loss.` |
| 03 | `Flexibility` / `Clarity, mobility, and recovery.` |
| 04 | `Personal Coaching` / `One-to-one trainer support.` |
| Card CTA (all four) | `View details  →` — exact string has **two spaces** before `→` |

### 4.3 Exact AR copy

| Slot | Exact text |
| --- | --- |
| Eyebrow | `اختر مسارك` |
| Title (two runs) | `اختر طريقك` + line break + `نحو اللياقة.` (accent run `نحو اللياقة.`) |
| 01 | `تدريب القوة` / `ابنِ العضلات وارفع تحمّلك.` |
| 02 | `كارديو بلاست` / `صحة القلب وخسارة الوزن.` |
| 03 | `المرونة` / `صفاء، مرونة، واستشفاء.` |
| 04 | `التدريب الشخصي` / `دعم فردي من مدربك.` |
| Card CTA (all four) | `عرض التفاصيل ←` |

Preserve all Arabic diacritics (`ابنِ`, `تحمّلك`), the Arabic comma `،` in card 03, the final periods, the Western `01`–`04` indices in AR, and the left-pointing arrow `←` in the AR CTA. The AR CTA sits at the inline end (right) of the card body; the AR arrow keeps its Figma leftward direction.

---

## 5. Visual, theme, and glass specification — Figma evidence

### 5.1 Page background and token mapping

The section root is transparent; the Services page frame is `#140A24` in Dark and `#FFF6EE` in Light, matching `bg/base`. Every Figma color maps to an existing C2 token (confirm exact values in `src/app/globals.css` / `DESIGN_SYSTEM.md`):

| Role | Dark | Light | Token / note |
| --- | --- | --- | --- |
| Section root | transparent | transparent | page `bg/base` visible |
| Eyebrow dot | `#FF2E88` | `#E0156F` | `--c2-accent-pink` |
| Eyebrow label | `#FF5BA3` | `#C8125F` | `--c2-accent-text` |
| Title primary run | `#FFF6EE` | `#140A24` | `--c2-text-primary` |
| Title accent run | `#FF2E88` | `#E0156F` | `--c2-accent-pink` |
| Card fill | `#FFFFFF` at `6%` opacity | `#FFFFFF` at `62%` opacity | glass; theme-dependent custom value |
| Card stroke (inside, `1px`) | `#FFFFFF` at `14%` opacity | `#FFFFFF` at `95%` opacity | glass; theme-dependent custom value |
| Card backdrop blur | `BACKGROUND_BLUR` radius `24` | same | `backdrop-filter: blur(24px)` |
| Card drop shadow | `#140533` at `18%`, radius `50`, spread `-10`, offset `0 20` | `#592175` at `12%`, radius `50`, spread `-10`, offset `0 20` | theme-dependent custom value |
| Card index | `#FF5BA3` | `#C8125F` | `--c2-accent-text` |
| Icon circle fill | `#FF2E88` | `#E0156F` | `--c2-accent-pink` |
| Icon vector stroke | `#FFFFFF` | `#FFFFFF` | fixed white; SVGs include white stroke |
| Card title | `#FFF6EE` | `#140A24` | `--c2-text-primary` |
| Card description | `#CFC3E0` | `#4B3A63` | `--c2-text-secondary` |
| Card CTA | `#FF5BA3` | `#C8125F` | `--c2-accent-text` |

Notes:
- Note the distinction between `--c2-accent-pink` (title accent, eyebrow dot, icon circle) and `--c2-accent-text` (eyebrow label, card index, CTA) in both themes. In Light they differ (`#E0156F` vs `#C8125F`); in Dark both resolve to `#FF5BA3`/`#FF2E88` pairs above.
- Card fill opacity and shadow are not global semantic tokens; define component-scoped custom properties rather than editing `globals.css` or hardcoding raw values across JSX.
- The card's `1px` inside stroke adds to the `18px`/`14px` padding, which is why child content starts at `19px` desktop / `15px` mobile from the card's outer edge. Implement with `box-sizing: border-box; border: 1px solid …; padding: 18px` (or `14px`) to reproduce.
- Card radius `36px` desktop / `28px` mobile; photo radius `26px` desktop / `20px` mobile; icon circle `42px` radius `999px` with `10px` padding around the `22×22` icon.
- Card `overflow: hidden` clips content and photo corners; keep border/fill/blur/shadow on the card shell.
- There is no separate hover/focus/pressed visual variant in Figma. Any hover/focus glass/shadow enhancement is derived (section 7).
- AR photo and body side swap: desktop photo at right, body at left; AR mobile photo stays on top like EN.

### 5.2 Photo treatment

- All 8 variants use `IMAGE FILL` (`object-fit: cover`, center crop) in every card; no dark/light duplicate images, no mirrored photo, no photo overlay/tint. Dark glow in the photos is part of the images themselves.
- Desktop photo frame `240 × 220` (radius `26`); mobile `246 × 180` (radius `20`). The square 1024×1024 source is center-cropped; do not stretch.

---

## 6. Verified local assets

All files were copied from C2 Figma exports / already-verified C2 assets to `public/images/services/` and verified locally (format, intrinsic dimensions/viewBox, byte length, SHA-256). Use only these local paths.

| Local path | Intrinsic / format | Bytes | SHA-256 | Figma source / use |
| --- | --- | --- | --- | --- |
| `public/images/services/strength-training.png` | PNG `1024 × 1024`, opaque 24-bit RGB | 1,367,449 | `bbb81095d0773db8644ffa4cac721387b995ec71d1e3769bc3643e74ead4eb1d` | Card 01 image hash `8ca70ee7c17c1753daaab59c67d3bc2f3aa42c9e`; byte-identical to `public/images/about/who-we-are/photo-main.png`; neon-lit gym rack with black hexagonal dumbbells |
| `public/images/services/cardio-blast.png` | PNG `1024 × 1024`, opaque 24-bit RGB | 1,571,415 | `d34c82f60bed8b5563690af845026205e5224e1b10fc6ff79b8d52a3d4ee9b3f` | Card 02 image hash `c2dba725edae38160e7a54df6842c87ab32a5273`; byte-identical to `public/images/about/experience/banner.png`; row of treadmills beside tall windows in a purple/pink neon-lit gym |
| `public/images/services/flexibility.png` | PNG `1024 × 1024`, opaque 24-bit RGB | 1,531,074 | `d640976cc0b2888962bf6bc4def13538901354acc5801e58d3c67d60cdd52519` | Card 03 image hash `305f0c7c3d94e20722a922f0b9c67e0b74082510`; byte-identical to `public/images/about/who-we-are/photo-secondary.png`; rolled purple yoga mats, blocks, and strap in a studio |
| `public/images/services/personal-coaching.png` | PNG `1024 × 1024`, opaque 24-bit RGB | 1,526,894 | `a4b3d0b0ea8ea12d98da14bcdc0143e1a4131a03b928d7e14523f93187252da7` | Card 04 image hash `055ff6e0151e9924b39c810e1bb4ea04fa9a28d2`; new export; black kettlebell, fitness tracker watch, and clipboard with workout checklist on a bench in a neon-lit gym |
| `public/images/services/icon-strength.svg` | SVG `22 × 22`, viewBox `0 0 22 22` | 384 | `fd2531d209f50bd7ff33e925675fe099bbe146fefa35f45eacad1061d2ff6415` | Card 01 barbell vector (white stroke `1.8`, round cap/join, round linejoin) |
| `public/images/services/icon-cardio.svg` | SVG `22 × 22`, viewBox `0 0 22 22` | 759 | `0c723be5d6febdba443b6cb65f593471e3af9e010814cd5f6fc7b7c691eff464` | Card 02 heart vector (white stroke `1.8`, round cap/join) |
| `public/images/services/icon-flexibility.svg` | SVG `22 × 22`, viewBox `0 0 22 22` | 566 | `9d23edcb11387087da9bba73b4690811e87a8c43a6bf13d20a7f31ab43b74655` | Card 03 leaf/stretch vector (white stroke `1.8`, round cap/join) |
| `public/images/services/icon-coaching.svg` | SVG `22 × 22`, viewBox `0 0 22 22` | 761 | `6c9f27eca6f3ba58b6826b92a3de73c0d45b9bf4e5a5d83accb76de2afacd46e` | Card 04 person vector (white stroke `1.8`, round cap/join); byte-identical to `public/images/about/values/personalization.svg` |

### 6.1 Usage notes

- All four photo hashes are identical across every locale, breakpoint, and theme. AR does not mirror or swap images; only the photo box position moves from left to right on desktop.
- Use `next/image` with `fill` and `object-fit: cover`, or explicit responsive boxes matching the ratios above; preserve center crop and rounded clipping. Keep sizes attributes honest so mobile does not download oversized variants unnecessarily.
- Suggested meaningful alt text (derived implementation copy, not Figma text; confirm with content owner):
  - Strength: `Hexagonal dumbbells on a rack in a neon-lit gym.`
  - Cardio: `Row of treadmills beside tall windows in a purple and pink neon-lit gym.`
  - Flexibility: `Rolled yoga mats, blocks, and a strap arranged on a studio floor.`
  - Coaching: `Clipboard with a workout checklist, a kettlebell, and a fitness tracker on a gym bench in neon lighting.`
- The four icons duplicate the card title meaning and can be decorative: render the image/SVG with `alt=""` / `aria-hidden="true"`. If a card becomes a single link, consider `alt=""` inside the link or give the link an accessible name from its heading so the name is not bloated with duplicate alt/desc/CTA text (derived accessibility choice).
- SVGs include `stroke="white"` and `width/height="22"`, `viewBox="0 0 22 22"`, `preserveAspectRatio="none"`, `style="display: block;"`. Render at `22×22` inside the `42×42` pink circle with `10px` padding; do not recolor strokes (they are white in both themes) and do not distort outside the square viewBox.
- No hotlinks, temporary Figma URLs, generated substitutes, C1/C3 assets, or unapproved fonts/icons.

---

## 7. Interactions, motion, and reduced motion

### 7.1 Interactions — Figma evidence

- **Click navigation:** In every Hi-Fi variant, each `Service card` frame and its CTA text (`View details  →` / `عرض التفاصيل ←`) has `ON_CLICK → NODE NAVIGATE`, `transition: DISSOLVE`, `easing: EASE_OUT`, `duration: 0.35s`, `resetScrollPosition: true`. No click target is assigned to the photo, index, icon, title, or description separately; the whole card is clickable.
- **Prototype parity:** All 8 Prototype `02 Services` sections reproduce the same 8 `ON_CLICK` reactions (card + CTA per card) and the same `DISSOLVE / EASE_OUT / 0.35s / resetScrollPosition: true`. Destination is the matching locale/breakpoint/theme `Service Details` frame (table in 2.1). Every one of the four cards in a given variant uses the same destination; no per-service destination exists in the inspected data.
- **No other interactions:** No hover/pressed/focus states, no while-hover reactions, no scroll-to/overlay/URL actions, no navigation from the index or icon. `get_motion_context` for `4303:120560` returned `nodes: []`; no keyframes/animations are authored in the section.
- **Mobile rail:** The mobile `Cards` frame has `overflowDirection: HORIZONTAL` and `clipsContent: true`, with four off-frame cards (`x 290/580/870`), but the Prototype has **no drag/scroll/snap action or scroll settings** authored. The static prototype frame only shows the clipped left portion. See D3 for the derived web behavior and the AR initial-position caveat.
- **Card destination issue:** Figma's Service Details target is one generic frame per variant; it does not define four service-detail pages or URLs. The app has only a dynamic `[section]` route and no service-detail routes. Do not invent URLs or business behavior. See D2.

### 7.2 Motion — derived implementation decision

Figma exposes no section animation; only the 350ms ease-out dissolve on click is authored. Per project rules, add intentional, subtle motion without new dependencies:

- **Section header:** one-time fade + `8–14px` upward translate on entry/view for eyebrow and title, opacity/transform only, roughly `420–520ms` ease-out; optionally a small delay between eyebrow and title.
- **Cards:** staggered one-time fade + `12–18px` upward translate (e.g., `60–80ms` per card, total under ~700ms), or one subtle reveal for the group. No looping float, pulsing glass, or continuous gradient animation.
- **Card hover / focus (derived, only if cards have a real destination):** lift `2–4px`, deepen shadow/brighten border slightly, and optionally scale the photo by `1.02–1.03` inside its clipped frame; `180–240ms` ease-out, transform/opacity only. CTA arrow can nudge `2px` inline. Focus-visible uses the existing `2px solid var(--c2-accent-orange)` ring with `3px` offset; never remove focus indication. If D2 keeps cards unbound, do not add clickable hover/focus styling (no pointer cursor, no lift) so the card does not promise a non-existent action.
- **Prototype navigation transition:** the authored `350ms` ease-out dissolve can inform an optional CSS fade for in-page reveal/state transitions, but Next.js route changes are not authored here and no fake route transition is required.
- Keep `backdrop-filter: blur(24px)` static; do not animate `filter`/blur. Avoid hover transforms on the whole glass card if it causes expensive repaints on low-end devices; keep card transition to shadow/border/transform.

### 7.3 Reduced motion

`@media (prefers-reduced-motion: reduce)` must show header, eyebrow, cards, and all text immediately at final state (`opacity: 1`, no transform/animation), with no staggered delays, no hover lift/scale/arrow nudge motion (color/shadow changes without movement are acceptable), and native rail scrolling without smooth/animated behavior (`scroll-behavior: auto`). If a JS viewport observer/hook is used, keep a no-JS/failed-observer fallback where every card is visible and clean up observers/listeners on unmount. No content may remain hidden in reduced motion.

---

## 8. Responsive and RTL guidance

### 8.1 Figma vs derived responsive behavior

**Figma evidence:** exact `390px` Mobile (`276px` cards, `350px` rail, `20px` inline margins) and `1440px` Desktop (`630px` cards, `1280px` grid, `80px` inline margins) only. No formal C2 breakpoint tokens exist.

**Derived implementation choices (recommended):**
- **Mobile (`< 768px`):** keep the Figma rail behavior: inline padding `20px`, rail width `calc(100% - 40px)` (at 390 = `350px`), `overflow-x: auto`, `overscroll-behavior-inline: contain`, `display: flex`, gap `14px`, `scroll-snap-type: x mandatory`, hidden scrollbar, cards `flex: 0 0 auto`. Keep the Figma card width `276px` at 390 (or a narrow-width clamp such as `clamp(248px, 70.77vw, 276px)` so 320px screens still show a hint of the next card); let photo width fill the card's inner width while preserving the `246 / 180` ratio, and photo height scale proportionally (at 390 exactly `246 × 180`). At 390, section padding `64px` block / `20px` inline, title/eyebrow mobile sizes, and card radii `28px`/photo `20px`; below 360px keep text unclipped (allow natural wrapping or a modest title scale `~28px` EN/AR if needed) and verify 320px.
- **Mobile card height (derived resolution of D5):** do not hard-code `361px`/`362px`. Let card content determine height and make all cards in the rail equal height (CSS flex `align-items: stretch` on the rail with cards `display: flex; flex-direction: column`), matching Prototype's EN `385px` intent and preventing the Hi-Fi CTA clipping. Under D1 fallback fonts, heights change: no fixed heights, no clipping, allow the tallest card to set the shared height per locale. Verify CTA bottom padding remains visibly balanced (Figma Prototype puts `~14–15px` below the tallest body).
- **Tablet / small desktop (`768px–1279px`, derived):** switch from the rail to a vertical stack of full-width horizontal cards (or a single centered column up to `~960px`), keeping the desktop card structure (`240×220` photo at inline start, flexible body with gap `24`, pads `18px`, radius `36px`, two-line header). Use horizontal inline padding scaling from `40px` at 768 to `80px` at 1440; title/eyebrow scale between mobile and desktop values with `clamp()`. This avoids cramming two 630px cards at widths that cannot fit them and avoids shrinking the photo/body below readable measures. If a 2-column grid is preferred earlier, verify card body width ≥ ~260px and no title/description wrapping overflow.
- **Desktop (`≥1280px` / resolve to 1440):** two-column grid (`grid-template-columns: repeat(2, minmax(0, 1fr))`, gap `20px`), max grid width `1280px` centered; cards fill the grid column with `min-height: 258px` and auto height (content fits at 1440 exactly `630×258`). Inline section padding resolves to `80px` at 1440; use fluid padding (`clamp(40px, 5.56vw, 80px)`) at intermediate widths. Section block padding resolves to `120px` desktop / `64px` mobile, with gap `56px` desktop / `28px` mobile.
- **`1920px+`:** keep the section background full-bleed, center a max `1440px` stage / max `1280px` content grid; do not stretch cards or photos beyond `630×258` (or allow max-width 1280 grid with fluid gap only if verified); keep base-color gutters visible.
- **Card body responsiveness:** never set fixed text heights; preserve the desktop body gap `10px`, `padding`/radius values, and wrap behavior. At 1440 EN card 02/03/04 match; AR bodies are slightly taller (`144px` vs `143px` desktop, `138px` mobile) because of Changa/Tajawal metrics. Under D1 fonts, auto layout or `min-height` must absorb differences. Use logical properties (`padding-inline`, `margin-inline`, `inset-inline-*`, `text-align: start/end`) and ensure no horizontal page overflow at any width.
- **Rail clipping detail:** Figma's mobile `Cards` frame is itself `350px` wide and clips overflow at its bounds (`x20…370` at 390), not at the full 390 viewport. If matching the desktop/mobile crop closely, place the scroll viewport at width `calc(100% - 40px)` with `20px` inline margins and clip inside it (hidden scrollbar); if you prefer an edge-to-edge peek, treat that as a documented deviation. Either way, keep all four cards reachable by touch swipe, wheel/trackpad, and keyboard/AT (native scroll container or buttons).
- **Pointer drag:** Figma does not specify drag. If the owner approves pointer drag on the rail, reuse `src/hooks/use-horizontal-drag.ts` (`useHorizontalDrag(locale === "ar")`, plus `allowLinkDrag`/`data-drag-link` if cards become links) rather than adding a new hook or custom drag logic. Otherwise rely on native horizontal scroll (`overflow-x: auto` + snap). See D3.

### 8.2 RTL requirements

- Use the existing provider (`data-locale`, `dir`, `lang`); do not mirror the section, images, or layout with `scaleX(-1)`. Use logical CSS so AR naturally flips order and alignment while preserving exact AR typography.
- **Header AR:** inner header cross-axis end, eyebrow and title right-aligned. Eyebrow visual order is label on left, pink dot on right (`dot` right). A DOM order `[dot, label]` with flex row inside `dir="rtl"` produces dot at inline-start (right) and label left; verify it matches the Figma coordinates. Title two lines right-aligned with Changa ExtraBold `46px/118%` desktop / `29px/125%` mobile, no negative tracking.
- **Desktop AR cards:** grid flows RTL: 01 right-top, 02 left-top, 03 right-bottom, 04 left-bottom. Card internal row flows RTL: photo at inline-start (right), body at left; inside the body, index/icon row has icon left and index right; title, description, CTA right-aligned; CTA arrow is left-pointing `←`. Headings/titles/description metrics are AR-specific (Changa/Tajawal, not EN Montserrat/Poppins).
- **Mobile AR cards:** visual left-to-right order in the Figma frame is `04, 03, 02, 01` (logical 01→04 reads right-to-left), with each card's photo top, icon left / index right, text right-aligned. In a natural `dir="rtl"` horizontal flex scroller with DOM order 01→04, the initial inline-start view places card 01 at the right edge with a peek of card 02 at the left — the correct logical first card. The static Figma frame's `x=0` crop shows card 04 first because Figma renders overflowing children from x=0 and the prototype authors no scroll behavior. Recommended derived behavior: initial inline-start view showing 01 first; confirm this AR initial-position choice with the owner (D3). Do not mirror card surfaces.
- **AR mobile body heights:** all bodies are `138px` in Figma (no two-line description at width 246 with Tajawal); under D1 fonts, still auto-size equal-height cards.
- **Mixed text/digits:** indices stay Western `01`–`04` even in AR; do not convert to Arabic-Indic numerals. Keep `View details  →`/`عرض التفاصيل ←` exact per locale, not swapped by CSS.
- Test Arabic shaping and diacritics (`ابنِ`, `تحمّلك`), RTL eyebrow order, card order, CTA arrows, wrapping at 320–430, 768–1024, 1280–1440, 1920+, and both themes with locale/theme switching independent through `SitePreferencesProvider`.

---

## 9. Dependencies and integration notes

- **Shell:** `src/app/layout.tsx` already mounts `SitePreferencesProvider → Navbar → page content → GlobalCTA → Footer`. Place `02 Services` inside the Services page content; never duplicate Header, Footer, or GlobalCTA.
- **Current route state:** `src/app/[section]/page.tsx` currently renders `RouteHeading` plus, for `section === "services"`, the existing Home `ServicesSection` (`src/components/home/services/ServicesSection.tsx`). Shared `PageHero` (`src/components/shared/page-hero.tsx`) exists separately. This research does not modify routes; the Services page implementation will need to compose the approved PageHero + this Services section + CTA according to the owner's scope and preserve existing page behavior until then. See D2 for card destinations.
- **Section adjacency:** Services page order is `01 Hero → 02 Services → CTA`. The root is transparent over `bg/base`; its own `120px` desktop / `64px` mobile block padding supplies section spacing. Do not add an outer section margin that breaks the band. CTA and shared PageHero are out of scope.
- **CSS tokens:** reuse `src/app/globals.css` variables (`--c2-bg-base`, `--c2-text-primary`, `--c2-text-secondary`, `--c2-accent-pink`, `--c2-accent-text`, focus ring). The glass fill/stroke/shadow values above are exact Figma colors with no corresponding global token; declare component-scoped custom properties in `services.module.css` rather than editing `globals.css` or scattering raw colors through JSX. Theme switching is handled by `:root[data-theme="dark"]`/`[data-theme="light"]` and provider `data-theme`; do not add a new theme system.
- **Fonts:** `public/fonts` contains only Rubik, Caveat Brush, and Marhey (plus OFL files). Montserrat, Poppins, Changa, and Tajawal are absent. Do not add dependencies/font files or Google Fonts without approval. See D1.
- **Client boundary:** the section can be server-rendered if cards have no click behavior and CSS-only scroll/motion is used (except theme/locale copy needs the existing client provider if not passed from server). Use a client boundary only where needed for the existing locale hook, `useHorizontalDrag`, or viewport-triggered JS motion. Reuse existing C2 hooks (`useSitePreferences`, existing entrance hook if useful) and avoid new animation packages. No GSAP/Framer Motion/icon package is needed; use verified SVGs and `next/image`.
- **Icons:** use the four local SVGs under `public/images/services/`; do not recreate with an icon library. Because they contain a literal white stroke, keep them on the pink icon circle only.
- **Image optimization:** photo PNGs are ~1.37–1.57 MB each (1024²); use `next/image` responsive sizing, correct `sizes` (`(max-width: 767px) 276px`, desktop `240px`), and avoid loading duplicate theme copies. Lazy-load below-fold images by default (section is below Hero); do not preload all four eagerly unless the approved page composition requires it.
- **Figma evidence artifacts:** no frame screenshots are available; verify glass appearance, backdrop-filter support, crops, and AR/RTL in browser during implementation. The temporary Figma asset URLs used only to copy files must never appear in source.

---

## 10. Owner decisions required

### D1 — Typography conflict (blocking typography choice)

**Evidence:** `DESIGN_SYSTEM.md` and `globals.css` approve Rubik, Caveat Brush (EN accent), and Marhey (AR accent). Figma uses Montserrat ExtraBold/SemiBold/Bold + Poppins Regular/SemiBold (EN) and Changa ExtraBold/Bold + Tajawal Regular/Bold (AR). None of those font files exist locally. Do not use remote Google Fonts.

**Options / recommendation:**
- **Option A (recommended, consistent with shared PageHero/About D1):** use the approved local stack — map headings/display/card titles to Rubik ExtraBold/Black and eyebrow/description/CTA to Rubik Medium/SemiBold/Regular; use Marhey only if the owner explicitly expands its role. Keep local assets/tokens; let card/body heights auto-size and re-verify wrapping/heights since line metrics differ from Figma. Record the visual divergence; update `DESIGN_SYSTEM.md` only if the owner approves this rule.
- **Option B:** owner approves locally supplied woff2 files for Montserrat 600/700/800, Poppins 400/600, Changa 700/800, and Tajawal 400/700 with OFL licenses, updates `@font-face` in `globals.css`, and updates `DESIGN_SYSTEM.md`. This is required for closest Figma text metrics and exact line wrapping.
- **Option C (not recommended):** mixing an unapproved display font with Rubik body.

Do not silently choose a font stack. Because Figma mobile card 01 depends on description wrapping to two lines, re-check mobile equal-height behavior under the chosen fonts.

### D2 — Card destinations / service-detail routes (blocking for clickable cards)

**Evidence:** Figma gives every card and CTA an `ON_CLICK` navigation to a single Service Details frame per locale/breakpoint/theme; it defines no four distinct detail destinations and no URL/route names. The current app has no service-detail route (only `src/app/[section]/page.tsx` with `/services`), and project rules prohibit inventing routes or business behavior.

**Options / recommendation:**
- **Option A (recommended until destinations are supplied):** make cards non-interactive presentational content (no link/button semantics, no pointer cursor, no hover lift), keeping the CTA text styled as designed but not bound. Report that card destinations/routes are missing. Update the section once destinations are approved.
- **Option B:** owner supplies approved per-service destinations/URLs (four localized service-detail routes or a shared target behavior) and decides whether each card navigates to its own detail page or all cards temporarily go to one generic destination. Then implement real accessible links/buttons wrapping the full card (or with a stretched link and proper accessible name), keyboard/focus states, and route transition behavior consistent with the approved app routing. This likely needs a client boundary only for motion/drag, not for static links.
- **Option C (not recommended):** guess `/services/strength-training`-style slugs or link all cards to `/services` / placeholders. That invents unapproved routes and behavior.

Do not bind the card click until the owner chooses and supplies exact destinations. If Option B is selected, preserve the full-card click target and ensure keyboard users can activate every card including offscreen rail cards.

### D3 — Mobile rail interaction and AR initial position (implementation choice)

**Evidence:** Mobile `Cards` uses horizontal overflow clipping in both Hi-Fi and Prototype, but Prototype has no drag, scroll, snap, or other reactions. In AR Mobile the Figma frame's static crop shows card 04 at x=0 with 03 peeking, while logical reading order is 01→04 from right to left. Existing project drag hook is `src/hooks/use-horizontal-drag.ts`.

**Recommendation:**
- Implement the rail as a native horizontal scroll/snap container with hidden scrollbar, touch/trackpad/keyboard reachability, and auto-height equal cards. If pointer dragging is required by the owner, reuse `useHorizontalDrag(locale === "ar")` (never a new drag hook) and handle link click suppression via the hook's link-drag option/data attribute if cards are links.
- For AR, start at the natural RTL inline-start showing card 01 on the right (logical first card), rather than reverse-ordering cards to show 04 first; document this as a derived choice because Figma's prototype has no scroll position behavior. If the owner wants the Figma static crop (04 at left) as the initial state, set initial scroll accordingly and document the deviation; either way all four cards must be reachable.

### D4 — Motion and hover states (implementation decision)

**Evidence:** No Figma animations/keyframes or hover/focus variants exist in `02 Services`; only the 350ms ease-out dissolve on prototype click. Project requires intentional section-appropriate motion.

**Recommendation:** approve the subtle one-time header/card reveal and optional interactive hover/focus treatment in section 7.2, using opacity/transform only, no continuous motion, no new dependency, and explicit `prefers-reduced-motion` final state. If cards stay unbound (D2 Option A), keep them non-interactive with no hover lift/cursor; still apply the entrance reveal (or keep static if the owner prefers). Prototype's 350ms ease-out dissolve can be referenced but does not mandate a fake transition.

### D5 — Mobile card height discrepancy (blocking visual fidelity choice)

**Evidence:** Hi-Fi EN mobile cards are fixed `361px`, which clips card 01's bottom CTA (`9px` overflow in the `161px` body); Prototype EN mobile cards are equal `385px` and show the full CTA. AR mobile is `362px` in both and fits (all bodies `138px`).

**Recommendation:** follow the Prototype intent: do not fix card height to `361px`/`362px`; auto-size cards and make all cards in the rail equal to the tallest card's height (at Figma fonts EN `385px`, AR `362px`; exact values will vary under D1 fonts). Verify the CTA is never clipped and shorter cards have balanced bottom padding. Do not ship the Hi-Fi clipped card 01.

---

## 11. Acceptance criteria for implementation

**Scope / architecture**
- [ ] Only the approved Services `02 Services` scope is implemented; shared shell, shared PageHero, CTA, Services page routing beyond approved scope, and unrelated uncommitted work are untouched.
- [ ] One reusable Services section component + CSS Module following existing C2 conventions; no duplicate Header/Footer/GlobalCTA.
- [ ] No new dependencies, fonts/font files without approval, guessed destinations/routes, or `globals.css` token changes outside approved scope.

**Fidelity and copy**
- [ ] EN copy matches section 4 exactly: `CHOOSE OUR PATH`; `Choose our path` / `to fitness.`; four card titles/descriptions; `View details  →` with two spaces before the arrow.
- [ ] AR copy matches section 4 exactly including diacritics (`ابنِ`, `تحمّلك`), comma `،`, punctuation, Western indices `01`–`04`, and `عرض التفاصيل ←`; AR eyebrow/label/title/body/CTA align right; AR dot sits to the right of the eyebrow label.
- [ ] Desktop 1440 reproduces `1440×958` (EN) / `1440×974` (AR) root, `120/80px` padding, `1280px` header, gap `56px`, `1280×536` grid with four `630×258` cards at gap `20px`; EN positions 01/02 top and 03/04 bottom left→right; AR positions 01/03 right and 02/04 left; photos `240×220` radius `26` on the inline-start side; card/body radii/gaps/padding match section 3.
- [ ] Mobile 390 reproduces `390×610` target (auto-height, no clipped CTA; Prototype height `634` with EN `385` cards if using Figma metrics) / `390×622` AR, `64/20px` padding, gap `28px`, header sizes `93`/`104`, rail width `350px` with `14px` gap and `276px` cards; photos `246×180` radius `20`; card radius `28px`; EN visual order 01→04 LTR, AR logical order 01→04 RTL; all four cards reachable.
- [ ] Theme tokens match section 5: root transparent over `bg/base`; eyebrow dot/icon circle/title accent use `--c2-accent-pink` (`#FF2E88` Dark / `#E0156F` Light); eyebrow label/index/CTA use `--c2-accent-text` (`#FF5BA3` Dark / `#C8125F` Light); titles `--c2-text-primary`; descriptions `--c2-text-secondary`; glass fill `#FFFFFF` 6% Dark / 62% Light, inside border `#FFFFFF` 14% Dark / 95% Light, blur `24px`, shadow `#140533` 18% Dark / `#592175` 12% Light with `50px` blur, `-10px` spread, `0 20px` offset; white icon strokes unchanged in both themes.
- [ ] No fixed text heights; card heights auto-size/equalize so CTA never clips under D1 fonts.

**Assets**
- [ ] Only the eight verified local files under `public/images/services/` are used; no hotlinks/temp URLs/generated substitutes/C1/C3 assets.
- [ ] Photos are cover-cropped in rounded clipped boxes with correct dimensions/aspect ratios; AR does not mirror images; icons render at `22×22` centered in `42×42` pink circles with `10px` padding.
- [ ] Icons are hidden from assistive tech; card photos use meaningful alt text or a documented decorative/link-name decision; no duplicate bloated link names.

**Responsive / RTL / accessibility**
- [ ] 320–430px, 768–1024px, 1280–1440px, and 1920px+ verified in EN/AR and Light/Dark with no overflow, overlap, clipping, or unreachable controls; mobile rail scrolls/snaps/accesses all four cards by touch, keyboard, and AT.
- [ ] AR uses logical/direction-aware layout, correct card order, correct side placement (photo right on desktop, body left), right-aligned AR text metrics, left-pointing CTA arrows, and natural RTL rail handling; theme/locale switching stays independent through the provider.
- [ ] Semantic section heading (`h2` for title), eyebrow as non-heading label, card titles as `h3` (or equivalent heading hierarchy), readable focus-visible states on any controls, contrast verified in both themes; glass card text remains legible in both themes.
- [ ] D2 decision honored: if unbound, cards are non-interactive presentational content; if bound, cards/CTAs are real accessible controls with exact approved destinations, keyboard operation, focus-visible styling, and full-card click target.

**Motion / verification**
- [ ] D4 motion applied with opacity/transform only, one-time entrance, optional hover/focus only when interactive, no continuous motion, cleanup of any JS observers/listeners.
- [ ] `prefers-reduced-motion: reduce` shows all header/cards immediately at final state with no transforms/animations/smooth scrolling and no hidden content.
- [ ] Implementer runs `npm run lint`, `npm run typecheck`, `npm run build`; runs the site and inspects EN/AR × Light/Dark at representative widths (including 320, 390, 768, 1024, 1280, 1440, 1920), rail interaction and card heights, and reports exact results and anything not tested. This research task itself does not modify application code.

---

## 12. Research-only delivery summary

- Added verified local C2 assets under `public/images/services/`: four PNG photos (`strength-training.png`, `cardio-blast.png`, `flexibility.png`, `personal-coaching.png`) and four SVG icons (`icon-strength.svg`, `icon-cardio.svg`, `icon-flexibility.svg`, `icon-coaching.svg`). The first three photos are byte-identical to previously verified About assets; `personal-coaching.png` is the new Figma export.
- Added this research handoff at `research/services/services.md`.
- No application source files were modified; no Figma edits; existing uncommitted work preserved.
- Outstanding owner decisions: D1 typography, D2 card destinations/routes, D3 mobile rail drag/scroll and AR initial position, D4 motion/hover, D5 mobile card height discrepancy. Browser verification of glass/crops/RTL and final fonts remains an implementation step.
