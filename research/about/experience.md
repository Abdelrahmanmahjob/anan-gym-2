# About — Experience — C2 research handoff

**Status:** Research complete; ready for implementation after the owner decisions below.
**Scope:** About page section `04 Experience` only, across EN/AR, Desktop/Mobile, Dark/Light.
**Does not include:** shared `PageHero`, `02 Who we are`, `03 Values`, `CTA`, `00 Header`, `08 Footer`, application source edits, or Figma edits. No video file or destination exists in the inspected Figma evidence.

**Figma source of truth**
- File: `ey0NSc6JhioBxCabm4aXux` — ANAN Gym Concepts — After changes
- Pages: C2 Hi-Fi EN `2098:4045`, C2 Hi-Fi AR `2098:9874`, C2 Prototype `2042:23483`, C2 Assets `2:24`
- Section name in Figma: `04 Experience`

**Method / evidence limits**
- All geometry, copy, fonts, fills, strokes, effects, image hashes, reactions, and animation data below were read read-only from C2 Figma via Figma MCP / Plugin API. No Figma nodes were edited.
- `get_screenshot` and `download_assets` were blocked by Figma with `Looks like you don't have edit access to this file.` Full-frame screenshots were therefore not available. The banner image and both play SVGs were obtained from `get_design_context` temporary URLs, copied locally, and verified; the banner PNG was also opened locally for visual confirmation. Temporary Figma URLs are not valid runtime references.
- Figma defines only **390px Mobile** and **1440px Desktop**. Intermediate/tablet and 1920px+ behavior below is explicitly **Derived (implementation choice)**.
- Typography values are **Figma evidence**, not the approved project font set. See D1.
- The gradient direction is derived from Figma's `gradientTransform`; because full-frame screenshots were unavailable, verify the final top-to-bottom scrim orientation in browser (section 5).

---

## 1. TL;DR for the implementer

1. Experience is a transparent section over the page background (`bg/base`) containing one large rounded media banner. Inside the banner: a full-cover gym image, a dark gradient scrim, a bottom-left caption block, and a centered pink circular play graphic.
2. The same banner image is used in all 8 variants/themes (no mirrored image, no second theme asset). The same gradient overlay, fixed warm-white caption text, and play shadow are used in both themes; **only the play circle fill switches** from `#FF2E88` Dark to `#E0156F` Light.
3. AR does **not** mirror the banner or move the caption to the right edge. In AR, the caption stays at the same physical left offset (`48px` desktop / `20px` mobile relative to the banner) and its title/subtitle are right-aligned inside that block. The play graphic remains centered.
4. The play graphic has **no reaction, no destination, no video asset, and no prototype action** in Figma. Per project rules, keep it safely unbound/static unless the owner supplies a real destination and accessible name. See D2.
5. Figma uses Montserrat + Poppins (EN) and Changa + Tajawal (AR); the repo only has Rubik, Caveat Brush, and Marhey. Do not add fonts or remote loads without approval. See D1.
6. There are no Figma animations in this section. Motion is an implementation decision; use subtle CSS-only enhancement and honor `prefers-reduced-motion`. See D3.

---

## 2. Scope and node IDs

### 2.1 Section roots and page placement

All page positions are relative to the About Hi-Fi frame. Root sizes are Figma exact at 1440 and 390.

| Variant | About page frame | Section root | Page y | Root size |
| --- | --- | --- | --- | --- |
| EN Desktop Dark | `4303:119871` | `4303:119973` | `1830.45` | `1440 × 800` |
| EN Desktop Light | `4303:120040` | `4303:120142` | `1830.45` | `1440 × 800` |
| EN Mobile Dark | `4303:120209` | `4303:120299` | `1671.56` | `390 × 388` |
| EN Mobile Light | `4303:120367` | `4303:120457` | `1671.56` | `390 × 388` |
| AR Desktop Dark | `4303:134612` | `4303:134714` | `1860.45` | `1440 × 800` |
| AR Desktop Light | `4303:134781` | `4303:134883` | `1860.45` | `1440 × 800` |
| AR Mobile Dark | `4303:134950` | `4303:135040` | `1625.56` | `390 × 388` |
| AR Mobile Light | `4303:135108` | `4303:135198` | `1625.56` | `390 × 388` |

