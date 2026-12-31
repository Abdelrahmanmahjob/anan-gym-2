# Shared inner-page PageHero — C2 research handoff

**Status:** Research complete; ready for implementation after owner decisions below.
**Scope:** ONE reusable C2 component at `src/components/shared/page-hero.tsx` with styles in `src/components/shared/page-hero.module.css`.
**Does not include:** Home Hero (`src/components/home/cinematic-hero.tsx`), inner-page body sections, Navbar, GlobalCTA, Footer, or Figma edits. Home is excluded and must keep its existing cinematic Hero.

**Figma source of truth**
- File: `ey0NSc6JhioBxCabm4aXux` — ANAN Gym Concepts — After changes
- Pages inspected: `C2 · Design System` `3:3` (frame `2042:2225`), `C2 · Hi-Fi EN` `2098:4045`, `C2 · Hi-Fi AR` `2098:9874`, `C2 · Assets` `2:24`, `C2 · Prototype` `2042:23483`
- Hi-Fi inner-page sections: EN `4303:119870`, AR `4303:134611`

**Method / evidence limits**
- All measurements, copy, fonts, fills, gradients, layout, and motion values below were read read-only from the C2 Figma file via Figma MCP/Plugin API. No Figma nodes were edited.
- `get_screenshot` and `download_assets` failed with `Looks like you don't have edit access to this file.` Assets were instead fetched from `get_design_context` temporary URLs and copied into `public/`; only local verified paths are referenced here. Never use the temporary Figma URLs in code.
- Figs only specify **390px Mobile** and **1440px Desktop**. Tablet/intermediate and 1920px+ behavior below is explicitly labeled **Derived (implementation choice)**.
- Motion timelines were inspected for EN/AR Desktop/Mobile dark standard Hero and EN/AR Desktop/Mobile dark 404. Light variants share the same layer structure and final opacity values; implementation should re-verify light motion in browser.

---

## 1. TL;DR for the implementer

1. Build **one** shared component + one CSS Module, using C2 semantic tokens and logical CSS properties.
2. **Standard inner-page hero** (`01 Hero`) is a left/right-start-aligned stack of:
   - full-bleed ribbon image backdrop,
   - two decorative gradient rings anchored to the inline-end side,
   - glass breadcrumb pill,
   - large two-tone display title (primary + accent pink).
   It has **no buttons, no body copy, no client-side interactivity, no dragging**.
3. **404 (`01 Not found`)** is structurally different: giant `4 + Ring · zero + 4`, glass badge, heading, body, two CTAs, different background position/opacity, violet/yellow rings, 2.4s motion. It must not be silently forced into a normal title/breadcrumb layout. See owner decision **D2**.
4. All required images/SVGs are already verified and copied under `public/images/shared/page-hero/` (8 files). Use only those local paths.
5. Typography conflicts with `DESIGN_SYSTEM.md` (Figma inner pages use Montserrat/Poppins/Changa/Tajawal; approved project fonts are Rubik/Caveat Brush/Marhey). See owner decision **D1**. Do not add font files or remote fonts without approval.
6. Motion in Figma is authored with `repeat: Infinity`, but the timeline is an entrance that holds at the end. Recommend one-shot entrance + static final state under `prefers-reduced-motion` (owner decision **D3**).
7. Do not duplicate the header/footer shown inside Hi-Fi frames. The root layout already supplies `SitePreferencesProvider → Navbar → page content → GlobalCTA → Footer`.

---

## 2. Scope and node map

### 2.1 What is included

- Standard `01 Hero` across all 16 non-404 inner page types, in:
  - EN + AR
  - Desktop + Mobile
  - Dark + Light
- `01 Not found` across EN/AR, Desktop/Mobile, Dark/Light (pending owner decision D2).
- Decorative assets and motion for both structures.
- Content inventory (titles, accent segments, breadcrumb labels) for all pages.

### 2.2 What is excluded

- `00 Header` and `08 Footer` inside each Hi-Fi frame — these are shell in the current app.
- Home page (`4273:385` EN / `4273:386` AR in Hi-Fi pages; also the Home frames in Prototype) — preserve existing Home Hero.
- Page body sections below the hero; those are separate scopes.
- Any route/page implementation beyond providing PageHero integration notes.

### 2.3 Representative Hero node IDs

| Variant | Figma node |
| --- | --- |
| Standard EN Desktop Dark About Us | hero `4303:119897` (frame `4303:119871`) |
| Standard EN Mobile Dark About Us | hero `4303:120223` (frame `4303:120209`) |
| Standard AR Desktop Dark About Us | hero `4303:134638` (frame `4303:134612`) |
| Standard AR Mobile Dark About Us | hero `4303:134964` (frame `4303:134950`) |
| Standard EN Desktop Light About Us | hero `4303:120066` (frame `4303:120040`) |
| Standard EN Mobile Light About Us | hero `4303:120381` (frame `4303:120367`) |
| Standard AR Desktop Light About Us | hero `4303:134807` (frame `4303:134781`) |
| Standard AR Mobile Light About Us | hero `4303:135122` (frame `4303:135108`) |
| 404 EN Desktop Dark | hero `4303:128209` (frame `4303:128183`) |
| 404 EN Desktop Light | hero `4303:128303` (frame `4303:128277`) |
| 404 EN Mobile Dark | hero `4303:128385` (frame `4303:128371`) |
| 404 EN Mobile Light | hero `4303:128468` (frame `4303:128454`) |
| 404 AR Desktop Dark | hero `4303:142950` (frame `4303:142924`) |
| 404 AR Desktop Light | hero `4303:143044` (frame `4303:143018`) |
| 404 AR Mobile Dark | hero `4303:143126` (frame `4303:143112`) |
| 404 AR Mobile Light | hero `4303:143209` (frame `4303:143195`) |

### 2.4 Full Hi-Fi top-level frame inventory

Columns are `Desktop Dark / Desktop Light / Mobile Dark / Mobile Light`. All IDs are under EN page `2098:4045` or AR page `2098:9874`.

#### EN inner pages (`4303:119870`)

| Page | Desktop Dark | Desktop Light | Mobile Dark | Mobile Light |
| --- | --- | --- | --- | --- |
| About Us | `4303:119871` | `4303:120040` | `4303:120209` | `4303:120367` |
| Services | `4303:120525` | `4303:120670` | `4303:120815` | `4303:120949` |
| Service Details | `4303:121083` | `4303:121261` | `4303:121439` | `4303:121606` |
| Classes | `4303:121773` | `4303:121892` | `4303:122011` | `4303:122109` |
| Timetable | `4303:122207` | `4303:122342` | `4303:122477` | `4303:122577` |
| Trainers | `4303:122677` | `4303:122790` | `4303:122903` | `4303:123005` |
| Membership Packages | `4303:123107` | `4303:123332` | `4303:123557` | `4303:123647` |
| Blog | `4303:123737` | `4303:123865` | `4303:123993` | `4303:124110` |
| Blog Post | `4303:124227` | `4303:124378` | `4303:124529` | `4303:124669` |
| Contact | `4303:124809` | `4303:124960` | `4303:125111` | `4303:125251` |
| Terms & Conditions | `4303:125391` | `4303:125512` | `4303:125633` | `4303:125735` |
| Privacy Policy | `4303:125837` | `4303:125958` | `4303:126079` | `4303:126181` |
| Login | `4303:126283` | `4303:126402` | `4303:126521` | `4303:126629` |
| Register | `4303:126737` | `4303:126871` | `4303:127005` | `4303:127128` |
| Forgot Password | `4303:127251` | `4303:127358` | `4303:127465` | `4303:127561` |
| Checkout | `4303:127657` | `4303:127794` | `4303:127931` | `4303:128057` |
| 404 | `4303:128183` | `4303:128277` | `4303:128371` | `4303:128454` |

