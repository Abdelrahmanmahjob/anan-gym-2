# About — Who We Are — C2 research handoff

**Status:** Research complete; ready for implementation after the owner decisions below.
**Scope:** About page section `02 Who we are` only, across EN/AR, Desktop/Mobile, Dark/Light.
**Does not include:** `01 Hero` / shared `PageHero`, `03 Values`, `04 Experience`, `CTA`, `00 Header`, `08 Footer`, application source edits, or Figma edits.

**Figma source of truth**
- File: `ey0NSc6JhioBxCabm4aXux` — ANAN Gym Concepts — After changes
- Pages: C2 Hi-Fi EN `2098:4045`, C2 Hi-Fi AR `2098:9874`, C2 Prototype `2042:23483`, C2 Assets `2:24`
- Section name in Figma: `02 Who we are`

**Method / evidence limits**
- All geometry, copy, fonts, fills, strokes, effects, layout flags, overflow flags, reactions, and animation data below were read read-only from C2 Figma via Figma MCP / Plugin API. No Figma nodes were edited.
- `get_screenshot` and `download_assets` were blocked by Figma with `Looks like you don't have edit access to this file.` Full-frame screenshots were therefore not available. Assets were obtained from `get_design_context` temporary URLs, copied locally, and verified; the three raster assets were also opened locally for visual confirmation. Temporary Figma URLs are not valid runtime references.
- Figma defines only **390px Mobile** and **1440px Desktop**. Intermediate/tablet and 1920px+ behavior below is explicitly **Derived (implementation choice)**.
- Typography values are **Figma evidence**, not the approved project font set. See D1.

---

## 1. TL;DR for the implementer

1. Build one section component with a transparent root over the page background (`bg/base`). Desktop is a two-column collage + copy composition; Mobile stacks collage above copy.
2. In EN the collage is on the left and text on the right. In AR the collage is on the right and text on the left. The **internal collage geometry is not mirrored** in AR: photo positions, ring position, and badge position stay identical; only the text/copy direction changes.
3. The collage contains two cropped photos, one gradient violet ring with baked glow/inner highlight, and a glass “Certified coaches” badge. Below the copy on Desktop / below the body on Mobile are three glass stat cards.
4. All five required local assets are already verified under `public/images/about/who-we-are/`. Use only those local files.
5. Figma uses Montserrat + Poppins (EN) and Changa + Tajawal (AR); the repo only has Rubik, Caveat Brush, and Marhey. Do not add fonts or remote loads without approval. See D1.
6. There are **no interactions, links, buttons, or Figma animations** in this section. Motion is therefore an implementation decision; use subtle CSS-only enhancement and honor `prefers-reduced-motion`.
7. Preserve exact Figma copy, including `Welcome to Anan Sustainability...` in EN and `نمكّنك في\nرحلة لياقتك.` in AR. The EN brand phrase is flagged for owner copy confirmation in D2.

---

## 2. Scope and node IDs

### 2.1 Section roots and page placement

All page positions are relative to the About Hi-Fi frame. Root sizes are Figma exact at 1440 and 390.

| Variant | About page frame | Section root | Page y | Root size |
| --- | --- | --- | --- | --- |
| EN Desktop Dark | `4303:119871` | `4303:119906` | `401.45` | `1440 × 800` |
| EN Desktop Light | `4303:120040` | `4303:120075` | `401.45` | `1440 × 800` |
| EN Mobile Dark | `4303:120209` | `4303:120232` | `272.56` | `390 × 957` |
| EN Mobile Light | `4303:120367` | `4303:120390` | `272.56` | `390 × 957` |
| AR Desktop Dark | `4303:134612` | `4303:134647` | `412.45` | `1440 × 800` |
| AR Desktop Light | `4303:134781` | `4303:134816` | `412.45` | `1440 × 800` |
| AR Mobile Dark | `4303:134950` | `4303:134973` | `278.56` | `390 × 892` |
| AR Mobile Light | `4303:135108` | `4303:135131` | `278.56` | `390 × 892` |