The page order is `00 Header → 01 Hero → 02 Who we are → 03 Values → 04 Experience → CTA → 08 Footer`. CTA, Header, Footer, and all other sections are out of scope.

### 2.2 Representative layer IDs

Coordinates below are local to the immediate parent.

| Variant | Main layers |
| --- | --- |
| EN Desktop Dark `4303:119973` | `Video banner` `4303:119974`; overlay `Rectangle` `4303:119975`; `Caption` `4303:119976`; title `4303:119977`; subtitle `4303:119978`; `Play` `4303:119979`; inner icon frame `4303:119980`; play vector `4303:119981` |
| EN Mobile Dark `4303:120299` | `Video banner` `4303:120300`; overlay `4303:120301`; `Caption` `4303:120302`; title `4303:120303`; subtitle `4303:120304`; `Play` `4303:120305`; inner icon frame `4303:120306`; play vector `4303:120307` |
| AR Desktop Dark `4303:134714` | `Video banner` `4303:134715`; overlay `4303:134716`; `Caption` `4303:134717`; title `4303:134718`; subtitle `4303:134719`; `Play` `4303:134720`; inner icon frame `4303:134721`; play vector `4303:134722` |
| AR Mobile Dark `4303:135040` | `Video banner` `4303:135041`; overlay `4303:135042`; `Caption` `4303:135043`; title `4303:135044`; subtitle `4303:135045`; `Play` `4303:135046`; inner icon frame `4303:135047`; play vector `4303:135048` |

Light variants mirror the Dark layer structure and node geometry; only the play fill changes (section 5).

---

## 3. Layout and measurements — Figma evidence

### 3.1 Desktop (1440px)

| Property | EN Desktop | AR Desktop |
| --- | --- | --- |
| Root | `1440 × 800`, transparent, `overflow: hidden` | `1440 × 800`, transparent, `overflow: hidden` |
| Root padding | `120px` block / `80px` inline | `120px` block / `80px` inline |
| Root auto-layout | vertical, gap `56`, cross-axis start (left) | vertical, gap `56`, cross-axis end (right) |
| `Video banner` | `x80, y120, 1280 × 560`, radius `44`, clips content | `x80, y120, 1280 × 560`, radius `44`, clips content |
| Banner image fill | image `FILL` (`object-fit: cover`), same image in all variants | same image, not mirrored |
| Overlay `Rectangle` | `x0, y0, 1280 × 560`; linear gradient `#140A24` alpha `0 → .85` | same size/stops/transform |
| `Caption` | banner-local `x48, y420, 474 × 74`; vertical, gap `8`; left-aligned text | banner-local `x48, y420, 299 × 82`; vertical, gap `8`; right-aligned text inside the same physically left-anchored block |
| Title text box | `x0, y0, 474 × 44`; `Montserrat ExtraBold 40px`, line-height `110%`, tracking `0`, `#FFF6EE` | `x0, y0, 299 × 52`; `Changa ExtraBold 40px`, line-height `130%`, tracking `0`, `#FFF6EE` |
| Subtitle text box | `x0, y52, 286 × 22`; `Poppins Regular 17px`, line-height `130%`, `#FFF6EE` at `opacity: .8` | `x145, y60, 154 × 22`; `Tajawal Regular 17px`, line-height `130%`, `#FFF6EE` at `opacity: .8`; right-aligned |
| `Play` | banner-local `x596, y206, 88 × 88`, radius `999`; centered horizontally (`center x=640`), circle center `y=250` (`30px` above banner center); padding `30` | identical geometry |
| Play icon | inner `28 × 28` frame, white vector `12.83 × 16.33` at local `x9.33, y5.83`; exported as `play-desktop.svg` | same |
| Play effects | fill `#FF2E88` Dark / `#E0156F` Light; drop shadow color `#FF2E87` at `50%`, radius `40`, spread `0`, offset `0 0` | same geometry/effect; fill theme-aware |

