# About — Values — C2 research handoff

**Status:** Research complete; ready for implementation after the owner decisions below.
**Scope:** About page section `03 Values` only, across EN/AR, Desktop/Mobile, Dark/Light.
**Does not include:** shared `PageHero`, `02 Who we are`, `04 Experience`, `CTA`, `00 Header`, `08 Footer`, application source edits, or Figma edits.

**Figma source of truth**
- File: `ey0NSc6JhioBxCabm4aXux` — ANAN Gym Concepts — After changes
- Pages: C2 Hi-Fi EN `2098:4045`, C2 Hi-Fi AR `2098:9874`, C2 Prototype `2042:23483`, C2 Assets `2:24`, C2 Design System page `3:3` (frame `2042:2225`)
- Section name in Figma: `03 Values`

**Method / evidence limits**
- All geometry, copy, fonts, fills, strokes, effects, layout flags, overflow flags, reactions, and animation data below were read read-only from C2 Figma via Figma MCP / Plugin API. No Figma nodes were edited.
- `get_screenshot` and `download_assets` were blocked by Figma with `Looks like you don't have edit access to this file.` Full-frame screenshots were therefore not available. The four SVG icons were obtained from `get_design_context` temporary asset URLs, copied locally, and verified; temporary Figma URLs are not valid runtime references.
- Figma defines only **390px Mobile** and **1440px Desktop**. Intermediate/tablet and 1920px+ behavior below is explicitly **Derived (implementation choice)**.
- Typography values are **Figma evidence**, not the approved project font set. See D1.

---

## 1. TL;DR for the implementer

1. Values is a distinct `bg/surface` band: Dark `#1E1033`, Light `#FFFFFF` (note Light is pure white, not the `#FFF6EE` page base). It sits between the transparent Who We Are and Experience sections.
2. Desktop is a header + four equal-width glass cards in one 4-column row. Mobile is a header + a horizontally overflowing rail of fixed-width glass cards, with the next card peeking.
3. AR is a true RTL layout: header/text right-aligned, cards read `01 → 02 → 03 → 04` from right to left on Desktop, and each card’s icon circle moves to the right while its index moves to the left. Arabic card indices remain Western `01`–`04` in Montserrat ExtraBold as in Figma.
4. All four required local SVG icons are already verified under `public/images/about/values/`. Use only those local files.
5. Figma uses Montserrat + Poppins (EN) and Changa + Tajawal (AR) plus Montserrat for AR indices; the repo only has Rubik, Caveat Brush, and Marhey. Do not add fonts or remote loads without approval. See D1.
6. Mobile Cards have `overflowDirection: HORIZONTAL`, but neither the Hi-Fi nor Prototype defines drag, pagination controls, auto-scroll, or reactions. Native horizontal scrolling is a valid derived choice; if pointer dragging is wanted, reuse `src/hooks/use-horizontal-drag.ts` only. See D2.
7. There are no Figma animations in this section. Motion is an implementation decision; use subtle CSS-only enhancement and honor `prefers-reduced-motion`. See D3.

---

## 2. Scope and node IDs

### 2.1 Section roots and page placement

All page positions are relative to the About Hi-Fi frame. Root sizes are Figma exact at 1440 and 390.

| Variant | About page frame | Section root | Page y | Root size |
| --- | --- | --- | --- | --- |
| EN Desktop Dark | `4303:119871` | `4303:119933` | `1201.45` | `1440 × 629` |
| EN Desktop Light | `4303:120040` | `4303:120102` | `1201.45` | `1440 × 629` |
| EN Mobile Dark | `4303:120209` | `4303:120259` | `1229.56` | `390 × 442` |
| EN Mobile Light | `4303:120367` | `4303:120417` | `1229.56` | `390 × 442` |
| AR Desktop Dark | `4303:134612` | `4303:134674` | `1212.45` | `1440 × 648` |
| AR Desktop Light | `4303:134781` | `4303:134843` | `1212.45` | `1440 × 648` |
| AR Mobile Dark | `4303:134950` | `4303:135000` | `1170.56` | `390 × 455` |
| AR Mobile Light | `4303:135108` | `4303:135158` | `1170.56` | `390 × 455` |

