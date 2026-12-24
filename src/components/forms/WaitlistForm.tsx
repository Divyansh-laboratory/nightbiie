'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import posthog from 'posthog-js'
import { Button } from '@/components/ui/Button'

export function WaitlistForm() {
  // Called by src/app/page.tsx to render the dual-path waitlist form.
  // No existing WaitlistForm component serves this purpose.
  // Reads local form state and submits to /api/waitlist.
  // User instruction: Build the NightBite late-night bakery marketplace marketing website in Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, GSAP ScrollTrigger, and Lenis, following strict pilot-honesty constraints.
  const [role, setRole] = useState<'customer' | 'bakery'>('customer')
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [bakeryName, setBakeryName] = useState('')
  const [city, setCity] = useState('Ghaziabad')
  const [honeypot, setHoneypot] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const selectRole = (nextRole: 'customer' | 'bakery') => {
    if (nextRole === role) return
    setRole(nextRole)
    posthog.capture('waitlist_role_selected', { role: nextRole })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setStatus('loading')
    setErrorMessage('')

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          // Lets the server attribute waitlist_joined to this browser's PostHog id.
          ...(posthog.__loaded ? { 'X-POSTHOG-DISTINCT-ID': posthog.get_distinct_id() } : {}),
        },
        body: JSON.stringify({
          role,
          email,
          name,
          phone,
          bakeryName: role === 'bakery' ? bakeryName : undefined,
          city,
          honeypot,
        }),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Something went wrong.')
      }

      setStatus('success')
    } catch (err) {
      posthog.capture('waitlist_submission_failed', {
        role,
        reason: err instanceof Error ? err.message : 'request_failed',
      })
      setStatus('error')
      setErrorMessage(
        err instanceof Error ? err.message : 'Failed to submit. Please try again.'
      )
    }
  }

  return (
    <div className="w-full max-w-xl mx-auto rounded-2xl border-2 border-ink bg-night-soft/80 backdrop-blur-md p-6 sm:p-10 shadow-2xl relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-mint/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex rounded-lg bg-night border border-hairline p-1 mb-8">
        <button
          type="button"
          onClick={() => selectRole('customer')}
          className={`flex-1 py-2.5 text-sm font-medium rounded-md transition-colors ${
            role === 'customer'
              ? 'bg-mint text-night font-semibold shadow-sm'
              : 'text-ink-soft hover:text-ink'
          }`}
        >
          I&apos;m hungry at 10 PM
        </button>
        <button
          type="button"
          onClick={() => selectRole('bakery')}
          className={`flex-1 py-2.5 text-sm font-medium rounded-md transition-colors ${
            role === 'bakery'
              ? 'bg-mint text-night font-semibold shadow-sm'
              : 'text-ink-soft hover:text-ink'
          }`}
        >
          I run a bakery
        </button>
      </div>

      <AnimatePresence mode="wait">
        {status === 'success' ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-12 space-y-4"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-mint/20 text-mint mb-2">
              ✓
            </div>
            <h3 className="font-display text-2xl font-medium text-ink">You&apos;re on the pilot list</h3>
            <p className="text-sm text-ink-soft max-w-md mx-auto">
              We&apos;re launching our first pilot area in Ghaziabad. We&apos;ll notify you the moment late-night bakery drops open.
            </p>
            <button
              type="button"
              onClick={() => {
                setStatus('idle')
                setEmail('')
                setName('')
                setPhone('')
                setBakeryName('')
              }}
              className="mt-6 text-xs text-mint hover:underline font-mono"
            >
              Submit another response
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            {/* Honeypot field for spam */}
            <input
              type="text"
              name="website"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />

            <div>
              <label className="block text-xs font-mono uppercase text-ink-soft mb-1.5">
                Email Address <span className="text-amber">*</span>
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={role === 'customer' ? 'you@example.com' : 'bakery@example.com'}
                className="w-full rounded-lg border border-hairline bg-night px-4 py-3 text-sm text-ink placeholder:text-inkMuted focus:border-mint focus:outline-none transition-colors"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono uppercase text-ink-soft mb-1.5">Your Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Aarav Sharma"
                  className="w-full rounded-lg border border-hairline bg-night px-4 py-3 text-sm text-ink placeholder:text-inkMuted focus:border-mint focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-mono uppercase text-ink-soft mb-1.5">Phone (Optional)</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full rounded-lg border border-hairline bg-night px-4 py-3 text-sm text-ink placeholder:text-inkMuted focus:border-mint focus:outline-none transition-colors"
                />
              </div>
            </div>

            {role === 'bakery' && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs font-mono uppercase text-ink-soft mb-1.5">
                    Bakery Name <span className="text-amber">*</span>
                  </label>
                  <input
                    type="text"
                    required={role === 'bakery'}
                    value={bakeryName}
                    onChange={(e) => setBakeryName(e.target.value)}
                    placeholder="Midnight Crust Bakery"
                    className="w-full rounded-lg border border-hairline bg-night px-4 py-3 text-sm text-ink placeholder:text-inkMuted focus:border-mint focus:outline-none transition-colors"
                  />
                </div>
              </motion.div>
            )}

            <div>
              <label className="block text-xs font-mono uppercase text-ink-soft mb-1.5">City / Area</label>
              <input
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Ghaziabad"
                className="w-full rounded-lg border border-hairline bg-night px-4 py-3 text-sm text-ink placeholder:text-inkMuted focus:border-mint focus:outline-none transition-colors"
              />
            </div>

            {status === 'error' && (
              <p className="text-xs text-amber font-mono">{errorMessage}</p>
            )}

            <div className="pt-2">
              <Button
                type="submit"
                variant="ink"
                disabled={status === 'loading'}
                className="w-full justify-center py-4"
              >
                {status === 'loading'
                  ? 'Joining...'
                  : role === 'customer'
                  ? 'Join Pilot Waitlist'
                  : 'Apply as Bakery Partner'}
              </Button>
            </div>

            <p className="text-[11px] text-inkMuted text-center pt-1">
              {role === 'customer'
                ? 'Free access. No spam. First drop alerts for Ghaziabad.'
                : 'Zero commission during pilot. Independent bakery partnership.'}
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