Caption is a sibling of `Play` within the banner after the overlay in layer order: image fill → overlay → caption → play. Caption and play do not overlap at 1440. Both caption and play sit above the scrim.

The caption’s Figma `y=420` is banner-local, not section-local; it equals `root y120 + banner-local y420` visually. The banner leaves `560 - (420 + 74) = 66px` below the EN caption and `560 - (420 + 82) = 58px` below the AR caption because both start at the same `y=420` while AR line-height is taller.

### 3.2 Mobile (390px)

| Property | EN Mobile | AR Mobile |
| --- | --- | --- |
| Root | `390 × 388`, transparent, `overflow: hidden` | `390 × 388`, transparent, `overflow: hidden` |
| Root padding | `64px` block / `20px` inline | `64px` block / `20px` inline |
| Root auto-layout | vertical, gap `28`, centered cross axis | vertical, gap `28`, end/right cross axis |
| `Video banner` | `x20, y64, 350 × 260`, radius `28`, clips content | `x20, y64, 350 × 260`, radius `28`, clips content |
| Overlay | `x0, y0, 350 × 260`; same gradient stops/transform as desktop | same |
| `Caption` | banner-local `x20, y170, 261 × 49`; vertical, gap `8`; left-aligned | banner-local `x20, y170, 165 × 54`; vertical, gap `8`; right-aligned inside physically left-anchored block |
| Title text box | `x0, y0, 261 × 24`; `Montserrat ExtraBold 22px`, line-height `110%`, tracking `0`, `#FFF6EE` | `x0, y0, 165 × 29`; `Changa ExtraBold 22px`, line-height `130%`, tracking `0`, `#FFF6EE` |
| Subtitle text box | `x0, y32, 219 × 17`; `Poppins Regular 13px`, line-height `130%`, `#FFF6EE` at `opacity: .8` | `x47, y37, 118 × 17`; `Tajawal Regular 13px`, line-height `130%`, `#FFF6EE` at `opacity: .8`; right-aligned |
| `Play` | banner-local `x145, y80, 60 × 60`, radius `999`; horizontally centered (`center x=175`), circle center `y=110` (`20px` above banner center); padding `20` | identical geometry |
| Play icon | inner `20 × 20` frame, white vector `9.17 × 11.67` at local `x6.67, y4.17`; exported as `play-mobile.svg` | same |
| Play effects | fill `#FF2E88` Dark / `#E0156F` Light; same drop shadow `#FF2E87` 50%, radius `40`, spread `0`, offset `0 0` | same |

Mobile caption bottom gaps are `260 - (170 + 49) = 41px` EN and `260 - (170 + 54) = 36px` AR. Both start at banner-local `y=170`. Do not force caption heights constant; AR line-height/typography is taller.

---

## 4. Exact copy — Figma evidence

| Slot | EN | AR |
| --- | --- | --- |
| Heading | `EXPERIENCE THE GYM` | `عِش تجربة النادي` |
| Subtitle | `Where your fitness journey thrives` | `حيث تزدهر رحلة لياقتك` |

Preserve the Arabic kasra under `ع` (`عِش`), the space before `رحلة`, and the exact wording. In AR, the heading and subtitle are right-aligned within a left-anchored caption block. The section has no other visible text and no visible CTA/button label.

---

## 5. Visual and theme specification

### 5.1 Theme and media tokens

Experience has a transparent root, so it sits on the page `bg/base` (Dark `#140A24`, Light `#FFF6EE`). The media banner is self-contained and intentionally uses fixed on-image colors rather than theme text tokens.

