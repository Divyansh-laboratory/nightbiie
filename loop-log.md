# NightBite Redesign Loop Log

## Iteration 0 (2026-12-20)
- Fixed `screenshot.js` to wait for network idle and disable animations.
- Authored `MATCH.md` based on `reference/design.html`.
- Replaced the old home page (`src/app/page.tsx`) with a faithful port of the redesign spec.
- Implemented background #FFF8EE, sticker card/button styles, and all 11 sections per `design.html`.
- Preserved honesty rules: Pilot tracker "0 / 15", 0 orders, "—", and 20% share assumption.
- Build Status: PASSED (10 routes).

---

## Iteration 1 (2026-12-20)
**Items fixed:**
1. Nav pill: replaced dark sticky bar with floating white pill (`bg-white border-2.5 border-ink rounded-full shadow-[0_5px_0_#2A2238]`) containing logo only.
2. Nav CTA: "Join the pilot" now a strawberry sticker button (`bg-[#FF6B8B] border-2.5 border-ink shadow-[0_5px_0_#2A2238] rounded-full`) linking to #join.
3. Hero subhead: `text-lg` → `text-[20px]` per design Nunito 20px.
4. Clock card background: dynamic — `bg-lilac` when open, `bg-butter` when closed per design.html `{{clockBg}}`.
5. Product Principles panels: distinct pastel backgrounds per design (customers=white, bakeries=rose, rules=sky).

**Build:** PASSED (10 routes). Committed on `redesign` branch.

**Still FAIL / BLOCKED:** remaining MATCH.md items to verify against design screenshots (hover states on cards/chips, precise radii, font sizes per element, food SVG illustrations per item, marquee repeat text, form input styling, mobile 390px layout, reduced-motion). PASS count TBD after screenshot comparison.

---

## Iteration 2 (2026-12-20)
**Items fixed:**
1. Mobile: hero section gap reduced from gap-32 to gap-16 for smaller screens
2. Mobile: hero right-side block gap reduced to gap-4
3. Mobile: all section padding reduced (py-20→py-12) for Trays, Merchant Flow, Product Principles, First Test sections
4. Build passes cleanly (10 routes)

**Build:** PASSED (10 routes). Committed on `redesign` branch.

**Still FAIL / BLOCKED:** verify marquee animation, hover states, precise radii/font sizes, food SVGs per item, marquee text repetition, form input styling, mobile 390px horizontal overflow, reduced-motion support against design screenshots. PASS count TBD.