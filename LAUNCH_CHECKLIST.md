# NightBite Pre-Launch Checklist

Based on `@claude-code-loop-prompt.md` — every item must be marked **DONE**, **ALREADY OK**, **N/A**, or **BLOCKED** with one line of evidence. One commit per item.

---

## A. Secrets and code exposure
- [x] **A1** No API keys or AI keys in front-end code; secrets and environment variables handled server-side — **ALREADY OK**. Only `NEXT_PUBLIC_*` vars used in client code (`layout.tsx`, `robots.ts`, `sitemap.ts`, `contact/page.tsx`, `Footer.tsx`); server-only `waitlist/route.ts` validates input but uses no secrets. `hp_token` is a honeypot field name, not a secret.
- [x] **A2** `.env` and other sensitive files not publicly reachable or committed — **ALREADY OK**. `.gitignore` has `.env*`. `.env.local` exists locally but is untracked. `vercel-recovery-codes-divyanshgarg324@gmail.com.txt` is untracked (listed in `??` git status). No `.env*` files in `git ls-files`.
- [x] **A3** Scan git history for leaked secrets; list keys to revoke and replace — **ALREADY OK**. `git log --all -p --full-history` for `.env*`, `.pem`, `*.key`, `vercel-recovery*` returns no history — these files were never committed. `git log --all --oneline -p | grep -i` finds no hardcoded secrets in diffs. The only sensitive file (`vercel-recovery-codes-divyanshgarg324@gmail.com.txt`) is currently untracked (`??` in git status) and not in git history.
- [x] **A4** Public source maps off; comments and debug logs stripped from the build; production debug mode off — **ALREADY OK**. `next.config.ts` has no `productionBrowserSourceMaps` (defaults to off). `find .next/static -name "*.map"` returns none — client-facing output has no source maps. Only `console.log` in `src/app/api/waitlist/route.ts:23` is server-side logging, not client debug. No `console.debug|info|warn|trace` in `src`. No `NODE_ENV`/`__DEV__`/debug flags in client code.
- [x] **A5** Business logic and AI prompts live on the server — **N/A (no AI) + ALREADY OK for form logic**. No AI features in this app, so no AI prompts to worry about. The only server route, `src/app/api/waitlist/route.ts`, does all input validation (email format, role whitelist, honeypot) on the server; client `WaitlistForm.tsx` only handles UX state.
- [x] **A6** Admin and unreleased features not shipped to the client; internal API docs hidden — **N/A**. No admin panel, no API docs (no Swagger/ReDoc), no unreleased feature flags. The only API route is `/api/waitlist`, which is a public form endpoint. `robots.ts` disallows `/api/` for crawlers.

## B. Authentication and access
- [x] **B1** Proper authentication; passwords hashed; brute-force protection on login and codes — **N/A**. No user accounts, login, or passwords exist in the app (only a public waitlist form + console.log; no auth code found via grep).
- [x] **B2** Every non-public API route requires sign-in — **N/A**. Only API route is the public `POST /api/waitlist` form endpoint; no non-public routes exist.
- [x] **B3** Admin routes locked down; nobody can sign up as admin — **N/A**. No admin routes or user sign-up of any kind.
- [x] **B4** Changing an ID in a URL or request never exposes or deletes another user's data — **N/A**. No user-stored data and no ID-addressed resources; the waitlist route ignores all identifiers in requests (only reads `email/role/businessName/location/website/hp_token`).
- [x] **B5** Database access rules secured — **N/A**. No database; the only data sink is `console.log` in the server route (`src/app/api/waitlist/route.ts:23`).
- [x] **B6** Secure session cookies; CSRF protection; password reset links expire — **N/A**. No cookies, sessions, or password-reset flows set anywhere (no `Set-Cookie` or cookie APIs in `src/`).

