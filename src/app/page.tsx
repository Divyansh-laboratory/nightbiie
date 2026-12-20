"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { motion, useInView, useReducedMotion } from "framer-motion"
import { ClosingClock } from "@/components/demos/ClosingClock"
import {
  brand,
  hero,
  problem,
  marketplace,
  whyBakeries,
  principles,
  merchantFlow,
  economics,
  expansion,
  defensibility,
  firstTest,
  conclusion,
  waitlist,
  footer,
  pilotTracker,
  marqueeItems,
  nav,
} from "@/content"
import { FadeUp, Stagger, StaggerItem } from "@/components/ui/Motion"
import { TextReveal } from "@/components/ui/TextReveal"
import { ProgressRing } from "@/components/ui/ProgressRing"
import { LinkButton, Button } from "@/components/ui/Button"
import { MagneticButton } from "@/components/ui/MagneticButton"

// Demo components
import { PhoneDemo } from "@/components/demos/PhoneDemo"
import { MerchantStepper } from "@/components/demos/MerchantStepper"
import { EconLoop } from "@/components/demos/EconLoop"
import { ExpansionMap } from "@/components/demos/ExpansionMap"
import { PilotTracker } from "@/components/demos/PilotTracker"
import { WaitlistForm } from "@/components/forms/WaitlistForm"

/**
 * Home — NightBite marketing site, 11 sections in order.
 *
 * Layout order (per spec):
 * 1 Hero 2 Problem 3 Marketplace 4 Why bakeries first 5 Product principles
 * 6 Merchant flow 7 Economics + local liquidity 8 Expansion
 * 9 Defensibility 10 The first test 11 Conclusion + waitlist
 *
 * All copy comes from @/content.ts. This component stays dumb about text.
 * Responsive: mobile-first, works 360px → 4K.
 * Reduced motion: marquee, parallax, smooth scroll, and cursors are disabled
 * via globals.css; Framer Motion respects useReducedMotion().
 */
