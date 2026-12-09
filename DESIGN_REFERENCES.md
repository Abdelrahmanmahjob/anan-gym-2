# Design references

Official C2 source: [Anan Gym Landing Concepts — After changes](https://www.figma.com/design/ey0NSc6JhioBxCabm4aXux/Anan-Gym-Landing-Concepts---After-changes--)

Only Concept 2 pages are used as visual references.

| Figma page/frame | Node | Purpose |
| --- | --- | --- |
| C2 · Moodboard | `2:14` | Concept 2 art direction |
| C2 · Wireframes | `2:15` | Concept 2 structure |
| C2 · Design System | `3:3` / main frame `2042:2225` | Tokens and foundational components |
| C2 · Hi-Fi EN | `2098:4045` | English page layouts and typography |
| C2 · Hi-Fi AR | `2098:9874` | Arabic page layouts and typography |
| C2 · Prototype | `2042:23483` | Interaction and motion context |
| 05 Sitemap & Content | `2:6` | Shared business content and page structure |

## Navbar implementation references

Navbar work uses only the C2 desktop/mobile header frames and C2 prototype overlays below. The Hi-Fi layouts were retrieved as structured design context after identifying the frame and layer IDs from C2 page metadata.

| C2 page / frame | Node | Variant |
| --- | --- | --- |
| C2 · Hi-Fi EN / Desktop · EN · Dark / Header | `2104:14841` | Desktop English dark |
| C2 · Hi-Fi EN / Desktop · EN · Light / Header | `2104:22256` | Desktop English light |
| C2 · Hi-Fi EN / Mobile · EN · Dark / Header | `2104:17463` | Mobile English dark |
| C2 · Hi-Fi EN / Mobile · EN · Light / Header | `2104:22478` | Mobile English light |
| C2 · Hi-Fi AR / Desktop · AR · Dark / Header | `2104:19382` | Desktop Arabic dark |
| C2 · Hi-Fi AR / Desktop · AR · Light / Header | `2104:22719` | Desktop Arabic light |
| C2 · Hi-Fi AR / Mobile · AR · Dark / Header | `2104:22003` | Mobile Arabic dark |
| C2 · Hi-Fi AR / Mobile · AR · Light / Header | `2104:22941` | Mobile Arabic light |
| C2 · Prototype / Mobile menu · EN dark | `2042:26227` | Full-screen English menu |
| C2 · Prototype / Mobile menu · AR dark | `2042:26249` | Full-screen Arabic menu |
| C2 · Prototype / Mobile menu · EN light | `2042:26722` | Full-screen English menu |
| C2 · Prototype / Mobile menu · AR light | `2042:26744` | Full-screen Arabic menu |
| C2 · Design System | `2042:2225` | Shared components and variables |

Prototype interactions inspected: logo returns to top; desktop navigation follows section anchors; locale and theme controls switch independently; desktop login/join and mobile account/menu actions open their matching prototype surfaces. Menu links route to the C2 section anchors listed in the component.

## Home Hero implementation references

Hero frame IDs were identified from C2 page metadata before structured design context was retrieved for all eight Hi-Fi variants (desktop/mobile × EN/AR × light/dark).

| C2 page / frame | Node | Variant |
| --- | --- | --- |
| C2 · Hi-Fi EN / Desktop · EN · Dark / 01 Hero | `2104:13073` | Desktop English dark |
| C2 · Hi-Fi EN / Desktop · EN · Light / 01 Hero | `2104:22035` | Desktop English light |
| C2 · Hi-Fi EN / Mobile · EN · Dark / 01 Hero | `2104:14890` | Mobile English dark |
| C2 · Hi-Fi EN / Mobile · EN · Light / 01 Hero | `2104:22276` | Mobile English light |
| C2 · Hi-Fi AR / Desktop · AR · Dark / 01 Hero | `2104:17614` | Desktop Arabic dark |
| C2 · Hi-Fi AR / Desktop · AR · Light / 01 Hero | `2104:22498` | Desktop Arabic light |
| C2 · Hi-Fi AR / Mobile · AR · Dark / 01 Hero | `2104:19430` | Mobile Arabic dark |
| C2 · Hi-Fi AR / Mobile · AR · Light / 01 Hero | `2104:22739` | Mobile Arabic light |
| C2 · Design System / C2 Button set | `2042:2230` | Shared primary and secondary button foundations |
| C2 · Prototype / Desktop · EN · Dark / 01 Hero | `2104:24304` | Prototype hero and entrance composition |
| C2 · Prototype / Hero cinematic story | `2179:23105` | Five-scene story timing and transition notes |

The desktop Hero also follows the C2 Prototype's five-scene cinematic story: MOVE, BUILD, TRAIN, RISE, and PLANS. Its scene timing is 3.6 seconds; the Figma storyboard notes use spring transitions and staged photo, class-ticket, metric, and plan-card entrances. These story frames were located from C2 Prototype metadata before retrieving their structured context. Mobile continues to use the dedicated Hi-Fi Hero composition.

| C2 page / storyboard frame | Node | Variant / scene |
| --- | --- | --- |
| C2 · Prototype / C2 Story 1 — MOVE | `2179:20119` | EN dark |
| C2 · Prototype / C2 Story 2 — BUILD | `2179:20244` | EN dark |
| C2 · Prototype / C2 Story 3 — TRAIN | `2179:20369` | EN dark |
| C2 · Prototype / C2 Story 4 — RISE | `2179:20494` | EN dark |
| C2 · Prototype / C2 Story 5 — PLANS | `2179:20619` | EN dark |
| C2 · Prototype / C2 Story 1–5 | `2179:20804`, `20931`, `21056`, `21181`, `21306` | EN light |
| C2 · Prototype / C2 Story 1–5 | `2179:21499`, `21626`, `21751`, `21876`, `22001` | AR dark |
| C2 · Prototype / C2 Story 1–5 | `2179:22186`, `22313`, `22438`, `22563`, `22688` | AR light |

Hero uses the supplied C2 content strings and the independently themed semantic tokens. Figma states the desktop Hero is 1440 × 860px and the mobile Hero is 390 × 900px. No Figma assets were exported or downloaded. The two required transparent cutouts and their display/source ratios are recorded in `ASSETS_NEEDED.md`.

Shared context pages named in the approved brief: 00 Cover, 01 Design Brief, 02 Research & Benchmarking, 03 Audience & User Needs, 04 User Journey & Flow, and 05 Sitemap & Content. Concepts 1 and 3 are explicitly excluded.

No Figma assets were exported. Logo and Google provider mark remain user-supplied assets.

## Services, Offer, and Classes implementation references

The C2 page roots and section/layer IDs were identified from Figma metadata before structured design contexts were retrieved. All eight EN/AR × desktop/mobile × light/dark Hi-Fi variants were inspected for each section; no Concept 1 or Concept 3 material was used.

| C2 page / frame | Node | Variant |
| --- | --- | --- |
| C2 · Hi-Fi EN / Desktop · EN · Dark / 02 Services | `2104:13201` | Desktop English dark |
| C2 · Hi-Fi EN / Desktop · EN · Light / 02 Services | `2104:22061` | Desktop English light |
| C2 · Hi-Fi EN / Mobile · EN · Dark / 02 Services | `2104:15015` | Mobile English dark |
| C2 · Hi-Fi EN / Mobile · EN · Light / 02 Services | `2104:22296` | Mobile English light |
| C2 · Hi-Fi AR / Desktop · AR · Dark / 02 Services | `2104:17742` | Desktop Arabic dark |
| C2 · Hi-Fi AR / Desktop · AR · Light / 02 Services | `2104:22524` | Desktop Arabic light |
| C2 · Hi-Fi AR / Mobile · AR · Dark / 02 Services | `2104:19555` | Mobile Arabic dark |
| C2 · Hi-Fi AR / Mobile · AR · Light / 02 Services | `2104:22759` | Mobile Arabic light |
| C2 · Hi-Fi EN / Desktop · EN · Dark / 03 Offer | `2104:13338` | Desktop English dark |
| C2 · Hi-Fi EN / Desktop · EN · Light / 03 Offer | `2104:22079` | Desktop English light |
| C2 · Hi-Fi EN / Mobile · EN · Dark / 03 Offer | `2104:15790` | Mobile English dark |
| C2 · Hi-Fi EN / Mobile · EN · Light / 03 Offer | `2104:22307` | Mobile English light |
| C2 · Hi-Fi AR / Desktop · AR · Dark / 03 Offer | `2104:17879` | Desktop Arabic dark |
| C2 · Hi-Fi AR / Desktop · AR · Light / 03 Offer | `2104:22542` | Desktop Arabic light |
| C2 · Hi-Fi AR / Mobile · AR · Dark / 03 Offer | `2104:20330` | Mobile Arabic dark |
| C2 · Hi-Fi AR / Mobile · AR · Light / 03 Offer | `2104:22770` | Mobile Arabic light |
| C2 · Hi-Fi EN / Desktop · EN · Dark / 04 Classes | `2104:13377` | Desktop English dark |
| C2 · Hi-Fi EN / Desktop · EN · Light / 04 Classes | `2104:22097` | Desktop English light |
| C2 · Hi-Fi EN / Mobile · EN · Dark / 04 Classes | `2104:15829` | Mobile English dark |
| C2 · Hi-Fi EN / Mobile · EN · Light / 04 Classes | `2104:22325` | Mobile English light |
| C2 · Hi-Fi AR / Desktop · AR · Dark / 04 Classes | `2104:17918` | Desktop Arabic dark |
| C2 · Hi-Fi AR / Desktop · AR · Light / 04 Classes | `2104:22560` | Desktop Arabic light |
| C2 · Hi-Fi AR / Mobile · AR · Dark / 04 Classes | `2104:20369` | Mobile Arabic dark |
| C2 · Hi-Fi AR / Mobile · AR · Light / 04 Classes | `2104:22788` | Mobile Arabic light |

### Components and prototype interactions

| C2 page / component | Node | Use |
| --- | --- | --- |
| C2 · Design System / Service card EN desktop | `2042:2946` | Desktop card content, media crop, hover treatment |
| C2 · Design System / Service card AR desktop | `2042:4858` | Arabic card composition and text alignment |
| C2 · Design System / Service card EN mobile | `2042:4054` | Mobile card layout |
| C2 · Design System / Service card AR mobile | `2042:5722` | Arabic mobile card layout |
| C2 · Design System / Services carousel EN | `2042:4091` | Mobile drag and pagination treatment |
| C2 · Design System / Services carousel AR | `2042:5759` | RTL carousel behavior |
| C2 · Design System / Classes schedule EN desktop | `2042:2983` | Seven selectable days and four daily schedule rows |
| C2 · Design System / Classes schedule AR desktop | `2042:5004` | RTL day and schedule composition |
| C2 · Design System / Classes schedule EN mobile | `2042:4286` | Mobile schedule row treatment |
| C2 · Design System / Classes schedule AR mobile | `2042:5945` | Arabic mobile schedule layout |
| C2 · Prototype / Services polaroid hover | `2098:34253` | Card lift, shadow, frame gradient, arrow fill (0.35s) |
| C2 · Prototype / Offer ticket countdown | `2098:34262` | Countdown ticking once per second |
| C2 · Prototype / Classes day stickers | `2098:34271` | Day selection and ticket cross-fade (0.4s) |
| C2 · Prototype / Mobile carousel | `2098:34316` | Drag and pagination slide motion (0.5s) |
| C2 · Design System / Riyal symbol | `2042:2308` | Existing local `public/brand/riyal.svg`; official price marker |
| C2 · Design System / Button variants | `2042:2230` | Shared button variants, including RTL direction |

The Services image slots use six manual local assets under `public/images/home/services/` and preserve the C2 media ratio. The Offer ticket has no image slot; its split ticket, discount, glow, and sticker are rendered in CSS. The Classes section is a text-only schedule. On mobile, the Services list uses a touch-friendly horizontal snap track with pointer dragging, capture/release cleanup, and RTL-aware scroll direction. Class day selection updates to the C2 Design System's day-specific class, coach, capacity, and waitlist data; Arabic keeps its own text and right-to-left composition. Booking and offer actions open the existing Navbar sign-up surface through a small shared event.

The Services card collage was refined against the user-provided visual reference: compact 4:3 photos, staggered rotation, pink tape tabs, compact pricing, and circular arrow actions. Riyal marks are rendered with the local `public/brand/riyal.svg` as a CSS mask, colored by the active semantic text token so the same official vector adapts between light and dark themes in the Services cards and Hero plan cards.

The Classes visual was refined against the latest user-provided reference: pink pill eyebrow, oversized two-line heading with a directional curved arrow, seven pill day selectors, and four bordered schedule cards with gradient times, coach/duration details, availability, and booking or waitlist controls. The shared section eyebrow and primary-button hover gradient/lift/glow now use this same site-wide treatment.

## Coaches, Plans, and App implementation references

Metadata for the C2 Hi-Fi EN and AR page roots was inspected before selecting the section frames. Structured contexts were then retrieved for all eight EN/AR × desktop/mobile × light/dark variants. C2-only references:

| C2 page / frame | Node | Variant |
| --- | --- | --- |
| C2 · Hi-Fi EN / Desktop · EN · Dark / 05 Coaches | `2104:13919` | Desktop English dark |
| C2 · Hi-Fi EN / Desktop · EN · Light / 05 Coaches | `2104:22106` | Desktop English light |
| C2 · Hi-Fi EN / Mobile · EN · Dark / 05 Coaches | `2104:16284` | Mobile English dark |
| C2 · Hi-Fi EN / Mobile · EN · Light / 05 Coaches | `2104:22333` | Mobile English light |
| C2 · Hi-Fi AR / Desktop · AR · Dark / 05 Coaches | `2104:18460` | Desktop Arabic dark |
| C2 · Hi-Fi AR / Desktop · AR · Light / 05 Coaches | `2104:22569` | Desktop Arabic light |
| C2 · Hi-Fi AR / Mobile · AR · Dark / 05 Coaches | `2104:20824` | Mobile Arabic dark |
| C2 · Hi-Fi AR / Mobile · AR · Light / 05 Coaches | `2104:22796` | Mobile Arabic light |
| C2 · Hi-Fi EN / Desktop · EN · Dark / 06 Plans | `2104:13976` | Desktop English dark |
| C2 · Hi-Fi EN / Desktop · EN · Light / 06 Plans | `2104:22117` | Desktop English light |
| C2 · Hi-Fi EN / Mobile · EN · Dark / 06 Plans | `2104:16341` | Mobile English dark |
| C2 · Hi-Fi EN / Mobile · EN · Light / 06 Plans | `2104:22344` | Mobile English light |
| C2 · Hi-Fi AR / Desktop · AR · Dark / 06 Plans | `2104:18517` | Desktop Arabic dark |
| C2 · Hi-Fi AR / Desktop · AR · Light / 06 Plans | `2104:22580` | Desktop Arabic light |
| C2 · Hi-Fi AR / Mobile · AR · Dark / 06 Plans | `2104:20881` | Mobile Arabic dark |
| C2 · Hi-Fi AR / Mobile · AR · Light / 06 Plans | `2104:22807` | Mobile Arabic light |
| C2 · Hi-Fi EN / Desktop · EN · Dark / 07 App | `2104:14447` | Desktop English dark |
| C2 · Hi-Fi EN / Desktop · EN · Light / 07 App | `2104:22126` | Desktop English light |
| C2 · Hi-Fi EN / Mobile · EN · Dark / 07 App | `2104:16812` | Mobile English dark |
| C2 · Hi-Fi EN / Mobile · EN · Light / 07 App | `2104:22353` | Mobile English light |
| C2 · Hi-Fi AR / Desktop · AR · Dark / 07 App | `2104:18988` | Desktop Arabic dark |
| C2 · Hi-Fi AR / Desktop · AR · Light / 07 App | `2104:22589` | Desktop Arabic light |
| C2 · Hi-Fi AR / Mobile · AR · Dark / 07 App | `2104:21352` | Mobile Arabic dark |
| C2 · Hi-Fi AR / Mobile · AR · Light / 07 App | `2104:22816` | Mobile Arabic light |

### Design System and Prototype nodes

| C2 page / component | Node | Use |
| --- | --- | --- |
| C2 · Design System / Coach card EN desktop | `2042:3366` | Coach portrait card, hover link, experience label |
| C2 · Design System / Coach card AR desktop | `2042:5387` | Arabic coach-card alignment and copy |
| C2 · Design System / Coach card EN mobile | `2042:4553` | Mobile portrait card |
| C2 · Design System / Coach card AR mobile | `2042:6212` | Mobile RTL portrait card |
| C2 · Design System / Coach carousel EN / AR | `2042:4574`, `2042:6233` | Mobile carousel component references |
| C2 · Design System / Plans EN desktop | `2042:3387` | Monthly/yearly control, tickets, prices, feature rows |
| C2 · Design System / Plans AR desktop | `2042:5408` | Arabic plan prices and ticket content |
| C2 · Design System / Plans EN / AR mobile | `2042:4619`, `2042:6278` | Mobile plan layout references |
| C2 · Design System / Store badges | `2042:2334` | App Store and Google Play badges, LTR/RTL ordering |
| C2 · Design System / Riyal symbol | `2042:2308` | Official local Riyal symbol for plan prices |
| C2 · Prototype / Interaction notes | `2042:27334` | Hover states, monthly/yearly toggle, mobile carousel, join/book/choose behavior |
| C2 · Prototype / Coach trading cards / Hover | `2098:34281`, `2098:34283`, `2098:34296` | Coach lift, gradient border, fading booking link |
| C2 · Prototype / Plan ticket / Hover and toggle | `2098:34292`, `2098:34294` | Ticket lift/gradient and price transition |

The four coach portraits and two store badges are manual assets. The App phone is a CSS-built preview matching the C2 screen rather than an exported Figma image. The app store destinations were not present in the supplied C2 design context, so the badges are visual assets and have no external destination wired yet. The Plans section uses the Hi-Fi plan names, 199 / 299 / 449 monthly rates, and listed features; the Design System monthly/yearly component provides annual rates 169 / 254 / 382 and a 15% saving. The Hi-Fi Basic tier lists 3 classes a week, retained over the older Design System sample text.

## Reviews, FAQ, Global CTA, and Footer

The EN and AR C2 Hi-Fi roots and section node IDs were resolved from page metadata before requesting structured design contexts. Desktop/mobile and light/dark variants were inspected for each section. Prototype interactions were reviewed from the C2 Prototype root and the associated C2 Design System components. No C1/C3 frames or assets were used.

| C2 page / frame | Nodes (Desktop dark, Desktop light, Mobile dark, Mobile light) |
| --- | --- |
| C2 · Hi-Fi EN / Reviews | `2104:14524`, `2104:22163`, `2104:16889`, `2104:22390` |
| C2 · Hi-Fi AR / Reviews | `2104:19065`, `2104:22626`, `2104:21429`, `2104:22853` |
| C2 · Hi-Fi EN / FAQ | `2104:14645`, `2104:22178`, `2104:17284`, `2104:22401` |
| C2 · Hi-Fi AR / FAQ | `2104:19186`, `2104:22641`, `2104:21824`, `2104:22864` |
| C2 · Hi-Fi EN / Final CTA | `2104:14727`, `2104:22196`, `2104:17366`, `2104:22418` |
| C2 · Hi-Fi AR / Final CTA | `2104:19268`, `2104:22659`, `2104:21906`, `2104:22881` |
| C2 · Hi-Fi EN / Footer | `2104:14789`, `2104:22222`, `2104:17411`, `2104:22444` |
| C2 · Hi-Fi AR / Footer | `2104:19330`, `2104:22685`, `2104:21951`, `2104:22907` |

Relevant Design System metadata nodes: Reviews carousel `2042:3642` (EN desktop), `2042:5650` (AR desktop), `2042:4754` (EN mobile), `2042:6400` (AR mobile); Review cards `2042:3629`, `2042:5637`, `2042:4741`, `2042:6387`; FAQ items `2042:3676`, `2042:5684`, `2042:4820`, `2042:6466`. C2 Design System root `3:3` and C2 Prototype root `2042:23483` were reviewed for shared patterns and interaction notes.

Reviews preserve the five EN/AR quotes, member names, and membership years in the C2 Hi-Fi content, with the 4.9 / 860 rating. English quotation text uses the local Caveat Brush font; Arabic quotation text remains Rubik. The FAQ contains all six localized Hi-Fi questions. Only the first answer is supplied verbatim in Hi-Fi; other answers direct users to confirm membership-specific terms via WhatsApp or cite facts present in C2 (the 5 AM–1 AM hours and beginner schedule sessions), rather than asserting unsupported policies.

The Final CTA and Footer are independent components integrated into the root App Router layout after page content, so the order is Navbar → page → Final CTA → Footer. CTA images and Footer social/payment marks are local user-supplied slots listed in `ASSETS_NEEDED.md`. No images or vectors were downloaded or exported from Figma.