| Role | Dark | Light | Existing token / note |
| --- | --- | --- | --- |
| Section root | transparent | transparent | page `bg/base` visible around banner |
| Banner image | same `banner.png` | same `banner.png` | image hash `c2dba725edae38160e7a54df6842c87ab32a5273` |
| Overlay gradient | `#140A24` alpha `0 → .85` | identical | fixed media scrim; not theme-token driven |
| Heading text | `#FFF6EE` | `#FFF6EE` | fixed warm white over media; do **not** map to theme `text/primary` |
| Subtitle text | `#FFF6EE` at opacity `.8` | `#FFF6EE` at opacity `.8` | fixed warm white; do **not** map to theme `text/primary` |
| Play circle fill | `#FF2E88` | `#E0156F` | `--c2-accent-pink`; only theme-dependent color in this section |
| Play drop shadow | `#FF2E87` at 50%, radius `40`, spread `0`, offset `0 0` | identical | fixed color in both themes; Figma uses `#FF2E87` (not `#FF2E88`) for shadow |
| Play vector | `#FFFFFF` | `#FFFFFF` | white in both themes |
| Banner corner radius | `44px` desktop | `44px` desktop | clips image, overlay, and contents |
| Banner corner radius | `28px` mobile | `28px` mobile | clips image, overlay, and contents |

Do not use `--c2-text-primary` for the caption: in Light theme that token is dark `#140A24`, but Figma keeps the caption `#FFF6EE` on the dark media scrim in both themes. The overlay guarantees contrast; check white text over the actual image at all widths.

### 5.2 Overlay gradient direction

Figma overlay node `4303:119975` (and corresponding nodes in other variants) is a `GRADIENT_LINEAR` rectangle with:
- stop `0`: `#140A24` with alpha `0`;
- stop `1`: `#140A24` with alpha `.85`;
- `gradientTransform: [[0, 1, 0], [-1, 0, 1]]` — Figma's vertical linear-gradient basis.

Derived CSS equivalent: full-banner top-to-bottom scrim `linear-gradient(180deg, rgba(20,10,36,0) 0%, rgba(20,10,36,.85) 100%)`, i.e. transparent at the top and dark at the bottom behind the caption. This is the logical visual intent (caption is in the bottom portion of the image). Because full-frame screenshots were unavailable, verify the final orientation in browser during implementation; the overlay is not mirrored in AR and uses the same transform in all variants.

### 5.3 Play graphic

- Circle diameter `88px` desktop / `60px` mobile; radius `999`; inner icon canvas `28 × 28` desktop / `20 × 20` mobile centered with `30px` / `20px` padding.
- Fill uses the pink accent (`#FF2E88` Dark, `#E0156F` Light). Shadow is a soft glow: Figma `DROP_SHADOW`, color `#FF2E87` 50%, radius `40`, spread `0`, offset `0 0` on both desktop and mobile (same radius value in Figma mobile). In CSS this maps to a 0-offset 40px-blur pink glow, e.g. `box-shadow: 0 0 40px rgba(255,46,135,.5)` on the circle.
- White play triangle is a filled vector (not a stroked outline). Use the verified local SVGs; do not redraw with a different triangle or add a second shadow.
- The inner white frame in Figma has an invisible fill; only the triangle vector is visible. Do not render an opaque white square behind the icon.

---

## 6. Verified local assets

All files were copied from C2 Figma exports to `public/images/about/experience/` and verified locally (format, intrinsic dimensions/viewBox, byte length, SHA-256). Use only these local paths.

| Local path | Intrinsic / format | Bytes | SHA-256 | Figma source / use |
| --- | --- | --- | --- | --- |
| `public/images/about/experience/banner.png` | PNG `1024×1024`, opaque 24-bit RGB | 1,571,415 | `d34c82f60bed8b5563690af845026205e5224e1b10fc6ff79b8d52a3d4ee9b3f` | Banner image hash `c2dba725edae38160e7a54df6842c87ab32a5273`; same image in every variant/theme. Row of treadmills beside tall windows in a purple/pink neon-lit gym |
| `public/images/about/experience/play-desktop.svg` | SVG `28×28`, viewBox `0 0 28 28` | 283 | `e6f19868fb2958b020b3147bb23e9dcc1d88443a626d6cd9698f0fc8456b2044` | Desktop play vector, white filled triangle path at Figma coordinates; use inside the `88×88` circle with `30px` padding |
| `public/images/about/experience/play-mobile.svg` | SVG `20×20`, viewBox `0 0 20 20` | 283 | `a0ff2e83301dfc64f60bf7811621dfcf69402f5c7d069e16f7741bbb6335a04e` | Mobile play vector, white filled triangle path; use inside the `60×60` circle with `20px` padding |