The page order is `00 Header → 01 Hero → 02 Who we are → 03 Values → 04 Experience → CTA → 08 Footer`. Header, Hero, Values, Experience, CTA, and Footer are out of scope.

### 2.2 Representative layer IDs

Coordinates below are local to the immediate parent.

| Variant | Main layers |
| --- | --- |
| EN Desktop Dark `4303:119906` | `Intro` `4303:119907`; `Collage` `4303:119908`; main photo `4303:119909`; secondary photo `4303:119910`; violet ring `4303:119911`; `Badge` `4303:119912`; badge text `4303:119916`; text frame `4303:119917`; eyebrow `4303:119920`; title `4303:119921`; body `4303:119922`; stats frame `4303:119923`; first stat `4303:119924` |
| EN Mobile Dark `4303:120232` | `Intro` `4303:120233`; `Collage` `4303:120234`; main photo `4303:120235`; secondary photo `4303:120236`; violet ring `4303:120237`; `Badge` `4303:120238`; text frame `4303:120243`; eyebrow `4303:120244`; stats frame `4303:120249` |
| AR Desktop Dark `4303:134647` | `Intro` `4303:134648`; text frame `4303:134649`; eyebrow `4303:134651`; title `4303:134653`; body `4303:134654`; stats frame `4303:134655`; `Collage` `4303:134665`; main photo `4303:134666`; secondary photo `4303:134667`; violet ring `4303:134668`; `Badge` `4303:134669`; badge text `4303:134670` |
| AR Mobile Dark `4303:134973` | Badge text `4303:134980`; eyebrow `4303:134986`; title `4303:134988`; body `4303:134989`; stat numbers `4303:134992`, `4303:134995`, `4303:134998`; stat labels `4303:134993`, `4303:134996`, `4303:134999` |

Light variants mirror the Dark layer structure and node geometry; only token/effect values differ (section 4).

---

## 3. Layout and measurements — Figma evidence

### 3.1 Desktop (1440px)

| Property | EN Desktop | AR Desktop |
| --- | --- | --- |
| Root | `1440 × 800`, transparent; `overflow: hidden` | `1440 × 800`, transparent; `overflow: hidden` |
| Root padding | `120px` block / `80px` inline | `120px` block / `80px` inline |
| Root auto-layout | vertical, gap `56`, cross-axis start (left) | vertical, gap `56`, cross-axis end (right) |
| `Intro` | `x80, y120, 1280 × 560`; horizontal, gap `64`, centered on cross axis | same frame geometry; horizontal, gap `64`, centered on cross axis |
| `Collage` | `x0, y0, 560 × 560` (left column) | `x720, y0, 560 × 560` (right column) |
| Copy frame | `x624, y75, 656 × 410`; vertical, gap `22` | `x0, y89.5, 656 × 381`; vertical, gap `22`, right-aligned text |
| Main photo | `x0, y0, 360 × 460`, radius `40` | identical local geometry and radius |
| Secondary photo | `x260, y260, 300 × 300`, radius `36`, inside stroke `6` | identical local geometry and radius/border |
| Violet ring | `x440, y20, 110 × 110` | identical local geometry |
| Badge | `x30, y490`, EN `213 × 66`, radius `999` | `x30, y490`, AR `191 × 66`, radius `999` |
| Badge internals | padding `14`, gap `10`, centered; `36 × 36` icon box with `7` padding and `22 × 22` check vector | same; icon sits on the right of the Arabic label |
| Eyebrow | `Montserrat SemiBold 13px`, line-height `140%`, tracking `14%`, `#FF5BA3`; `8px` pink dot | `Tajawal Bold 13px`, line-height `150%`, tracking `0`, `#FF5BA3`; `8px` dot on the right |
| Title | `Montserrat ExtraBold 48px`, line-height `98%`, tracking `-2%`, width `656`, height `94` | `Changa ExtraBold 46px`, line-height `118%`, tracking `0`, width `656`, right-aligned |
| Body | `Poppins Regular 17px`, line-height `160%`, width `656` | `Tajawal Regular 17px`, line-height `175%`, width `656`, right-aligned |
| Stats frame | `x0, y313, 656 × 97`, horizontal, gap `12` | `x0, y284, 656 × 97`, horizontal, gap `12` |
| Stat card | `210.67 × 97`, equal thirds; padding `20`, radius `22` | `210.67 × 97`, same; text right-aligned |
| Stat number | `Montserrat ExtraBold 30px`, line-height `120%` | `Changa ExtraBold 30px`, line-height `120%` |
| Stat label | `Poppins Regular 13px`, line-height `130%` | `Tajawal Regular 13px`, line-height `130%` |