The page order is `00 Header → 01 Hero → 02 Who we are → 03 Values → 04 Experience → CTA → 08 Footer`. Header, Hero, Who We Are, Experience, CTA, and Footer are out of scope.

### 2.2 Representative layer IDs

Coordinates below are local to the immediate parent.

| Variant | Main layers |
| --- | --- |
| EN Desktop Dark `4303:119933` | Header frame `4303:119934`; header stack `4303:119935`; eyebrow frame `4303:119936`; eyebrow text `4303:119938`; title `4303:119939`; grid `4303:119940`; cards at x0 `4303:119941`, x325 `4303:119949`, x650 `4303:119957`, x975 `4303:119965`; card inner top frame `4303:119942` (etc.); indices `4303:119946`, `4303:119954`, `4303:119962`, `4303:119970`; titles `4303:119947`, `4303:119955`, `4303:119963`, `4303:119971` (04 Personalization); bodies `4303:119948`, `4303:119956`, `4303:119964`, `4303:119972` |
| EN Mobile Dark `4303:120259` | Header frame `4303:120260`; header stack `4303:120261`; eyebrow frame `4303:120262`; grid `4303:120266`; cards at x0 `4303:120267`, x290 `4303:120275`, x580 `4303:120283`, x870 `4303:120291`; inner top frames `4303:120268` (etc.) |
| AR Desktop Dark `4303:134674` | Header frame `4303:134675`; header stack `4303:134676`; eyebrow frame `4303:134677`; eyebrow text `4303:134678`; title `4303:134680`; grid `4303:134681`; visual left-to-right cards at x0 (04) `4303:134682`, x325 (03) `4303:134690`, x650 (02) `4303:134698`, x975 (01) `4303:134706`; indices `4303:134684`, `4303:134692`, `4303:134700`, `4303:134708`; titles `4303:134688`, `4303:134696`, `4303:134704`, `4303:134712`; bodies `4303:134689`, `4303:134697`, `4303:134705`, `4303:134713` |
| AR Mobile Dark `4303:135000` | Header frame `4303:135001`; header stack `4303:135002`; eyebrow frame `4303:135003`; eyebrow text `4303:135004`; title `4303:135006`; grid `4303:135007`; visual left-to-right cards at x0 (04) `4303:135032`, x290 (03) `4303:135024`, x580 (02) `4303:135016`, x870 (01) `4303:135008`; indices `4303:135034`, `4303:135026`, `4303:135018`, `4303:135010`; titles `4303:135038`, `4303:135030`, `4303:135022`, `4303:135014`; bodies `4303:135039`, `4303:135031`, `4303:135023`, `4303:135015` |

Light variants mirror the Dark layer structure and node geometry; only token/effect values differ (section 4).

---

## 3. Layout and measurements — Figma evidence

### 3.1 Desktop (1440px)

| Property | EN Desktop | AR Desktop |
| --- | --- | --- |
| Root | `1440 × 629`, fill `bg/surface`, `overflow: hidden` | `1440 × 648`, fill `bg/surface`, `overflow: hidden` |
| Root padding | `120px` block / `80px` inline | `120px` block / `80px` inline |
| Root auto-layout | vertical, gap `56`, cross-axis start (left) | vertical, gap `56`, cross-axis end (right) |
| Header frame | `x80, y120, 1280 × 126`; vertical stack gap `14` | `x80, y120, 1280 × 142`; vertical stack gap `14`, right-aligned |
| Eyebrow | `Montserrat SemiBold 13px`, line-height `140%`, tracking `14%`, `#FF5BA3`; `8px` dot left | `Tajawal Bold 13px`, line-height `150%`, tracking `0`, `#FF5BA3`; `8px` dot right |
| Title | `Montserrat ExtraBold 48px`, line-height `98%`, tracking `-2%`, width `1280`, height `94`, left | `Changa ExtraBold 46px`, line-height `118%`, tracking `0`, width `1280`, right |
| Grid | `x80, y302, 1280 × 207`; horizontal, gap `20` | `x80, y318, 1280 × 210`; horizontal, gap `20`, align start |
| Card width / gap | `305` width; `20` gap; x `0 / 325 / 650 / 975` | same widths/gaps; visual x order is 04 / 03 / 02 / 01 |
| Card height | all four `207` | `184 / 184 / 210 / 184` for visual x order 04 / 03 / 02 / 01; card 02 is taller because its body wraps to two lines; cards are top-aligned, not stretched |
| Card surface | radius `28`, padding `28`, gap `14`, glass + blur `24` + shadow | same; text right-aligned |
| Card top row | `247 × 48`, horizontal, space-between, centered cross-axis | same geometry; icon circle on the right, index on the left |
| Icon circle | `48 × 48`, radius `999`, padding `13`, `#FF2E88`; `22 × 22` white icon vector | same; `#FF2E88 → #E0156F` by theme |
| Index | `Montserrat ExtraBold 28px`, line-height `100%`, `#4A3468` | `Montserrat ExtraBold 28px`, line-height `100%`, `#4A3468`, right-aligned |
| Card title | `Montserrat Bold 20px`, line-height `125%` | `Changa Bold 19px`, line-height `125%` |
| Card body | `Poppins Regular 15px`, line-height `160%` | `Tajawal Regular 15px`, line-height `175%` |

