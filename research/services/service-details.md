# Service Details — `overview`, `service packages`, `more services` — C2 research handoff

**Status:** Research complete; ready for implementation after the owner decisions below.
**Scope:** Service Details page sections `02 Overview`, `03 Service packages`, and `04 More services` across EN/AR, Desktop/Mobile, Dark/Light.
**Does not include:** shared `PageHero` (`01 Hero`), `00 Header`, CTA band, `08 Footer`, application source edits, Figma edits, or per-service detail routes. `00 Header`/`01 Hero`/CTA/`08 Footer` exist on the Service Details frames but are out of scope for this research bundle.

---

## Figma source of truth

- File: `ey0NSc6JhioBxCabm4aXux` — ANAN Gym Concepts — After changes
- Pages: C2 Hi-Fi EN `2098:4045`, C2 Hi-Fi AR `2098:9874`, C2 Prototype `2042:23483`, C2 Assets `2:24`
- Section names in Figma: `02 Overview`, `03 Service packages`, `04 More services`

## Method / evidence limits

- All geometry, copy, typography, fills, strokes, effects, image hashes, reactions, and animation data below were read read-only from C2 Figma via Figma MCP / Plugin API. No Figma nodes were edited.
- `get_screenshot` and `download_assets` were blocked by Figma with `Looks like you don't have edit access to this file.` Full-frame screenshots were therefore unavailable. No new image exports were needed for this task; images reference previously verified assets under `public/images/services/`.
- Figma defines only **390px Mobile** and **1440px Desktop**. Intermediate/tablet and 1920px+ behavior below is explicitly **Derived (implementation choice)**.
- Typography values are **Figma evidence**, not the approved project font set. See D1.
- Figma exposes no keyframe/section animations; only prototype click navigation with a 350ms dissolve transition is authored. See section 7 and D4.

---

## 1. TL;DR for the implementer

1. The Service Details frame contains three requested sections in order: `02 Overview` → `03 Service packages` → `04 More services`, followed by a shared CTA band (out of scope).
2. `02 Overview`: photo left + text body right on desktop EN (body left + photo right on desktop AR); mobile stacks photo top then text body. Chip label "ALL LEVELS" / "كل المستويات" on a pink pill, two-tone title ("Strength Training." / "تدريب القوة." with accent on the second word), two description paragraphs, and an outline "View packages" / "عرض الباقات" button with click navigation.
3. `03 Service packages`: header eyebrow + title + intro line, then a grid of package cards (2×2 desktop, single-column mobile). Each card shows tier name ("Single session", "8-session pack"), Saudi Riyal price icon + price, description, and two buttons: filled "Buy now" / outline "Enquire". Dark package 02/04 gets a pink accent border and filled pink "Buy now"; package 01/03 gets white border and outline "Buy now".
4. `04 More services`: header eyebrow + title, then four service cards (2×2 grid desktop, horizontal scroll rail mobile). Cards match the Services page card design: photo top (375×200 desktop / 246×180 mobile), index chip, icon in pink circle, title, description, "View details" CTA text. Card 01 uses cardio photo, card 02 flexibility, card 03 coaching, card 04 strength (desktop order varies by RTL).
5. All copy, geometry, and photos are identical across Dark/Light; only colors/glass/shadow tokens and prototype destination IDs change by theme. AR has its own typography metrics, alignment, and RTL card order.
6. Figma uses Montserrat + Poppins (EN) and Changa + Tajawal (AR); the repo only has Rubik, Caveat Brush, and Marhey. Do not add fonts or remote loads without approval. See D1.
7. All required images reuse verified assets under `public/images/services/` (4 PNG photos already verified). No new image exports needed.
8. Every button/CTA has `ON_CLICK → NODE NAVIGATE` with `DISSOLVE / EASE_OUT / 350ms / resetScrollPosition: true`. Destinations resolve to generic per-variant Service Details frames; no four distinct detail routes exist. See D2.

---

## 2. Scope and node IDs

### 2.1 Section roots, placement, and prototype frames

All page positions are relative to the Service Details Hi-Fi frame. Root sizes are Figma exact at 1440 and 390.

| Variant | Hi-Fi page frame | Page bg | 02 Overview root | Page y | Root size | 03 Service packages root | Page y | Root size | 04 More services root | Page y | Root size |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| EN Desktop Dark | `4303:121083` | `#140a24` | `4303:121120` | `475.45` | `1440 × 720` | `4303:121131` | `1195.45` | `1440 × 750` | `4303:121162` | `1945.45` | `1440 × 780` |
| EN Desktop Light | `4303:121261` | `#fff6ee` | `4303:121298` | `475.45` | `1440 × 720` | `4303:121309` | `1195.45` | `1440 × 750` | `4303:121340` | `1945.45` | `1440 × 780` |
| EN Mobile Dark | `4303:121439` | `#140a24` | `4303:121464` | `311.56` | `390 × 715` | `4303:121475` | `1026.56` | `390 × 885` | `4303:121506` | `1911.56` | `390 × 579` |
| EN Mobile Light | `4303:121606` | `#fff6ee` | `4303:121631` | `311.56` | `390 × 715` | `4303:121642` | `1026.56` | `390 × 885` | `4303:121673` | `1911.56` | `390 × 579` |
| AR Desktop Dark | `4303:135824` | `#140a24` | `4303:135861` | `497.45` | `1440 × 720` | `4303:135872` | `1217.45` | `1440 × 742` | `4303:135903` | `1959.45` | `1440 × 790` |
| AR Desktop Light | `4303:136002` | `#fff6ee` | `4303:136039` | `497.45` | `1440 × 720` | `4303:136050` | `1217.45` | `1440 × 742` | `4303:136081` | `1959.45` | `1440 × 790` |
| AR Mobile Dark | `4303:136180` | `#140a24` | `4303:136205` | `323.56` | `390 × 700` | `4303:136216` | `1023.56` | `390 × 822` | `4303:136247` | `1845.56` | `390 × 586` |
| AR Mobile Light | `4303:136347` | `#fff6ee` | `4303:136372` | `323.56` | `390 × 700` | `4303:136383` | `1023.56` | `390 × 822` | `4303:136414` | `1845.56` | `390 × 586` |