The `Collage` is a free-positioned/absolute artboard, not an auto-layout frame. Its layer order is main photo → secondary photo → violet ring → badge.

### 3.2 Mobile (390px)

| Property | EN Mobile | AR Mobile |
| --- | --- | --- |
| Root | `390 × 957`, transparent; `overflow: hidden` | `390 × 892`, transparent; `overflow: hidden` |
| Root padding | `64px` block / `20px` inline | `64px` block / `20px` inline |
| Root auto-layout | vertical, gap `28`, centered cross axis | vertical, gap `28`, end/right cross axis |
| `Intro` | `x20, y64, 350 × 829`; vertical, gap `28`, centered | `x20, y64, 350 × 764`; vertical, gap `28`, end/right |
| `Collage` | `x0, y0, 350 × 380` | identical local geometry |
| Copy frame | `x0, y408, 350` wide; vertical, gap `22` | `x0, y408, 350` wide; vertical, gap `22`, right-aligned |
| Main photo | `x0, y0, 230 × 300`, radius `28` | identical local geometry and radius |
| Secondary photo | `x160, y180, 190 × 200`, radius `24`, inside stroke `6` | identical local geometry and radius/border |
| Violet ring | `x270, y10, 70 × 70` | identical local geometry |
| Badge | `x10, y320`, `213 × 66`, radius `999` | `x10, y320`, `191 × 66`, radius `999` |
| Eyebrow | `Montserrat SemiBold 12px`, line-height `140%`, tracking `14%`; `8px` dot left | `Tajawal Bold 12px`, line-height `150%`, tracking `0`; `8px` dot right |
| Title | `Montserrat ExtraBold 30px`, line-height `102%`, tracking `-2%` | `Changa ExtraBold 29px`, line-height `125%`, tracking `0`, right-aligned |
| Body | `Poppins Regular 15px`, line-height `160%`, width `350` | `Tajawal Regular 15px`, line-height `175%`, width `350`, right-aligned |
| Stats frame | `x0, y337, 350 × 84`, horizontal, gap `12` | `x0, y286, 350 × 70`, horizontal, gap `12` |
| Stat card | `108.67 × 84`, padding `14`, radius `22` | `108.67 × 70`, padding `14`, radius `22` |
| Stat number | `Montserrat ExtraBold 20px`, line-height `120%` | `Changa ExtraBold 20px`, line-height `120%` |
| Stat label | `Poppins Regular 11px`, line-height `130%` | `Tajawal Regular 11px`, line-height `130%` |

Mobile height difference comes from the longer EN copy frame (`829` vs AR `764`) and taller EN stat cards (`84` vs `70`). Do not hardcode section heights; let content and line-height determine them.

---

## 4. Exact copy — Figma evidence

Preserve `\n` as authored line breaks, keep the curly apostrophe and em dash in EN, and keep Arabic diacritics exactly. In titles, only the second run is accent-colored.