The `Grid` is a horizontal auto-layout frame with four fixed-width `305px` cards. At 1440 the cards plus gaps exactly fill `1280px` (`305×4 + 20×3`). The AR desktop grid height is driven by the tallest card (`210`); do not force all four cards to equal height if reproducing Figma pixel-for-pixel.

### 3.2 Mobile (390px)

| Property | EN Mobile | AR Mobile |
| --- | --- | --- |
| Root | `390 × 442`, fill `bg/surface`, `overflow: hidden` | `390 × 455`, fill `bg/surface`, `overflow: hidden` |
| Root padding | `64px` block / `20px` inline | `64px` block / `20px` inline |
| Root auto-layout | vertical, gap `28`, centered cross axis | vertical, gap `28`, end/right cross axis |
| Header | `x20, y64, 350 × 93`; vertical stack gap `14` | `x20, y64, 350 × 104`; vertical stack gap `14`, right-aligned |
| Eyebrow | `Montserrat SemiBold 12px`, line-height `140%`, tracking `14%`; `8px` dot left | `Tajawal Bold 12px`, line-height `150%`, tracking `0`; `8px` dot right |
| Title | `Montserrat ExtraBold 30px`, line-height `102%`, tracking `-2%`, left | `Changa ExtraBold 29px`, line-height `125%`, tracking `0`, right |
| Grid / rail | `x20, y185, 350 × 193`, horizontal, gap `14`, `overflowDirection: HORIZONTAL`, clips content | `x20, y196, 350 × 195`, horizontal, gap `14`, `overflowDirection: HORIZONTAL`, clips content |
| Cards | four `276 × 193` fixed cards at x `0 / 290 / 580 / 870`; visual order 01 / 02 / 03 / 04 | four `276 × 195` fixed cards at x `0 / 290 / 580 / 870`; visual order 04 / 03 / 02 / 01 |
| Card surface | radius `28`, padding `22`, gap `14`, glass + blur `24` + shadow | same; text right-aligned |
| Card top row | `230 × 48`, icon left / index right | `230 × 48`, icon right / index left |
| Icon circle | `48 × 48`, radius `999`, padding `13`, `#FF2E88`; `22 × 22` white vector | same; `#E0156F` in Light, `#FF2E88` in Dark |
| Index | `Montserrat ExtraBold 28px`, line-height `100%`, `#4A3468` | `Montserrat ExtraBold 28px`, line-height `100%`, `#4A3468` |
| Card title | `Montserrat Bold 18px`, line-height `125%` | `Changa Bold 17px`, line-height `125%` |
| Card body | `Poppins Regular 15px`, line-height `160%` | `Tajawal Regular 15px`, line-height `175%` |

At 390px, the first card is `276px` wide and the `350px` clipped viewport plus `14px` gap exposes `60px` of the next card. In the static EN frame that peek is card 02; in the static AR frame the exposed leftmost cards are card 04 and a peek of card 03 because of the reversed coordinate order. See the RTL note and D2.

The section height differences (`629` vs `648` desktop; `442` vs `455` mobile) come from AR header/typography and the mobile card height. Do not hardcode root heights; let content decide.