- Every section root uses `VERTICAL` auto-layout, gap `56`, padding `120,80,120,80` (desktop) or gap `28`, padding `64,20,64,20` (mobile), `overflow: hidden`, transparent fill.
- Desktop Dark/AR root heights differ slightly (AR `742`/`790` vs EN `750`/`780`) because AR title boxes are taller due to Changa metrics.
- Page order on the Service Details frames is `00 Header → 01 Hero → 02 Overview → 03 Service packages → 04 More services → CTA → 08 Footer`; only `02`/`03`/`04` are in scope.

### 2.2 Layer node IDs (Hi-Fi)

| Variant root | 02 Overview | 03 Service packages | 04 More services |
| --- | --- | --- | --- |
| `4303:121120` EN D Desktop | `4303:121120` | `4303:121131` | `4303:121162` |
| `4303:121298` EN L Desktop | `4303:121298` | `4303:121309` | `4303:121340` |
| `4303:121464` EN D Mobile | `4303:121464` | `4303:121475` | `4303:121506` |
| `4303:121631` EN L Mobile | `4303:121631` | `4303:121642` | `4303:121673` |
| `4303:135861` AR D Desktop | `4303:135861` | `4303:135872` | `4303:135903` |
| `4303:136039` AR L Desktop | `4303:136039` | `4303:136050` | `4303:136081` |
| `4303:136205` AR D Mobile | `4303:136205` | `4303:136216` | `4303:136247` |
| `4303:136372` AR L Mobile | `4303:136372` | `4303:136383` | `4303:136414` |

Representative inner node IDs (EN Desktop Dark):

**02 Overview** root `4303:121120`: container `4303:121121`; photo `4303:121122`; body frame `4303:121123`; chip `4303:121124` + label `4303:121125`; title `4303:121126`; short desc `4303:121127`; long desc `4303:121128`; button `4303:121129` + text `4303:121130`.

**03 Service packages** root `4303:121131`: header frame `4303:121132`; eyebrow `4303:121134` + dot `4303:121135` + label `4303:121136`; title `4303:121137`; intro line `4303:121138`; grid `4303:121139`; package card 01 `4303:121140` (name `4303:121141`, price `4303:121142` + riyal icon `4341:54205` + `80` `4303:121143` + `/ session` `4303:121144`, desc `4303:121145`, buy `4303:121147`/`4303:121148`, enquire `4303:121149`/`4303:121150`); package card 02 `4303:121151` (name `4303:121152`, price `4303:121153` + `560` `4303:121154` + `/ 8 sessions` `4303:121155`, desc `4303:121156`, buy `4303:121158`/`4303:121159`, enquire `4303:121160`/`4303:121161`).

**04 More services** root `4303:121162`: header frame `4303:121163`; eyebrow `4303:121165` + dot `4303:121166` + label `4303:121167`; title `4303:121168`; cards frame `4303:121169`; card 01 `4303:121170` (photo `4303:121171`, body `4303:121172`, index `4303:121174`, icon `4303:121175`, title `4303:121178`, desc `4303:121179`, CTA `4303:121180`); card 02 `4303:121181`…`4303:121191`; card 03 `4303:121192`…`4303:121202`.

All Light variants have the same layer structure and geometry as their Dark counterparts; only fills/effects and reaction destinations differ. AR variants swap photo/body positions on desktop, right-align text, and use AR typography.

---

## 3. Layout and measurements — Figma evidence

### 3.1 Section shell and header (all three sections)

| Property | EN Desktop | AR Desktop | EN Mobile | AR Mobile |
| --- | --- | --- | --- | --- |
| Root | `1440 × 720/750/780`, transparent, `overflow: hidden` | `1440 × 720/742/790`, transparent | `390 × 715/885/579`, transparent | `390 × 700/822/586`, transparent |
| Root padding | `120px` block / `80px` inline | same | `64px` block / `20px` inline | same |
| Root auto-layout | vertical, gap `56`, cross-axis start (left) | vertical, gap `56`, cross-axis end (right) | vertical, gap `28`, cross-axis start (left) | vertical, gap `28`, cross-axis end (right) |
| Header wrapper | `x80, y120, 1280 × 79` | `x80, y120, 1280 × 79–88` | `x20, y64, 350 × 62–93` | `x20, y64, 350 × 62–104` |
| Header wrapper layout | horizontal `SPACE_BETWEEN`, gap `24`; one inner frame | same | same | same |
| Inner header frame | vertical, gap `14`, cross-axis start | vertical, gap `14`, cross-axis end | vertical, gap `14`, cross-axis start | vertical, gap `14`, cross-axis end |
| Eyebrow frame | `181 × 18` desktop / `168 × 17` mobile; dot left | `86–93 × 20` desktop / `141 × 17` mobile; dot right | `165 × 17` desktop / `141 × 17` mobile | `81 × 18` / `141 × 17` |
| Eyebrow dot | 8×8 circle at `x0, y5` | 8×8 circle at right of label | 8×8 circle at `x0, y4.5` | 8×8 circle at right of label |
| Title box | `x0, y32, 1280 × 47` desktop / `x0, y31, 350 × 31–62` mobile | `x0, y34, 1280 × 54` desktop / `x0, y31, 350 × 31` mobile | left | right |
| Gap to body/cards | `56` desktop / `28` mobile | same | same | same |

### 3.2 `02 Overview` layout

| Property | EN Desktop | AR Desktop | EN Mobile | AR Mobile |
| --- | --- | --- | --- | --- |
| Container | `x80, y120, 1280 × 480`, horizontal gap `64` | `x80, y120, 1280 × 480`, horizontal gap `64` | `x20, y64, 350 × 587`, vertical gap `24` | `x20, y64, 350 × ...`, vertical gap `24` |
| Photo | `600 × 480`, radius `40`, left | `600 × 480`, radius `40`, right | `350 × 280`, radius `28`, top | `350 × 280`, radius `28`, top |
| Body frame | `x664, y96, 616 × 288`, vertical gap `18` | `x0, y104.5, 616 × 271`, vertical gap `18` | `x0, y304, 350 × 283`, vertical gap `18` | `x0, y..., 350 × ...` |
| Chip | `104 × 35`, radius `999`, padding `9,16` | `118 × 35`, radius `999`, padding `9,16` | `99 × 34`, radius `999`, padding `9,16` | same as EN mobile |
| Chip label | `ALL LEVELS`, Poppins Medium 14/120%, white | `كل المستويات`, Tajawal Medium 14/120%, white | `ALL LEVELS`, Poppins Medium 13/120% | `كل المستويات`, Tajawal Medium ...% |
| Title | `Strength Training.`, Montserrat ExtraBold 48/98%, `-2%` tracking, two runs | `تدريب القوة.`, Changa ExtraBold 46/118%, two runs | `Strength Training.`, 30/102%, `-2%` | `تدريب القوة.`, Changa ExtraBold ...% |
| Short desc | `Build muscle and increase stamina.`, Montserrat Bold 20/140% | `ابنِ العضلات وارفع تحمّلك.`, Changa Bold 20/140% | same fonts, 17/140% | same fonts |
| Long desc | `Progressive strength sessions with coaching cues...`, Poppins Regular 17/160% | `حصص قوة متدرجة مع توجيهات المدرب...`, Tajawal Regular 17/175% | same | Tajawal Regular .../175% |
| Button | `197 × 52`, radius `999`, padding `16,28`, outline 1px, `View packages  →` Poppins SemiBold 15/120% | `163 × 52`, `عرض الباقات ←`, Tajawal Bold 15/120% | `185 × 50`, padding `15,22` | same structure |
| Button click | `ON_CLICK → NODE`, DISSOLVE/EASE_OUT/350ms, dest `4303:123107` | dest `4303:137848` | dest `4303:123557` | dest ... |