| Slot | EN | AR |
| --- | --- | --- |
| Eyebrow | `WHO WE ARE` | `من نحن` |
| Badge | `Certified coaches` | `مدربون معتمدون` |
| Title — primary run | `Empowering your\n` | `نمكّنك في\n` |
| Title — accent run | `fitness journey.` | `رحلة لياقتك.` |
| Body | `Welcome to Anan Sustainability, where a healthier, happier you starts with personalized training and a supportive community. Our studio is a space for transformation, where people of every fitness level come together to reach their goals. With a focus on innovation and inclusivity, training here is more than a workout — it’s a lifestyle.` | `أهلًا بك في عنان، حيث تبدأ نسختك الأكثر صحة وسعادة مع تدريب شخصي ومجتمع داعم. الاستوديو مساحة للتحوّل يجتمع فيها الناس من كل المستويات لتحقيق أهدافهم. ومع تركيزنا على الابتكار والشمول، التمرين هنا أكثر من مجرد تمرين — إنه أسلوب حياة.` |
| Stat 1 number | `10+` | `+10` |
| Stat 1 label | `Years of experience` | `سنوات خبرة` |
| Stat 2 number | `50+` | `+50` |
| Stat 2 label | `Expert coaches` | `مدربًا خبيرًا` |
| Stat 3 number | `98%` | `98%` |
| Stat 3 label | `Member satisfaction` | `رضا الأعضاء` |

**Logical stat order:** `10+ / Years of experience` → `50+ / Expert coaches` → `98% / Member satisfaction`. In AR, the reading/logical order is the same (`+10`, `+50`, `98%`); because of RTL layout, the visual left-to-right coordinates in Figma are `98%`, `+50`, `+10`. Use DOM logical order with RTL layout rather than reversing text.

The EN body’s phrase `Anan Sustainability` is exact Figma copy; do not silently rewrite it. See D2.

---

## 5. Visual and theme specification

### 5.1 Theme tokens

Who We Are has a transparent root, so the section sits on the page `bg/base`: Dark `#140A24`, Light `#FFF6EE`.

| Role | Dark | Light | Existing token / note |
| --- | --- | --- | --- |
| Primary text (titles, stat numbers, badge text) | `#FFF6EE` | `#140A24` | `--c2-text-primary` |
| Secondary text (body) | `#CFC3E0` | `#4B3A63` | `--c2-text-secondary` |
| Muted text (stat labels) | `#8E7FA8` | `#7A6A8E` | `--c2-text-muted` |
| Eyebrow | `#FF5BA3` | `#C8125F` | `--c2-accent-text` (Figma `accent/text`) |
| Dot, title accent, icon circle | `#FF2E88` | `#E0156F` | `--c2-accent-pink` |
| Secondary photo border | `#140A24` | `#FFF6EE` | matches theme `bg/base`; `6px` inside stroke |
| Badge/stat glass fill | `#FFFFFF` 6% | `#FFFFFF` 62% | `v2/glass`; not currently a global token |
| Badge/stat glass stroke | `#FFFFFF` 14% | `#FFFFFF` 95% | `v2/glass-stroke`; `1px` inside |
| Badge/stat backdrop blur | `24px` | `24px` | `backdrop-filter: blur(24px)` |
| Badge/stat shadow | `#140533` 18% | `#592173` 12% | `0 20px 50px -10px`, Dark `rgba(20,5,51,.18)`, Light `rgba(89,33,115,.12)` |
| Badge check vector | `#FFFFFF` | `#FFFFFF` | stays white over pink circle in both themes |

The Figma fill/stroke/blur/shadow recipe is identical for the badge and all three stat cards. The check vector stays white; the circular icon background changes with `accent/pink`. The violet ring asset is identical in both themes; photos do not change by theme.

### 5.2 Ring specification

- Visual node: `110 × 110` desktop, `70 × 70` mobile.
- Gradient stroke: `#9E66FF → #5936B8`; desktop stroke weight `15`, mobile stroke weight `10`; aligned inside the ellipse.
- Desktop drop shadow: `#9E66FF` at 45%, radius `33`, offset `0 0`. Mobile equivalent baked into the smaller SVG.
- Inner highlight: white at 50%, offset `y2`, radius `3`.
- The exported SVGs include the glow/filter bleed in their viewBox; do not add a second CSS shadow. See asset sizing below.

---

## 6. Verified local assets