---

## 4. Exact copy — Figma evidence

Preserve exact spelling, Arabic diacritics, and punctuation. In the title, the first run is primary-colored and the second run is accent-colored. Indices are Western digits `01`–`04` in both locales as authored in Figma.

| Slot | EN | AR |
| --- | --- | --- |
| Eyebrow | `OUR CORE VALUES` | `قيمنا` |
| Title — primary run | `Values that guide\n` | `قيم توجّه\n` |
| Title — accent run | `everything we do.` | `كل ما نقوم به.` |
| 01 index / title / body | `01` / `Community` / `Building a culture of belonging and encouragement.` | `01` / `المجتمع` / `نبني ثقافة انتماء وتشجيع.` |
| 02 index / title / body | `02` / `Inclusivity` / `Welcoming every body type, ability, and fitness level.` | `02` / `الشمول` / `نرحّب بكل الأجسام والقدرات والمستويات.` |
| 03 index / title / body | `03` / `Innovation` / `Delivering modern training methods and technology.` | `03` / `الابتكار` / `نقدّم أساليب تدريب وتقنيات حديثة.` |
| 04 index / title / body | `04` / `Personalization` / `Shaping programs around each member’s goals.` | `04` / `التخصيص` / `نصمّم البرامج حول أهداف كل عضو.` |

Note the curly apostrophe in EN `member’s`. Logical card order in both locales is `01 Community → 02 Inclusivity → 03 Innovation → 04 Personalization`. On AR Desktop/reading order, this maps right-to-left: 01 at the right, 04 at the left.

---

## 5. Visual and theme specification

### 5.1 Theme tokens

| Role | Dark | Light | Existing token / note |
| --- | --- | --- | --- |
| Section background | `#1E1033` | `#FFFFFF` | `--c2-bg-surface` (`bg/surface`); not page base in Light |
| Primary text (title primary run, card titles) | `#FFF6EE` | `#140A24` | `--c2-text-primary` |
| Secondary text (card bodies) | `#CFC3E0` | `#4B3A63` | `--c2-text-secondary` |
| Eyebrow | `#FF5BA3` | `#C8125F` | `--c2-accent-text` |
| Eyebrow dot, title accent, icon circle | `#FF2E88` | `#E0156F` | `--c2-accent-pink` |
| Card indices | `#4A3468` | `#D6C3B0` | `--c2-border-strong` (matches `border/strong`) |
| Card glass fill | `#FFFFFF` 6% | `#FFFFFF` 62% | `v2/glass`; not currently a global token |
| Card glass stroke | `#FFFFFF` 14% | `#FFFFFF` 95% | `v2/glass-stroke`; `1px` inside |
| Card backdrop blur | `24px` | `24px` | `background blur` effect |
| Card shadow | `#140533` 18% | `#592173` 12% | `0 20px 50px -10px`; Dark `rgba(20,5,51,.18)`, Light `rgba(89,33,115,.12)` |
| Icon vector stroke | `#FFFFFF` | `#FFFFFF` | stays white over the theme-aware pink circle |

All four cards use the same glass recipe. The root fill changes with theme; outer page background remains visible only outside the section because Values fills edge-to-edge with `bg/surface`. Do not replace Light `#FFFFFF` with page-base `#FFF6EE`.

### 5.2 Icon circles

- Size `48 × 48`, radius `999`, padding `13`, background `--c2-accent-pink`.
- Inside each circle is a `22 × 22` line icon with white stroke `1.8`, round line caps and joins, and no fill.
- Top row is `space-between`: EN icon left / index right; AR icon right / index left. A DOM order of icon → index inside a `justify-content: space-between` flex row naturally produces both with RTL.

---

## 6. Verified local assets

All files were copied from C2 Figma exports to `public/images/about/values/` and verified locally (viewBox, byte length, SHA-256, and source path inspection). Use only these local paths.