### 3.3 `03 Service packages` layout

| Property | EN Desktop | AR Desktop | EN Mobile | AR Mobile |
| --- | --- | --- | --- | --- |
| Header | `x80, y120, 1280 × 79`, `SPACE_BETWEEN` | same | `x20, y64, 350 × 93` | same |
| Intro line | `These packages are separate from gym membership plans.` Poppins Regular 17/160%, `#cfc3e0` | Arabic equivalent, Tajawal Regular ... | same, y`185` | Arabic equivalent |
| Grid | `x80, y338, 1280 × 292`, horizontal gap `20`, wrap | same | `x20, y261, 350 × 560`, vertical gap `20`, single column | same |
| Package card | `629 × 292` / `631 × 270`, radius `32`, padding `32`, gap `16` | same | `350 × 281` / `350 × 259`, radius `32`, padding `22` | same |
| Card fill | `#ffffff` 6% opacity | same | same | same |
| Card stroke | 1px inside `#ffffff` 14% (01/03); 2px inside `#ff2e88` 100% (02/04 accent) | same | same | same |
| Shadow | `BACKGROUND_BLUR` 24 + drop shadow `#140533` 18%, 50px, -10 spread, 0/20 offset | same | same | same |
| Tier name | `Single session` / `8-session pack`, Montserrat Bold 22/120% | Arabic equivalents, Changa Bold ... | 19/120% | Arabic equivalents |
| Price row | `HORIZONTAL`, BASELINE, gap `8`; Riyal icon 22×22 instance; price Montserrat ExtraBold 52/100%; suffix `/ session` or `/ 8 sessions`, Poppins Medium 14/120% | same structure | Riyal icon 18×18; price 42/100% | same structure |
| Description | Poppins Regular 15/160%, `#cfc3e0` | Tajawal Regular 15/175% | Poppins Regular 15/160% | Tajawal Regular 15/175% |
| Buttons row | `HORIZONTAL`, gap `10`; Buy now (filled or outline) + Enquire (outline) | same | same | same |
| Buy now (01/03) | outline 1px `#ffffff` 14%, text `#fff6ee` | same | same | same |
| Buy now (02/04 accent) | fill `#ff2e88`, shadow `#ff2e87` 35%, text `#ffffff` | same | same | same |
| Enquire | outline 1px `#ffffff` 14%, blur 20, text `#fff6ee` | same | same | same |
| Button clicks | DISSOLVE/EASE_OUT/350ms; Buy now → `4303:127657`; Enquire → `4303:124809` | dest `4303:127931` / `4303:125111` | dest `4303:127931` / `4303:125111` | dest ... |

### 3.4 `04 More services` layout

| Property | EN Desktop | AR Desktop | EN Mobile | AR Mobile |
| --- | --- | --- | --- | --- |
| Header | `x80, y120, 1280 × 79`, `SPACE_BETWEEN` | same | `x20, y64, 350 × 62` | same |
| Cards | `x80, y255, 1280 × 405`, horizontal gap `20`, wrap | `x80, y264, 1280 × 406` | `x20, y154, 350 × 361`, horizontal overflow gap `14`, no wrap | same |
| Card | `413 × 405`, radius `36`, padding `18`, gap `24`, fixed width | `413 × 406` | `276 × 361`, radius `28`, padding `14`, fixed | same |
| Card fill | `#ffffff` 6% opacity | same | same | same |
| Card stroke | 1px inside `#ffffff` 14% | same | same | same |
| Shadow | `BACKGROUND_BLUR` 24 + drop shadow `#140533` 18%, 50px, -10 spread, 0/20 offset | same | same | same |
| Photo | `x19, y19, 375 × 200`, radius `26`, image `FILL` | same | `x15, y15, 246 × 180`, radius `20` | same |
| Index | Montserrat ExtraBold 30/100%, `#ff5ba3`, `01`–`04` | same, right-aligned | 22/100% | same |
| Icon circle | `42 × 42`, radius `999`, padding `10`, fill `#ff2e88`, 22×22 vector centered | same | same | same |
| Title | Montserrat Bold 24/125%, `#fff6ee` | Changa Bold 23/125% | 19/125% | Changa Bold .../125% |
| Description | Poppins Regular 15/160%, `#cfc3e0` | Tajawal Regular 15/175% | Poppins Regular 15/160% | Tajawal Regular .../175% |
| CTA text | `View details  →`, Poppins SemiBold 14/120%, `#ff5ba3`, two spaces before arrow | `عرض التفاصيل ←`, Tajawal Bold 14/120% | same | same |
| Desktop card order (EN) | 01 top-left, 02 top-right, 03 bottom-left, 04 bottom-right | 01 top-right, 02 top-left, 03 bottom-right, 04 bottom-left (RTL grid) | rail x`0/290/580/870` logical 01→04 LTR | rail logical 01→04 RTL |

**Desktop card photo/image hash mapping (More services):**
- Card 01: `c2dba725edae38160e7a54df6842c87ab32a5273` → `cardio-blast.png`
- Card 02: `305f0c7c3d94e20722a922f0b9c67e0b74082510` → `flexibility.png`
- Card 03: `055ff6e0151e9924b39c810e1bb4ea04fa9a28d2` → `personal-coaching.png`
- Card 04: strength-training photo (hash `8ca70ee7c17c1753daaab59c67d3bc2f3aa42c9e`, seen on Overview card and other More service cards)

