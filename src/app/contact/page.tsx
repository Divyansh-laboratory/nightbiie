export const metadata = {
  title: 'Contact Us | NightBite',
  description: 'Get in touch with the NightBite pilot team in Ghaziabad.',
}

export default function ContactPage() {
  // Called by Next.js App Router routing for /contact.
  // No existing contact page serves this purpose.
  // User instruction: Build the NightBite late-night bakery marketplace marketing website in Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, GSAP ScrollTrigger, and Lenis, following strict pilot-honesty constraints.
  return (
    <main className="min-h-screen bg-night text-ink pt-32 pb-20 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-8">
        <h1 className="font-display text-3xl sm:text-4xl font-medium tracking-tight">Contact Us</h1>
        <p className="text-sm text-ink-soft">
          Have questions about the NightBite pilot in Ghaziabad or want to partner as a late-night bakery? We&rsquo;d love to hear from you.
        </p>

        <div className="rounded-xl border border-hairline bg-night-soft p-6 sm:p-8 space-y-4">
          <h2 className="text-lg font-medium text-ink">Pilot Operations Office</h2>
          <p className="text-sm text-ink-soft leading-relaxed">
            Ghaziabad, Uttar Pradesh, India<br />
            Email: <a href="mailto:pilot@nightbite.app" className="text-mint hover:underline">pilot@nightbite.app</a>
          </p>
          <p className="text-sm text-ink-soft leading-relaxed">
            Response time: Usually within 24 hours during pilot preparation phases.
          </p>
        </div>
      </div>
    </main>
  )
}
