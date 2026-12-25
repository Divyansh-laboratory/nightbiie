export const metadata = {
  title: 'Privacy Policy | NightBite',
  description: 'Privacy policy for the NightBite late-night bakery marketplace pilot.',
}

export default function PrivacyPage() {
  // Called by Next.js App Router routing for /privacy.
  // No existing privacy page serves this purpose.
  // User instruction: Build the NightBite late-night bakery marketplace marketing website in Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, GSAP ScrollTrigger, and Lenis, following strict pilot-honesty constraints.
  return (
    <main className="min-h-screen bg-night text-ink pt-32 pb-20 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-8">
        <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-tight">Privacy Policy</h1>
        <p className="text-sm text-ink-soft">Last updated: December 20, 2026</p>

        <section className="space-y-4 text-sm text-ink-soft leading-relaxed">
          <h2 className="text-lg font-medium text-ink">1. Overview</h2>
          <p>
            NightBite (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you visit our marketing website and register for our pilot program in Ghaziabad.
          </p>

          <h2 className="text-lg font-medium text-ink">2. Information We Collect</h2>
          <p>
            When you join our pilot waitlist, we collect voluntarily provided details such as your name, email address, phone number, bakery name (if applicable), and city. We do not track or store unnecessary personal data.
          </p>

          <h2 className="text-lg font-medium text-ink">3. How We Use Your Information</h2>
          <p>
            We use the information collected solely to communicate pilot updates, coordinate launch access in Ghaziabad, and evaluate bakery onboarding interest. We never sell or share your data with third-party advertisers.
          </p>

          <h2 className="text-lg font-medium text-ink">4. Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please reach out through the waitlist form on the homepage.
          </p>
        </section>
      </div>
    </main>
  )
}