**Overview photo:** `8ca70ee7c17c1753daaab59c67d3bc2f3aa42c9e` → `strength-training.png` (all variants, not mirrored in AR).

---

## 4. Typography and exact copy — Figma evidence

### 4.1 Text styles

Letter spacing values below are Figma percent units of font size.

| Element | EN (Montserrat/Poppins) | AR (Changa/Tajawal) |
| --- | --- | --- |
| Section eyebrow label | Montserrat SemiBold 600; `13px/140%`, tracking `14%` desktop; `12px/140%`, `14%` mobile | Tajawal Bold; `13px/150%`, tracking `0` desktop; `12px/150%`, `0` mobile |
| Section title | Montserrat ExtraBold 800; `48px/98%`, tracking `-2%` desktop; `30px/102%`, `-2%` mobile; left-aligned, two runs | Changa ExtraBold 800; `46px/118%`, tracking `0` desktop; right-aligned, two runs |
| Overview short desc | Montserrat Bold 700; `20px/140%` desktop; `17px/140%` mobile | Changa Bold 700; `20px/140%` desktop; mobile ... |
| Overview long desc | Poppins Regular; `17px/160%` desktop; `15px/160%` mobile | Tajawal Regular; `17px/175%` desktop; mobile ... |
| Packages tier name | Montserrat Bold 700; `22px/120%` desktop; `19px/120%` mobile | Changa Bold 700 |
| Packages price | Montserrat ExtraBold 800; `52px/100%` desktop; `42px/100%` mobile | same |
| Packages price suffix | Poppins Medium 600; `14px/120%` | Tajawal ... |
| Packages description | Poppins Regular; `15px/160%` | Tajawal Regular; `15px/175%` |
| More services card index | Montserrat ExtraBold 800; `30px/100%` desktop; `22px/100%` mobile; Western digits `01`–`04` | same |
| More services card title | Montserrat Bold 700; `24px/125%` desktop; `19px/125%` mobile | Changa Bold 700; `23px/125%` desktop; `18px/125%` mobile |
| More services card desc | Poppins Regular; `15px/160%` | Tajawal Regular; `15px/175%` |
| CTA / button labels | Poppins SemiBold 600; `14–15px/120%` | Tajawal Bold 700; `14–15px/120%` |

All text uses `textAlignVertical: TOP`; title text boxes are `HEIGHT` auto-resize in Figma. Line heights are percent values in Figma, not fixed pixel heights.

### 4.2 Exact EN copy

| Section | Slot | Exact text |
| --- | --- | --- |
| Overview | Chip | `ALL LEVELS` |
| Overview | Title (two runs) | `Strength ` + `Training.` (accent run `Training.`) |
| Overview | Short desc | `Build muscle and increase stamina.` |
| Overview | Long desc | `Progressive strength sessions with coaching cues, form support, and programming that scales with you.` |
| Overview | Button | `View packages  →` — two spaces before arrow |
| Packages | Eyebrow | `SERVICE PACKAGES` |
| Packages | Title (two runs) | `Strength Training ` + `packages.` (accent run `packages.`) |
| Packages | Intro | `These packages are separate from gym membership plans.` |
| Packages | Card 01 tier | `Single session` |
| Packages | Card 01 price | `80` + `/ session` |
| Packages | Card 01 desc | `Join a coached strength session. Includes form guidance and gym floor access.` |
| Packages | Card 01 buttons | `Buy now` / `Enquire` |
| Packages | Card 02 tier | `8-session pack` |
| Packages | Card 02 price | `560` + `/ 8 sessions` |
| Packages | Card 02 desc | `Save with a bundle of strength sessions. Use within 60 days of purchase.` |
| Packages | Card 02 buttons | `Buy now` (pink fill) / `Enquire` |
| More services | Eyebrow | `MORE SERVICES` |
| More services | Title (two runs) | `Explore ` + `more.` (accent run `more.`) |
| More services | Card 01 | `Cardio Blast` / `Heart health and weight loss.` / `View details  →` |
| More services | Card 02 | `Flexibility` / `Clarity, mobility, and recovery.` / `View details  →` |
| More services | Card 03 | `Personal Coaching` / `One-to-one trainer support.` / `View details  →` |
| More services | Card 04 | `Strength Training` / `Build muscle and increase stamina.` / `View details  →` |

### 4.3 Exact AR copy

| Section | Slot | Exact text |
| --- | --- | --- |
| Overview | Chip | `كل المستويات` |
| Overview | Title | `تدريب ` + `القوة.` (accent run `القوة.`) |
| Overview | Short desc | `ابنِ العضلات وارفع تحمّلك.` |
| Overview | Long desc | `حصص قوة متدرجة مع توجيهات المدرب ودعم الأداء الصحيح وبرامج تتطور معك.` |
| Overview | Button | `عرض الباقات ←` |
| Packages | Eyebrow | `باقات الخدمة` |
| Packages | Title | `باقات تدريب ` + `القوة.` |
| Packages | Intro | Arabic equivalent of separate-from-memberships line |
| Packages | Card 01 tier | `جلسة واحدة` (verify exact against Figma AR tree) |
| Packages | Card 01 price | `80` + `/ الجلسة` |
| Packages | Card 02 tier | `باقة 8 جلسات` |
| Packages | Card 02 price | `560` + `/ 8 جلسات` |
| More services | Eyebrow | `خدمات أخرى` |
| More services | Title | `اكتشف ` + `المزيد.` |
| More services | Card 01 | `كارديو بلاست` / `صحة القلب وخسارة الوزن.` / `عرض التفاصيل ←` |
| More services | Card 02 | `المرونة` / `صفاء، مرونة، واستشفاء.` / `عرض التفاصيل ←` |
| More services | Card 03 | `التدريب الشخصي` / `دعم فردي من مدربك.` / `عرض التفاصيل ←` |
| More services | Card 04 | `تدريب القوة` / `ابنِ العضلات وارفع تحمّلك.` / `عرض التفاصيل ←` |

Preserve all Arabic diacritics (`ابنِ`, `تحمّلك`), the Arabic comma `、`/`،` in card 02, the final periods, the Western `01`–`04` indices in AR, and the left-pointing arrow `←` in the AR CTA. The AR CTA sits at the inline end (right) of the card body; the AR arrow keeps its Figma leftward direction.