| Local path | Format / intrinsic | Bytes | SHA-256 | Figma card / meaning |
| --- | --- | --- | --- | --- |
| `public/images/about/values/community.svg` | SVG `22×22`, viewBox `0 0 22 22`, white stroke `1.8`, round caps/joins | 1,036 | `3a8eb54173b366cdc443dfd9a3c0e1d6cbdadad6dc11091554a2635bf420347c` | 01 Community — two-person/users icon outline |
| `public/images/about/values/inclusivity.svg` | SVG `22×22`, viewBox `0 0 22 22`, white stroke `1.8`, round caps/joins | 759 | `0c723be5d6febdba443b6cb65f593471e3af9e010814cd5f6fc7b7c691eff464` | 02 Inclusivity — heart outline |
| `public/images/about/values/innovation.svg` | SVG `22×22`, viewBox `0 0 22 22`, white stroke `1.8`, round caps/joins | 442 | `cf434f4e56c03b78e9e37048a52ae40eb6df1185b2e78ba49185ec2e33dbadea` | 03 Innovation — five-point star outline |
| `public/images/about/values/personalization.svg` | SVG `22×22`, viewBox `0 0 22 22`, white stroke `1.8`, round caps/joins | 761 | `6c9f27eca6f3ba58b6826b92a3de73c0d45b9bf4e5a5d83accb76de2afacd46e` | 04 Personalization — single-person outline |

### 6.1 Usage notes

- Render each icon at `22 × 22` inside its `48 × 48` circle (`13px` padding). Use the local SVG files directly as `<img>`/next-image sources or inline if already established in the implementation; maintain `aria-hidden="true"` / empty alt because the card title and body provide the meaning.
- All icon strokes are baked white. Do not recolor per theme; only the enclosing circle background switches `#FF2E88 ↔ #E0156F`.
- No hotlinks, temporary Figma URLs, generated substitutes, or C1/C3 assets.

---

## 7. Interactions, motion, and reduced motion

### 7.1 Interactions — Figma evidence

- Cards are informational; no card links, buttons, or prototype reactions exist.
- Desktop grid has `overflowDirection: NONE`.
- Mobile grid in both Hi-Fi and Prototype has `overflowDirection: HORIZONTAL`, fixed-width cards, `clipsContent: true`. This establishes horizontal overflow/rail behavior but does **not** define a drag interaction, snapping, dot navigation, arrows, auto-play, or infinite looping.
- Prototype inspection of the About Values frame (`4276:3955` EN, AR equivalent) shows `reactions: 0`; no drag interaction is authored.
- The section root has no interactive controls. Do not make the cards look/click like buttons or invent destinations.

### 7.2 Mobile horizontal rail — derived implementation options (D2)

The Figma overflow evidence supports horizontal browsing on Mobile, but the interaction mechanics are an implementation/owner choice:

- **Option A (recommended): native horizontal scrolling.** Make the rail `overflow-x: auto`, `overscroll-behavior-x: contain`, `scroll-snap-type: x proximity` (or mandatory if owner prefers), cards `scroll-snap-align: start`, with `-webkit-overflow-scrolling: touch` where useful. Provide a keyboard-focusable region (`role="region"` labelled from the section heading via `aria-labelledby`, `tabIndex={0}`) so arrow keys and assistive technology can browse it. No client JavaScript boundary is required, keeping the section server-rendered. The peeking next card provides the visual affordance; do not add unverified dots/arrows.
- **Option B: add pointer dragging.** If the owner explicitly wants click-drag browsing, client-enable the rail and reuse the existing `src/hooks/use-horizontal-drag.ts` with `useHorizontalDrag(locale === "ar")`. Do not write a new custom drag implementation. Attach `dragHandlers` to the rail viewport and suppress native drag selection/cursor appropriately. If controls/buttons are added later, reuse `scrollToInlineStart` from the same hook. This adds a client boundary and should be tested with touch, mouse, pen, and RTL.
- **Do not** use animations or drag handlers to make the rail infinite/auto-advancing; no such behavior is evidenced.

### 7.3 Motion — derived implementation decision

Figma exposes no node animations or keyframes for this section; motion is therefore an implementation choice, not Figma evidence. No new animation package without owner approval. Recommended subtle approach:

- Header reveal: fade + small translate-up (`8–12px`) on entry/view, one time only.
- Cards: fade/translate-up with a small stagger (~50ms between cards), one time only; keep opacity/transform only.
- Mobile rail: native scroll physics only; optional very small scroll-snap. Do not add card hover lift that implies clickability, and do not continuously animate glass, icons, or backgrounds.
- If a viewport-triggered reveal requires JS, keep a no-JS/failed-observer fallback where all content is visible, clean up observers/listeners on unmount, and prefer a small client wrapper over converting the whole page to client code.