### 6.1 Usage notes

- `banner.png` is a square source displayed in a wide desktop banner (`1280×560`) and a less-wide mobile banner (`350×260`). Use the image as a cover fill (`object-fit: cover`, `background-size: cover`) with center crop; do not stretch/distort. The dark overlay is a separate CSS layer above it. Keep the image inside the rounded, clipped banner wrapper.
- Suggested banner alt text (derived; confirm with content owner): `Row of treadmills beside tall windows in a purple and pink neon-lit gym.` Set the overlay and play graphic decorative (`alt=""` / `aria-hidden="true"`) while play is unbound.
- Play SVGs are white built-in fills. If the play graphic stays static/decorative, hide both from assistive tech. If it becomes a real button later, the button itself needs an accessible name and visible focus state; no label exists in Figma.
- No hotlinks, temporary Figma URLs, generated substitutes, or C1/C3 assets. All 8 About variants use the two play SVGs by breakpoint, not locale.

---

## 7. Interactions, motion, and reduced motion

### 7.1 Interactions — Figma evidence

- The banner has no video play action, link, button, hover state, or prototype reaction. The play node (`4303:119979`, `4303:120305`, `4303:134720`, `4303:135046`) has no reaction/destination in the inspected Hi-Fi or Prototype data. No video file, embed URL, or media poster besides `banner.png` exists in the section.
- Prototype About frames have zero reactions in this section.
- Therefore the play element is visually present but functionally **unbound**. Do not invent a URL, route, autoplay, modal, or fake click handling. While unbound, render it as a non-interactive presentational graphic (`aria-hidden="true"`, no `button`/`a` semantics, no pointer cursor, no hover/focus affordance) so users are not promised an action. See D2.
- If the owner later supplies a destination/video and accessible labels, implement a real accessible button/link with locale-appropriate name, keyboard operation, focus-visible ring, and appropriate reduced-motion behavior. That is outside the current evidence scope.

### 7.2 Motion — derived implementation decision

Figma exposes no node animations or keyframes for this section; any motion is an implementation choice, not Figma evidence. No new animation package without owner approval. Recommended subtle approach:

- Banner: gentle one-time fade + small scale-in (`0.985 → 1`) on entry/view; optionally a very slight upward translate. Do not add continuous zoom/Ken Burns or video-like motion without owner approval and a real performance/reduced-motion review.
- Caption: fade + `8–12px` translate-up, delayed slightly after the banner.
- Play graphic: one-time fade/scale-in (`0.9 → 1`) with the caption; no looping pulse, glow throb, or bounce. If it stays unbound, avoid hover scale/glow that suggests clickability.
- Use `opacity`/`transform` only. If a viewport observer is used, keep a no-JS/failed-observer fallback where all content is visible and clean up observers/listeners on unmount.

### 7.3 Reduced motion

`@media (prefers-reduced-motion: reduce)` must show the banner, overlay, caption, and play graphic immediately at final state (`opacity: 1`, identity transform), with no scale/fade animation, no continuous motion, and no hidden content. `src/app/globals.css` has a global reduced-motion rule, but add explicit component-scoped overrides so content cannot remain hidden. No JS listeners/observers may leak.

---

## 8. Responsive and RTL guidance

### 8.1 Figma vs derived responsive behavior

**Figma evidence:** exact 390px Mobile (`350×260` banner) and 1440px Desktop (`1280×560` banner) only. No formal C2 breakpoint tokens exist.