All files were copied from C2 Figma exports to `public/images/about/who-we-are/` and verified locally (format, intrinsic dimensions/viewBox, byte length, SHA-256). Use only these local paths.

| Local path | Intrinsic / format | Bytes | SHA-256 | Figma source / use |
| --- | --- | --- | --- | --- |
| `public/images/about/who-we-are/photo-main.png` | PNG `1024×1024`, opaque 24-bit RGB | 1,367,449 | `bbb81095d0773db8644ffa4cac721387b995ec71d1e3769bc3643e74ead4eb1d` | Main photo `4303:119909`, image hash `8ca70ee7c17c1753daaab59c67d3bc2f3aa42c9e`; neon-lit gym rack with black hexagonal dumbbells |
| `public/images/about/who-we-are/photo-secondary.png` | PNG `1024×1024`, opaque 24-bit RGB | 1,531,074 | `d640976cc0b2888962bf6bc4def13538901354acc5801e58d3c67d60cdd52519` | Secondary photo `4303:119910`, image hash `305f0c7c3d94e20722a922f0b9c67e0b74082510`; rolled purple yoga mats, blocks, and strap in a studio |
| `public/images/about/who-we-are/ring-violet-desktop.svg` | SVG `176×176`, viewBox `0 0 176 176` | 1,555 | `88f35986bff59a01deb46fbad34bcb159b15c07ada0a07a00a73be68fccf5991` | Desktop `Ring · violet`; visual ring is `110×110` inside the `176×176` glow canvas |
| `public/images/about/who-we-are/ring-violet-mobile.svg` | SVG `114×114`, viewBox `0 0 114 114` | 1,550 | `77e2fc00d8095337716bf496c1f03d15e67a17080444b0c7eabebabf6782b54c` | Mobile `Ring · violet`; visual ring is `70×70` inside the `114×114` glow canvas |
| `public/images/about/who-we-are/badge-check.svg` | SVG `22×22`, viewBox `0 0 22 22` | 346 | `b24481b1142c05acaded44523689d8525edbc05139110a9d90a4b269f99167a8` | Badge check vector, white stroke `1.8`, round caps/joins |

### 6.1 Usage / sizing notes

- Both PNGs are square source images displayed in non-square/cropped frames: use `object-fit: cover` with center crop and `border-radius` per the geometry tables. The secondary photo’s `6px` border is drawn inside its `300×300` (desktop) or `190×200` (mobile) box; ensure `box-sizing: border-box` so the box does not grow.
- Render each ring SVG in a positioned wrapper matching the Figma node (`110px` or `70px`) and let the intrinsic SVG canvas overflow symmetrically: desktop `176px` canvas = `-33px` inset on each side; mobile `114px` canvas = `-22px` inset on each side. Do not squeeze the SVG into `110px`/`70px`.
- The badge check SVG sits centered in a `36 × 36` pink circle (`padding: 7px`, leaving `22 × 22` for the icon). Mark the check and ring decorative (`alt=""` / `aria-hidden="true"`); the badge text conveys the meaning.
- Suggested meaningful alt text (derived implementation copy, not Figma text):
  - Main photo: `Hexagonal dumbbells on a rack in a neon-lit gym.`
  - Secondary photo: `Rolled yoga mats, blocks, and a strap arranged on a studio floor.`
- No C1/C3 assets or hotlinks. No temporary Figma URL may appear in source.

---

## 7. Interactions, motion, and reduced motion

### 7.1 Interactions — Figma evidence

- The section has no buttons, links, CTAs, form controls, hover/pressed states, or prototype reactions.
- The badge and stat cards are informational, not interactive.
- Prototype About frames have zero reactions on this section, and no drag behavior exists in this section.

### 7.2 Motion — derived implementation decision

Figma exposes no node animations or keyframes for this section; any motion is therefore an implementation choice, not Figma evidence. No new animation package is allowed without owner approval. Recommended subtle approach:

- Desktop: gentle one-time fade/translate-up (`12–16px`) on the copy and stat cards; optional subtle scale-in (`0.98 → 1`) on the collage with a soft fade. Keep durations modest (roughly 400–650ms) and stagger stat cards by ~50–70ms.
- Mobile: shorter/simpler fade-up; avoid large movement in the horizontal direction to prevent collision with the fixed-height section flow.
- Use `opacity`/`transform` only. If a viewport-triggered reveal is used, keep a no-JS/failed-observer fallback visible from the start and clean up observers/listeners on unmount. Prefer a server component with CSS-only enhancement unless a client boundary is already required by the page.
- Do not animate the photos continuously, do not pulse the badge, and do not add unverified parallax.

### 7.3 Reduced motion

`@media (prefers-reduced-motion: reduce)` must show every element immediately at its final visible state (`opacity: 1`, identity transform) with no reveal/stagger/transition. `src/app/globals.css` has a global reduced-motion rule, but add explicit component-scoped overrides so content can never remain hidden if global rules change. Clean up any JS listeners/observers; CSS-only animation needs no cleanup.

---

## 8. Responsive and RTL guidance

### 8.1 Figma vs derived responsive behavior

**Figma evidence:** exact 390px Mobile and 1440px Desktop frames only. The 390px layout has fixed artboard dimensions (`350px` content width; `350×380` collage); the 1440px layout has a `1280px` content stage (`80px` inline padding).

**Derived implementation choices (recommended):**
- Keep the exact Figma values at `390px` and `1440px`. Use logical CSS properties; do not set fixed section heights.
- Mobile up to ~`767px`: stacked single-column layout; inline padding `20px`; `28px` vertical gap; text/copy column width `100%` with a `350px` max width. Scale the collage artboard proportionally below `390px` if necessary so 320–389px viewports do not overflow; keep the exact `350×380` layout at 390px and above. Stat grid remains three equal columns with `12px` gap; let card height grow if labels wrap.
- Tablet `768px–1199px`: because a `560px` collage + `64px` gap + readable copy column cannot fit comfortably, keep the stacked composition centered at a wider max width (e.g. collage up to ~`440–480px` scaled proportionally, copy max width ~`656px`) and padding around `40–64px`. This is an intentional intermediate state; verify no overlap or clipped ring glow.
- Desktop `≥1200px`: two-column composition with a capped content stage (`max-inline-size: 1280px` inside a `1440px` root max stage / full-bleed background). Use fluid inline padding and gap that resolve to `80px` and `64px` at 1440; scale the collage only if needed below 1440 so the copy column keeps readable measure.
- `1920px+`: center the `1440px` section stage (or cap inner content at `1280px`) rather than stretching the collage/cards across the viewport. The transparent root sits on the full-bleed page background.
- Add `min-inline-size: 0` on flex/grid children and allow wrapping. No fixed text heights; Arabic body copy must not clip.

### 8.2 RTL requirements

- Arabic is independently right-aligned; do not mirror the entire section with a transform. Use `dir="rtl"` from the existing preferences provider and logical layout:
  - Desktop `Intro`: `display: flex; flex-direction: row; gap: 64px;` with DOM order **collage → copy** automatically places collage at the right in RTL and copy at the left. This matches AR Figma (`collage x720`, `text x0`) and EN (`collage x0`, `text x624`).
  - Mobile `Intro`: column order remains collage → copy in both locales.
  - **Do not mirror the collage internals in AR.** Main photo remains local `x0,y0`; secondary photo stays `x260,y260` desktop / `x160,y180` mobile; ring stays top-right of the collage; badge stays bottom-left at `x30,y490` desktop / `x10,y320` mobile.
  - Text alignment: use `text-align: start` so EN aligns left and AR aligns right. Eyebrow dot precedes text in DOM; flex row with gap `10px` places it left in EN and right in AR.
  - Badge: DOM order icon → label; flex row places icon left in EN and right in AR. Badge width hugs its localized label; do not force EN `213px` onto AR if the AR font metrics produce `191px` with the approved font stack.
  - Stats: DOM order `10+`, `50+`, `98%`; grid/flex RTL places the first card at the right, matching the AR visual order right-to-left (`+10`, `+50`, `98%`). Keep numeric strings exact (`+10`, `+50`, `98%`). If bidi rendering reorders mixed signs/percent, isolate numeric runs with `bdi` / `dir="ltr"` while preserving right alignment and verify in browser.