### 7.4 Reduced motion

`@media (prefers-reduced-motion: reduce)` must show all cards and header immediately with `opacity: 1`, identity transform, no stagger, and no reveal animation. Disable smooth-scroll animations; native manual scrolling remains available. `src/app/globals.css` has a global reduced-motion rule, but add explicit component-scoped overrides so content is never hidden. No JS listeners/observers may leak.

---

## 8. Responsive and RTL guidance

### 8.1 Figma vs derived responsive behavior

**Figma evidence:** exact 390px Mobile and 1440px Desktop rows only. At 1440, four `305px` cards with `20px` gaps and `80px` inline padding fill the width exactly. At 390, the rail is `350px` wide with `276px` cards and `14px` gaps.

**Derived implementation choices (recommended):**
- Keep exact Figma geometry at `390px` and `1440px`. Do not hardcode root/card heights that could clip when D1 fonts substitute; use Figma values as minimum/reference dimensions and let height grow naturally if text wraps.
- Below `768px`: single-column mobile composition — header then horizontal card rail; inline padding `20px`; header gap `14px`; root block padding `64px`; card width `276px` (at narrower viewports below ~316px, cap to `min(276px, calc(100vw - 40px))` so a full card stays reachable) and gap `14px`. Preserve the next-card peek at 390px; at 320–430px the peek size varies naturally. Keep the rail clipped to the content width while allowing horizontal scroll, not vertical page overflow.
- Tablet `768px–1199px`: derived 2×2 grid of cards inside a centered content stage (inline padding roughly `40–64px`, gap `20px`), keeping the section's surface band. This avoids either a cramped 4-column row or an oversized phone rail. Align cards top; allow heights to follow content. Header remains above the grid.
- Desktop `≥1200px`: four-column grid with fluid padding/gap resolving to `80px` / `20px` at 1440. Use four equal flexible columns (`repeat(4, minmax(0, 1fr))`) or fixed `305px` cards with start alignment when the content stage is capped at `1280px`; at 1440 this equals Figma. To preserve AR variable card heights, use `align-items: start` / `align-content: start` rather than forcing equal-height stretch if pixel fidelity matters.
- `1920px+`: fill the section background edge-to-edge with `bg/surface`, but cap the inner content stage at `1280px` centered in a `1440px` root stage so cards do not stretch beyond the intended reading width. Verify no background seam at the band edges.
- At all widths: `min-inline-size: 0` on grid/flex children, wrapping allowed, no fixed text heights, no horizontal page overflow. On desktop, 1280px stage plus four cards may wrap at narrower desktop widths; if a 1200–1439 width causes awkward title/body wrapping, verify and adjust the derived breakpoint rather than shrinking body text below readable size.

### 8.2 RTL requirements

- Use the existing `dir="rtl"` / `data-locale` provider; do not mirror the whole section with `scaleX(-1)`.
- Header: use `text-align: start`. Eyebrow dot precedes text in DOM; flex row gap `10px` places it left in EN and right in AR. Title uses `text-align: start`.
- Desktop card order: keep semantic DOM order `01 Community → 02 Inclusivity → 03 Innovation → 04 Personalization` and let RTL grid/flex place the first card rightmost. This reproduces AR Figma visual order (right-to-left: 01, 02, 03, 04). Each card's top row: DOM order icon → index with `justify-content: space-between`; RTL naturally places icon right / index left. Text inside cards is right-aligned via start alignment.
- AR card indices remain `01`–`04` in Western digits and Montserrat ExtraBold exactly as Figma; do not convert to Arabic-Indic digits without owner approval.
- Mobile rail: keep the same semantic DOM order `01 → 04`; with RTL scroll direction the rail begins at the inline-start (right), so card 01 should be the initially visible card with card 02 peeking on its left. **Note the static Figma AR frame:** because its child x positions are `0 / 290 / 580 / 870` for `04 / 03 / 02 / 01` and the frame clips at the left edge, the static frame exposes 04 plus a peek of 03. No prototype scroll/drag defines the initial scroll position. Confirm the desired RTL initial state (recommended: logical start 01 visible) in D2; do not reverse the DOM order just to mimic the static clip.
- Check bidi for mixed Arabic/Latin and digits (`01`–`04`), and ensure card bodies/titles wrap without clipping at 320–430, 768–1024, 1280–1440, and 1920+ widths. Theme and locale switching remain independent.

