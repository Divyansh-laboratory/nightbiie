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

**Still differs:**
- Demo components (EconLoop, ExpansionMap, MerchantStepper, PhoneDemo, PilotTracker) use CamelCase `bg-nightSoft` and `bg-night/NN` opacity variants with no pastel override — they render transparent/unstyled on pastel surfaces.
- Header/footer sticky `bg-night/80|/95` opacity variants also unmapped.
- Inner elements (e.g. `rounded-lg bg-night-soft` boxes, marquee strip) still use hairline-border style rather than sticker style.
- `text-mint` used for checkmarks/steps — low contrast on white.
- Footer on homepage is a plain `bg-night` block (now white) without sticker treatment.