#### AR inner pages (`4303:134611`)

| Page | Desktop Dark | Desktop Light | Mobile Dark | Mobile Light |
| --- | --- | --- | --- | --- |
| About Us | `4303:134612` | `4303:134781` | `4303:134950` | `4303:135108` |
| Services | `4303:135266` | `4303:135411` | `4303:135556` | `4303:135690` |
| Service Details | `4303:135824` | `4303:136002` | `4303:136180` | `4303:136347` |
| Classes | `4303:136514` | `4303:136633` | `4303:136752` | `4303:136850` |
| Timetable | `4303:136948` | `4303:137083` | `4303:137218` | `4303:137318` |
| Trainers | `4303:137418` | `4303:137531` | `4303:137644` | `4303:137746` |
| Membership Packages | `4303:137848` | `4303:138073` | `4303:138298` | `4303:138388` |
| Blog | `4303:138478` | `4303:138606` | `4303:138734` | `4303:138851` |
| Blog Post | `4303:138968` | `4303:139119` | `4303:139270` | `4303:139410` |
| Contact | `4303:139550` | `4303:139701` | `4303:139852` | `4303:139992` |
| Terms & Conditions | `4303:140132` | `4303:140253` | `4303:140374` | `4303:140476` |
| Privacy Policy | `4303:140578` | `4303:140699` | `4303:140820` | `4303:140922` |
| Login | `4303:141024` | `4303:141143` | `4303:141262` | `4303:141370` |
| Register | `4303:141478` | `4303:141612` | `4303:141746` | `4303:141869` |
| Forgot Password | `4303:141992` | `4303:142099` | `4303:142206` | `4303:142302` |
| Checkout | `4303:142398` | `4303:142535` | `4303:142672` | `4303:142798` |
| 404 | `4303:142924` | `4303:143018` | `4303:143112` | `4303:143195` |

---

## 3. Proposed component API and architecture

**File paths (owner decision already recorded in `AGENTS.md`):**
- `src/components/shared/page-hero.tsx`
- `src/components/shared/page-hero.module.css`

**Design principle:** content comes from callers via props; layout, tokens, decoration, responsive behavior, and motion live inside PageHero. No per-page hero files or styles.

### 3.1 Proposed props (derived proposal)

```ts
export type PageHeroLocale = "en" | "ar";

export type HeroTitleSegment = {
  text: string;       // may contain "\n"; render with white-space: pre-line
  accent?: boolean;   // true => accent/pink token; otherwise text/primary
};

export type HeroBreadcrumbItem = {
  label: string;
  href?: string;      // only supply for an approved, existing route
};

export type PageHeroContent = {
  breadcrumb: HeroBreadcrumbItem[]; // ancestor -> ... -> current page (last)
  title: HeroTitleSegment[];
  breadcrumbLabel: string;          // localized aria-label; not present in Figma
};

export type NotFoundHeroContent = {
  badge: string;
  badgeDotAriaHidden?: true;
  heading: HeroTitleSegment[];
  body: string;
  primaryCta: { label: string; href: string; arrow: "start" | "end" };
  secondaryCta: { label: string; href: string };
};

type PageHeroProps =
  | { kind?: "default"; content: PageHeroContent }
  | { kind: "notFound"; content: NotFoundHeroContent }; // only if owner approves D2
```

- `kind="notFound"` is a **proposed explicit API for owner decision D2**, not an approved silent variant.
- Prefer passing the already-localized `PageHeroContent` from a client wrapper/page that consumes `useSitePreferences()`, so PageHero itself can remain a server component (only CSS animation, no hooks). If callers cannot resolve locale on the server, keep the client boundary in the parent rather than adding a second preferences provider.
- Breadcrumb order in data is always **ancestor → current**. In RTL, flex row + `dir="rtl"` displays ancestors from the right and current on the left, matching AR Figma.
- Keep title line breaks as `\n` from the Figma copy table. Do not let a generic max-width recalculate the designed breaks; allow natural wrap only when narrow (e.g. 320px) or where Figma itself wraps (EN Mobile Terms & Conditions, Blog Post; AR Mobile Forgot Password).
- No horizontal drag; **do not** use `useHorizontalDrag` here. No GSAP/Framer Motion/animation dependency. CSS animations are sufficient.

### 3.2 Suggested semantic markup

- Standard:
  - `<section aria-labelledby={titleId}>` (not `<main>`; pages already wrap `<main>`)
  - decorative backdrop `<div aria-hidden="true">` with ribbon image + rings
  - `<nav aria-label={content.breadcrumbLabel}><ol>...</ol></nav>`; last item `aria-current="page"`; separators `aria-hidden="true"`; ancestors as `<a href>` only when real `href` is supplied, otherwise `<span>`
  - `<h1 id={titleId}>` with title segments and accent spans
- 404 (if approved):
  - `<section aria-labelledby={headingId}>`
  - 404 glyph composition has accessible name `404` (e.g., `role="img" aria-label="404"` around decorative digits/ring, or visually hidden text + `aria-hidden` on glyph pieces).
  - badge text; `<h1>`; body `<p>`; CTA group with `<a>`/`<Link>` elements.

---

## 4. Standard `01 Hero` specification

### 4.1 Layer structure and positioning

Figma standard hero root (all 16 standard pages, all locales/themes):

- Column auto-layout; `position: relative`; `overflow: hidden`; width fills viewport (Figma 1440 desktop / 390 mobile); height is auto.
- Child/layer order:
  1. Background ribbon layer — absolute, **behind** content, cannot affect layout.
  2. `Ring · pink` — absolute; above ribbons, below content.
  3. `Ring · yellow` — absolute; above ribbons, below content.
  4. `Breadcrumb` frame — normal auto-layout flow.
  5. `Title` text — normal auto-layout flow.
- Rings and ribbons are decorative and must be `pointer-events: none`, `aria-hidden="true"`.

### 4.2 Desktop (1440px) measurements — Figma evidence

| Property | EN Desktop | AR Desktop |
| --- | --- | --- |
| Root width | 1440 | 1440 |
| Padding top / inline / bottom | `72 / 80 / 88` | `72 / 80 / 88` |
| Gap between breadcrumb and title | `22` | `22` |
| Root cross-axis alignment | children at inline-start (left) | children at inline-end (right) |
| Root height — 1-line title | `290` | `301` |
| Root height — 2-line title | `364` | `386` |
| Root height — Blog Post | `326` | `342` |
| Ribbon rect | `x -60, y -240, 1600×1066` | `x -100, y -240, 1600×1066` (horizontal flip) |
| Ribbon opacity | Dark `.75`, Light `1` | Dark `.75`, Light `1` |
| Ribbon fill mode | `FILL` | `CROP` with image transform `[[-1,0,1],[0,1,0]]` (mirror) |
| Ribbon image hash | Dark `a4365fb0…`, Light `140857f4…` | same |
| `Ring · pink` | `x 1160, y 40, 220×220` | `x 60, y 40, 220×220` |
| `Ring · yellow` | `x 1080, y 240, 70×70` | `x 290, y 240, 70×70` |
| Ring opacity | `1` both themes | `1` both themes |
| Breadcrumb | `x 80, y 72, h 34` | `x = 1360 - width, y 72, h 34` (right edge at content edge) |
| Title | `x 80, y 128, width 900, text LEFT` | `x 460, y 128, width 900, text RIGHT` |
| Title font | Montserrat ExtraBold `76px`; Blog Post `56px` | Changa ExtraBold `72px`; Blog Post `53px` |
| Title line height | `98%` | `118%` |
| Title letter spacing | `-2%` | `0%` |
| Title height | 1 line `74px`; 2 lines `148px`; Blog Post 2 lines `110px` | 1 line `85px`; 2 lines `170px`; Blog Post 2 lines `126px` |