**Note:** Exact AR package card tier/intro copy should be re-verified against the full AR `03 Service packages` tree (`4303:135872`) during implementation, as the earlier extraction was truncated at the title node.

---

## 5. Visual, theme, and glass specification — Figma evidence

### 5.1 Page background and token mapping

The section roots are transparent; the Service Details page frame is `#140A24` in Dark and `#FFF6EE` in Light, matching `bg/base`. Every Figma color maps to an existing C2 token:

| Role | Dark | Light | Token / note |
| --- | --- | --- | --- |
| Section root | transparent | transparent | page `bg/base` visible |
| Section bg (packages only) | `#1e1033` | transparent (per-frame bg varies) | packages root has solid fill on some variants |
| Eyebrow dot | `#FF2E88` | `#E0156F` | `--c2-accent-pink` |
| Eyebrow label | `#FF5BA3` | `#C8125F` | `--c2-accent-text` |
| Title primary run | `#FFF6EE` | `#140A24` | `--c2-text-primary` |
| Title accent run | `#FF2E88` | `#E0156F` | `--c2-accent-pink` |
| Overview / packages / more body text | `#CFC3E0` | `#4B3A63` | `--c2-text-secondary` |
| Package tier name / More card title | `#FFF6EE` | `#140A24` | `--c2-text-primary` |
| Package price | `#FFF6EE` | `#140A24` | `--c2-text-primary` |
| Package price suffix | `#8E7FA8` | (Light variant) | `--c2-text-muted` |
| Card fill | `#FFFFFF` at 6% opacity | `#FFFFFF` at 62% opacity | glass; theme-dependent custom value |
| Card stroke (inside, 1px) | `#FFFFFF` at 14% opacity | `#FFFFFF` at 95% opacity | glass; theme-dependent custom value |
| Accent card stroke (packages 02/04) | `#FF2E88` at 100%, 2px | same | pink accent |
| Card backdrop blur | `BACKGROUND_BLUR` radius `24` | same | `backdrop-filter: blur(24px)` |
| Card drop shadow | `#140533` at 18%, radius `50`, spread `-10`, offset `0 20` | `#592175` at 12%, radius `50`, spread `-10`, offset `0 20` | theme-dependent custom value |
| Icon circle fill | `#FF2E88` | `#FF2E88` (Dark) / `#E0156F` (Light) | `--c2-accent-pink` |
| Icon vector stroke | `#FFFFFF` | `#FFFFFF` | fixed white; SVGs include white stroke |
| Outline button stroke | `#FFFFFF` at 14% | `#FFFFFF` at 14% / `#D6C3B0` (Light) | theme-dependent |
| Filled pink button | `#FF2E88` | `#FF2E88` | `--c2-accent-pink` |
| Filled pink button shadow | `#FF2E87` at 35%, radius `30`, spread `-6`, offset `0 12` | same | accent button shadow |
| CTA / button text | `#FF5BA3` (accent) / `#FFF6EE` (outline button text) | `#C8125F` / `#140A24` | `--c2-accent-text` / `--c2-text-primary` |
| Riyal icon fill/stroke | `#FFF6EE` | `#FFF6EE` | fixed white |

Notes:
- Card fill opacity and shadow are not global semantic tokens; define component-scoped custom properties rather than editing `globals.css` or hardcoding raw values across JSX.
- The card's `1px` inside stroke adds to the `18px`/`14px`/`32px`/`22px` padding. Implement with `box-sizing: border-box; border: 1px solid …; padding: …` to reproduce.
- Card radius `36px` desktop / `28px` mobile (More services); `32px` (packages); photo radius `26px` desktop / `20px` mobile (More services); `40px` (Overview photo desktop) / `28px` (Overview photo mobile); icon circle `42px` radius `999px` with `10px` padding around the `22×22` icon.
- Card `overflow: hidden` clips content and photo corners; keep border/fill/blur/shadow on the card shell.
- There is no separate hover/focus/pressed visual variant in Figma. Any hover/focus glass/shadow enhancement is derived (section 7).
- AR photo and body side swap: desktop photo at right, body at left; AR mobile photo stays on top like EN.

### 5.2 Photo treatment

- All variants use `IMAGE FILL` (`object-fit: cover`, center crop) in every card; no dark/light duplicate images, no mirrored photo, no photo overlay/tint.
- Desktop photo frame `375 × 200` (More services) / `600 × 480` (Overview); mobile `246 × 180` (More services) / `350 × 280` (Overview). The square 1024×1024 source is center-cropped; do not stretch.

---

## 6. Verified local assets

No new image exports were needed for this task. All images reuse previously verified assets under `public/images/services/`:

| Asset | Hash | Section use |
| --- | --- | --- |
| `public/images/services/strength-training.png` | `8ca70ee7c17c1753daaab59c67d3bc2f3aa42c9e` | Overview photo (all variants); More services card 04 |
| `public/images/services/cardio-blast.png` | `c2dba725edae38160e7a54df6842c87ab32a5273` | More services card 01 |
| `public/images/services/flexibility.png` | `305f0c7c3d94e20722a922f0b9c67e0b74082510` | More services card 02 |
| `public/images/services/personal-coaching.png` | `055ff6e0151e9924b39c810e1bb4ea04fa9a28d2` | More services card 03 |
| `public/images/services/icon-strength.svg` | — | More services card 04 icon |
| `public/images/services/icon-cardio.svg` | — | More services card 01 icon |
| `public/images/services/icon-flexibility.svg` | — | More services card 02 icon |
| `public/images/services/icon-coaching.svg` | — | More services card 03 icon |

Usage notes:
- All four photo hashes are identical across every locale, breakpoint, and theme. AR does not mirror or swap images; only the photo box position moves from left to right on desktop.
- Use `next/image` with `fill` and `object-fit: cover`, or explicit responsive boxes matching the ratios above; preserve center crop and rounded clipping.
- SVGs include `stroke="white"` and `width/height="22"`, `viewBox="0 0 22 22"`. Render at `22×22` inside the `42×42` pink circle with `10px` padding; do not recolor strokes and do not distort outside the square viewBox.
- The Saudi Riyal price icon is a Figma component instance (`4341:54205` etc.) rendered as white vector stroke; no local SVG was exported for it. Implement as an inline SVG or reuse a verified local equivalent; do not hotlink from Figma.
- Icons duplicate the card title meaning and can be decorative: render with `alt=""` / `aria-hidden="true"`.
- No hotlinks, temporary Figma URLs, generated substitutes, C1/C3 assets, or unapproved fonts/icons.

