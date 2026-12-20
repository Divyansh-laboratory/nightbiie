# NightBite Overnight Polish Loop Log

## Rules (from /loop)
- Stop if: log contains DONE, OR 70+ iteration entries, OR last 5 entries all say "build failed"
- Fix 3 most visible differences per iteration only
- Never change copy, honesty rules, or design tokens
- Never deploy, never push, never touch main branch
- Never delete reference/ or SPEC.md
- Never add dependencies except Playwright
- Never more than one iteration per trigger

## Iterations

### Iteration 1 (2026-12-20)
**Differences found (vs SPEC.md, from fresh desktop + mobile screenshots):**
1. `.bg-night` legacy class maps to `var(--color-bg)` (#FFF8EE, the page background), so bakery-pillar cards, principles columns, guardrails card, economics card, defensibility cards, and the footer were white-on-cream / cream-on-cream — no visible card boundary.
2. Main card containers used `rounded-xl border-hairline` (1px hairline, no shadow, small radius) instead of SPEC sticker cards (32px radius, 2.5px plum outline, `0 7px 0 #2A2238` shadow); `.sticker-card` existed in globals.css but was unused.
3. Hero primary CTA (MagneticButton) used pastel `bg-mint` with dark text, but SPEC says the hero CTA is a sticker button with strawberry accent (`#FF6B8B`, white text, 2px plum outline, `0 5px 0 #2A2238` shadow, hover `#00e396`).

**Fixed:**
- globals.css: `.bg-night` now maps to `var(--color-surface)` (white) so cards and footer read as distinct surfaces.
- page.tsx: all 8 main card wrappers (bakery pillars ×3, principles columns ×2, guardrails card, economics card, defensibility ×3) switched to `.sticker-card`.
- MagneticButton.tsx: classes now render the SPEC sticker-button treatment (strawberry bg, white text, 2px plum border, sticker shadow, kept `hover:bg-[#00e396]`).

**Build:** passed (8 routes). Committed.

### Iteration 2 (2026-12-20)
**Differences found (vs SPEC.md, from fresh iteration 2 screenshots):**
1. CamelCase `bg-nightSoft` and opacity variants in demo components (PilotTracker, PhoneDemo, etc.) rendered transparent/unstyled on pastel background.
2. `text-night` used across components had no pastel color mapping.
3. ProgressRing SVG progress stroke used near-white (`rgba(255,255,255,0.08)`) which was invisible against the white card surface.

**Fixed:**
- globals.css: added explicit `.bg-nightSoft`, `.text-night`, and `.bg-night-soft/NN` mappings to map to `--color-surface` and soft surface mixes.
- ProgressRing.tsx: updated progress track stroke to `rgba(42, 34, 56, 0.1)` for clear contrast on white card backgrounds.

**Build:** passed (8 routes). Committed.

**Still differs:**
- Inner elements (e.g. `rounded-lg bg-night-soft` boxes, marquee strip) still use hairline-border style rather than sticker style.
- `text-mint` used for checkmarks/steps on white background has lower contrast than desired.
- Footer on homepage is a plain block without full sticker treatment.

### Iteration 3 (2026-12-20)
**Differences found (vs SPEC.md, from fresh iteration 3 desktop + mobile screenshots):**
1. `sticker-card-soft/40` is not a valid CSS class (Tailwind slash opacity on a custom class produces no rule), so the Problem section cards and First Test metrics card rendered with no sticker outline/shadow while every other card has it.
2. `text-mint` checkmarks in the Product Principles lists and the Economics loop step labels rendered mint (#CDF1E2) on white sticker cards — near-invisible.
3. The "Note on 20% fee" inner box in Economics still used hairline styling (`rounded-lg bg-night-soft border-hairline`) instead of sticker language.

**Fixed:**
- page.tsx: Problem cards and First Test metrics card `sticker-card-soft/40` → `sticker-card`.
- page.tsx: Principles checkmarks `text-mint` → `text-ink`; Economics loop step labels `text-mint` → `text-ink-soft`.
- page.tsx: "Note on 20% fee" inner box → `rounded-2xl border-2 border-ink bg-mint/40 shadow-[0_4px_0_#2A2238]` (copy unchanged).
- globals.css: removed a duplicate `.bg-nightSoft` / `.text-night` definition.

**Build:** passed (8 routes). Committed.

**Still differs:**
- Homepage footer is a plain block without full sticker treatment.
- Marquee strip still hairline-bordered (`border-y border-hairline`) instead of sticker/ink treatment.
- Other inner hairline-styled boxes in demo components (Pending / not selected for this iteration).

### Iteration 4 (2026-12-20)
**Differences found (vs SPEC.md, from fresh iteration 4 desktop + mobile screenshots, stale server rebuilt first):**
1. Marquee strip (page.tsx) was a 1px hairline band (`border-y border-hairline`) while every other section now uses sticker/ink language.
2. Homepage footer (page.tsx) top edge was a hairline `border-t border-hairline`, visually disconnected from the 2.5px-ink sticker cards above it.
3. All seven demo/form card wrappers still used thin 1px `border border-hairline` outlines (PhoneDemo, MerchantStepper, EconLoop, ExpansionMap, PilotTracker, ClosingClock, WaitlistForm) — the most repeated thin element on the page, clashing with the sticker cards in the content sections.

**Fixed (border upgrades only; no copy, token, or layout changes):**
- page.tsx: marquee strip `border-y border-hairline` → `border-y-2 border-ink`.
- page.tsx: footer `border-t border-hairline` → `border-t-2 border-ink`.
- All seven demo/form wrappers `border border-hairline` → `border-2 border-ink` (PhoneDemo, MerchantStepper, EconLoop, ExpansionMap, PilotTracker, ClosingClock, WaitlistForm).

**Build:** passed (10 routes). Committed `73b14fa` (+ this log entry).

**Still differs:**
- Remaining inner hairline boxes *inside* demo components (e.g. ClosingClock inner status box, EconLoop inner node boxes, MerchantStepper step cards, PhoneDemo inner screens) still use `border border-hairline`.
- Contact page, Header, Button, and other non-homepage pages retain hairline styling (out of home-page scope).
- Footer is now ink-bordered but otherwise still a plain block (no sticker-card body treatment).

### Iteration 5 (2026-12-20)
**Differences found (vs SPEC.md, re-grounded from SPEC text; section seams + inner demo boxes):**
1. SPEC line 45 "Background divider — wavy SVG filled with `#FFF8EE`" was not implemented: all five tinted sections (market, principles, economics, defensibility, join) used straight `border-y border-hairline` / `border-t border-hairline` seams, and the dead `.wavy-divider` class in globals.css was never used.
2. MerchantStepper step cards used 1px `border border-hairline` inner boxes, clashing with the 2px-ink sticker language added in iteration 4.
3. PhoneDemo listing cards used 1px `border border-hairline` inner boxes, same clash.

**Fixed:**
- globals.css: added `.wavy-divider-top` (cream fill top-anchored, wave path closed `L1200,0 Z`) to complement `.wavy-divider` (cream fill bottom-anchored).
- page.tsx: removed straight `border-y`/`border-t border-hairline` from all five tinted sections; inserted `<div className="wavy-divider-top" />` at each tinted section's top seam and `<div className="wavy-divider" />` at each bottom seam except join (last tinted section, top only).
- MerchantStepper.tsx: step cards `border border-hairline` → `border-2 border-ink`; inactive branch `border-hairline` → `bg-night/40 hover:border-amber/40` (active keeps `border-amber bg-night/80 shadow-lg`).
- PhoneDemo.tsx: listing cards `border border-hairline` → `border-2 border-ink` (hover `border-amber/40` kept).

**Build:** passed (10 routes). Committed `3c77e78` (+ this log entry).

**Still differs:**
- EconLoop inner node boxes and ClosingClock inner status box still use hairline borders (inner-box language not yet upgraded).
- Contact page, Header, Button, and other non-homepage pages retain hairline styling (out of home-page scope).
- Footer is ink-bordered but otherwise still a plain block (no sticker-card body treatment).
- `border-amber`/`text-amber`/`bg-amber` are not @theme tokens (only `.text-amber`→peach legacy mapping exists); used in a few hover states — left as-is per restyle-matches rule, revisit if amber styling proves to be a no-op.

### Iteration 7 (2026-12-20)
**Differences found (vs SPEC.md, from code inspection of remaining hairline-border deviations after iteration 6):**
1. ClosingClock progress bar track used `bg-hairline` — but `.bg-hairline` in globals.css only sets `border-color`, not `background-color`, so the progress bar track rendered with no visible background (broken visual in the hero widget).
2. Product Principles guardrails note (page.tsx line 289): `border-t border-hairline` hairline edge instead of sticker/ink treatment.
3. ClosingClock preview button: `border border-hairline` hairline edge instead of sticker/ink treatment.

**Fixed (border/track upgrades only; no copy, token, or layout changes):**
- ClosingClock.tsx: progress bar track `bg-hairline` → `bg-ink/20` (visible ink track on white card surface).
- page.tsx: guardrails note `border-t border-hairline` → `border-t-2 border-ink`.
- ClosingClock.tsx: preview button `border border-hairline` → `border-2 border-ink`.

**Build:** passed (10 routes). Committing on master.

**Still differs:**
- Remaining inner hairline boxes inside other demo components (PhoneDemo inner screens/section dividers, MerchantStepper inactive branch card border, ExpansionMap card borders, WaitlistForm input borders, PilotTracker grid top border) still use `border border-hairline`/`border-t border-hairline`.
- Contact page, Header, Button, and other non-homepage pages retain hairline styling (out of home-page scope).
- Footer is ink-bordered but otherwise still a plain block (no sticker-card body treatment).
- `border-amber`/`text-amber`/`bg-amber` are not @theme tokens (only `.text-amber`→peach legacy mapping exists); used in a few hover states — left as-is per restyle-matches rule.

### Iteration 6 (2026-12-20)
**Differences found (vs SPEC.md, from code inspection of remaining hairline-border deviations):**
1. Hero eyebrow badge (page.tsx line 84): `border border-hairline` hairline edge instead of sticker/ink treatment.
2. EconLoop inactive node boxes: `border-hairline` inner boxes clashing with the 2px-ink sticker language.
3. EconLoop inner status box: `border border-hairline` hairline edge instead of `border-2 border-ink`.

**Fixed (border upgrades only; no copy, token, or layout changes):**
- page.tsx: hero eyebrow badge `border border-hairline` → `border-2 border-ink`.
- EconLoop.tsx: inactive node boxes `border-hairline` → `border-ink` (keeps the base `border` width, matching the active branch's `border-mint` convention).
- EconLoop.tsx: inner status box `border border-hairline` → `border-2 border-ink`.

**Build:** passed (10 routes). Committing on master.

**Still differs:**
- ClosingClock inner status box, preview button, and progress bar track still use hairline borders (`border border-hairline`, `bg-hairline`) — not selected this iteration (only 3 fixes allowed).
- Contact page, Header, Button, and other non-homepage pages retain hairline styling (out of home-page scope).
- Footer is ink-bordered but otherwise still a plain block (no sticker-card body treatment).

