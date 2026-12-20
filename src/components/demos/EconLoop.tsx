"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { economics } from "@/content"

/**
 * Interactive economics loop diagram.
 */
export function EconLoop() {
  const [activeIndex, setActiveIndex] = useState(0)
  const steps = economics.loop.steps

  return (
    <div className="mx-auto max-w-3xl rounded-3xl border border-hairline bg-nightSoft p-6 sm:p-10 glow-warm">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {steps.map((step, idx) => {
          const isActive = activeIndex === idx
          return (
            <motion.div
              key={step}
              onClick={() => setActiveIndex(idx)}
              whileHover={{ scale: 1.03 }}
              className={`cursor-pointer rounded-2xl border p-4 text-center transition-all ${
                isActive
                  ? "border-mint bg-mint/10 text-mint shadow-lg"
                  : "border-hairline bg-night/50 text-inkMuted hover:text-ink"
              }`}
            >
              <div className="text-xs font-bold uppercase tracking-wider mb-1 text-amber">
                Step {idx + 1}
              </div>
              <div className="text-sm font-semibold">{step}</div>
            </motion.div>
          )
        })}
      </div>

      <div className="rounded-2xl border border-hairline bg-night p-6 text-center">
        <h4 className="text-base font-bold text-ink mb-2">
          {steps[activeIndex]}
        </h4>
        <p className="text-xs text-inkMuted max-w-lg mx-auto">
          {activeIndex === 0 && "Recovered sale: Unsold stock at closing finds an active buyer instead of being written off."}
          {activeIndex === 1 && "Local demand: Hungry neighbours at 10 PM find reliable food without driving across town."}
          {activeIndex === 2 && "Small share: A modest coordination fee keeps the platform sustainable without taxing daytime margins."}
          {activeIndex === 3 && "Reinvest: Liquidity compounds locally, supporting more evening slots and steady merchants."}
        </p>
        <div className="mt-4 inline-block rounded-full bg-amber/10 px-3 py-1 text-[11px] font-semibold text-amber border border-amber/20">
          * {economics.planningAssumption}
        </div>
      </div>
    </div>
  )
}