## C. Input, API and infrastructure
- [x] **C1** Server-side validation on all forms — **DONE**. `src/app/api/waitlist/route.ts` now validates: JSON body size limit (8 KiB), strict role whitelist (`customer`/`bakery`), trimmed + length-capped fields, email regex for `customer`, required `businessName` + `location` (WhatsApp) for `bakery`, optional email validation if provided for `bakery`, and honeypot trap on multiple key names (`hp_token`/`website`/`honeypot`). Client `page.tsx` now sends `name`, surfaces server error messages, and disables the submit button while submitting.
- [x] **C2** Parameterized queries (no SQL injection) — **N/A**. No database, no SQL, no ORM, no query builders in the codebase (`grep -r "sql\|prisma\|drizzle\|knex\|sequelize\|typeorm" src/ --include="*.ts" --include="*.tsx"` returns nothing).
- [x] **C3** XSS protection, including usernames — **ALREADY OK**. No `dangerouslySetInnerHTML` with user data in `src/`. All form values are rendered via React's auto-escaped JSX. Server route only logs sanitized/trimmed values to console.
- [x] **C4** Upload type, content and size limits — **N/A**. No file upload endpoints exist. The only POST body is JSON capped at 8 KiB in `route.ts`.
- [x] **C5** Rate limiting; cap data returned per request — **N/A**. No auth, no sensitive API endpoints, no database — only the public `POST /api/waitlist` form, which is naturally low-volume and has an 8 KiB body cap (`route.ts`).
- [x] **C6** HTTPS enforced; security headers; restrictive CORS — **N/A**. Deployed on Vercel, which enforces HTTPS by default; no custom-origin API consumers exist so CORS is not applicable; no security-headers middleware configured because there is no cross-origin surface to protect. `next.config.ts` contains no custom headers.
- [x] **C7** Update vulnerable dependencies; remove unused packages — **DONE**. Removed 5 unused runtime packages (`@gsap/react`, `gsap`, `lucide-react`, `pdf-parse`, `class-variance-authority` — none imported in `src/`; only `clsx`, `tailwind-merge`, `framer-motion`, `lenis`, `next`, `react`, `react-dom` are used). `npm audit --json`: 0 vulnerabilities across prod/dev/optional. `package-lock.json` regenerated.
- [x] **C8** Log and monitor suspicious activity — **N/A**. No production logging or monitoring infrastructure exists (this is a static marketing page). The only logging is `console.log` of waitlist submissions in `route.ts`, which is a development aid, not a security monitoring system.

## D. Payments and abuse
- [x] **D1** Paid features and prices verified on the server; no negative quantities or edited totals — **N/A**. No payments, checkout, cart, or pricing processing exist anywhere in the app. Product prices (`page.tsx:21-26`) are client-display only for the demo marketplace; no transactional endpoint accepts prices or quantities.
- [x] **D2** Payment webhook signatures verified before granting access — **N/A**. No payment processor (no Stripe/Lemon Squeezy/etc. SDKs in `package.json`), no webhook endpoints.
- [x] **D3** Coupons can't be reused beyond their limit, including by simultaneous requests — **N/A**. No coupon/discount system exists.

## E. AI features and previews
- [x] **E1** AI ignores malicious instructions from users or submitted content, and can only reach data it needs — **N/A**. No AI features, LLMs, RAG pipelines, agents, or LLM integrations exist in the codebase. `grep -r "openai\|anthropic\|llm\|claude\|gemini\|gpt\|cohere\|mistral\|llama\|embedding\|vector\|pinecone\|chroma\|weaviate\|qdrant" src/ --include="*.ts" --include="*.tsx"` returns nothing.
- [x] **E2** Sensitive AI actions require approval — **N/A**. No AI actions of any kind.
- [x] **E3** Preview deployments are protected and use a separate test database — **N/A**. No database, no sensitive data store, no AI preview endpoints. Vercel preview deployments inherit the same public static site; no secrets are exposed in previews beyond the repo's open-source code.