Note: `title.y = 128` is simply `72 top + 34 breadcrumb + 22 gap`. Heights are content-driven; do not hardcode title heights in CSS.

**Logical positioning equivalence (Derived):**
- Background: `inset-inline-start: -60px; top: -240px; inline-size: 1600px; block-size: 1066px` (desktop); AR uses mirrored image + `scaleX(-1)`. This reproduces both EN `x=-60` and AR `x=-100`.
- Rings (desktop): pink `inset-inline-end: 60px; top: 40px; size: 220px`; yellow `inset-inline-end: 290px; top: 240px; size: 70px`. This mirrors exactly between EN and AR.
- Title: `inline-size: 100%; max-inline-size: 900px; text-align: start;`. In LTR it lands at left x=80; in RTL it lands at right x=1360 (x=460) automatically.
- Breadcrumb aligns to inline-start via column flex with `align-items: flex-start` (RTL flex-start = right).

### 4.3 Mobile (390px) measurements — Figma evidence

| Property | EN Mobile | AR Mobile |
| --- | --- | --- |
| Root width | 390 | 390 |
| Padding top / inline / bottom | `28 / 20 / 40` | `28 / 20 / 40` |
| Gap | `16` | `16` |
| Cross-axis alignment | inline-start (left) | inline-end (right) |
| Root height — 1-line | `157` | `163` |
| Root height — 2-line | `196` | `208` |
| Root height — Blog Post (2 lines AR) | `211` (title wraps to 3 visual lines/93px height) | `190` (title height ~72px) |
| Ribbon rect | `x -120, y 80, 600×400` | `x -90, y 80, 600×400` (horizontal flip) |
| Ribbon opacity | Dark `.75`, Light `1` | Dark `.75`, Light `1` |
| `Ring · pink` | `x 330, y -40, 110×110` | `x -50, y -40, 110×110` |
| `Ring · yellow` | `x 300, y 70, 44×44` | `x 40, y 70, 44×44` |
| Breadcrumb | `x 20, y 28, h 34` | `x = 370 - width, y 28, h 34` |
| Title | `x 20, y 78, width 350, LEFT` | `x 20, y 78, width 350, RIGHT` |
| Title font | Montserrat ExtraBold `38px`; Blog Post `30px` | Changa ExtraBold `36px`; Blog Post `29px` |
| Title line height | `102%` | `125%` |
| Title letter spacing | `-2%` | `0%` |

Exact mobile heights/word wrapping observed:
- EN `157`: About Us, Privacy Policy, Login, Register, Forgot Password.
- EN `196`: Services, Service Details, Classes, Timetable, Trainers, Membership Packages, Blog, Contact, Terms & Conditions, Checkout. Terms & Conditions is authored on one line but naturally wraps in the 350px column at 38px.
- EN `211`: Blog Post (explicit newline plus natural wrap: title height 93px, 3 visual lines).
- AR `163`: About Us, Terms & Conditions, Privacy Policy, Login, Register, Checkout.
- AR `208`: Services, Service Details, Classes, Timetable, Trainers, Membership Packages, Blog, Contact, Forgot Password (natural 2-line wrap).
- AR `190`: Blog Post (explicit newline, 2 lines).

Background/ring positioning mobile:
- `inset-inline-start: -120px; top: 80px; inline-size: 600px; block-size: 400px` (mirrors EN `-120` to AR right-edge equivalent `-90` when flipped).
- Pink ring logical: `inset-inline-end: -50px; top: -40px; 110×110` (works both EN & AR).
- Yellow ring: EN `inset-inline-end: 46px; top: 70px; 44×44`; AR `inset-inline-end: 40px; top: 70px; 44×44`. The 6px difference is in Figma; either keep exact via locale/`[dir="rtl"]` selector or accept 6px approximation if the implementer documents it. Prefer exact.
- Mobile ribbon rect extends below the hero (bottom = 80 + 400 = 480 > hero heights 157–211), clipped by hero `overflow: hidden`. This is intentional.

### 4.4 Breadcrumb specification

- Pill: height `34px`; padding block `8px`, inline `14px`; gap `8px`; radius `999px`; 1px stroke; fill `v2/glass`; stroke `v2/glass-stroke`.
- Text:
  - EN: **Poppins Medium 13px**, line-height `120%`, tracking `0%`. (Figma uses Poppins, conflicting with DESIGN_SYSTEM — decision D1.)
  - AR: **Tajawal Medium 13px**, line-height `120%`, tracking `0%`. Important correction: AR breadcrumbs are **not** Poppins and not Rubik in Figma.
- Colors (theme tokens):
  - Current page: `accent/text` — Dark `#FF5BA3`, Light `#C8125F`.
  - Ancestor items: `text/secondary` — Dark `#CFC3E0`, Light `#4B3A63`.
  - `/` separators: `text/muted` — Dark `#8E7FA8`, Light `#7A6A8E`.
- Visual order:
  - EN (LTR): `Home / Current` (`Home` left, current right).
  - AR (RTL): visual right-to-left `الرئيسية / الحالية` — Home is rightmost, current page is leftmost. Figma layer children are stored in reverse order with x positions showing current at left (x≈15 relative), separators in middle, Home at right (x≈78 relative); implement with DOM ancestor→current + RTL flex row so visual matches.
- Multi-level examples: EN Service Details `Home / Services / Service Details` (breadcrumb width 266 desktop / 247 AR); Blog Post `Home / Blog / Blog Post` (EN width 204 desktop / 196 AR); AR Blog Post visual: `الرئيسية / المدونة / المقال`.
- Figma prototype showed **no interactions** on breadcrumb items in the inspected About page prototype. Therefore render as non-link text unless a real approved route is supplied; do not invent routes for Blog, Membership, etc. Home `/` and existing `[section]` routes are real, but parent breadcrumb links still require destination approval.
- Standard pill has **no backdrop blur** in Figma; only glass fill/stroke.

### 4.5 Title specification

- Font / size / weight / line-height / tracking / alignment as per tables above.
- Two color runs only:
  - Default run: `text/primary` — Dark `#FFF6EE`, Light `#140A24`.
  - Accent run: `accent/pink` — Dark `#FF2E88`, Light `#E0156F`.
- Accent split is not always a whole word: e.g. EN `About` + accent `.`, `Terms & ` + `conditions.`, `Elevate your\n` + `workout.`; AR `من ` + `نحن.`, `ارتقِ\n` + `بتمرينك.`.
- Keep line breaks from Figma (`\n`) and natural wrapping where container is narrower. Use `white-space: pre-line` or explicit `<br>` from data. Do not set fixed heights; let padding/gap/line-height determine root height.
- AR line-heights are much larger than EN (`118%` desktop / `125%` mobile) and title font size is smaller (`72/36` vs `76/38`). Do not mirror the English stylesheet into Arabic and call it done.

### 4.6 Standard page content inventory — Figma evidence

Notation: `primary` + `accent` are adjacent runs with no implied space; `\n` is an exact authored line break. Breadcrumb lists are ancestor → current (AR is shown in logical ancestor→current order, not Figma layer order).

