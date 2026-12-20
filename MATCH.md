# NightBite Redesign Match Checklist (MATCH.md)

## Nav
- [ ] Floating white pill container with 2.5px solid #2A2238 border, rounded-full
- [ ] NightBite logo with circular icon (E3D9FF bg, 2.5px plum stroke, inner butter & lilac circles) and "nightbite" text (Fredoka 700, #2A2238, "bite" in #E0456A)
- [ ] "Join the pilot" button (sticker button style, #FF6B8B bg, 2.5px plum border, 0 5px 0 #2A2238 shadow) linking to #join

## Hero & Clock
- [ ] Background gradient from #FFF8EE to #FFE7DA
- [ ] Eyebrow tag: "Ghaziabad pilot area · 9:30–11:30 PM IST" with #CDF1E2 bg, 2px plum border, rounded-full
- [ ] Headline: "Give good food a [better] last 30 minutes." with tilted yellow sticker for "better" (#FFF0B8 bg, 3px plum border, rotate(-2deg))
- [ ] Subhead: "Real bakery items, priced and counted by the bakery. Still warm. Still good. Pickup first, delivery where it works locally." (Nunito 20px, #2A2238)
- [ ] CTA buttons: "See tonight’s trays" (#FF6B8B button) and "How it works" (#fff alt button)
- [ ] Bakery illustration SVG on right (oven, fresh buns, open sign)
- [ ] NightBite Clock card: white/tinted card, 2.5px plum border, 32px radius, 0 7px 0 #2A2238 shadow, live clock status, IST label, preview toggle button

## Marquee Strip
- [ ] Dark background #2A2238 with scrolling marquee text in #FFF0B8 (Fredoka font, repeating "Visible items ✦ Short local handoff...")

## Trays (Tonight's Trays)
- [ ] Background #FFF0B8, section header "01 · FRESH FROM THE COUNTER" and "Tonight’s trays"
- [ ] Category filter chips (All, Bakery, Dessert, Savoury) with active strawberry background #FF6B8B
- [ ] Handoff toggle buttons: Pickup / Delivery
- [ ] 6 product cards with distinct pastel tint backgrounds (#FFD9C7, #FFF0B8, #CDF1E2, #E3D9FF, #FFD2E1, #D3E9FF), 2.5px plum border, 32px radius, 0 7px 0 shadow, hover tilt rotation
- [ ] "Sample" and stock left tags, SVG food illustration per item, prices in Fredoka font, interactive Reserve button with "Reserved ✓" feedback or "Sold out" state

## Merchant Flow
- [ ] Section header "02 · FOR BAKERIES" and "List what’s left. One minute."
- [ ] 3 step chips ("1 · List the real item", "2 · Set the handoff", "3 · Confirm and close")
- [ ] Progress bar with strawberry fill and plum border
- [ ] Lilac panel (#E3D9FF) with step instructions that update on chip click

## Product Principles ("Built to protect the daytime")
- [ ] Background #CDF1E2, section title
- [ ] 3 panels (For customers, For bakeries, The rules) with white/pastel backgrounds, 2.5px plum border, 32px radius

## The First Test
- [ ] Background #FFD9C7, section title
- [ ] Two panels: Pilot tracker metrics ("0 / 15 Bakeries", "0 Orders", "— Repeat use") and Loop explanation with 20% share planning assumption note

## Join / Waitlist Form
- [ ] Section #join with lilac panel (#E3D9FF), 2.5px plum border, 32px radius, 0 7px 0 shadow
- [ ] Role toggle buttons ("I run a bakery" / "I’m hungry at 10 PM")
- [ ] Form inputs (Name, Bakery name, WhatsApp/Email, Area) with 2.5px plum border, 16px radius
- [ ] Success state message ("You’re on the list...") with pop animation

## Footer
- [ ] Dark background #2A2238 with #FFF0B8 text
- [ ] NightBite branding, connector marketplace disclaimer, Ghaziabad pilot area mention

## Mobile 390px & Accessibility
- [ ] Fully responsive at 390px width without horizontal overflow
- [ ] AA color contrast (plum #2A2238 or white text, pastel backgrounds only)
- [ ] Reduced-motion support (`prefers-reduced-motion: reduce`)