- Mixed Arabic/Latin copy, em dash, apostrophes, and numeral signs must be checked in browser at 320–430, 768–1024, 1280–1440, and 1920+ widths in both themes.

---

## 9. Dependencies and integration notes

- **Shell:** `src/app/layout.tsx` already mounts `SitePreferencesProvider → Navbar → page content → GlobalCTA → Footer`. Place this section inside the About page content only; never duplicate Header/Footer/GlobalCTA.
- **Route state:** `src/app/[section]/page.tsx` currently renders `RouteHeading` for `about`; the About page sections are not yet composed. This research does not modify that file. Integrate this section in the approved About-page implementation scope after the shared PageHero decision.
- **Locale/theme:** reuse `src/components/providers/site-preferences.tsx`; it independently sets `html[lang]`, `html[dir]`, `data-locale`, and `data-theme`. Do not add `/en`/`/ar` routes or a new provider.
- **Shared PageHero:** `src/components/shared/page-hero.tsx` / `.module.css` and `research/shared/page-hero.md` are out of scope; do not modify them for this section. This section begins after the Hero in normal document flow.
- **CSS tokens:** reuse `src/app/globals.css` variables for colors (`--c2-bg-base`, `--c2-text-primary`, `--c2-text-secondary`, `--c2-text-muted`, `--c2-accent-text`, `--c2-accent-pink`, focus ring). Glass values and the two theme-specific shadows are not currently global tokens; define component-scoped custom properties rather than editing `globals.css` or scattering raw colors in JSX. Values `--c2-border-strong` exists and matches Values indices, not this section.
- **Fonts:** `public/fonts` contains only Rubik, Caveat Brush, and Marhey (plus their OFL files). Montserrat, Poppins, Changa, and Tajawal are absent. Do not add dependencies or font files without owner approval. See D1.
- **No client requirement:** there is no interactivity here. Keep the section server-rendered by default; only introduce a client boundary if the owner chooses viewport-triggered motion or another interaction later.
- **No new dependencies:** no GSAP/Framer Motion/icon package. CSS and local assets are sufficient.
- **Related pages/sections:** `03 Values` starts immediately after this section with a distinct `bg/surface` band; `04 Experience` follows. Do not add bottom margin that breaks the Figma section adjacency; the section root’s padding-bottom already provides the rhythm (`120px` desktop / `64px` mobile).

---

## 10. Owner decisions required

### D1 — Typography conflict (blocking typography choice)

**Evidence:** `DESIGN_SYSTEM.md` and `globals.css` approve Rubik, Caveat Brush (EN accent), and Marhey (AR accent). Figma About sections use Montserrat + Poppins (EN) and Changa + Tajawal (AR); none of those files exist locally. Using unapproved fonts or remote Google Fonts would violate project rules.

**Options / recommendation:**
- **Option A (recommended, consistent with shared PageHero D1):** implement with the approved local stack — map display/title roles to Rubik Black/ExtraBold (weight 800–900) and body/labels/eyebrows to Rubik 500–700 as appropriate; use Marhey only if the owner explicitly expands its role. Keep local assets and design tokens, record the visual divergence, and allow auto height where Rubik wraps differently. Update `DESIGN_SYSTEM.md` only if the owner approves this as the inner-page rule.
- **Option B:** owner supplies and approves local woff2 files for Montserrat 600/700/800, Poppins 400/500, Changa 700/800, and Tajawal 400/500/700 with OFL licenses, plus `@font-face` definitions in `globals.css` and a `DESIGN_SYSTEM.md` typography update. This is the only route to pixel-like Figma text metrics; no remote font loading.
- **Option C (not recommended):** a hybrid mixing Rubik body with an unapproved display font.

