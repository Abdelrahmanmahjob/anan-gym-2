# Concept 2 design system

Source: Figma file `Anan Gym Landing Concepts — After changes`, page `C2 · Design System` (page node `3:3`, main frame `2042:2225`). The C2 board calls the visual direction **Afterglow**. No C1/C3 styling is used here.

## Color variables

Read from the Figma local collection `C2 · Color v2` (`Dark` and `Light` modes). Values below are exact hex values.

| Semantic token | Light | Dark |
| --- | --- | --- |
| `bg/base` | `#FFF6EE` | `#140A24` |
| `bg/surface` | `#FFFFFF` | `#1E1033` |
| `bg/elevated` | `#F6EADF` | `#2A1847` |
| `bg/inverse` | `#140A24` | `#FFF6EE` |
| `text/primary` | `#140A24` | `#FFF6EE` |
| `text/secondary` | `#4B3A63` | `#CFC3E0` |
| `text/muted` | `#7A6A8E` | `#8E7FA8` |
| `text/inverse` | `#FFF6EE` | `#140A24` |
| `accent/orange` | `#C8125F` | `#FF5BA3` |
| `accent/pink` | `#E0156F` | `#FF2E88` |
| `accent/violet` | `#4F2D9E` | `#5A36B8` |
| `accent/on-accent` | `#FFFFFF` | `#FFFFFF` |
| `accent/text` | `#C8125F` | `#FF5BA3` |
| `border/subtle` | `#EADCCD` | `#2E1D48` |
| `border/strong` | `#D6C3B0` | `#4A3468` |

Implemented as semantic properties in `src/app/globals.css`; components consume these values rather than defining their own palettes.

## Typography

Verified from C2 Design System and C2 Hi-Fi EN/AR frames:

- Main family: **Rubik**. Observed weights include 400 Regular, 500 Medium, 600 SemiBold, 700 Bold, and 900 Black.
- English display accent: **Caveat Brush Regular**. C2 EN hero sample is 50px with 110% line height.
- Arabic display accent: **Marhey Bold**. C2 AR mobile accent sample is 24px with 110% line height.
- English hero samples: Rubik Black at 64px / 90% for “FEEL THE” and 148px / 86% for “ENERGY”. These are page-specific, not global defaults.
- Arabic hero mobile samples: Rubik Black at 30px / 120% and 52px / 118%. Arabic body sample: Rubik Regular 15px / 160%.
- Shared body samples: Rubik Regular 18px / 150% on desktop and 15px / 160% on mobile Arabic.
- The design system notes that Arabic font sizes are about 25–30% smaller by design. Use the actual Arabic page values for each component instead of scaling every style mechanically.
- Several labels use 6–16% letter spacing; body text is generally 0%. Apply tracking only where its C2 sample specifies it.

The page notes Type EN/AR modes, but Figma’s API exposed no C2 typography variable collection or named text styles. The values above are measured from representative C2 frames. Confirm any unlisted hierarchy values against the relevant C2 frame before use. Font files are not included yet; families are wired as CSS stacks and listed in `ASSETS_NEEDED.md`.

## Layout and geometry verified

- C2 design-system canvas: 2000 × 949; main content begins at x=100.
- C2 button: pill radius 999px; primary/secondary variants use 17px block and 28px inline padding; 10px icon gap at rest. Primary component is 153 × 53px; secondary default is 156 × 56px.
- Ghost button: 8px block, 4px inline padding and 999px radius; component 105 × 35px.
- Hover button variants use a 14px icon gap. Implementation keeps button geometry stable to prevent layout shifts.
- Secondary border in the inspected dark sample is 1.5px. Colors are semantic and theme aware in implementation.
- Desktop and mobile C2 frame samples are available at 1440px and 390px wide respectively. A formal responsive breakpoint value was not documented.
- General spacing scale, container max width, section gaps, card radii, shadows, and animation durations were not exposed as C2 variables/styles. Do not treat guessed values as official tokens; inspect each target C2 frame when that section is approved.

## Supported foundational components

`C2 Button` component set (16 variants): Primary, Secondary, Ghost, and Dark, each with LTR/RTL and Default/Hover combinations. Label is Rubik SemiBold 16px. Primary uses a left-to-right accent gradient, pill geometry, and a 10px icon gap. Secondary uses a 1.5px outline. Ghost has no visible border/fill. Dark uses a 1px light outline with `#140A24` fill and `#FFF6EE` text; its hover fill is `#291745`.

Other observed C2 assets/components include `C2 Logo`, `C2 Riyal`, iOS status/home bars, social buttons (Instagram, X, TikTok, YouTube), and store badges (App Store/Google Play, LTR/RTL). They are not exported or recreated; add original user-supplied files before implementing those slots.

## Theme and locale foundation

Theme is stored as `data-theme="light|dark"`; locale is `data-locale="en|ar"` and independently sets document `lang` and `dir`. Both preferences persist independently in local storage. CSS uses semantic variables and Tailwind v4 theme aliases.