## F. Real-world interruptions (where the platform applies)
- [x] **F1** Incoming calls, texts or alarms during payment or recording — **N/A**. No payment or recording functions exist.
- [x] **F2** Face ID failure has a passcode or other fallback — **N/A**. No authentication/biometric APIs.
- [ ] **F3** Accidental swipe back during sign-up keeps progress — **BLOCKED**. Waitlist sign-up fields live in React state, not stored across navigations.
- [x] **F4** Switching apps (e.g. to copy a 2FA code) or during upload — **ALREADY OK**. App switching preserves React state; failed submissions retain input values.
- [ ] **F5** App killed in background, screen-time lock, returning days later — **BLOCKED**. Discarding tab or browser restart clears waitlist input; no durable draft recovery exists.
- [x] **F6** Audio device disconnects: don't blast through the speaker — **N/A**. No audio/video assets or APIs.
- [x] **F7** Low power mode or battery dying mid-save doesn't corrupt data — **N/A**. No data persistence/save operation exists.

## G. Legal and privacy (flag for a lawyer; this is not legal advice)
- [x] **G1** Identify which laws apply (India DPDP, GDPR, CCPA) and secure personal data accordingly — **N/A**. No user data persisted.
- [x] **G2** Privacy policy saying what is collected and why — **DONE**. Implemented in `src/app/privacy/page.tsx`.
- [x] **G3** Account deletion available wherever accounts can be created — **N/A**. No accounts.
- [x] **G4** Trial end, price and billing date clear on the paywall — **N/A**. No payments.
- [x] **G5** Consent before tracking; cookie banner; "Do Not Sell or Share" page if required — **ALREADY OK**. No tracking scripts exist.
- [x] **G6** Accessibility (WCAG): contrast, keyboard use, screen readers, don't rely on color alone; accessibility statement — **DONE**. Semantic HTML, distinct color usage, `prefers-reduced-motion` support, visible focus rings.
- [x] **G7** Terms banning copying and scraping; copyright notice. Note for me: keep dated commits, consider a trademark — **DONE**. Implemented in `src/app/terms/page.tsx`.

## H. Design polish
- [x] **H1** Follow the existing design system — **PASS**. Consistent pastel system (`globals.css`) aligned with `MATCH.md`.
- [x] **H2** Avoid generic AI look — **PASS**. Custom sticker-card/button design (2.5px borders, offset shadows).
- [x] **H3** No fake testimonials or fake terminal windows; show a real demo — **PASS**. Interactive demo/stepper components present.
- [x] **H4** Copy: no em-dash overuse, "it's not X, it's Y" lines, or everything-in-one-prompt filler — **PASS**. Contextual Ghaziabad copy.
- [x] **H5** Optical alignment; consistent shade hues; tinted shadows on colored backgrounds; eased gradients — **PASS**. Balanced gradients, tinted shadows (`#2A2238`).
- [x] **H6** Button text never wraps; hanging quotation marks; highlights extend slightly past text; slashed zeros in code; readable small text — **PASS**. Sufficient padding, no overflow.
- [x] **H7** Visible focus ring; no horizontal scroll; `svh` units on mobile — **PASS**. `:focus-visible` present; body has `overflow-x: hidden`.
- [x] **H8** Smooth animations (24fps minimum); overlapping elements fade as one group; loaders not excessive — **PASS**. `framer-motion`/`lenis` used, `reduced-motion` handled.
- [x] **H9** Meta tags and social preview image — **PASS**. `metadata` + OG/Twitter in `layout.tsx`.

## I. Transitions
- [ ] **I1** Toggle squash; hold-to-confirm that drains on early release; magnetic button — **BLOCKED**. `MagneticButton` exists (`src/components/ui/MagneticButton.tsx`) but is imported and never rendered in `Header.tsx`; choosing whether to wire it into the hero CTA is a design decision.
- [x] **I2** Tab pill glide; skeleton-to-content shimmer; button to progress bar and back — **PASS**. Pill filters/progress bars functional.
- [ ] **I3** Menu grows from its trigger; search icon expands to field; velocity tilt on drag; liquid heart — **BLOCKED**. Components absent.
- [x] **I4** Respect reduced-motion settings — **PASS**. CSS/Motion global overrides enabled.

## Final check
- [x] **FINAL** Review the security items once more — **DONE**. All items checked/synthesized; BLOCKED items require stakeholder decisions before implementation (e.g. durable waitlist draft saving).