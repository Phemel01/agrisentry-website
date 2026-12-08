# Brand tokens

Defined in `app/globals.css` (`@theme`). The greens and ochre follow the earth-tones theme of the AgriSentry app, so the website and product feel like one brand. Swap in official values here if a brand guide is produced.

## Colour
| Token | Hex | Use | Contrast |
|---|---|---|---|
| `sentry` | `#02721C` | AgriSentry green: primary buttons, links, icons | White text on it passes WCAG AA |
| `sentry-dark` | `#015A16` | Hover and pressed states | |
| `forest` | `#122D19` | Deep forest: hero, headings, dark panels | 12.9:1 with `field` |
| `forest-2` | `#1B3D24` | Raised surfaces on forest | |
| `night` | `#0B1D10` | Footer | |
| `ochre` | `#DBB563` | Warm soil ochre: highlights and buttons **on dark backgrounds only** | 6.5:1 with `forest` |
| `soil` | `#8A5A1C` | Ochre that passes contrast on light backgrounds (dates, small labels) | 5.4:1 with `field` |
| `field` | `#F3F5EC` | Leaf-tinted off-white page background | |
| `sage` / `sage-2` | `#E0E4CA` / `#C9D3AD` | Quiet panels and their lines | |
| `leaf` | `#B9D8A6` | Body text on forest | 9.1:1 with `forest` |
| `ink` | `#1E2620` | Charcoal body text | |
| `muted` | `#4B5A50` | Secondary text | 6.6:1 with `field` |
| `line` | `#D5DCC8` | Hairlines and input borders | |
| `alert` | `#B42318` | Form errors | |

Review-mode tags use amber (`#FFF4D6` / `#6B4300`) so they can't be mistaken for brand colour.

## Typography
One family: **Archivo** (variable, bundled locally via `@fontsource-variable/archivo`), using its width axis.
- **Display** (`display` utility): width 122%, weight 800. Page titles and section headings. Wide, heavy letterforms recall the lettering on seed sacks and farm equipment.
- **Display soft** (`display-soft`): width 112%, weight 700. Card titles and smaller headings.
- **Body:** width 100%, weight 400, 17px, line height 1.6, lines kept under about 70 characters.

Sentence case throughout. No all-caps labels.

## Shape and spacing
- Radius by hierarchy: `--radius-panel` 28px (large panels, hero cards), `--radius-card` 14px (cards, inputs), `--radius-chip` fully rounded (buttons, tabs).
- Content width: 76rem (`wrap` utility). Section padding: 4rem mobile, 6rem desktop.
- Borders and tonal fills separate content; there are no drop shadows.

## Motif
Field rows and contour lines (`components/FieldLines.tsx`, `ContourBackdrop` in `components/ui.tsx`), with ochre points standing in for monitoring. Abstract on purpose: they suggest the system without showing hardware.

## Motion
One moment only: the hero field rows draw in on page load. Turned off for visitors who prefer reduced motion.

## Components
`components/ui.tsx`: `ButtonLink` (primary, ochre, outline, outline-light, quiet), `Section`, `SectionHeading`, `PageHero` (with breadcrumbs and BreadcrumbList data), `ConfirmTag`, `ExternalLink`, `LastUpdated`, `Prose`, `JsonLd`.
`components/cards.tsx`: `AwardCard`, `Timeline`, `PressCard`, `TeamCard`.
`components/EnquiryForm.tsx`: accessible form with an error summary, inline errors, a spam trap, and success, error and not-configured states.

## Accessibility baseline
Skip link, visible focus rings (green on light, ochre on dark), semantic landmarks, labelled form controls, keyboard-operable tabs (arrow keys) and menu (Escape closes), reduced-motion support, AA contrast for all text pairs above.
