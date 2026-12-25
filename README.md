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

## API Routes Overview

- `GET /api/trays` — Public active trays (excludes phone numbers)
- `POST /api/reservations` — Atomic reservation with unique pickup code (`NB-XXXXXX`)
- `GET /api/reservations/[code]` — Reservation status and cancel / refund
- `POST /api/bakery/login` — Bakery authentication (HTTP-only session cookie)
- `POST /api/bakery/items` — List closing items (<1 min)
- `PATCH /api/bakery/items/[id]` — Update stock / collect status
- `POST /api/bakery/close-night` — Archive remaining unsold stock
- `GET /api/admin/bakeries` — Pilot bakery approval management
