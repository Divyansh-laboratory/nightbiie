# NightBite v2

NightBite is a late-night bakery marketplace connector operating in Ghaziabad as its pilot area (9:30 PM – 11:30 PM IST order window). It connects hungry customers directly with independent bakeries operating past normal hours. NightBite never buys, stores, or resells food—all orders are pay-at-pickup.

## Architecture & Tech Stack

- **Framework**: Next.js 16.5.3 (App Router, Turbopack, Partial Prerender)
- **UI & Motion**: React 19, Tailwind CSS v4, Framer Motion primitives (`FadeUp`, `Stagger`, `Ticker`)
- **Database**: SQLite via `better-sqlite3` (WAL mode, foreign keys ON) with zero-config fallback when Supabase env vars are absent.
- **Branch**: `nightbite-v2`

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Seed the database with sample pilot data**:
   ```bash
   npm run seed
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Testing & Verification

- **API & Concurrency Unit Tests**:
  ```bash
  npm test
  ```
  *(Tests bakery isolation, PII separation, and atomic concurrency where two simultaneous reservations for the last item result in exactly one success).*

- **End-to-End Test Suite**:
  ```bash
  npm run test:e2e
  ```
  *(Boots local dev server, seeds sample data, exercises bakery login, item creation, reservations, cancellation, and refunding).*

- **Typecheck & Production Build**:
  ```bash
  npx tsc --noEmit
  npm run build
  ```

- **Linting**:
  ```bash
  npm run lint
  ```

nightbite-v2
## API Routes Overview

- `GET /api/trays` — Public active trays (excludes phone numbers)
- `POST /api/reservations` — Atomic reservation with unique pickup code (`NB-XXXXXX`)
- `GET /api/reservations/[code]` — Reservation status and cancel / refund
- `POST /api/bakery/login` — Bakery authentication (HTTP-only session cookie)
- `POST /api/bakery/items` — List closing items (<1 min)
- `PATCH /api/bakery/items/[id]` — Update stock / collect status
- `POST /api/bakery/close-night` — Archive remaining unsold stock
- `GET /api/admin/bakeries` — Pilot bakery approval management

### Environment variables

- `NEXT_PUBLIC_SITE_URL` — canonical site URL for SEO metadata, sitemap, and robots (falls back to `VERCEL_URL`, then `http://localhost:3000`).
- `NEXT_PUBLIC_CONTACT_EMAIL` — contact email shown on the `/contact` page and footer. If unset, the page shows "Reach us through the waitlist form on the homepage." instead of inventing an address.

## Waitlist data note

The waitlist form on the homepage submits to `/api/waitlist`, which currently validates and logs the submission but does **not** persist data until connected to Google Sheets or Resend (see the TODO in `src/app/api/waitlist/route.ts`). No orders or waitlist entries are stored yet — the pilot tracker intentionally stays at "0 / 15", "0 Orders", "— Repeat use" until the pilot is validated.

## Photo Drop-in List

To replace placeholder illustrations and simulated product cards with real bakery imagery during pilot rollout:
- `src/components/demos/PhoneDemo.tsx`: Replace simulated late-night bakery menu items with actual photography from Ghaziabad partner bakeries.
- `src/components/demos/MerchantStepper.tsx`: Update onboarding illustrations with real storefront captures.
- `src/app/page.tsx`: Add hero bakery background imagery if desired.

## Placeholders left

- `src/content.ts` — single source of truth for all site copy.
- Footer contact email falls back to the homepage waitlist form when `NEXT_PUBLIC_CONTACT_EMAIL` is unset.
- `src/app/api/waitlist/route.ts` — waitlist storage TODO pending pilot integration.

