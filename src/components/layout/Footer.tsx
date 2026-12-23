"use client"

import { footer } from "@/content"

/**
 * Site footer — semantic <footer> landmark with tagline, placeholder privacy/
 * terms/contact links, contact email placeholder, and "Pilot in progress" note.
 * All copy lives in @/content.ts; these are placeholder pages per the spec.
 */
export function Footer() {
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL
  const showEmail =
    contactEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)
  return (
    <footer
      className="border-t border-hairline bg-night pt-16 pb-12 px-4 sm:px-6"
      role="contentinfo"
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-12">
        {/* Brand block */}
        <div className="flex flex-col gap-2">
          <span className="font-display text-xl font-medium tracking-tight text-ink">
            NightBite
          </span>
          <p className="text-sm text-ink-muted leading-relaxed">
            {footer.tagline}
          </p>
          <p className="text-xs text-inkMuted mt-2">
            {footer.pilotNote}
          </p>
        </div>

        {/* Links + contact */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          <div>
            <h3 className="text-xs uppercase tracking-[0.18em] text-ink-muted mb-4">
              Pages
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="/privacy"
                  className="text-sm text-ink-soft hover:text-ink underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
                >
                  {footer.links.privacy}
                </a>
              </li>
              <li>
                <a
                  href="/terms"
                  className="text-sm text-ink-soft hover:text-ink underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
                >
                  {footer.links.terms}
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  className="text-sm text-ink-soft hover:text-ink underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
                >
                  {footer.links.contact}
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xs uppercase tracking-[0.18em] text-ink-muted mb-4">
              Contact
            </h3>
            <ul className="space-y-2">
              {showEmail ? (
                <li>
                  <a
                    href={`mailto:${contactEmail}`}
                    className="text-sm text-ink-soft hover:text-amber underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
                  >
                    {contactEmail}
                  </a>
                </li>
              ) : (
                <li className="text-sm text-ink-soft">
                  Reach us through the waitlist form on the homepage.
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Placeholder note */}
        <p className="text-[10px] text-inkMuted mt-4 border-t border-hairline pt-4">
          {footer.placeholders}
        </p>
      </div>
    </footer>
  )
}