Do not silently choose the font stack. The section’s text content, alignment, and spacing should remain correct under either approved option.

### D2 — EN body brand name (`Anan Sustainability`) confirmation

The exact EN Figma body begins `Welcome to Anan Sustainability, where a healthier, happier you starts...`, while the page brand is ANAN Gym and the AR body uses `عنان`. This is not an implementation typo to fix silently.

**Recommendation:** implement exact Figma copy for fidelity, and ask the owner/content owner to confirm whether `Anan Sustainability` is intentional or should be replaced with the current brand name. If changed, update only the EN string in the copy map and rerun layout/wrapping checks.

### D3 — Motion choice (implementation decision, not Figma evidence)

Figma has zero section animations/reactions. The implementer needs intentional section-appropriate motion per `AGENTS.md`.

**Recommendation:** approve the subtle CSS-only reveal described in section 7 (fade/translate, optional small collage scale, stat stagger), with `prefers-reduced-motion` final-state behavior. If the owner prefers a completely static section, say so; either way no new dependency is needed. Do not invent a looping animation.

---

## 11. Acceptance criteria for implementation

**Scope / architecture**
- [ ] Only approved About `Who We Are` scope is implemented; shared shell, PageHero, other About sections, and unrelated uncommitted work are untouched.
- [ ] One reusable section component + CSS Module following existing C2 conventions; no page-specific Hero or duplicated Header/Footer/GlobalCTA.
- [ ] No new dependencies and no token changes outside approved scope; glass/shadow values are component-scoped or tokenized with approval.

**Fidelity and copy**
- [ ] EN/AR copy matches section 4 exactly, including authored line breaks, accent run split, curly apostrophe, em dash, Arabic diacritics, stat strings, and stat order.
- [ ] Desktop 1440 and Mobile 390 reproduce the geometry, radii, photo crop boxes, badge/stat card styling, and typography metrics from section 3 (or documented D1 approximation when approved fonts substitute).
- [ ] Transparent root sits on `bg/base`; Dark/Light text, eyebrow, accent, photo border, glass, and shadow values match section 5.
- [ ] EN/AR and Light/Dark are checked independently; light theme does not reuse dark-only colors for badge text/check/shadow incorrectly.

**Assets**
- [ ] Only the five verified local files under `public/images/about/who-we-are/` are used; no hotlinks, temporary Figma URLs, generated substitutes, or C1/C3 assets.
- [ ] Ring SVG canvases are rendered at intrinsic scale with correct negative inset/bleed; badge icon is the verified white check SVG; photos use `object-fit: cover` without distortion.
- [ ] Decorative ring/check are hidden from assistive tech; photos have meaningful alt text or documented decorative decision.

**Responsive / RTL / accessibility**
- [ ] 320–430px, 768–1024px, 1280–1440px, and 1920px+ verified in EN/AR and Light/Dark with no horizontal overflow, overlap, clipped text, or unreachable content.
- [ ] AR swaps collage/copy alignment without mirroring collage internals; eyebrow dot, badge icon, badge text, title, body, and stats align right; numeric bidi renders correctly; theme/locale switching remains independent.
- [ ] Semantic section heading hierarchy (`h2` for section title, independent from About PageHero `h1`), accessible names, visible focus styles where any interactive control exists, and contrast checked in both themes.

**Motion / verification**
- [ ] D3 motion decision applied with performant opacity/transform only; `prefers-reduced-motion` shows final content immediately and no content is hidden without JS.
- [ ] Implementer runs `npm run lint`, `npm run typecheck`, `npm run build`; runs the site and inspects EN/AR × Light/Dark at the widths above; reports exact results and anything not tested. This research task itself does not run/modify application code.

---

## 12. Research-only delivery summary

- Added verified local C2 assets under `public/images/about/who-we-are/` (5 files).
- Added this research handoff at `research/about/who-we-are.md`.
- No application source files were modified; no Figma edits; existing uncommitted work preserved.
- Outstanding owner decisions: D1 typography, D2 `Anan Sustainability` copy confirmation, D3 motion choice.