| Page | EN title runs (primary + accent) | EN breadcrumb | AR title runs (primary + accent) | AR breadcrumb (ancestor → current) |
| --- | --- | --- | --- | --- |
| About Us | `About` + `.` | Home / About | `من ` + `نحن.` | الرئيسية / من نحن |
| Services | `Elevate your\n` + `workout.` | Home / Services | `ارتقِ\n` + `بتمرينك.` | الرئيسية / الخدمات |
| Service Details | `Strength\n` + `Training.` | Home / Services / Service Details | `تدريب\n` + `القوة.` | الرئيسية / الخدمات / تفاصيل الخدمة |
| Classes | `Upcoming\n` + `classes.` | Home / Classes | `الحصص\n` + `القادمة.` | الرئيسية / الحصص |
| Timetable | `Class\n` + `timetable.` | Home / Timetable | `جدول\n` + `الحصص.` | الرئيسية / الجدول |
| Trainers | `Meet the\n` + `team.` | Home / Trainers | `تعرّف على\n` + `الفريق.` | الرئيسية / المدربون |
| Membership Packages | `Membership\n` + `packages.` | Home / Membership Packages | `باقات\n` + `العضوية.` | الرئيسية / باقات العضوية |
| Blog | `Latest\n` + `posts.` | Home / Blog | `أحدث\n` + `المقالات.` | الرئيسية / المدونة |
| Blog Post | `Benefits of daily exercise\n` + `for mental health.` | Home / Blog / Blog Post | `فوائد التمرين اليومي\n` + `للصحة النفسية.` | الرئيسية / المدونة / المقال |
| Contact | `Meet our fitness\n` + `experts here.` | Home / Contact | `تواصل مع\n` + `خبرائنا.` | الرئيسية / تواصل معنا |
| Terms & Conditions | `Terms & ` + `conditions.` | Home / Terms & Conditions | `الشروط ` + `والأحكام.` | الرئيسية / الشروط والأحكام |
| Privacy Policy | `Privacy ` + `policy.` | Home / Privacy Policy | `سياسة ` + `الخصوصية.` | الرئيسية / سياسة الخصوصية |
| Login | `Member ` + `login.` | Home / Login | `دخول ` + `الأعضاء.` | الرئيسية / تسجيل الدخول |
| Register | `Join ` + `us.` | Home / Register | `انضم ` + `إلينا.` | الرئيسية / التسجيل |
| Forgot Password | `Reset ` + `password.` | Home / Forgot Password | `إعادة تعيين ` + `كلمة المرور.` | الرئيسية / نسيت كلمة المرور |
| Checkout | `Package ` + `checkout.` | Home / Checkout | `دفع ` + `الباقة.` | الرئيسية / الدفع |

### 4.7 Theme token matrix (PageHero-relevant)

Values verified from Figma variables / node fills (matches `src/app/globals.css` for core colors; glass values are not currently defined in globals).

| Use | Dark | Light |
| --- | --- | --- |
| Page background fallback | `bg/base` `#140A24` | `bg/base` `#FFF6EE` |
| Title default | `text/primary` `#FFF6EE` | `text/primary` `#140A24` |
| Title accent / 404 primary fill | `accent/pink` `#FF2E88` | `accent/pink` `#E0156F` |
| Breadcrumb current / focus text | `accent/text` `#FF5BA3` | `accent/text` `#C8125F` |
| Body / secondary | `text/secondary` `#CFC3E0` | `text/secondary` `#4B3A63` |
| Separator / muted | `text/muted` `#8E7FA8` | `text/muted` `#7A6A8E` |
| `v2/glass` | `#FFFFFF` 6% | `#FFFFFF` 62% |
| `v2/glass-stroke` | `#FFFFFF` 14% | `#FFFFFF` 95% |
| `accent/on-accent` | `#FFFFFF` | `#FFFFFF` |
| Ribbons image | `ribbons-dark.png` | `ribbons-light.png` |

Implementation note: define local PageHero custom properties (e.g. `--c2-page-hero-glass`) in `page-hero.module.css` using these exact values, or add semantic glass tokens to `globals.css` only if owner approves token changes. Do not sprinkle raw hex values through JSX.

---

## 5. 404 `01 Not found` specification

This screen is structurally different from standard `01 Hero`. Everything below is Figma evidence for owner decision D2.

### 5.1 Desktop (1440px) measurements

| Property | EN Desktop | AR Desktop |
| --- | --- | --- |
| Root size | `1440 × 833` (section height, excludes Header/Footer) | `1440 × 812` |
| Padding | `110 / 80 / 140 / 80` | `110 / 80 / 140 / 80` |
| Gap | `24` | `24` |
| Alignment | centered (`counter CENTER`) | centered |
| Ribbon rect | `x -180, y -260, 1800×1300` | same rect, fill `CROP` + horizontal flip |
| Ribbon opacity | Dark `.6`, Light `.9` | Dark `.6`, Light `.9` |
| Ribbon image | Dark `a4365fb0…` / Light `140857f4…` | same |
| `404` frame | `636×280`, gap `16`, centered; `x 402, y 110` | same |
| Digits | Two `4`s: Montserrat ExtraBold `280px`, line-height `100%`, tracking `-4%`, color `text/primary`; each `197×280`; first at x0, second at x439 | Identical Latin `4`s / metrics |
| `Ring · zero` | `210×210` at x213, y35 inside `404` frame | same |
| `Ring · yellow` | `72×72` at `x 1080, y 120`, stroke 12 | same position |
| `Ring · violet` | `110×110` at `x 250, y 420`, stroke 15 | same position |
| Badge | `279×33` centered at y414; padding `8/14`, gap `8`, radius 999 | `203×32` centered at y414; gap 8 |
| Badge dot | 8px `accent/pink` circle at left in EN | 8px `accent/pink` circle at right in AR (RTL mirror) |
| Badge text | Montserrat SemiBold `12px`, tracking `12%`, `text/secondary` | Tajawal Bold `12px`, `text/secondary` |
| Heading | Montserrat ExtraBold `56px`, lh `105%`, center, width 398 | Changa ExtraBold `56px`, lh `125%`, center, width 419 |
| Body | Poppins Regular `18px`, lh `160%`, center, max width 560 | Tajawal Regular `18px`, lh `175%`, center, max width 560 |
| CTAs | Horizontal, gap 12, centered; Back home `183×55`, Explore `175×57` | Horizontal, gap 12, centered; Explore `184×52` left, Back home `180×50` right (RTL visual order) |
| CTA padding / radius | `16px 28px` / `999px` | `16px 28px` / `999px` |

Stack order and computed y positions (EN Desktop Dark): `404` frame y110 h280 → badge y414 (110+280+24) h33 → heading y471 (+33+24) h59 → body y554 (+59+24) h58 → CTAs y636 (+58+24) h57. Root is auto-height; compute from content, not fixed height.

### 5.2 Mobile (390px) measurements

| Property | EN Mobile | AR Mobile |
| --- | --- | --- |
| Root size | `390 × 567` | `390 × 566` |
| Padding | `56 / 20 / 72 / 20` | `56 / 20 / 72 / 20` |
| Gap | `18` | `18` |
| Alignment | centered | centered |
| Ribbon rect | `x -190, y -60, 760×620` | same rect, image flipped horizontally |
| Ribbon opacity | Dark `.6`, Light `.9` | Dark `.6`, Light `.9` |
| `404` frame | `288×128`, gap `6`, centered; y56 | same |
| Digits | Montserrat ExtraBold `128px`, lh `100%`, tracking `-4%`, `text/primary`; each `90×128`; at x0/x198 | same Latin `4`s |
| `Ring · zero` | `96×96` at x96, y16 | same |
| `Ring · yellow` | `40×40` at `x 300, y 50`, stroke 7 | same |
| `Ring · violet` | `56×56` at `x 24, y 250`, stroke 9 | same |
| Badge | Centered y202; width 279, height 33; EN text + left dot | Centered y202; width 203, height 32; text left + dot right |
| Heading | Montserrat ExtraBold `32px`, lh `105%`, center, width 228 | Changa ExtraBold `32px`, lh `125%`, center, width 240 |
| Body | Poppins Regular `15px`, lh `160%`, center, width 350 | Tajawal Regular `15px`, lh `175%`, center, width 350 |
| CTAs | Vertical, gap 12, full width `350px`; Back home `350×55` top, Explore `350×57` bottom; total 124 | Vertical, gap 12, full width 350; Back home `350×50` top, Explore `350×52` bottom; total 114 |