---

## 7. Interactions, motion, and reduced motion

### 7.1 Interactions — Figma evidence

- **Click navigation:** Every actionable button/CTA has `ON_CLICK → NODE NAVIGATE`, `transition: DISSOLVE`, `easing: EASE_OUT`, `duration: 0.35s`, `resetScrollPosition: true`.
  - Overview `View packages` button → destination varies by variant (e.g., EN Desktop Dark `4303:123107`).
  - Packages `Buy now` → `4303:127657` (EN Desktop Dark); `Enquire` → `4303:124809`.
  - More services `View details` text is styled as designed but has **no reaction** in the inspected tree (not clickable in Figma).
- **No other interactions:** No hover/pressed/focus states, no while-hover reactions, no scroll-to/overlay/URL actions. `get_motion_context` returned no authored animations for these sections.
- **Mobile rail:** The mobile `More services` `Cards` frame has `overflowDirection: HORIZONTAL` and `clipsContent: true`, with four off-frame cards, but the Prototype has **no drag/scroll/snap action authored**. See D3.

### 7.2 Motion — derived implementation decision

Figma exposes no section animation; only the 350ms ease-out dissolve on click is authored. Per project rules, add intentional, subtle motion without new dependencies:

- **Section header:** one-time fade + `8–14px` upward translate on entry/view for eyebrow and title, opacity/transform only, roughly `420–520ms` ease-out; optionally a small delay between eyebrow and title.
- **Cards / package cards:** staggered one-time fade + `12–18px` upward translate (e.g., `60–80ms` per card, total under ~700ms). No looping float, pulsing glass, or continuous gradient animation.
- **Button hover / focus (derived, only if buttons have a real destination):** lift `2–4px`, deepen shadow/brighten border slightly; `180–240ms` ease-out, transform/opacity only. Focus-visible uses the existing `2px solid var(--c2-accent-orange)` ring with `3px` offset; never remove focus indication. If D2 keeps buttons unbound, do not add clickable hover/focus styling.
- **Prototype navigation transition:** the authored `350ms` ease-out dissolve can inform an optional CSS fade for in-page reveal/state transitions, but Next.js route changes are not authored here and no fake route transition is required.
- Keep `backdrop-filter: blur(24px)` static; do not animate `filter`/blur.

### 7.3 Reduced motion

`@media (prefers-reduced-motion: reduce)` must show headers, eyebrow, cards, buttons, and all text immediately at final state (`opacity: 1`, no transform/animation), with no staggered delays, no hover lift/scale/arrow nudge motion (color/shadow changes without movement are acceptable), and native rail scrolling without smooth/animated behavior (`scroll-behavior: auto`). If a JS viewport observer/hook is used, keep a no-JS/failed-observer fallback where every card is visible and clean up observers/listeners on unmount. No content may remain hidden in reduced motion.

---

## 8. Responsive and RTL guidance

### 8.1 Figma vs derived responsive behavior

**Figma evidence:** exact `390px` Mobile and `1440px` Desktop only. No formal C2 breakpoint tokens exist.

**Derived implementation choices (recommended):**
- **Mobile (`< 768px`):** inline padding `20px`, rail width `calc(100% - 40px)` (at 390 = `350px`), `overflow-x: auto`, `overscroll-behavior-inline: contain`, `display: flex`, gap `14px`, `scroll-snap-type: x mandatory`, hidden scrollbar, cards `flex: 0 0 auto`. Keep the Figma card width `276px` at 390 (or a narrow-width clamp such as `clamp(248px, 70.77vw, 276px)` so 320px screens still show a hint of the next card). Let photo width fill the card's inner width while preserving the `246 / 180` ratio. At 390, section padding `64px` block / `20px` inline, title/eyebrow mobile sizes, and card radii `28px`/photo `20px`; below 360px keep text unclipped (allow natural wrapping or a modest title scale) and verify 320px.
- **Tablet / small desktop (`768px–1279px`, derived):** switch from the rail to a vertical stack of full-width horizontal cards (or a single centered column up to `~960px`), keeping the desktop card structure. Use horizontal inline padding scaling from `40px` at 768 to `80px` at 1440; title/eyebrow scale between mobile and desktop values with `clamp()`.
- **Desktop (`≥1280px` / resolve to 1440):** grid `repeat(2, minmax(0, 1fr))`, gap `20px`, max grid width `1280px` centered; cards fill the grid column. Inline section padding resolves to `80px` at 1440; use fluid padding (`clamp(40px, 5.56vw, 80px)`) at intermediate widths. Section block padding resolves to `120px` desktop / `64px` mobile, with gap `56px` desktop / `28px` mobile.
- **`1920px+`:** keep the section background full-bleed, center a max `1440px` stage / max `1280px` content grid; do not stretch cards or photos beyond Figma max sizes.
- **Card body responsiveness:** never set fixed text heights; preserve gap values, padding/radius values, and wrap behavior. Under D1 fonts, auto layout or `min-height` must absorb metric differences. Use logical properties (`padding-inline`, `margin-inline`, `inset-inline-*`, `text-align: start/end`) and ensure no horizontal page overflow at any width.
- **Rail clipping detail:** Figma's mobile `Cards` frame is itself `350px` wide and clips overflow at its bounds. Place the scroll viewport at width `calc(100% - 40px)` with `20px` inline margins and clip inside it (hidden scrollbar). Keep all four cards reachable by touch swipe, wheel/trackpad, and keyboard/AT.

### 8.2 RTL requirements

