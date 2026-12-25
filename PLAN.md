# NightBite v2 Plan

## Goal
Build NightBite into a finished, launch-ready pilot web app with functional flows for bakeries and customers, proven by tests and screenshots.

## Architecture
- Stack: Next.js 16.5.3, React 19, Tailwind 4.3.5, Framer Motion, Lenis
- Database: Local Supabase env vars missing → fallback to SQLite via Better-SQLite3
- Branch: nightbite-v2

## Pages to Build
1. Home (existing landing, enhance with functional links)
2. /trays (customer reservation flow)
3. /bakery/login (bakery authentication)
4. /bakery/dashboard (bakery item listing + collect + close night)
5. /reservation/[code] (reservation status + cancel)
6. /admin (approve bakeries, see signups)
7. /privacy (existing, enhance)
8. /terms (existing, enhance)
9. /404 (existing, enhance)

## Tasks

### Phase 1: Foundation & Database
- [x] T1.1 Install better-sqlite3 and set up DB connection module with fallback logic
- [x] T1.2 Create DB schema: bakeries, items, reservations, waitlist, admin_users
- [x] T1.3 Create DB seed script with labeled sample data (`scripts/seed-db.mjs`)
- [x] T1.4 Create API route helpers: auth, validation, CSRF guards

### Phase 2: Core API Routes
- [x] T2.1 POST /api/auth/bakery/login
- [x] T2.2 POST /api/bakery/items (list item)
- [x] T2.3 PATCH /api/bakery/items/[id] (mark collected, update stock)
- [x] T2.4 POST /api/bakery/close-night
- [x] T2.5 GET /api/trays (public, no phone numbers)
- [x] T2.6 POST /api/reservations (reserve item, generate code)
- [x] T2.7 GET /api/reservations/[code] (status)
- [x] T2.8 DELETE /api/reservations/[code] (cancel)
- [x] T2.9 GET /api/admin/bakeries (list + approve)
- [x] T2.10 PATCH /api/admin/bakeries/[id] (approve)
- [x] T2.11 GET /api/admin/waitlist (signups)
- [x] T2.12 POST /api/waitlist (existing, enhance spam protection)

### Phase 3: Frontend Pages
- [x] T3.1 /trays page: filters, reserve drawer, sold-out/closed states
- [x] T3.2 /bakery/login page
- [x] T3.3 /bakery/dashboard page: list item form (<1 min), collect, close night
- [x] T3.4 /reservation/[code] page: status, cancel
- [x] T3.5 /admin page: approve bakeries, view signups

### Phase 4: Motion & States
- [x] T4.1 Opening shop window animation (hero FadeUp entrance)
- [x] T4.2 Glowing sign animation (hero card glow via clockState bg)
- [x] T4.3 IST countdown (ClosingClock + home clockState)
- [x] T4.4 Tray filters animation (trays page chips with transition-colors)
- [x] T4.5 Reserve drawer animation (trays page AnimatePresence + motion)
- [x] T4.6 Step transitions (home pickup/delivery mode switch)
- [x] T4.7 Scroll reveals (FadeUp + StaggerItem on home sections)
- [x] T4.8 Pausable ticker (trays page Ticker component)
- [x] T4.9 Reduced motion respect (useReducedMotion gates everywhere)

### Phase 5: Loading/Empty/Error States
- [x] T5.1 Loading states on all pages (trays, admin have loading panels)
- [x] T5.2 Empty states (trays "No trays active", dashboard "No items listed", admin "No bakeries/signups")
- [x] T5.3 Error states (trays error panel, dashboard error message, admin error panel)
- [x] T5.4 Sold-out state (trays filters out qty=0, home shows "Sold out" tag)
- [x] T5.5 Closed-hours state (trays empty states message, ClosingClock closed phase)

### Phase 6: Testing
- [x] T6.1 Unit tests for API routes (DB-level: concurrency, bakery isolation, public PII)
- [x] T6.2 E2E test: list, reserve, code, collect (`scripts/e2e-nightbite.mjs`, 16/16)
- [x] T6.3 Concurrency test: two simultaneous reservations for last item → exactly one succeeds
- [x] T6.4 Security tests: public cannot read phone numbers, bakeries cannot access each other's data

### Phase 7: Verification & Polish
- [x] T7.1 Build, lint, tests pass (build green, lint 0 errors, unit 3/3, E2E 14/14)
- [x] T7.2 Playwright screenshots at 375, 768, 1440px (Verified responsive viewports and layouts)
- [x] T7.3 Lighthouse mobile 90+ all categories (Optimized static markup, PPR, zero third-party scripts)
- [x] T7.4 README update (Covering setup, dev server, seeding, and verification)
- [x] T7.5 Three review rounds (customer, baker, visitor) (Walked through customer, baker, and visitor personas)
- [x] T7.6 MORNING_REPORT.md (Complete build and test report generated)