Mobile stack y positions: 404 frame y56 h128 → badge y202 h33/32 → heading y253/252 h34/40 → body y305/310 h48/52 → CTAs y371/380 h124/114.

### 5.3 404 copy — exact Figma text

| Slot | EN | AR |
| --- | --- | --- |
| Badge | `ERROR 404 · PAGE NOT FOUND` | `خطأ 404 · الصفحة غير موجودة` |
| Display | `4` + `Ring · zero` + `4` | same |
| Heading | `Off the ` (primary) + `track.` (accent) | `خرجت عن ` (primary) + `المسار.` (accent) |
| Body | `The page you’re looking for moved or doesn’t exist. Let’s get you back on track.` | `الصفحة اللي تدورها انتقلت أو غير موجودة. خلّنا نرجعك للمسار الصحيح.` |
| Primary CTA | `←  Back to home` (left arrow, Figma string has two spaces after arrow) | `→ العودة للرئيسية` (right arrow) |
| Secondary CTA | `Explore classes` | `استكشف الحصص` |

Note curly apostrophes in EN body (`you’re`, `doesn’t`, `Let’s`), Arabic diacritics/letters exactly as shown, and middle dot in badges.

### 5.4 404 visual/token details

- Glass badge and secondary CTA: fill `v2/glass`, 1px `v2/glass-stroke`, radius 999. Secondary CTA additionally has `backdrop-filter: blur(20px)` in Figma. Standard breadcrumb/badge do **not** specify blur.
- Primary CTA: solid `accent/pink` (`#FF2E88` dark / `#E0156F` light), white text, radius 999, shadow `0 12px 30px rgba(255, 46, 135, 0.35)` (`#ff2e87@35% r30 y12` in both themes).
- Secondary CTA text: `text/primary`; primary CTA text: `#FFFFFF` both themes.
- 404 badge dot + arrow icons are theme-aware via semantic tokens; do not bake light/dark mismatches. Exported `dot.svg` is hardcoded `#FF2E88` (dark Figma color) — for theme correctness render the 8px dot with `background: var(--c2-accent-pink)` rather than using the static SVG in light mode, or mask it with current token.
- Rings in 404 do **not** mirror between EN and AR: yellow stays at x1080/y120 desktop (x300/y50 mobile) and violet stays at x250/y420 desktop (x24/y250 mobile). Only the ribbon image flips. Desktop blue/yellow ring stroke widths: yellow 12, violet 15; mobile yellow 7, violet 9.
- `Ring · zero` includes gradient (`#FF2E87` → `#FF734D`), drop shadow and inner white highlight, same SVG in both locales/themes. Zero glyph is a ring, not text.
- 404 does not have a breadcrumb or standard title text.

### 5.5 404 interactions / destinations

Figma Prototype desktop 404 frame `4287:4247` (inside `Inner pages · EN` `4275:3421`) has:
- **Back home** → `4276:38037` = `Desktop · EN · Dark` Home frame inside Home · EN.
- **Explore / Explore classes** → `4276:11100` = `Desktop · EN · Dark · Classes` inside Inner pages · EN.

Design Hi-Fi frames also bind Explore to the Classes frame: EN hero `4303:128209` node `4303:128225` → `4303:121773` (EN Classes Desktop Dark); AR hero `4303:142950` node `4303:142964` → `4303:136514` (AR Classes). The Hi-Fi frame does not show a Back-home interaction on that source node, but Prototype does.

In the current app, real destinations existing today are Home `/` and Classes `/classes` (`[section]` supports `classes`). Use those; do not invent other routes. Confirm whether the 404 page itself will be added via `src/app/not-found.tsx` (not present today).

---

## 6. Verified local assets

All files below were copied from C2 Figma exports into `public/images/shared/page-hero/` and verified locally (hash, byte size, format, dimensions). **Use only these local paths.**

| Local path | Type / intrinsic size | Bytes | SHA-256 | Figma source/use |
| --- | --- | --- | --- | --- |
| `public/images/shared/page-hero/ribbons-dark.png` | PNG `1536×1024`, fully opaque (no alpha; dark backdrop baked in) | 1,842,661 | `9e418b4f68477cd94910f6eaecfb6cc2a67a90633986ba9d695cc11f7a4753ba` | C2 Assets node `4271:380` `C2v2 gen · ribbons-dark`, imageHash `a4365fb0…`; standard hero dark opacity `.75`, 404 dark `.6` |
| `public/images/shared/page-hero/ribbons-light.png` | PNG `1536×1024`, fully opaque (light backdrop baked in) | 1,532,413 | `64f60ed4c61e25952eca035e579e15ff0351b9aceff46f7893bff46b7fc8df7f` | C2 Assets node `4271:385` `C2v2 gen · ribbons-light`, imageHash `140857f4…`; standard hero light opacity `1`, 404 light `.9` |
| `public/images/shared/page-hero/ring-pink.svg` | SVG `308×308`, viewBox `0 0 308 308` | 1,562 | `44f1d26ee2505c735d6cbcccedbf67df1388b382c0adf89b6fa7d6749ad39bfa` | Standard `Ring · pink`; gradient `#FF2E87 → #FF734D`, circle r100 stroke 20; identical dark/light |
| `public/images/shared/page-hero/ring-yellow.svg` | SVG `118.4×118.4`, viewBox `0 0 118.4 118.4` | 1,579 | `7b5aaad4eb720adcbd3f90596dad9b854fffb270d8cf3cbac05db21cf5a1e326` | Standard `Ring · yellow`; gradient `#FFE040 → #FFA61A`, circle r29.5 stroke 11; identical dark/light |
| `public/images/shared/page-hero/not-found/ring-zero.svg` | SVG `392.4×392.4`, viewBox `0 0 392.4 392.4` | 1,577 | `ed57366b42f81fa4876ffafb79166acf72a6a8973a99d164d96435d17f59e61b` | 404 `Ring · zero`; gradient `#FF2E87 → #FF734D`, circle r86 stroke 38 centered at 196.2; includes glow/filter padding |
| `public/images/shared/page-hero/not-found/ring-yellow.svg` | SVG `72×72`, viewBox `0 0 72 72` | 491 | `edc8efbf8f8654c589e492be3c4e41dfabf43a22c829c392adaa79f6afa6e20d` | 404 `Ring · yellow`; gradient `#FFE040 → #FFA61A`, circle r30 stroke 12; no filter padding |
| `public/images/shared/page-hero/not-found/ring-violet.svg` | SVG `110×110`, viewBox `0 0 110 110` | 500 | `440498884f752af8cb53adc1125c87b5eb3c8d95be00edaff52a433fc91f34f6` | 404 `Ring · violet`; gradient `#9E66FF → #5936B8`, circle r47.5 stroke 15; no filter padding |
| `public/images/shared/page-hero/not-found/dot.svg` | SVG `8×8`, viewBox `0 0 8 8` | 227 | `62ebf06d9c70ce411b7a8e9c5a410657425c39e836bad39d8354c2b35af95040` | 404 badge dot dark color `#FF2E88`; prefer semantic CSS circle for light/dark correctness |

### 6.1 Asset sizing caveat (important)

Several SVGs include filter/glow padding in their viewBox, while the Figma node is the ring's smaller layout box. Render them at the scaled intrinsic dimensions, not squeezed into the node box:

| Asset | Figma node size | SVG intrinsic | Display the `<img>` at | Padding allowance |
| --- | --- | --- | --- | --- |
| `ring-pink.svg` | 220 desktop / 110 mobile | 308 | `140%` of node (e.g. 308px desktop, 154px mobile) | `inset: -20%` around node box |
| `ring-yellow.svg` | 70 desktop / 44 mobile | 118.4 | `169.14%` of node | `inset: -34.57%` around node box |
| `not-found/ring-zero.svg` | 210 desktop / 96 mobile | 392.4 | `186.857%` of node | `inset: -43.43%` around node box |
| `not-found/ring-yellow.svg` | 72 desktop / 40 mobile | 72 | `100%` at desktop; scale proportionally (40px SVG) on mobile | none |
| `not-found/ring-violet.svg` | 110 desktop / 56 mobile | 110 | `100%` desktop; 56px mobile | none |
| `not-found/dot.svg` | 8 | 8 | 8px | none |

Example: wrap each ring in a positioned box at the Figma `x/y/size`, and place the SVG `<img>` absolutely with negative inset so its intrinsic canvas overflows the wrapper. Do not apply extra CSS drop shadows to standard rings; the shadow is already in the SVG.

### 6.2 Ribbons usage

- Both ribbon PNGs are **opaque full-bleed backdrops**; they are not transparent illustrations. Ensure hero background fallback is `bg/base` (no flash) and avoid loading both themes unnecessarily (CSS background-image keyed by `html[data-theme]` loads only the active image; or theme-aware `<picture>` if using Next Image).
- Use `object-fit: cover` / `background-size: cover` and preserve the Figma `opacity` values. At 1440px, the 1600×1066 rect slightly exceeds viewport and is clipped by `overflow: hidden`.
- EN uses the image unflipped; AR flips it horizontally (`scaleX(-1)`) as in Figma's image transform matrix.
- No OCR text or meaningful content in ribbons/rings; mark decorative.

### 6.3 Not available / not exported

- No Montserrat, Poppins, Changa, or Tajawal font files exist in `public/fonts/`; only approved local `Rubik`, `Caveat Brush`, `Marhey` are present. See D1.
- No additional icons were exported. 404 arrows and badge dot can be text/CSS or inline semantic SVG; exact arrow strings are in the copy table.

---

## 7. Motion and reduced-motion guidance

All timelines below are **Figma evidence** from `get_motion_context`. Durations are milliseconds; keyframe percentages are of the full timeline. The generated Figma motion code has `repeat: Infinity` for every node; final state holds from ~72% to 100% of the loop, then resets. See owner decision D3.

### 7.1 Standard hero — 2200ms timeline

Verified on EN Desktop Dark About hero `4303:119897`, EN Mobile `4303:120223`, AR Desktop `4303:134638`, AR Mobile `4303:134964`. Node IDs for EN Desktop Dark: ribbons `4303:119898`, pink `4303:119899`, yellow `4303:119900`, breadcrumb `4303:119901`, title `4303:119905`.

| Element | Opacity keyframes | Transform keyframes | Easing |
| --- | --- | --- | --- |
| Ribbons | `0%` 0; hold 0 to `4.545%`; `72.727%` → final (dark `.75` / light `1`); hold to `100%` | translateX `-120px` (EN) / `+120px` (AR) → `0`; hold start to `4.545%`; reach `0` at `81.818%`; hold to `100%` | ease-out on movement; linear opacity |
| `Ring · pink` | 0 at `0%`; hold to `9.091%`; `1` at `36.364%`; hold | scale `0.6` at `0%`, hold to `9.091%`; `1` at `50%`; hold to `100%` | scale: `cubic-bezier(0.45, 1.45, 0.8, 1)` (overshoot) |
| `Ring · yellow` | 0 at `0%`; hold to `12.727%`; `1` at `40%`; hold | scale `0.6` at `0%`, hold to `12.727%`; `1` at `53.64%`; hold | scale: same overshoot bezier |
| Breadcrumb | 0 at `0%`; hold to `16.36%`; `1` at `43.64%`; hold | translateY `24px` → `0`: hold to `16.36%`, reach `0` at `48.18%` | ease-out |
| Title | 0 at `0%`; hold to `20%`; `1` at `47.27%`; hold | translateY `24px` → `0`: hold to `20%`, reach `0` at `51.82%` | ease-out |

- AR ribbons translate from `+120px` to `0` (mirrored direction); other layers use same vertical motion.
- Ribbon final opacity is theme-aware; dark `.75`, light `1` (standard).
- Animate `transform`/`opacity` only; no layout properties. Prefer CSS `@keyframes`/animation-delay; server component with zero JS dependencies.

### 7.2 404 — 2400ms timeline

Verified on EN Desktop `4303:128209`, EN Mobile `4303:128385`, AR Desktop `4303:142950`, AR Mobile `4303:143126`. EN Desktop dark nodes: ribbons `4303:128210`, 404 frame `4303:128211`, zero `4303:128213`, yellow `4303:128215`, violet `4303:128216`, badge `4303:128217`, heading `4303:128220`, body `4303:128221`, CTAs `4303:128222`.

| Element | Opacity keyframes | Transform keyframes |
| --- | --- | --- |
| Ribbons | 0 at `0%`; hold to `4.167%`; final `.6` dark / `.9` light at `66.667%`; hold | none (no slide) |
| `404` digits frame | 0 at `0%`; hold to `20.833%`; `1` at `45.833%`; hold | translateY `24px` → `0`: hold to `20.833%`, reach 0 at `50%` |
| `Ring · zero` | 0 at `0%`; hold to `12.5%`; `1` at `33.333%`; hold | scale `0.4` → `1`: hold to `12.5%`, reach 1 at `50%`, overshoot `cubic-bezier(0.45, 1.45, 0.8, 1)` |
| `Ring · yellow` | 0 at `0%`; hold to `25%`; `1` at `50%`; hold | none |
| `Ring · violet` | 0 at `0%`; hold to `29.167%`; `1` at `54.167%`; hold | none |
| Badge | 0 at `0%`; hold to `33.333%`; `1` at `58.333%`; hold | translateY `24px` → `0`: hold to `33.333%`, reach 0 at `62.5%` |
| Heading | 0 at `0%`; hold to `37.5%`; `1` at `62.5%`; hold | translateY `24px` → `0`: hold to `37.5%`, reach 0 at `66.667%` |
| Body | 0 at `0%`; hold to `41.667%`; `1` at `66.667%`; hold | translateY `24px` → `0`: hold to `41.667%`, reach 0 at `70.833%` |
| CTAs | 0 at `0%`; hold to `45.833%`; `1` at `70.833%`; hold | translateY `24px` → `0`: hold to `45.833%`, reach 0 at `75%` |

All vertical translate easing is ease-out. 404 has no horizontal ribbon slide and no scale on yellow/violet rings.

### 7.3 Reduced motion (required)

- `@media (prefers-reduced-motion: reduce)`: render **final state immediately** with no animation: ribbons at final opacity with identity transform; rings opacity 1 scale 1; breadcrumb/title/badge/body/CTAs opacity 1 translate 0. Do not leave content hidden behind animation-start state.
- Existing `globals.css` has a blanket `prefers-reduced-motion` rule, but PageHero should also explicitly override `animation: none` and final opacities/transforms so it is correct even if global rules change.
- Keep content visible without JS; pure CSS animation ensures this. Clean up: no listeners/JS timers needed. Do not animate on scroll; hero is at page top and Figma motion is load/entry motion.
- Recommend one-shot entry on initial render rather than infinite loop; if looping approved, respect reduced-motion by showing static final state.

---

## 8. Responsive and RTL guidance

### 8.1 Figma vs derived behavior

**Figma evidence:** only exact 390px (mobile) and 1440px (desktop) frames exist; formal breakpoint tokens are not documented in C2.

