# NightBite Design Spec

## Design Tokens (CSS Variables)

Defined in `globals.css` `@theme` block and legacy class overrides:

| Variable | Value | Usage |
|---|---|---|
| `--color-bg` | `#FFF8EE` | Page background (user correction: NOT `#FFF8F0`) |
| `--color-surface` | `#FFFFFF` | Card/surface background |
| `--color-peach` | `#FFD9C7` | Primary accent, maps to `text-amber` |
| `--color-butter` | `#FFF0B8` | Secondary accent |
| `--color-mint` | `#CDF1E2` | Highlight/accent |
| `--color-lilac` | `#E3D9FF` | Accent |
| `--color-rose` | `#FFD2E1` | Accent |
| `--color-sky` | `#D3E9FF` | Accent |
| `--color-strawberry` | `#FF6B8B` | Buttons, active chips |
| `--color-strawberry-hover` | `#FF4F77` | Button hover state |
| `--color-ink` | `#2A2238` | Primary text, outlines |
| `--color-ink-soft` | `#6B6377` | Secondary text |
| `--color-ink-muted` | `#9E95B0` | Muted text |
| `--color-hairline` | `#E8DCD0` | Border/divider color |
| `--font-family-sans` | `var(--font-nunito), sans-serif` | Body text |
| `--font-family-display` | `var(--font-fredoka), var(--font-nunito), sans-serif` | Headings/logo |
| `--font-family-body` | `var(--font-nunito), sans-serif` | Body copy |

## Typography

- **Fredoka** weights 500/700: headings, logo, numbers
- **Nunito** weights 600/800: body text, smaller copy
- Font variables set on `<html>` className in `layout.tsx`

## Layout Rules

| Rule | Value |
|---|---|
| Card border-radius | `32px` |
| Pill border-radius | `9999px` |
| Outline width | `2.5px` plum (`#2A2238`) on cards |
| Outline width | `5px` plum (`#2A2238`) on buttons |
| Card box-shadow (sticker) | `0 7px 0 #2A2238` |
| Button box-shadow (sticker) | `0 5px 0 #2A2238` |
| Button press on hover | `transform: translateY(-1px)` |
| Button press on active | `transform: translateY(2px)`, reduced shadow |
| Background divider | Wavy SVG filled with `#FFF8EE` (`%23FFF8EE`) |

## Copy / Content (from `content.ts`)

- Pilot tracker: `"0 / 15"` Bakeries, `0` Orders, `"—"` Repeat use
- 20% share label: `"planning assumption, to be validated in the pilot"` (NOT a proven rate)
- No fake discounts, testimonials, or revenue claims
- NightBite is a connector marketplace (no buying, storing, or reselling food)

## Sections (in order per `page.tsx`)

1. **Hero** — Eyebrow, headline, subhead, primary/secondary CTA buttons, order window, Closing Clock widget
2. **Problem** — Eyebrow, title, intro, 3 cards in grid
3. **Marketplace Mockup** — Eyebrow, title, intro, PhoneDemo component
4. **Why Bakeries First** — Eyebrow, title, intro, 3 pillars in grid, cafés note
5. **Product Principles** — Eyebrow, title, intro, 2 columns (Customers / Bakeries), guardrails grid, guardrails note
6. **Merchant Flow** — Eyebrow, title, intro, MerchantStepper
7. **Economics & Local Liquidity** — Eyebrow, title, intro, EconLoop, unit economics card with 20% fee planning assumption
8. **Expansion & Pilot Geography** — Eyebrow, title, intro, ExpansionMap
9. **Defensibility** — Eyebrow, title, intro, 3 habits in grid
10. **The First Test** — Eyebrow, title, intro, metrics grid (3 columns), PilotTracker card with zeros
11. **Conclusion & Waitlist** — Eyebrow, title, body, WaitlistForm

## Interactive Elements

- **Sticker cards**: `.sticker-card` class with `2.5px solid #2A2238`, `border-radius: 32px`, `box-shadow: 0 7px 0 #2A2238`
- **Sticker buttons**: `.sticker-button` class with `background: #FF6B8B`, `border: 2px solid #2A2238`, `box-shadow: 0 5px 0 #2A2238`, `border-radius: 9999px`
- Button hover: `transform: translateY(-1px)`, active: `transform: translateY(2px)` with reduced shadow
- MagneticButton: wired to hero primary CTA, uses strawberry accent with hover `#00e396` and pointer lean
- Marquee strip: horizontal scrolling, reduced motion disabled via globals.css

## Legacy Class Mappings (globals.css)

Rather than mass-renaming in JSX, these legacy dark-theme classes are overridden with `!important` to map to pastel variables:

- `.bg-night-soft` → `background: var(--color-surface) !important`
- `.text-ink` → `color: var(--color-ink) !important`
- `.text-ink-soft` → `color: var(--color-ink-soft) !important`
- `.text-inkMuted` → `color: var(--color-ink-muted) !important`
- `.text-amber` → `color: var(--color-peach) !important`
- `.font-text` → `font-family: var(--font-nunito) !important`
- `.bg-hairline` → `border-color: var(--color-hairline) !important`

## User Corrections (must be preserved verbatim)

- Page background: `#FFF8EE` (NOT `#FFF8F0`)
- Pilot tracker: `"0 / 15"` Bakeries, `0` Orders, `"—"` Repeat use (NOT `"10–15"`)
- 20% share: strictly `"planning assumption, to be validated in the pilot"` — not a proven rate
- No fake discounts, testimonials, or unverified claims
- NightBite is a connector marketplace (no buying, storing, or reselling food)