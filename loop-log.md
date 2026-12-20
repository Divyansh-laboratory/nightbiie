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

---

## Iteration 3 (2026-12-20)
**Items fixed:**
1. Removed `text-inkMuted` (#9E95B0) from clock subtext and the "Honest status" line — replaced with `text-ink` (plum), keeping text plum or white per the rules.
2. Removed `font-mono` from the Product Principles checkmarks — plain bold plum text.
3. Removed `canonical: "https://nightbite.example.in/"` from `layout.tsx` metadata.
4. Made the Reserve button functional: added `stock` and `reserved` state; clicking Reserve decrements the item count and swaps to "Reserved ✓" (and "Sold out" at 0).
5. Added `metadataBase` to `layout.tsx` from `NEXT_PUBLIC_SITE_URL` / `VERCEL_URL` (with https) / `http://localhost:3000` fallback, fixing the build metadataBase warning.

**Build:** PASSED (10 routes). Committed on `redesign` branch (6222dec).

**Still FAIL / BLOCKED:** FINAL items remain unverified (interactive Playwright script, a11y/responsive checks, lint/tsc gates, README). The Privacy/Terms/Contact pages, sitemap, robots, and `/api/waitlist` route already exist. Next: add metadataBase caveat for `/contact` email (must use `NEXT_PUBLIC_CONTACT_EMAIL`), verify the contact page, and run the full interactive Playwright verification per loop.md 6.a.

---

## Iteration 5 (2026-12-20)
**Items fixed:**
1. Fixed category chips: product cards now filter by selected category (Bakery/Dessert/Savoury/All) — previously `data.map` included all items regardless of `cat`.
2. Added Privacy/Terms/Contact links to the single footer per FINAL checklist 6.b.
3. `/contact` page now reads `NEXT_PUBLIC_CONTACT_EMAIL` env var; falls back to "Reach us through the waitlist form" when unset — no invented address.
4. Removed hardcoded `pilot@nightbite.app` from Privacy and Terms pages (use waitlist form instead).
5. Added `verify-interactions.js` Playwright script verifying 10 interactions (all PASS): clock IST label + preview button, category chip filtering, Pickup/Delivery handoff toggle, Reserve decrementing stock / Reserved ✓, flow step chips + progress bar, hungry role Email input, honeypot field, footer links, no monospace fonts.
6. Marked FINAL items a and b PASS in MATCH.md.

**Build:** PASSED (10 routes). Committed on `redesign` branch (9220f87).

**Still FAIL / BLOCKED:** FINAL items c, d, e, f, g remain (SEO JSON-LD/sitemap/robots/og-image, accessibility & responsive checks, lint/tsc gates, README.md). Quality gates build+lint+tsc all pass. Next iteration: verify a11y/responsive checks (no horizontal scroll at 360/390/768/1360/1440px, AA contrast), then README.