**Derived implementation choices (recommended):**
- Keep exact Figma geometry at `390px` and `1440px`; use `aspect-ratio`/fluid sizing between them and never fixed text heights.
- Mobile below `768px`: one column; inline padding `20px`; banner max-width `350px` at 390 (scale down to available width below that, up to full content width on wider phones), `aspect-ratio: 350 / 260`; radius scales down modestly only if needed but resolves to `28px` at 390. Play stays centered, shifted above vertical center as in Figma. Caption stays at the physical left with `20px` inline offset and near the lower area. At 320px, allow caption text to wrap or use slightly smaller padding/font scale if needed (derived) so Arabic/English text never clips; verify the play circle does not overlap wrapping caption lines.
- Tablet `768px–1199px`: keep the wide banner with a fluid aspect ratio around `1280 / 560` (or a minimum height that keeps caption + play comfortable), radius around `36–44px`, inline padding `40–64px`; scale the play circle between mobile/desktop sizes with `clamp()` and keep it centered. Caption padding and gaps resolve smoothly to desktop values at 1440. Verify caption and play do not collide at 768–1024px. This intermediate behavior is derived.
- Desktop `≥1200px`: cap the inner content stage at `1280px` wide inside a max `1440px` stage; banner fills that stage; padding block resolves to `120px` and inline to `80px` at 1440. At 1200–1439px, use fluid inline padding (`clamp(40px, 5.56vw, 80px)`) and keep banner aspect ratio so caption stays bottom-left and play stays centered.
- `1920px+`: transparent section full-bleed over page background; center the max `1440px` stage / `1280px` banner. Do not stretch the banner or image beyond 1280px; keep the surrounding base background visible in the gutters.
- Caption anchoring: at 1440 Figma places caption at banner-local `x48, y420`; at 390 at `x20, y170`. For responsive CSS, anchor to physical left and lower portion of the banner using the exact breakpoint offsets or derived fluid insets (e.g. left `clamp(20px, 3.33vw, 48px)`, bottom `clamp(24px, 7.14vw, 66px)` for EN; account for AR caption height differences so bottom gaps resolve to `58px` desktop / `36px` mobile at exact widths). If anchoring by `top` instead, use `300px` desktop / `106px` mobile banner-local, which sits the caption top at the same position in EN and AR. Verify caption never overlaps the play circle or clips at any width. Do not let the text box grow beyond available banner width minus left/right padding.
- Play placement: horizontally centered at all widths; vertical center slightly above banner center (`30px` desktop / `20px` mobile offset from banner center at exact Figma sizes). For fluid widths, keep the same proportion or clamp the upward offset and verify no caption overlap.

### 8.2 RTL requirements

- Use the existing `dir="rtl"` / `data-locale` provider; do not mirror the whole banner with `scaleX(-1)` and do not mirror the banner image. Figma uses the same image hash and orientation in AR and EN.
- AR caption text is right-aligned (`text-align: right` / `text-align: start` under RTL), but the caption block remains physically on the left side of the banner at the same left offset as EN (`48px` desktop / `20px` mobile). This is explicit Figma evidence (`Caption x48` desktop, `x20` mobile, title/subtitle right-aligned). Do **not** use `inset-inline-start` for the caption if RTL would move it to the right edge; use a physical `left` anchor or an equivalent direction-safe rule. Verify the block’s right edge and subtitle alignment visually.
- AR title is `Changa ExtraBold 40px` desktop / `22px` mobile with line-height `130%`, not the EN `110%`; AR subtitle is `Tajawal Regular 17px` desktop / `13px` mobile with line-height `130%`. Do not reuse EN metrics for AR.
- Play graphic stays horizontally centered and is not mirrored (play triangle points right in both locales in Figma). Keep its DOM order after caption/data or ensure it sits above the overlay; no reading-order issue for screen readers because it is decorative while unbound.
- Overlay gradient direction is the same in AR (no horizontal flip). Preserve fixed white caption colors in both themes and locales.
- Test Arabic shaping, diacritics (`عِش`), mixed white text over the image, and wrapping at 320–430, 768–1024, 1280–1440, and 1920+ in both themes. Verify locale/theme switching stays independent through the existing provider.

---

## 9. Dependencies and integration notes