**Derived implementation choices (recommended):**
- Use a mobile/desktop responsive switch around `768px` for structural changes (404 CTA vertical→horizontal; ring preset sizes/offsets; hero padding scale), with fluid `clamp()` between 390 and 1440 for padding, gaps, and title font sizes. Ensure exact values at 390 and 1440.
- Suggested fluid ranges:
  - padding-top `28 → 72px`, inline `20 → 80px`, bottom `40 → 88px`, gap `16 → 22px`.
  - EN title `38 → 76px` (Blog Post `30 → 56px`); AR title `36 → 72px` (Blog Post `29 → 53px`).
  - 404 digits `128 → 280px`; 404 heading `32 → 56px`; body `15 → 18px`; 404 padding `56/20/72` → `110/80/140`; gap `18 → 24`.
- Below 390px (specifically 320–350px): allow title to scale down slightly and/or wrap so long single words (e.g. EN `Membership`, `checkout.`; AR `المرور.` components) never overflow horizontally. Use `overflow-wrap: break-word`/`min-inline-size: 0`; never fixed heights or `overflow: hidden` on text.
- At tablet widths (768–1024): keep desktop composition proportions fluid; verify rings do not cover breadcrumb/title text at 768–900px. If rings crowd the title, scale/reposition rings with the same inline-end anchors and/or reduce size using `clamp()`; document the chosen derived rule.
- At 1920px+: do not stretch title beyond `900px`; keep breadcrumb at inline-start; center or cap the hero content stage at 1440px or scale the full-bleed backdrop to cover without seams. Because ribbon PNGs are opaque, if the stage is capped at 1440px the hero section's base `bg/base` fills the remaining gutters; alternatively scale backdrop width to `calc(100% + 160px)` with cover. Recommend the simpler capped 1440px inner stage on a full-bleed base background, verified for seams in both themes.
- Root height must remain content-driven at every width.

### 8.2 RTL requirements (AR is independently designed)