export default function Home() {
  const reduced = useReducedMotion()
  const [scrollPct, setScrollPct] = useState(0)

  // Lights-out: as user scrolls from problem → marketplace, body shifts from
  // dusk-tone to night. We expose a CSS variable and a data attribute so CSS
  // can tint surfaces without JS style thrashing.
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      if (totalHeight <= 0) return
      const current = window.scrollY
      const pct = Math.min(1, Math.max(0, current / (totalHeight * 0.4)))
      setScrollPct(pct)
      document.documentElement.style.setProperty("--scroll-progress", pct.toFixed(3))
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-bg text-ink flex flex-col font-sans selection:bg-mint selection:text-ink relative overflow-x-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-mint/5 rounded-full blur-[140px] pointer-events-none" />

      {/* ====================== 1. HERO ====================== */}
      <section className="relative pt-32 sm:pt-40 pb-20 sm:pb-32 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <FadeUp>
            <span className="inline-block rounded-full bg-night-soft border border-hairline px-4 py-1.5 text-xs font-mono uppercase tracking-[0.2em] text-ink-soft mb-2">
              {hero.eyebrow}
            </span>
          </FadeUp>

          <FadeUp delay={0.1}>
            <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-medium tracking-tight leading-[1.05] text-ink max-w-4xl mx-auto">
              {hero.headline}
            </h1>
          </FadeUp>

          <FadeUp delay={0.2}>
            <p className="text-lg sm:text-xl text-ink max-w-2xl mx-auto leading-relaxed">
              {hero.subhead}
            </p>
          </FadeUp>

          <FadeUp delay={0.3}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <MagneticButton href={hero.primaryCtaHref}>
                {hero.primaryCta}
              </MagneticButton>
              <LinkButton href={hero.secondaryCtaHref} variant="ghost">
                {hero.secondaryCta}
              </LinkButton>
            </div>
            <div className="mt-4 flex items-center justify-center gap-2 text-xs font-mono text-inkMuted">
              <span className="inline-block w-2 h-2 rounded-full bg-mint animate-pulse" />
              <span>{hero.orderWindow}</span>
              <span>·</span>
              <span>{brand.pilotArea} ({brand.pilotLabel})</span>
            </div>
          </FadeUp>

          {/* Closing Clock Widget */}
          <div className="pt-12 sm:pt-16">
            <FadeUp delay={0.4}>
              <ClosingClock />
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Marquee Strip */}
      <div className="border-y-2 border-ink bg-night-soft/60 py-4 overflow-hidden select-none">
        <div className="flex gap-8 whitespace-nowrap animate-marquee">
          {marqueeItems.concat(marqueeItems).map((item, i) => (
            <div key={i} className="flex items-center gap-8 text-xs font-mono uppercase tracking-widest text-inkMuted">
              <span>{item}</span>
              <span className="text-mint">✦</span>
            </div>
          ))}
        </div>
      </div>

      <main className="flex-1">
        {/* ====================== 2. PROBLEM ====================== */}
        <section id="problem" className="py-20 sm:py-28 px-4 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
              <FadeUp>
                <TextReveal lines={[problem.eyebrow]} className="block text-[13px] uppercase tracking-[0.2em] text-amber mb-3" />
                <TextReveal
                  lines={[problem.title]}
                  className="font-display text-3xl sm:text-4xl font-medium tracking-tight leading-[1.1] text-ink mb-6"
                />
              </FadeUp>
              <FadeUp>
                <p className="text-lg sm:text-xl text-ink-soft leading-relaxed">{problem.intro}</p>
              </FadeUp>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {problem.cards.map((card) => (
                <FadeUp key={card.id}>
                  <div className="sticker-card p-6 sm:p-8 h-full flex flex-col justify-between">
                    <div>
                      <div className="text-xs font-mono text-amber uppercase tracking-wider mb-2">{card.title}</div>
                      <p className="text-sm text-ink-soft leading-relaxed">{card.body}</p>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* ====================== 3. MARKETPLACE MOCKUP ====================== */}
        <section id="market" className="py-20 sm:py-28 px-4 sm:px-6 bg-night-soft/20">
          <div className="wavy-divider-top" />
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
              <FadeUp>
                <TextReveal lines={[marketplace.eyebrow]} className="block text-[13px] uppercase tracking-[0.2em] text-amber mb-3" />
                <TextReveal
                  lines={[marketplace.title]}
                  className="font-display text-3xl sm:text-4xl font-medium tracking-tight leading-[1.1] text-ink mb-6"
                />
              </FadeUp>
              <FadeUp>
                <p className="text-lg sm:text-xl text-ink-soft leading-relaxed">{marketplace.intro}</p>
              </FadeUp>
            </div>

            <FadeUp>
              <PhoneDemo />
            </FadeUp>
          </div>
          <div className="wavy-divider" />
        </section>

        {/* ====================== 4. WHY BAKERIES FIRST ====================== */}
        <section id="bakery" className="py-20 sm:py-28 px-4 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
              <FadeUp>
                <TextReveal lines={[whyBakeries.eyebrow]} className="block text-[13px] uppercase tracking-[0.2em] text-amber mb-3" />
                <TextReveal
                  lines={[whyBakeries.title]}
                  className="font-display text-3xl sm:text-4xl font-medium tracking-tight leading-[1.1] text-ink mb-6"
                />
              </FadeUp>
              <FadeUp>
                <p className="text-lg sm:text-xl text-ink-soft leading-relaxed">{whyBakeries.intro}</p>
              </FadeUp>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {whyBakeries.pillars.map((p) => (
                <FadeUp key={p.id}>
                  <div className="sticker-card p-6 sm:p-8 h-full flex flex-col justify-between">
                    <div>
                      <h3 className="text-lg font-medium text-ink mb-2">{p.title}</h3>
                      <p className="text-sm text-ink-soft leading-relaxed">{p.body}</p>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>

            <div className="mt-12 text-center">
              <FadeUp>
                <p className="text-xs font-mono text-inkMuted italic">{whyBakeries.cafésNote}</p>
              </FadeUp>
            </div>
          </div>
        </section>

        {/* ====================== 5. PRODUCT PRINCIPLES ====================== */}
        <section id="principles" className="py-20 sm:py-28 px-4 sm:px-6 bg-night-soft/40">
          <div className="wavy-divider-top" />
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
              <FadeUp>
                <TextReveal lines={[principles.eyebrow]} className="block text-[13px] uppercase tracking-[0.2em] text-amber mb-3" />
                <TextReveal
                  lines={[principles.title]}
                  className="font-display text-3xl sm:text-4xl font-medium tracking-tight leading-[1.1] text-ink mb-6"
                />
              </FadeUp>
              <FadeUp>
                <p className="text-lg sm:text-xl text-ink-soft leading-relaxed">{principles.intro}</p>
              </FadeUp>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <FadeUp>
                <div className="sticker-card p-6 sm:p-8 h-full">
                  <h3 className="text-lg font-medium text-ink mb-4 font-display">For Customers</h3>
                  <ul className="space-y-3">
                    {principles.customer.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-ink-soft">
                        <span className="text-ink font-mono mt-0.5">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeUp>

              <FadeUp>
                <div className="sticker-card p-6 sm:p-8 h-full">
                  <h3 className="text-lg font-medium text-ink mb-4 font-display">For Bakeries</h3>
                  <ul className="space-y-3">
                    {principles.bakery.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-ink-soft">
                        <span className="text-ink font-mono mt-0.5">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeUp>
            </div>

            <div className="sticker-card p-6 sm:p-8">
              <h3 className="text-lg font-medium text-ink mb-4 font-display">Strict Guardrails</h3>
              <div className="grid sm:grid-cols-3 gap-6">
                {principles.guardrails.map((g) => (
                  <div key={g.id} className="space-y-1">
                    <div className="text-xs font-mono text-amber uppercase">{g.title}</div>
                    <p className="text-xs text-ink-soft leading-relaxed">{g.text}</p>
                  </div>
                ))}
              </div>
              <p className="text-xs font-mono text-inkMuted mt-6 pt-4 border-t border-hairline">
                {principles.guardrailsNote}
              </p>
            </div>
          </div>
          <div className="wavy-divider" />
        </section>

        {/* ====================== 6. MERCHANT FLOW ====================== */}
        <section id="flow" className="py-20 sm:py-28 px-4 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
              <FadeUp>
                <TextReveal lines={[merchantFlow.eyebrow]} className="block text-[13px] uppercase tracking-[0.2em] text-amber mb-3" />
                <TextReveal
                  lines={[merchantFlow.title]}
                  className="font-display text-3xl sm:text-4xl font-medium tracking-tight leading-[1.1] text-ink mb-6"
                />
              </FadeUp>
              <FadeUp>
                <p className="text-lg sm:text-xl text-ink-soft leading-relaxed">{merchantFlow.intro}</p>
              </FadeUp>
            </div>

            <FadeUp>
              <MerchantStepper />
            </FadeUp>
          </div>
        </section>

        {/* ====================== 7. ECONOMICS & LOCAL LIQUIDITY ====================== */}
        <section id="economics" className="py-20 sm:py-28 px-4 sm:px-6 bg-night-soft/40">
          <div className="wavy-divider-top" />
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
              <FadeUp>
                <TextReveal lines={[economics.eyebrow]} className="block text-[13px] uppercase tracking-[0.2em] text-amber mb-3" />
                <TextReveal
                  lines={[economics.title]}
                  className="font-display text-3xl sm:text-4xl font-medium tracking-tight leading-[1.1] text-ink mb-6"
                />
              </FadeUp>
              <FadeUp>
                <p className="text-lg sm:text-xl text-ink-soft leading-relaxed">{economics.intro}</p>
              </FadeUp>
            </div>

            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <FadeUp>
                <EconLoop />
              </FadeUp>
              <div className="space-y-6">
                <FadeUp>
                  <div className="sticker-card p-6 sm:p-8">
                    <h3 className="text-lg font-medium text-ink mb-2">Sustainable Unit Economics</h3>
                    {economics.loop.steps.map((step, i) => (
                      <div key={i} className="text-xs font-mono text-ink-soft uppercase">{step}</div>
                    ))}
                    <div className="p-3 rounded-2xl border-2 border-ink bg-mint/40 shadow-[0_4px_0_#2A2238]">
                      <p className="text-xs text-amber font-mono">
                        Note on 20% fee: {economics.planningAssumption}
                      </p>
                    </div>
                  </div>
                </FadeUp>
              </div>
            </div>
          </div>
          <div className="wavy-divider" />
        </section>

        {/* ====================== 8. EXPANSION & PILOT GEOGRAPHY ====================== */}
        <section id="expansion" className="py-20 sm:py-28 px-4 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
              <FadeUp>
                <TextReveal lines={[expansion.eyebrow]} className="block text-[13px] uppercase tracking-[0.2em] text-amber mb-3" />
                <TextReveal
                  lines={[expansion.title]}
                  className="font-display text-3xl sm:text-4xl font-medium tracking-tight leading-[1.1] text-ink mb-6"
                />
              </FadeUp>
              <FadeUp>
                <p className="text-lg sm:text-xl text-ink-soft leading-relaxed">{expansion.intro}</p>
              </FadeUp>
            </div>

            <FadeUp>
              <ExpansionMap />
            </FadeUp>
          </div>
        </section>

        {/* ====================== 9. DEFENSIBILITY ====================== */}
        <section id="defensibility" className="py-20 sm:py-28 px-4 sm:px-6 bg-night-soft/40">
          <div className="wavy-divider-top" />
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
              <FadeUp>
                <TextReveal lines={[defensibility.eyebrow]} className="block text-[13px] uppercase tracking-[0.2em] text-amber mb-3" />
                <TextReveal
                  lines={[defensibility.title]}
                  className="font-display text-3xl sm:text-4xl font-medium tracking-tight leading-[1.1] text-ink mb-6"
                />
              </FadeUp>
              <FadeUp>
                <p className="text-lg sm:text-xl text-ink-soft leading-relaxed">{defensibility.intro}</p>
              </FadeUp>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[defensibility.supplyHabit, defensibility.trustHabit, defensibility.localDensity].map(
                (h) => (
                  <FadeUp key={h.title}>
                    <div className="sticker-card p-6 sm:p-8 h-full flex flex-col justify-between">
                      <div>
                        <h3 className="text-lg font-medium text-ink mb-2">{h.title}</h3>
                        <p className="text-sm text-ink-soft leading-relaxed">{h.body}</p>
                      </div>
                    </div>
                  </FadeUp>
                )
              )}
            </div>
          </div>
          <div className="wavy-divider" />
        </section>

        {/* ====================== 10. THE FIRST TEST ====================== */}
        <section id="test" className="py-20 sm:py-28 px-4 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
              <FadeUp>
                <TextReveal lines={[firstTest.eyebrow]} className="block text-[13px] uppercase tracking-[0.2em] text-amber mb-3" />
                <TextReveal
                  lines={[firstTest.title]}
                  className="font-display text-3xl sm:text-4xl font-medium tracking-tight leading-[1.1] text-ink mb-6"
                />
              </FadeUp>
              <FadeUp>
                <p className="text-lg sm:text-xl text-ink-soft leading-relaxed">{firstTest.intro}</p>
              </FadeUp>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-16">
              {firstTest.metrics.map((m) => (
                <FadeUp key={m.id}>
                  <div className="sticker-card p-6 sm:p-8 text-center">
                    <div className="text-3xl font-mono tabular-nums text-ink mb-1">{m.value}</div>
                    <div className="text-sm font-medium text-ink-soft">{m.label}</div>
                    <div className="text-[11px] text-inkMuted mt-1">{m.note}</div>
                  </div>
                </FadeUp>
              ))}
            </div>

            {/* Pilot Tracker 0% Honest Card */}
            <FadeUp>
              <PilotTracker />
            </FadeUp>
          </div>
        </section>

        {/* ====================== 11. CONCLUSION & WAITLIST ====================== */}
        <section id="join" className="py-20 sm:py-32 px-4 sm:px-6 bg-night-soft/40 relative">
          <div className="wavy-divider-top" />
          <div className="max-w-4xl mx-auto text-center space-y-12">
            <div className="max-w-2xl mx-auto space-y-4">
              <FadeUp>
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-amber">{conclusion.eyebrow}</span>
                <h2 className="font-display text-3xl sm:text-5xl font-medium tracking-tight text-ink">
                  {conclusion.title}
                </h2>
                <p className="text-lg text-ink-soft leading-relaxed">
                  {conclusion.body}
                </p>
              </FadeUp>
            </div>

            <FadeUp>
              <WaitlistForm />
            </FadeUp>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t-2 border-ink bg-night py-12 px-4 sm:px-6 text-center text-xs font-mono text-inkMuted space-y-4">
        <div className="flex flex-wrap items-center justify-center gap-6">
          <Link href="/privacy" className="hover:text-ink transition-colors">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-ink transition-colors">Terms of Service</Link>
          <Link href="/contact" className="hover:text-ink transition-colors">Contact</Link>
        </div>
        <p>{footer.tagline} · {brand.pilotArea} ({brand.pilotLabel})</p>
        <p className="text-[10px] opacity-60">NightBite is a marketplace connector. It does not buy, store, or resell food.</p>
      </footer>
    </div>
  )
}
