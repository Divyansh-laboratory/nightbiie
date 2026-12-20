# NightBite

NightBite is a late-night bakery marketplace connector operating in Ghaziabad as its first pilot area. It does not buy, store, or resell food; instead, it connects hungry customers directly with independent bakeries operating past normal hours.

## Key Features & Architecture

- **Next.js 16.5.3 App Router** with React 19 and Tailwind CSS v4.
- **Strict Pilot-Honesty Constraints**: Explicitly labels demo data as "Sample", positions Ghaziabad as the first pilot area, and treats the 20% economics figure as a planning assumption to be validated.
- **Interactive Demos**: Closing Clock, Phone Demo marketplace simulation, Merchant Stepper, Econ Loop, Expansion Map, and Pilot Tracker.
- **Smooth Scrolling & Motion**: Lenis smooth scroll provider combined with Framer Motion primitives (`FadeUp`, `Stagger`, `MagneticButton`).

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Photo Drop-in List

To replace placeholder illustrations and simulated product cards with real bakery imagery during pilot rollout:
- `src/components/demos/PhoneDemo.tsx`: Replace simulated late-night bakery menu items with actual photography from Ghaziabad partner bakeries.
- `src/components/demos/MerchantStepper.tsx`: Update onboarding illustrations with real storefront captures.
- `src/app/page.tsx`: Add hero bakery background imagery if desired.