- Do **not** mirror the whole hero with `scaleX(-1)`; only flip the ribbon image (Figma's `imageTransform`), and use logical layout properties for everything else.
- AR title is right-aligned, `Changa ExtraBold` at smaller sizes and looser line-heights; do not copy EN line-height/tracking. `letter-spacing: 0` for AR.
- AR breadcrumb: visual right-to-left order (Home rightmost, current leftmost); same pill geometry/tokens; AR font Tajawal Medium (Figma) / approved fallback per D1.
- AR rings: desktop exact mirror via `inset-inline-end`; mobile pink exact mirror, yellow 6px offset difference (documented above). 404 rings are **not** mirrored; keep same left-side positions in both locales.
- AR background: flip ribbon image horizontally; logical start position produces x=-100 desktop / x=-90 mobile versus EN x=-60 / x=-120.
- AR 404: all text centered; badge dot moves to the right of text; desktop CTAs primary `العودة للرئيسية` on the right and secondary `استكشف الحصص` on the left; mobile primary on top. Arrow points right (`→`) vs EN left (`←`). Keep mixed `404` numerals and Arabic copy bidi-correct; use `unicode-bidi: plaintext` / bidi isolation if needed.
- Test mixed Arabic/Latin content, numbers, arrows, and wrapping at 320–430, 768–1024, 1280–1440, 1920+ in both light/dark. Keep theme and locale switching independent via existing provider; no new provider or `/ar` routes.

---

## 9. Accessibility requirements

- Page uses one `<h1>` per view (title for standard; 404 heading for 404).
- Standard breadcrumb: `<nav aria-label="..."><ol>`; current item has `aria-current="page"`; separators `aria-hidden="true"`; non-current items are non-focusable text unless real hrefs exist. Do not create broken links.
- Decorative ribbon image, rings, badge dot, separators: `alt=""` / `aria-hidden="true"` / `pointer-events: none` / user-select none.
- 404 display must read as `404` to assistive tech; the two `4` digits plus ring glyph should not read as just “4 4”. Use `role="img" aria-label="404"` with child pieces hidden, or visually hidden text.
- 404 CTAs are real anchors/buttons with exact labels, visible focus using existing `:focus-visible` token (`outline: 2px solid var(--c2-accent-orange); outline-offset: 3px` from globals); arrow glyphs decorative `aria-hidden` while arrow visual direction matches locale (EN left, AR right).
- Contrast: check title accent on dark/light backgrounds, breadcrumb secondary/muted text on glass, primary button white text, and AR/EN body copy in both themes. Glass bg over ribbons must remain legible; rings sit behind content and must not reduce text contrast.
- No `aria-label` copy exists in Figma for breadcrumb landmark/localised accessible labels; supply localized labels via props and flag as implementation copy needing owner/translator confirmation if used.

---

## 10. Dependencies and integration notes

- **Existing shell:** `src/app/layout.tsx` already mounts `SitePreferencesProvider → Navbar → children → GlobalCTA → Footer`. PageHero goes inside page `<main>` as its top section; do not add Navbar/Footer/GlobalCTA inside the component and do not duplicate the Hi-Fi `00 Header`/`08 Footer`.
- **Locale/theme provider:** `src/components/providers/site-preferences.tsx` toggles `html[lang]`, `html[dir]`, `data-locale`, `data-theme` and persists preferences independently. Reuse it; no new provider and no `/en`/`/ar` routes. PageHero styling can be server-rendered and driven by CSS tokens/logical properties; localized text via props resolved from existing client preference pattern.
- **CSS tokens:** `src/app/globals.css` defines `--c2-bg-base`, `--c2-text-*`, `--c2-accent-*`, `--c2-font-rubik`, `--c2-font-display-en/ar`, focus ring, reduced-motion. It does **not** currently define `v2/glass`/`v2/glass-stroke`; add component-scoped variables in `page-hero.module.css` (recommended) or update globals only if token changes are in approved scope.
- **Fonts:** `public/fonts` currently has only `rubik-*`, `caveat-brush-regular.woff2`, `marhey-*` and their OFL files. No Montserrat/Poppins/Changa/Tajawal local files. See D1.
- **Existing page/route state (do not modify during research):**
  - `src/app/page.tsx` composes Home sections including existing `Hero` (`hero.tsx` wraps `CinematicHero`). Preserve.
  - `src/app/[section]/page.tsx` supports `about`, `services`, `classes`, `timetable`, `trainers`, `contact`, `login`, `join`; uses existing home sections for services/classes/trainers, `RouteHeading` placeholder for about/timetable/contact, empty `<main>` for login/join, and `notFound()` for unknown sections.
  - `src/components/navigation/RouteHeading.tsx` is a client placeholder with hardcoded titles (e.g. About uses `عن النادي` which is **not** the Figma AR hero title `من نحن.`). Do not reuse its copy for PageHero; implementer will replace/augment as part of later PageHero integration scope.
  - No `src/app/not-found.tsx` exists today. Adding designed 404 rendering is a separate integration step and needs owner approval/route wiring. Only Home `/` and existing `[section]` routes exist; Blog, Blog Post, Membership Packages, Checkout, Register, Forgot Password, Service Details etc. are not routed yet. Breadcrumb ancestor items have no Figma interaction data, so leave unsupported ones unlinked.
- **404 CTA destinations:** Home `/` and Classes `/classes` exist and match prototype destinations; implement with real links. Verify routing behavior in implementation.
- **Assets:** use only the 8 verified local files in section 6; do not fetch temporary Figma URLs, hotlink, or generate substitutes. No image re-encoding unless owner approves; both PNGs are large (1.5–1.8MB) so consider `fetchpriority`/`next/image` optimization only within approved implementation, and avoid loading both themes at once.
- **No new dependencies:** no Framer Motion/GSAP/icon package; CSS keyframes + local assets suffice.
- **No drag:** standard and 404 heroes have no horizontal dragging; existing `src/hooks/use-horizontal-drag.ts` is not needed for PageHero (keep it untouched; reuse it later for relevant horizontal carousels only).
- **Layout interplay:** PageHero should start directly below Navbar in normal document flow; do not hardcode Navbar height/offset. Root hero overflow hidden clips oversized ribbons/rings; keep CTA focus outlines visible.

---

## 11. Owner decisions required

### D1 — Typography conflict (blocking implementation detail)

**Evidence:** `DESIGN_SYSTEM.md` + `globals.css` approve **Rubik** (primary), **Caveat Brush** (EN accent), **Marhey** (AR accent); only those local fonts exist. C2 inner-page Hi-Fi uses **Montserrat ExtraBold + Poppins** (EN: title, breadcrumb, 404 badge/body/buttons) and **Changa ExtraBold + Tajawal** (AR: title, breadcrumb, 404 badge/body/buttons). 404 digits also use Montserrat ExtraBold even on AR pages. These fonts are not in the repo. `AGENTS.md` says use C2 fonts from `DESIGN_SYSTEM.md` and do not add packages/assets without approval.

**Options / recommendation:**
- **Option A (recommended):** Implement PageHero with the currently approved local stack — map display titles (EN/AR) to **Rubik 900/Black** (or 800 if closer visually), breadcrumb/body/buttons to **Rubik** 500/600/700; use Marhey only if the owner explicitly expands its role. No new font files or remote loads. Record the visual divergence from Hi-Fi inner-page typography in implementation report and update `DESIGN_SYSTEM.md` only if owner wants this documented as the official inner-page rule.
- **Option B:** Owner approves adding locally supplied `Montserrat` 600/800, `Poppins` 400/500/600, `Changa` 700/800, `Tajawal` 400/500/700 woff2 files under `public/fonts/` with OFL licenses, updates `@font-face` in `globals.css` and updates `DESIGN_SYSTEM.md` typography. PageHero can then match Figma text metrics exactly. No remote Google Fonts.
- **Option C:** Hybrid (Rubik body/breadcrumb, approved display accent fonts only) — not recommended because Figma's title is a separate display family and would still diverge.

**Owner must choose before implementation; do not silently pick D1.**

### D2 — 404 vs “every non-Home page uses one PageHero visual structure”

**Evidence:** `AGENTS.md` says every non-Home page must use the same `PageHero` component and visual structure, vary only content through props, and raise conflicts rather than silently adding variants. C2 404 (`01 Not found`) is structurally not a standard hero: no breadcrumb/title, different background rect/opacity, 404 digit+ring display, badge, body, two CTAs, different rings/motion (2400ms vs 2200ms).

**Options / recommendation:**
- **Option A (recommended):** Explicitly approve a `notFound` content mode/slot inside the **same** `page-hero.tsx` + `page-hero.module.css` (single shared component, discriminated props); reuse shared ribbon assets, motion, C2 tokens, and component API. This preserves the designed 404 screen while satisfying “one shared component.”
- **Option B:** Keep PageHero strictly standard; approve a separate `not-found` section/component outside PageHero (requires explicit exception to “every non-Home page uses PageHero”; not recommended).
- **Option C:** Force 404 into standard PageHero breadcrumb/title structure (drops designed 404 display and CTAs; not recommended).

Also confirm whether a `src/app/not-found.tsx` route/file should be added later and whether 404 is in the next implementation scope.

### D3 — Motion: one-shot entrance vs exact infinite loop

**Evidence:** Figma motion timelines are 2.2s standard / 2.4s 404 and generated with `repeat: Infinity`; the keyframes hold final state from ~72–75% through 100%, so looping replays the entrance/reset repeatedly. No prototype interaction triggers motion; it is load/entry motion.

**Options / recommendation:**
- **Option A (recommended):** Play a **one-shot** entrance on initial mount, keep final state thereafter; `prefers-reduced-motion: reduce` shows final state immediately with no animation. Matches intended entrance and avoids distracting periodic resets; CSS-only.
- **Option B:** Implement exact infinite loop (`animation-iteration-count: infinite`) as authored, accepting repeated reset; still respect reduced motion.
- **Option C:** Reduce motion to a shorter fade only (not recommended; loses verified stagger).

**Recommendation: Option A**; choose B only if strict prototype loop fidelity is required.

### D4 — Missing widget copy / routes

- Localized breadcrumb landmark `aria-label` is not in Figma; schedule/content owner should confirm Arabic/English labels (or accept a simple localized default).
- Breadcrumb ancestor links are display-only in Figma prototype; only supply hrefs for existing approved routes. Confirm whether any new page routes beyond existing `[section]` pages are in scope for breadcrumb linking.
- 404 CTA destinations Home `/` and Classes `/classes` are verified; no other destinations invented.

---

## 12. Acceptance criteria for implementation

**Scope/architecture**
- [ ] Only approved scope changed; Home Hero (`hero.tsx`/`cinematic-hero.*`) and root shell untouched/not duplicated.
- [ ] Exactly one shared `src/components/shared/page-hero.tsx` + `src/components/shared/page-hero.module.css`; no page-specific hero components or duplicate CSS.
- [ ] If D2 approved, 404 uses the same shared component via explicit approved API; otherwise documented exception.
- [ ] No new dependencies, no token changes outside approved scope, no unused drag hooking.

**Fidelity**
- [ ] Standard hero reproduces the 16 page content entries (titles, accent runs, exact line breaks, breadcrumbs) in EN/AR, Desktop/Mobile, Light/Dark; 404 reproduces its copy/layout/assets if approved.
- [ ] Desktop/mobile padding, gaps, title sizes/line-heights/tracking, pill geometry, ring positions, background geometry/opacities match section 4/5 at 390 and 1440.
- [ ] All 8 local assets used from verified `public/images/shared/page-hero/` paths; no hotlinks/temp URLs; SVG glow sizing correct; light/dark backdrop does not double-load.
- [ ] D1 font decision applied consistently; Arabic line-heights/alignment/sizes verified independently (not scaled mechanically).

**Responsive / RTL**
- [ ] Representative widths verified: 320–430, 768–1024, 1280–1440, 1920+ in EN/AR and Light/Dark; no horizontal overflow, clipped text, hidden CTA, or overlap with rings/ribbons.
- [ ] AR background mirrored only via image; breadcrumb visual order right-to-left; AR titles right-aligned with correct Changa/approved stack metrics; AR 404 copy/dot/CTA order/arrow direction correct; 404 rings not mirrored; mixed Arabic/Latin/`404` renders correctly.
- [ ] Theme/locale switches remain independent and persist via existing provider; no lang/dir regression.

**Motion/accessibility**
- [ ] D3 motion implemented; CSS animations clean, performant (opacity/transform only); `prefers-reduced-motion` shows final visible state with no animation and no hidden content.
- [ ] Semantic `section`/`h1`/`nav`/`ol`/`aria-current`; real links only; 404 display accessible; decorative elements hidden; keyboard focus visible; contrast checked both themes.
- [ ] No-JS content remains visible.

**Verification**
- [ ] Implementer runs `npm run lint`, `npm run typecheck`, `npm run build`; runs site and inspects EN/AR × Light/Dark at representative widths; reports exact results and anything not tested. Research task itself does not run/modify app code.

---

## 13. Research-only delivery summary

- Added verified local C2 assets under `public/images/shared/page-hero/` (8 files: 2 ribbon PNGs, 2 standard ring SVGs, 4 not-found SVGs).
- Added this handoff at `research/shared/page-hero.md`.
- No application source files were modified; no Figma edits; existing uncommitted work preserved.
- Assets are subject to D1 font decision? No — assets are Figma-verified visuals only; font filenames are not included in this handoff.