- Use the existing provider (`data-locale`, `dir`, `lang`); do not mirror the section, images, or layout with `scaleX(-1)`. Use logical CSS so AR naturally flips order and alignment while preserving exact AR typography.
- **Header AR:** inner header cross-axis end, eyebrow and title right-aligned. Eyebrow visual order is label on left, pink dot on right (`dot` right). A DOM order `[dot, label]` with flex row inside `dir="rtl"` produces dot at inline-start (right) and label left; verify it matches the Figma coordinates. Title two lines right-aligned with Changa ExtraBold.
- **Desktop AR cards:** grid flows RTL: 01 right-top, 02 left-top, 03 right-bottom, 04 left-bottom. Card internal row flows RTL: photo at inline-start (right), body at left; inside the body, index/icon row has icon left and index right; title, description, CTA right-aligned; CTA arrow is left-pointing `←`.
- **Mobile AR cards:** logical order 01→04 reads right-to-left in a natural `dir="rtl"` horizontal flex scroller. Do not mirror card surfaces.
- **Mixed text/digits:** indices stay Western `01`–`04` even in AR; do not convert to Arabic-Indic numerals. Keep `View details  →`/`عرض التفاصيل ←` exact per locale, not swapped by CSS.
- Test Arabic shaping and diacritics (`ابنِ`, `تحمّ�لك`), RTL eyebrow order, card order, CTA arrows, wrapping at 320–430, 768–1024, 1280–1440, 1920+, and both themes with locale/theme switching independent through `SitePreferencesProvider`.

---

## 9. Dependencies and integration notes

- **Shell:** `src/app/layout.tsx` already mounts `SitePreferencesProvider → Navbar → page content → GlobalCTA → Footer`. Place these Service Details sections inside the page content; never duplicate Header, Footer, or GlobalCTA.
- **Current route state:** `src/app/[section]/page.tsx` currently renders `RouteHeading` plus, for `section === "services"`, the existing Home `ServicesSection`. Service Details is a separate page composition; this research does not modify routes. See D2 for card/button destinations.
- **CSS tokens:** reuse `src/app/globals.css` variables (`--c2-bg-base`, `--c2-text-primary`, `--c2-text-secondary`, `--c2-accent-pink`, `--c2-accent-text`, focus ring). The glass fill/stroke/shadow values above are exact Figma colors with no corresponding global token; declare component-scoped custom properties in a CSS Module rather than editing `globals.css` or scattering raw colors through JSX. Theme switching is handled by `:root[data-theme="dark"]`/`[data-theme="light"]` and provider `data-theme`; do not add a new theme system.
- **Fonts:** `public/fonts` contains only Rubik, Caveat Brush, and Marhey. Montserrat, Poppins, Changa, and Tajawal are absent. Do not add dependencies/font files or Google Fonts without approval. See D1.
- **Client boundary:** sections can be server-rendered if buttons have no click behavior and CSS-only scroll/motion is used. Use a client boundary only where needed for the existing locale hook, `useHorizontalDrag`, or viewport-triggered JS motion. No GSAP/Framer Motion/icon package is needed; use verified SVGs and `next/image`.
- **Icons:** use the four local SVGs under `public/images/services/`; do not recreate with an icon library. Because they contain a literal white stroke, keep them on the pink icon circle only.
- **Image optimization:** photo PNGs are ~1.37–1.57 MB each (1024²); use `next/image` responsive sizing, correct `sizes`, and avoid loading duplicate theme copies. Lazy-load below-fold images by default.
- **Figma evidence artifacts:** no frame screenshots are available; verify glass appearance, backdrop-filter support, crops, and AR/RTL in browser during implementation.

---

## 10. Owner decisions required

### D1 — Typography conflict (blocking typography choice)

**Evidence:** `DESIGN_SYSTEM.md` and `globals.css` approve Rubik, Caveat Brush (EN accent), and Marhey (AR accent). Figma uses Montserrat ExtraBold/SemiBold/Bold + Poppins Regular/SemiBold (EN) and Changa ExtraBold/Bold + Tajawal Regular/Bold (AR). None of those font files exist locally. Do not use remote Google Fonts.

**Options / recommendation:**
- **Option A (recommended, consistent with shared PageHero/About D1):** use the approved local stack — map headings/display/card titles to Rubik ExtraBold/Black and eyebrow/description/CTA to Rubik Medium/SemiBold/Regular; use Marhey only if the owner explicitly expands its role. Keep local assets/tokens; let card/body heights auto-size and re-verify wrapping/heights since line metrics differ from Figma. Record the visual divergence; update `DESIGN_SYSTEM.md` only if the owner approves this rule.
- **Option B:** owner approves locally supplied woff2 files for Montserrat 600/700/800, Poppins 400/600, Changa 700/800, and Tajawal 400/700 with OFL licenses, updates `@font-face` in `globals.css`, and updates `DESIGN_SYSTEM.md`. This is required for closest Figma text metrics and exact line wrapping.
- **Option C (not recommended):** mixing an unapproved display font with Rubik body.

Do not silently choose a font stack. Because Figma mobile card descriptions depend on wrapping, re-check mobile equal-height behavior under the chosen fonts.

### D2 — Button / CTA destinations / service-detail routes (blocking for clickable buttons)

**Evidence:** Figma gives every button/CTA an `ON_CLICK` navigation to a single per-variant Service Details frame; it defines no four distinct detail destinations and no URL/route names. The current app has no service-detail route (only `src/app/[section]/page.tsx` with `/services`), and project rules prohibit inventing routes or business behavior. More services `View details` text has no reaction in Figma.

**Options / recommendation:**
- **Option A (recommended until destinations are supplied):** make buttons non-interactive presentational content (no link/button semantics, no pointer cursor, no hover lift), keeping the CTA text styled as designed but not bound. Report that button destinations/routes are missing. Update the section once destinations are approved.
- **Option B:** owner supplies approved destinations/URLs and decides whether each button navigates to its own detail page or all buttons temporarily go to one generic destination. Then implement real accessible links/buttons wrapping the action (or with a stretched link and proper accessible name), keyboard/focus states, and route transition behavior consistent with the approved app routing.
- **Option C (not recommended):** guess `/services/strength-training`-style slugs or link all buttons to `/services` / placeholders. That invents unapproved routes and behavior.

Do not bind the button click until the owner chooses and supplies exact destinations.

### D3 — Mobile rail interaction and AR initial position (implementation choice)

**Evidence:** Mobile `More services` `Cards` uses horizontal overflow clipping in both Hi-Fi and Prototype, but Prototype has no drag, scroll, snap, or other reactions. Existing project drag hook is `src/hooks/use-horizontal-drag.ts`.

**Recommendation:**
- Implement the rail as a native horizontal scroll/snap container with hidden scrollbar, touch/trackpad/keyboard reachability, and auto-height equal cards. If pointer dragging is required by the owner, reuse `useHorizontalDrag(locale === "ar")` (never a new drag hook).
- For AR, start at the natural RTL inline-start showing card 01 on the right (logical first card), rather than reverse-ordering cards to show 04 first; document this as a derived choice because Figma's prototype has no scroll position behavior.

