export const metadata = {
  title: 'Terms of Service | NightBite',
  description: 'Terms of service for the NightBite late-night bakery marketplace pilot.',
}

export default function TermsPage() {
  // Called by Next.js App Router routing for /terms.
  // No existing terms page serves this purpose.
  // User instruction: Build the NightBite late-night bakery marketplace marketing website in Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, GSAP ScrollTrigger, and Lenis, following strict pilot-honesty constraints.
  return (
    <main className="min-h-screen bg-night text-ink pt-32 pb-20 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-8">
        <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-tight">Terms of Service</h1>
        <p className="text-sm text-ink-soft">Last updated: December 20, 2026</p>

        <section className="space-y-4 text-sm text-ink-soft leading-relaxed">
          <h2 className="text-lg font-medium text-ink">1. Pilot Program Notice</h2>
          <p>
            NightBite is currently operating as a pilot marketplace concept in Ghaziabad, Uttar Pradesh. By joining our waitlist or participating in the pilot, you acknowledge that features, availability, and economics (including our 20% planning assumption) are subject to validation and change during the pilot phase.
          </p>

          <h2 className="text-lg font-medium text-ink">2. Marketplace Connector Role</h2>
          <p>
            NightBite acts solely as a software connector linking customers with independent late-night bakeries. NightBite does not store, prepare, or handle food products. All orders are fulfilled directly by participating partner bakeries.
          </p>

          <h2 className="text-lg font-medium text-ink">3. Pricing and Fulfillment</h2>
          <p>
            Bakeries set their own menu prices. Pickup and local delivery terms are established by individual participating bakeries.
          </p>

          <h2 className="text-lg font-medium text-ink">4. Contact</h2>
          <p>
            For inquiries regarding these Terms, please reach out through the waitlist form on the homepage.
          </p>
        </section>
      </div>
    </main>
  )
}
