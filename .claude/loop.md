NightBite redesign: do ONE iteration, then end your turn. The scheduler starts the next one. Never ask me questions; decide and continue.

ENVIRONMENT
- The Bash tool runs bash, not PowerShell. Use relative paths and forward slashes (node screenshot.js, never C:\Users\...). Never taskkill or restart the dev server. It is already running; find its port from the terminal or server.log (try 3000 to 3003). If nothing is running, start it with npm run dev in the background, logging to server.log.
- Work only on the current branch. Never deploy, never push, never touch main.
- Never delete reference/, MATCH.md, loop-log.md or .claude/. Delete only diagnose.js and diagnostic-*.png.

SOURCE OF TRUTH
reference/design.html is the exact source (CSS in <helmet><style>, markup in <x-dc>, logic in <script type="text/x-dc">; {{ x }} = binding, <sc-if> = conditional, <sc-for> = loop). reference/design-1.png to design-5.png are the same design as images, top to bottom. Ignore reference/screenshots.

0. STOP CHECK
Read loop-log.md and MATCH.md. If loop-log.md contains DONE or STOPPED: call CronList, CronDelete this task, and stop.

1. SEE THE SITE (always first)
Run node screenshot.js (full page at 1360px, per-section shots, and a 390px mobile full page). View the PNGs. A screenshot is valid only if it is over 100 KB and shows the styled pastel page. If blank or unstyled, fix that before anything else: read the Next.js error overlay and console, check that globals.css is imported in layout.tsx, that Tailwind version, postcss.config and globals.css match (v3: @tailwind directives + content paths; v4: @import "tailwindcss" + @tailwindcss/postcss), remove leftover old components (old Header/nav), clear .next, and re-shoot. screenshot.js must wait for networkidle plus 1.5s, scroll the full page, disable animations and force reveal wrappers visible.

2. AUDIT
Compare screenshots against design-1 to design-5.png and design.html. Update MATCH.md: mark every item PASS or FAIL from what you actually see and what the code does. Never mark PASS without a screenshot or a test that proves it.

3. FIX
Pick the 5 most visible FAIL items by priority: (1) broken or unstyled page; (2) section order and section background colors; (3) fonts and type scale (Fredoka 700 headings, numbers and logo; Nunito body); (4) hero: tilted "better" sticker, bakery SVG, clock card, two columns at 1360px; (5) cards, chips, buttons: 2.5px plum #2A2238 outline, radii (cards 32px, pills 99px), hard sticker shadows; (6) food SVGs (bun, croissant, loaf, brownie, tart, puff); (7) interactions; (8) mobile layout; (9) spacing and details. An item that fails 4 audits in a row becomes BLOCKED with the reason.

4. BUILD AND COMMIT
Run npm run build. If it fails, undo this iteration (git checkout .), and log "build failed" with the reason. If it passes, commit with a short message.

5. LOG
Append to loop-log.md: iteration number, items fixed, items still FAIL or BLOCKED, PASS count out of total.

6. DEFINITION OF A COMPLETE WEBSITE
When every MATCH.md item is PASS or BLOCKED for 2 audits in a row, work through this final checklist over as many iterations as needed, ticking each item in MATCH.md under "FINAL":
a. Interactions verified with a Playwright script (not by reading code): clock states (before window, open, closed, Preview button; IST label, window 9:30 PM to 11:30 PM IST); category chips filter; Pickup/Delivery toggle changes handoff text (Fruit Loaf and Berry Tart are pickup-only); Reserve decrements stock and shows "Reserved ✓"; stock 0 shows "Sold out"; the 3 flow step chips and the progress bar (step x 33.34%); role-aware waitlist (bakery: name, bakery name, WhatsApp required, area; customer: name, email required, area); validation errors; honeypot; success state; /api/waitlist validates, logs and returns OK with a clear TODO for Google Sheets or Resend.
b. Pages: real plain-language Privacy, Terms and Contact pages in the new style, linked from the single footer; no placeholder text anywhere. Contact email comes from NEXT_PUBLIC_CONTACT_EMAIL; if unset, show "Reach us through the waitlist form" and never invent an address.
c. SEO: title, description, Open Graph and Twitter tags, metadataBase from NEXT_PUBLIC_SITE_URL (fallback VERCEL_URL, then http://localhost:3000), a 1200x630 PNG share image (replace og-image.svg), moon-logo favicon, sitemap, robots, JSON-LD Organization. grep the repo: zero occurrences of nightbite.example.in.
d. Accessibility: AA contrast (text is plum #2A2238 or white only, pastels are backgrounds only), visible focus rings, labelled inputs, aria-hidden on decorative SVGs, keyboard-operable controls, prefers-reduced-motion disables decorative motion (the clock keeps ticking).
e. Responsive: no horizontal scroll at 360, 390, 768, 1360 and 1440px.
f. Quality gates all pass: npm run build, npm run lint, npx tsc --noEmit, and no console errors in a Playwright page load. No unused dependencies or dead code from the old design. Copy lives in one content file.
g. README.md: how to run, environment variables, how to deploy, and a prominent note that the waitlist does NOT store data until connected, plus a list of placeholders left.
When a, b, c, d, e, f and g are all ticked, write DONE at the end of loop-log.md with a summary and the BLOCKED list, call CronList, CronDelete this task, and stop.

7. SAFETY STOPS
If loop-log.md has 150 or more entries, or the last 6 entries all say "build failed", write "STOPPED: needs human" with the reason, delete this scheduled task, and stop.

RULES THAT NEVER CHANGE
- Copy and honesty: keep "Sample" labels, pilot tracker "0 / 15", 0 orders and "—", the 20% share labelled "planning assumption, to be validated in the pilot". No fake discounts, 30-50% claims, stats, testimonials or bakery names.
- Known old bugs to avoid: pale text on pastel, invisible button labels, monospace fonts, a "local" clock instead of IST, two footers, a second old nav, example.in addresses.
- Exactly one nav (floating white pill with logo and one "Join the pilot" button) and exactly one footer.