---

## 9. Dependencies and integration notes

- **Shell:** `src/app/layout.tsx` already mounts `SitePreferencesProvider → Navbar → page content → GlobalCTA → Footer`. Place Values inside About page content; never duplicate Header/Footer/GlobalCTA.
- **Route state:** `src/app/[section]/page.tsx` currently renders `RouteHeading` for `about`; the About body sections are not yet composed. This research does not modify that file. Integrate this section in the approved About-page implementation scope after PageHero decisions.
- **Section adjacency:** `02 Who we are` is transparent over `bg/base`, Values fills `bg/surface` edge-to-edge, and `04 Experience` returns to a transparent root over `bg/base`. Values should not add extra outer margins; its own `120px` desktop / `64px` mobile block padding provides the spacing inside the band.
- **Shared PageHero:** out of scope; do not modify `src/components/shared/page-hero.tsx` / `.module.css` or `research/shared/page-hero.md` for this section.
- **CSS tokens:** reuse `src/app/globals.css` semantic variables (`--c2-bg-surface`, `--c2-text-primary`, `--c2-text-secondary`, `--c2-accent-text`, `--c2-accent-pink`, `--c2-border-strong`, focus ring). Glass fill/stroke/blur/shadow are not currently global tokens; define component-scoped custom properties rather than editing `globals.css` or scattering raw colors through JSX. Do not define a global token change outside approved scope.
- **Fonts:** `public/fonts` contains only Rubik, Caveat Brush, and Marhey (plus OFL files). Montserrat, Poppins, Changa, and Tajawal are absent. Do not add dependency/font files without approvals. See D1. Note AR card indices use Montserrat in Figma; under Option A map them to the approved numeric/Latin weight (e.g. Rubik ExtraBold/Black) consistently with other sections.
- **No new dependencies:** no GSAP/Framer Motion/icon package. Local SVGs + CSS are sufficient.
- **Client boundary:** native scroll rail needs no client JS; only add a client boundary if D2 chooses pointer dragging via the existing hook. Keep card content semantic and server-renderable.
- **Testing note:** because typography fallback can change line wrapping, verify the AR desktop height difference (card 02 two-line body) under the chosen D1 font stack and report exact measured behavior.

---

## 10. Owner decisions required

### D1 — Typography conflict (blocking typography choice)

**Evidence:** `DESIGN_SYSTEM.md` and `globals.css` approve Rubik, Caveat Brush (EN accent), and Marhey (AR accent). Figma About sections use Montserrat + Poppins (EN), Changa + Tajawal (AR), and Montserrat for AR card indices; none of those files exist locally. Do not use remote Google Fonts.

**Options / recommendation:**
- **Option A (recommended, consistent with shared PageHero D1):** use the approved local stack — map display/title roles to Rubik Black/ExtraBold (800–900), body/labels to Rubik 500–700, and map AR indices to Rubik’s matching numeric weight. Use Marhey only if the owner explicitly expands its role. Keep local assets/tokens and let heights auto-size; record visual divergence and update `DESIGN_SYSTEM.md` only if the owner approves the rule.
- **Option B:** owner approves locally supplied woff2 files for Montserrat 600/700/800, Poppins 400/500, Changa 700/800, and Tajawal 400/500/700 with OFL licenses, updates `@font-face` in `globals.css`, and updates `DESIGN_SYSTEM.md`. This is required for closest Figma text metrics.
- **Option C (not recommended):** mixing unapproved display fonts with Rubik body.

Do not silently choose a font stack. If Option B is approved, AR indices stay Montserrat as Figma shows.

### D2 — Mobile Values rail behavior and RTL initial position

**Evidence:** Mobile grid has `overflowDirection: HORIZONTAL`, fixed `276px` cards, `clip`, no reactions, no drag interaction, no arrows/dots. Prototype Values frame has zero interactions. AR static coordinates expose card 04 at the left clip edge; logical reading order is 01→04 from right to left.

