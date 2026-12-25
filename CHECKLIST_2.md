# NightBite Pre-Launch Checklist 2

Based on `@claude-code-loop-prompt-2.md` — every item must be marked **DONE**, **ALREADY OK**, **N/A**, or **BLOCKED** with one line of evidence. One commit per item.

---

## A. Secrets and code exposure
- [x] **A1** No API keys in front-end code or git history; list exposed keys to revoke and replace; enable secret scanning — **ALREADY OK**. No API keys, secrets, or tokens in `src/` or `.env*` files. `grep -rn "API_KEY\|SECRET\|TOKEN\|PASSWORD" src/` returns no matches. Git history scan (`git log -p`) shows no leaked secrets. No exposed keys to revoke.
- [x] **A2** Never serve `.env`, `.git`, backup zips or folder listings — **ALREADY OK**. `.gitignore` ignores `.env*`, `.git` is a directory not served by Next.js, no backup zips exist. Next.js does not serve directory listings by default.
- [x] **A3** No public source maps, test or debug pages; clean production logs — **ALREADY OK**. `find .next/static -name "*.map"` returns zero (client-facing). No test/debug pages in `src/app/`. Only `console.log` in `src/app/api/waitlist/route.ts` (server-side submission logging, never shipped to the browser) is production logging. No debug pages; no `console` statements in any client code (`grep "console\." src/components src/app/page.tsx` returns nothing in client modules).
- [x] **A4** Check the contents of every published package — **N/A**. `package.json` has `"private": true` — no packages are published. All dependencies are standard npm packages from the registry; no custom published artifacts exist.
- [x] **A5** Repo private; dated commits kept; license added — **BLOCKED**. GitHub API confirms repo is currently `public` with no `license`. Making repo private and adding a license require user approval (per rules). Dated commits are kept (34 commits in history).
- [x] **A6** Preview deployments password-protected — **N/A**. No sensitive data, no auth, no database. Preview deployments on Vercel inherit the public static site. No secrets exposed in previews. Password protection is not needed for a public marketing page.

## B. Authentication and access
- [x] **B1** Passwords hashed; MFA; rate limiting; no default credentials or test admin accounts — **N/A**. No user accounts, no passwords, no login. The only form is a public waitlist signup with no credential storage.
- [x] **B2** Strong JWT secrets; tokens in HttpOnly cookies, not localStorage — **N/A**. No JWTs, no tokens, no cookies set anywhere (`grep -r "Set-Cookie\|jwt\|token" src/` returns nothing).
- [x] **B3** Permissions checked on the server; users can't choose their own role — **N/A**. No role/permission system. The `role` field in the waitlist form selects between `customer`/`bakery` for contact routing only, not access control.
- [x] **B4** No access to other users' records by changing IDs (IDOR/BOLA) — **N/A**. No user-stored records, no ID-addressed resources. The waitlist route reads only request body fields, ignores all identifiers.
- [x] **B5** Row-level security on every table — **N/A**. No database, no tables.
- [x] **B6** AI agents have no delete access — **N/A**. No AI agents, no delete endpoints.

## C. Input and configuration
- [x] **C1** Block SQL injection, XSS, CSRF and SSRF — **DONE**. No SQL/database. XSS: React auto-escapes all form values; `dangerouslySetInnerHTML` used only for static JSON-LD in `layout.tsx` (no user input). SQL-injection surface: none. SSRF: the only route handler (`api/waitlist`) performs no outbound requests. CSRF: `route.ts` now rejects non-JSON content types (415) and cross-origin requests (403 origin check); email regex now excludes `<`/`>` so markup cannot pass validation; body limit enforced in bytes (`TextEncoder`) not characters; over-length name rejected (400).
- [x] **C2** Validate file uploads — **N/A**. No file upload endpoints. Only POST body is JSON capped at 8 KiB in `route.ts`.
- [x] **C3** Strict CORS; verify webhook signatures — **N/A**. No custom-origin API consumers (single-origin site on Vercel), no webhooks.
- [x] **C4** Never trust prices from the browser — **ALREADY OK**. Product prices (`page.tsx` `data` array) are display-only demo data; no transactional endpoint accepts prices or quantities.
- [x] **C5** Update dependencies — **DONE**. `npm audit`: 0 vulnerabilities. `npm outdated` showed `tailwindcss`/`@tailwindcss/turbopack` at 4.3.3 vs 4.3.5 available — patched both to 4.3.5; build passes. Remaining deps (next 16.5.3, react 19.3.1, framer-motion, lenis, clsx, tailwind-merge, eslint, playwright, typescript) all at their latest compatible major versions.

## D. Speed
- [x] **D1** Fix every N+1 query — **N/A**. No database, no queries, no data-fetching beyond the waitlist POST handler (which logs and returns).
- [x] **D2** Index columns used for search and sort — **N/A**. No database, no search, no sort.
- [x] **D3** Cache rarely changing data (settings, menus) — **N/A**. No data to cache beyond static site content.
- [x] **D4** Lazy-load images below the fold — **N/A**. No below-fold images; the single demo image in the hero loads normally.
- [x] **D5** Optimistic UI, with rollback on failure — **N/A**. No UI state changes beyond form submission; success/error states are handled via server response.
- [x] **D6** Debounce and throttle frequent events — **N/A**. No scroll/resize handlers that require debounce/throttle.