- **Shell:** `src/app/layout.tsx` already mounts `SitePreferencesProvider → Navbar → page content → GlobalCTA → Footer`. Place Experience inside About page content; never duplicate Header/Footer/GlobalCTA.
- **Route state:** `src/app/[section]/page.tsx` currently renders `RouteHeading` for `about`; About body sections are not yet composed. This research does not modify that file. Integrate in the approved About-page implementation scope after PageHero decisions.
- **Section adjacency:** `03 Values` fills `bg/surface` (Dark `#1E1033`, Light `#FFFFFF`); Experience returns to a transparent root over `bg/base`. Do not add extra outer margin that breaks the band; Experience’s own `120px` desktop / `64px` mobile top/bottom padding provides spacing. CTA after Experience is out of scope.
- **Shared PageHero:** out of scope; do not modify `src/components/shared/page-hero.tsx` / `.module.css` or `research/shared/page-hero.md`.
- **CSS tokens:** reuse `src/app/globals.css` variables where exact (`--c2-bg-base`, `--c2-accent-pink`, focus ring). The media caption/scrim/shadow colors are fixed on-image values and not global tokens; define component-scoped custom properties rather than editing `globals.css` or scattering raw colors through JSX. Do not use `--c2-text-primary` for the caption because it flips to dark in Light theme.
- **Fonts:** `public/fonts` contains only Rubik, Caveat Brush, and Marhey (plus OFL files). Montserrat, Poppins, Changa, and Tajawal are absent. Do not add dependency/font files without approval. See D1.
- **No media asset/dependency exists:** there is no video file, video URL, or play destination in Figma. Do not add a video player package or guessed URL. Only local banner PNG and two play SVGs are present. No GSAP/Framer Motion/icon package needed.
- **Client boundary:** no interactivity exists while play is unbound; keep the section server-rendered by default. Only add a client boundary if D2 approves an interactive play control or if viewport-triggered JS motion is chosen. CSS-only motion/scroll is preferred.
- **Image optimization:** banner PNG is ~1.57 MB; if using `next/image`, keep layout/crop exact and avoid loading unused alternate assets. No alternate dark/light image exists; one image serves all themes.

---

## 10. Owner decisions required

### D1 — Typography conflict (blocking typography choice)

**Evidence:** `DESIGN_SYSTEM.md` and `globals.css` approve Rubik, Caveat Brush (EN accent), and Marhey (AR accent). Figma uses Montserrat ExtraBold + Poppins Regular (EN) and Changa ExtraBold + Tajawal Regular (AR); none of those font files exist locally. Do not use remote Google Fonts.

**Options / recommendation:**
- **Option A (recommended, consistent with shared PageHero D1):** use the approved local stack — map display heading to Rubik Black/ExtraBold (800–900) and subtitle to Rubik Regular/Medium (400–500); use Marhey only if the owner explicitly expands its role. Keep local assets/tokens and let caption boxes auto-size; record visual divergence and update `DESIGN_SYSTEM.md` only if the owner approves this rule.
- **Option B:** owner approves locally supplied woff2 files for Montserrat 700/800, Poppins 400, Changa 700/800, and Tajawal 400/500 with OFL licenses, updates `@font-face` in `globals.css`, and updates `DESIGN_SYSTEM.md`. This is required for closest Figma text metrics.
- **Option C (not recommended):** mixing an unapproved display font with Rubik body.

Do not silently choose a font stack. Caption placement must be re-verified under the chosen fonts because subtitle width/height and wrapping differ.

### D2 — Play graphic destination / media (blocking only if interactivity is expected)

**Evidence:** Play nodes have no reaction, destination, video URL, or accessible label. The inspected section contains only a still banner image and vector triangle; no video playback evidence exists. Project rules prohibit inventing routes, actions, or business behavior.

**Options / recommendation:**
- **Option A (recommended for current evidence):** keep the play circle as a non-interactive decorative visual (`aria-hidden="true"`, no button/link semantics, no pointer cursor, no fake action). It preserves the designed composition while remaining honest and accessible. Report that a video/destination is not yet supplied.
- **Option B:** owner supplies an approved destination URL or video asset/embed and localized accessible names (EN/AR) plus any modal/behavior spec. Then implement it as a real accessible control with keyboard/focus/hover states and motion/reduced-motion behavior; this may require a client component and new scope approval. Do not choose a guessed URL or label.
- **Option C (not recommended):** remove the play graphic entirely; visually diverges from C2 design without owner direction.