**Decision needed / recommendation:**
- Choose **native horizontal scrolling (recommended)** vs adding **pointer dragging via `useHorizontalDrag`**. Native scroll keeps the component server-rendered and works with touch/trackpad/keyboard; pointer dragging improves desktop mouse ergonomics but requires a client component and the approved existing hook. Do not write custom drag logic and do not add unverified navigation controls.
- Confirm the AR initial visible card: **recommended logical start = card 01 visible at the right/inline-start, with card 02 peeking on the left**; this matches the reading order but differs from the static Figma clip that exposes 04 at the left edge.
- Confirm whether snap behavior is desired (`proximity` recommended; mandatory optional) or free native scrolling.

### D3 — Motion choice (implementation decision, not Figma evidence)

Figma has zero animations/reactions for Values. The project requires intentional motion per `AGENTS.md`.

**Recommendation:** approve the subtle one-time header/card fade-translate stagger in section 7, with no hover-lift, no looping, and `prefers-reduced-motion` final state. If the owner prefers a static band, that is also acceptable; do not add dependencies.

---

## 11. Acceptance criteria for implementation

**Scope / architecture**
- [ ] Only the approved About Values scope is implemented; shared shell, PageHero, Who We Are, Experience, and unrelated uncommitted work are untouched.
- [ ] One reusable section component + CSS Module following existing C2 conventions; no duplicate Header/Footer/GlobalCTA.
- [ ] No new dependencies; component-scoped glass/shadow values or approved token update only.

**Fidelity and copy**
- [ ] EN/AR eyebrow, two-tone title with authored newline, four card indices/titles/bodies match section 4 exactly (including Arabic diacritics and EN curly apostrophe).
- [ ] Desktop 1440 reproduces the 4-column 305px/20px geometry, 28px radius, 28px padding, header/grid gaps, and AR top-aligned variable card heights (or documented D1 approximation).
- [ ] Mobile 390 reproduces the 350px clipped rail, 276px cards, 14px gap, 60px next-card peek, radius/padding/top-row sizing, and horizontal overflow.
- [ ] Band background is `bg/surface` (#1E1033 Dark / #FFFFFF Light), with correct primary/secondary/eyebrow/accent/index/icon-circle/glass/shadow values from section 5 in both themes.

**Assets**
- [ ] Only the four verified local SVG icons under `public/images/about/values/` are used at 22×22 inside 48px pink circles; no hotlinks/temporary URLs/C1/C3 assets.
- [ ] Icons are decorative to assistive tech; card order and semantic titles remain meaningful without the icons.

**Responsive / RTL / accessibility**
- [ ] 320–430px, 768–1024px, 1280–1440px, and 1920px+ verified in EN/AR and Light/Dark with no horizontal page overflow, clipped text, unreachable cards, or broken background band.
- [ ] AR header/body right-aligned; desktop cards read 01→04 from right to left; icon right / index left; mobile rail uses correct RTL scroll behavior per D2; Western indices render correctly.
- [ ] Rail is keyboard/touch accessible (native scroll, focusable labelled region or equivalent approved control); no unverified drag-only trap; no interactive styling on non-interactive cards.
- [ ] Heading hierarchy (`h2` section title, card titles as appropriate subheadings) is semantic; contrast checked in both themes; focus outlines visible if any focusable region/control is added.

**Motion / verification**
- [ ] D3 motion applied with opacity/transform only, one-time, clean cleanup if JS used; `prefers-reduced-motion` shows final content immediately with no hidden content and allows manual rail scrolling.
- [ ] Implementer runs `npm run lint`, `npm run typecheck`, `npm run build`; runs the site and inspects EN/AR × Light/Dark at representative widths; reports exact results and anything not tested. This research task itself does not run/modify application code.

---

## 12. Research-only delivery summary

- Added verified local C2 assets under `public/images/about/values/` (4 files).
- Added this research handoff at `research/about/values.md`.
- No application source files were modified; no Figma edits; existing uncommitted work preserved.
- Outstanding owner decisions: D1 typography, D2 mobile rail interaction and RTL initial position, D3 motion choice.