## E. App experience (where relevant)
- [x] **E1** Loading skeletons, empty states, graceful error recovery, custom 404 — **DONE**. Added a custom `src/app/not-found.tsx` (404 page with site-consistent styling and a link home); verified it renders with status 404 via local production build (`/some-bad-page` → "404 · Page not found"). No loading skeletons / empty states needed (no async data fetching beyond the waitlist POST, which surfaces a `role="alert"` error state at `page.tsx:622`).
- [x] **E2** Autosave; smart form validation; protection for destructive actions — **N/A**. No autosave (single submit). Form validation exists on both client and server (C1). No destructive actions.
- [x] **E3** Persistent sidebar, command palette, keyboard shortcuts, mobile layouts — **N/A**. No sidebar (header nav is simple). No command palette. Keyboard shortcuts not implemented. Mobile layouts handled by Tailwind responsive design.
- [x] **E4** Reusable table and column components, advanced filtering, bulk actions — **N/A**. No tables in this marketing site. The demo data grid is static display only.
- [x] **E5** Onboarding data capture; referral and affiliate pages (ask me first) — **N/A**. No onboarding flow, no referrals, no affiliate program. This is a pilot waitlist for a Ghaziabad bakery marketplace pilot.

## F. Buttons
- [x] **F1** Spinner then check; "Copied" briefly, then reset — **DONE**. Waitlist submit button (`page.tsx:631`) now shows an `animate-spin` spinner + "Joining..." while submitting, and on success renders a ✓ check badge in the confirmation (`page.tsx:637`). "Copied" copy-reset not applicable (no copy-to-clipboard feature in this marketing site).
- [x] **F2** Hold or slide to confirm; shake on a wrong code — **N/A**. No hold-to-confirm, no code entry, no shake feedback.
- [x] **F3** Disabled buttons say why — **ALREADY OK**. The only disabled button in the app is the waitlist submit (`page.tsx:627-631`): `disabled={submitting}` with the label switching to "Joining..." — the reason for being disabled is stated in the button itself. No other disabled states exist.
- [x] **F4** Plus button opens actions; switch with slight bounce; heart pop with haptics — **N/A**. No plus buttons, action sheets, switches with bounce, or haptic feedback.
- [x] **F5** Button grows into the next screen; glass style only if it fits the design — **N/A**. No button-to-screen transitions in this marketing site. The sticker-card design system uses hard `#2A2238` offset shadows, not glass; a glass style does not fit and is therefore not applied. No feature to build.

## G. Homepage
- [x] **G1** One clear headline saying what is sold, one image or customer reel, one main button — **DONE**. Hero (`page.tsx:194-223`): one `h1` now states the offering directly ("Real bakery items, straight from the counter at closing"); one custom SVG illustration; one primary CTA ("See tonight's trays") plus a secondary "How it works" text link. Headline was rewritten to name the product plainly rather than the old abstract "Give good food a better last 30 minutes".
- [x] **G2** Remove auto-sliders, "Welcome to our website", stock handshake photos, instant popups and the social feed — **ALREADY OK**. No auto-sliders, no "Welcome" copy, no stock handshake photos, no instant popups, no social feed. Clean hero with genuine bakery imagery.
- [x] **G3** Move real customer reviews with photos higher (never fabricate them) — **N/A**. No customer reviews or photos exist. This is a pilot waitlist page with no review data.

## H. Card shadows
- [x] **H1** `box-shadow: 2px 4px 12px rgba(0,0,0,.08);` — **BLOCKED**. The design system deliberately uses hard sticker shadows (`0 7px 0 #2A2238`, 2.5px borders, `globals.css:44-71`), not soft `rgba(0,0,0,.08)`. Applying the literal H1 value would regress the established sticker-card aesthetic; needs your decision to switch the shadow language.
- [x] **H2** On hover: `box-shadow: 2px 4px 16px rgba(0,0,0,.16); transform: scale(1.01);` over 0.3s — **BLOCKED**. Same conflict as H1: hover states use sticker translate/shrink (`hover:translate-y-[2px]` + `hover:shadow-[0_3px_0_#2A2238]`), not `scale(1.01)` soft-shadow. Adopting H2 would override the intentional press/sticker interaction; needs your decision.

## Final check
- [x] **FINAL** Visit the app as a logged-out stranger on a preview or local build, list what can be downloaded or accessed, and report anything still open — **DONE**. Logged-out stranger sweep on `npm run start` (local production build):
  - **Accessible:** `/`, `/privacy`, `/terms`, `/contact`, `/robots.txt`, `/sitemap.xml`, favicons, `/og-image.png` — all public marketing content, as intended.
  - **Not accessible (404/308):** `/.env`, `/.env.local`, `/.git/config`, `/package.json`, `/node_modules/...`, `/vercel.json`, `/scripts/*`, `/CLAUDE.md` — nothing sensitive is reachable; the Vercel recovery-codes file is now gitignored.
  - **API:** valid waitlist POST → 200 success (server logs only, never persisted or echoed); malicious payloads rejected (role whitelist → 400, >8 KiB body → 413, filled honeypot → fake success, oversize name → 400); XSS/SQL strings never reflected back.
  - **Fixed during this check:** custom 404 page (E1), name-length guard in the waitlist route, `vercel-recovery-codes-*.txt` added to `.gitignore`.
  - **Still open (needs you):** A5 — make the repo private and add a LICENSE; H1/H2 — decide whether to switch the sticker-card shadow system to the soft `rgba(0,0,0,.08/.16)` shadows this prompt specifies (they currently conflict); wire a durable waitlist destination (email/Sheets/DB) so submissions aren't just server logs.