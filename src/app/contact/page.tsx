export const metadata = {
  title: 'Contact Us | NightBite',
  description: 'Get in touch with the NightBite pilot team in Ghaziabad.',
}

export default function ContactPage() {
  // Called by Next.js App Router routing for /contact.
  // Contact email comes from NEXT_PUBLIC_CONTACT_EMAIL; if unset, no address is shown.
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL
  const showEmail = contactEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)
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
            Ghaziabad, Uttar Pradesh, India
            {showEmail ? (
              <>
                <br />
                Email: <a href={`mailto:${contactEmail}`} className="text-mint hover:underline">{contactEmail}</a>
              </>
            ) : (
              <>
                <br />
                Reach us through the waitlist form on the homepage.
              </>
            )}
          </p>
          <p className="text-sm text-ink-soft leading-relaxed">
            Response time: Usually within 24 hours during pilot preparation phases.
          </p>
        </div>
      </div>
    </main>
  )
}