### D4 — Motion and hover states (implementation decision)

**Evidence:** No Figma animations/keyframes or hover/focus variants exist in these sections; only the 350ms ease-out dissolve on prototype click.

**Recommendation:** approve the subtle one-time header/card reveal and optional interactive hover/focus treatment in section 7.2, using opacity/transform only, no continuous motion, no new dependency, and explicit `prefers-reduced-motion` final state. If buttons stay unbound (D2 Option A), keep them non-interactive with no hover lift/cursor; still apply the entrance reveal (or keep static if the owner prefers).

### D5 — AR package card copy verification (research gap)

**Evidence:** The full AR `03 Service packages` tree (`4303:135872`) was truncated at the title node during extraction; exact AR tier names, prices, and intro copy were not fully captured.

**Recommendation:** re-verify exact AR package card copy against `4303:135872` (or AR Mobile `4303:136216`) during implementation before writing AR strings.

---

## 11. Acceptance criteria for implementation

**Scope / architecture**
- [ ] Only the approved Service Details `02 Overview`, `03 Service packages`, `04 More services` scope is implemented; shared shell, shared PageHero, CTA, Footer, and unrelated uncommitted work are untouched.
- [ ] Reusable section components + CSS Modules following existing C2 conventions; no duplicate Header/Footer/GlobalCTA.
- [ ] No new dependencies, fonts/font files without approval, guessed destinations/routes, or `globals.css` token changes outside approved scope.

**Fidelity and copy**
- [ ] EN copy matches section 4 exactly: `ALL LEVELS`; `Strength Training.` / `Build muscle and increase stamina.` / long desc; `View packages  →` with two spaces; `SERVICE PACKAGES` / `Strength Training packages.`; tier/price/desc/buttons; `MORE SERVICES` / `Explore more.`; four card titles/descriptions; `View details  →` with two spaces before the arrow.
- [ ] AR copy matches section 4 exactly including diacritics, comma `،`, punctuation, Western indices `01`–`04`, and `عرض التفاصيل ←`; AR eyebrow/label/title/body/CTA align right; AR dot sits to the right of the eyebrow label.
- [ ] Desktop 1440 reproduces roots, `120/80px` padding, `1280px` header, gap `56px`; Overview `600×480` photo radius `40` left (EN) / right (AR), body `616×288`; packages `629×292`/`631×270` cards radius `32` padding `32`; more services `413×405` cards radius `36` padding `18`, photos `375×200` radius `26`; card/body radii/gaps/padding match section 3.
- [ ] Mobile 390 reproduces `390 × 715/885/579` targets, `64/20px` padding, gap `28px`, header sizes; Overview `350×280` photo radius `28`; packages `350×281`/`350×259` cards radius `32` padding `22`; more services rail `350×361` gap `14`, cards `276×361` radius `28` padding `14`, photos `246×180` radius `20`; all four rail cards reachable.
- [ ] Theme tokens match section 5: root transparent over `bg/base`; eyebrow dot/icon circle/title accent use `--c2-accent-pink` (`#FF2E88` Dark / `#E0156F` Light); eyebrow label/index/CTA use `--c2-accent-text` (`#FF5BA3` Dark / `#C8125F` Light); titles `--c2-text-primary`; descriptions `--c2-text-secondary`; glass fill `#FFFFFF` 6% Dark / 62% Light, inside border `#FFFFFF` 14% Dark / 95% Light, blur `24px`, shadow `#140533` 18% Dark / `#592175` 12% Light with `50px` blur, `-10px` spread, `0 20px` offset; white icon strokes unchanged in both themes.
- [ ] No fixed text heights; card heights auto-size so CTA/buttons never clip under D1 fonts.

**Assets**
- [ ] Only the eight verified local files under `public/images/services/` are used (four PNG photos + four SVG icons); no hotlinks/temp URLs/generated substitutes/C1/C3 assets.
- [ ] Photos are cover-cropped in rounded clipped boxes with correct dimensions/aspect ratios; AR does not mirror images; icons render at `22×22` centered in `42×42` pink circles with `10px` padding.
- [ ] Icons are hidden from assistive tech; card photos use meaningful alt text or a documented decorative/link-name decision; no duplicate bloated link names.
- [ ] Saudi Riyal price icon implemented as inline SVG or verified local equivalent; no Figma hotlinks.

**Responsive / RTL / accessibility**
- [ ] 320–430px, 768–1024px, 1280–1440px, and 1920px+ verified in EN/AR and Light/Dark with no overflow, overlap, clipping, or unreachable controls; mobile rail scrolls/snaps/accesses all four cards by touch, keyboard, and AT.
- [ ] AR uses logical/direction-aware layout, correct card order, correct side placement (photo right on desktop, body left), right-aligned AR text metrics, left-pointing CTA arrows, and natural RTL rail handling; theme/locale switching stays independent through the provider.
- [ ] Semantic heading hierarchy (`h2` for section titles, `h3` for card titles), eyebrow as non-heading label, readable focus-visible states on any controls, contrast verified in both themes; glass card text remains legible in both themes.
- [ ] D2 decision honored: if unbound, buttons are non-interactive presentational content; if bound, buttons are real accessible controls with exact approved destinations, keyboard operation, focus-visible styling.

**Motion / verification**
- [ ] D4 motion applied with opacity/transform only, one-time entrance, optional hover/focus only when interactive, no continuous motion, cleanup of any JS observers/listeners.
- [ ] `prefers-reduced-motion: reduce` shows all headers/cards/buttons immediately at final state with no transforms/animations/smooth scrolling and no hidden content.
- [ ] Implementer runs `npm run lint`, `npm run typecheck`, `npm run build`; runs the site and inspects EN/AR × Light/Dark at representative widths (including 320, 390, 768, 1024, 1280, 1440, 1920), rail interaction and card heights, and reports exact results and anything not tested. This research task itself does not modify application code.

---

## 12. Research-only delivery summary

- Added this research handoff at `research/services/service-details.md`.
- No new image exports were needed; all images reuse previously verified assets under `public/images/services/`.
- No application source files were modified; no Figma edits; existing uncommitted work preserved.
- Outstanding owner decisions: D1 typography, D2 button/CTA destinations/routes, D3 mobile rail drag/scroll and AR initial position, D4 motion/hover, D5 AR package card copy verification. Browser verification of glass/crops/RTL and final fonts remains an implementation step.