### D3 — Motion choice (implementation decision, not Figma evidence)

Figma has zero animations/reactions in this section. The project requires intentional motion per `AGENTS.md`.

**Recommendation:** approve the subtle one-time banner/caption/play reveal described in section 7, with no continuous Ken Burns/pulse, no unapproved video playback, and `prefers-reduced-motion` final state. If the owner prefers a static section, that is acceptable; no new dependency is needed.

---

## 11. Acceptance criteria for implementation

**Scope / architecture**
- [ ] Only the approved About Experience scope is implemented; shared shell, PageHero, Who We Are, Values, CTA, and unrelated uncommitted work are untouched.
- [ ] One reusable section component + CSS Module following existing C2 conventions; no duplicate Header/Footer/GlobalCTA.
- [ ] No new dependencies, no new fonts/font files without approval, no guessed destination/video, no `globals.css` token changes outside approved scope.

**Fidelity and copy**
- [ ] EN/AR heading and subtitle match section 4 exactly, including `عِش` diacritic and exact Arabic phrase.
- [ ] Desktop 1440 reproduces `1440×800` root, `1280×560` banner at `x80,y120`, radius `44`, banner-local caption `x48,y420` and centered `88×88` play at `x596,y206` (or documented D1 approximation).
- [ ] Mobile 390 reproduces `390×388` root, `350×260` banner at `x20,y64`, radius `28`, caption `x20,y170` and centered `60×60` play at `x145,y80` (or documented D1 approximation).
- [ ] Overlay is `#140A24` alpha `0 → .85` above the image and below caption/play; caption remains fixed `#FFF6EE` (subtitle `.8`) in both themes; Play fill is `#FF2E88` Dark / `#E0156F` Light with fixed `#FF2E87` 50% radius-40 glow; all text is correctly layered over the scrim.

**Assets**
- [ ] Only the three verified local files under `public/images/about/experience/` are used; no hotlinks/temp URLs/generated substitutes/C1/C3 assets.
- [ ] Banner uses cover crop with preserved aspect ratio and rounded clipping; play uses the correct 28px/20px SVG with white triangle only, centered in the themed circle; no extra white square or double shadow.
- [ ] Unbound play graphic is hidden from assistive tech; banner has meaningful alt text/role or documented decorative decision.

**Responsive / RTL / accessibility**
- [ ] 320–430px, 768–1024px, 1280–1440px, and 1920px+ verified in EN/AR and Light/Dark with no banner distortion, clipped caption, play/caption overlap, or horizontal page overflow.
- [ ] AR keeps the same image orientation, same physically left-anchored caption with right-aligned text, AR line-heights/font sizes, centered play, and same vertical scrim direction; theme/locale switching remains independent.
- [ ] Semantic section heading (`h2` for `EXPERIENCE THE GYM` / `عِش تجربة النادي`), subtitle paragraph, decorative layers hidden, contrast checked in both themes. If D2 Option B is approved, real button/link semantics, accessible name, keyboard operation, and visible focus are required.

**Motion / verification**
- [ ] D3 motion applied with opacity/transform only, one-time, no continuous motion, clean cleanup if JS used; `prefers-reduced-motion` shows final banner/caption/play immediately with no hidden content.
- [ ] Overlay gradient orientation verified in browser.
- [ ] Implementer runs `npm run lint`, `npm run typecheck`, `npm run build`; runs the site and inspects EN/AR × Light/Dark at representative widths; reports exact results and anything not tested. This research task itself does not run/modify application code.

---

## 12. Research-only delivery summary

- Added verified local C2 assets under `public/images/about/experience/` (3 files).
- Added this research handoff at `research/about/experience.md`.
- No application source files were modified; no Figma edits; existing uncommitted work preserved.
- Outstanding owner decisions: D1 typography, D2 play destination/media vs leave static/decorative, D3 motion choice. Overlay orientation remains an implementation browser-verification note.
