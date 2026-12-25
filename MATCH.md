# NightBite Redesign Match Checklist (MATCH.md)

## Nav
- [x] Floating white pill container with 2.5px solid #2A2238 border, rounded-full
- [x] NightBite logo with circular icon (E3D9FF bg, 2.5px plum stroke, inner butter & lilac circles) and "nightbite" text (Fredoka 700, #2A2238, "bite" in #E0456A)
- [x] "Join the pilot" button (sticker button style, #FF6B8B bg, 2.5px plum border, 0 5px 0 #2A2238 shadow) linking to #join

## Hero & Clock
- [x] Background gradient from #FFF8EE to #FFE7DA
- [x] Eyebrow tag: "Ghaziabad pilot area · 9:30–11:30 PM IST" with #CDF1E2 bg, 2px plum border, rounded-full
- [x] Headline: "Give good food a [better] last 30 minutes." with tilted yellow sticker for "better" (#FFF0B8 bg, 3px plum border, rotate(-2deg))
- [x] Subhead: "Real bakery items, priced and counted by the bakery. Still warm. Still good. Pickup first, delivery where it works locally." (Nunito 20px, #2A2238)
- [x] CTA buttons: "See tonight’s trays" (#FF6B8B button) and "How it works" (#fff alt button)
- [x] Bakery illustration SVG on right (oven, fresh buns, open sign)
- [x] NightBite Clock card: dynamic bg, 2.5px plum border, 32px radius, 0 7px 0 #2A2238 shadow, live clock status, IST label, preview toggle button

## Marquee Strip
- [x] Dark background #2A2238 with scrolling marquee text in #FFF0B8 (Fredoka font, repeating "Visible items ✦ Short local handoff...")

## Trays (Tonight's Trays)
- [x] Background #FFF0B8, section header "01 · FRESH FROM THE COUNTER" and "Tonight’s trays"
- [x] Category filter chips (All, Bakery, Dessert, Savoury) with active strawberry background #FF6B8B
- [x] Handoff toggle buttons: Pickup / Delivery
- [x] 6 product cards with distinct pastel tint backgrounds (#FFD9C7, #FFF0B8, #CDF1E2, #E3D9FF, #FFD2E1, #D3E9FF), 2.5px plum border, 32px radius, 0 7px 0 shadow, hover tilt rotation
- [x] "Sample" and stock left tags, SVG food illustration per item, prices in Fredoka font, interactive Reserve button with "Reserved ✓" feedback or "Sold out" state

## Merchant Flow
- [x] Section header "02 · FOR BAKERIES" and "List what’s left. One minute."
- [x] 3 step chips ("1 · List the real item", "2 · Set the handoff", "3 · Confirm and close")
- [x] Progress bar with strawberry fill and plum border
- [x] Lilac panel (#E3D9FF) with step instructions that update on chip click

## Product Principles ("Built to protect the daytime")
- [x] Background #CDF1E2, section title
- [x] 3 panels (For customers, For bakeries, The rules) with distinct backgrounds (white/rose/sky), 2.5px plum border, 32px radius

## The First Test
- [x] Background #FFD9C7, section title
- [x] Two panels: Pilot tracker metrics ("0 / 15 Bakeries", "0 Orders", "— Repeat use") and Loop explanation with 20% share planning assumption note

## Join / Waitlist Form
- [x] Section #join with lilac panel (#E3D9FF), 2.5px plum border, 32px radius, 0 7px 0 shadow
- [x] Role toggle buttons ("I run a bakery" / "I’m hungry at 10 PM")
- [x] Form inputs (Name, Bakery name, WhatsApp/Email, Area) with 2.5px plum border, 16px radius
- [x] Success state message ("You’re on the list...") with pop animation

## Footer
- [x] Dark background #2A2238 with #FFF0B8 text
- [x] NightBite branding, connector marketplace disclaimer, Ghaziabad pilot area mention

## Mobile 390px & Accessibility
- [x] Fully responsive at 390px width without horizontal overflow
- [x] AA color contrast (plum #2A2238 or white text, pastel backgrounds only)
- [x] Reduced-motion support (`prefers-reduced-motion: reduce`)

## FINAL
- [x] Interactions verified with a Playwright script
- [x] Real plain-language Privacy, Terms and Contact pages
- [x] SEO tags, metadataBase, share image, sitemap, robots, JSON-LD
- [x] Accessibility & responsive checks pass (contact inputs need visible labels)
- [x] Quality gates (build, lint, typecheck) pass
- [x] README.md updated
