"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { sampleListings, marketplace } from "@/content"

/**
 * Interactive phone-frame marketplace demo with Sample labels and reserve animation.
 * Conforms to honesty rule: all sample data visibly labeled "Sample".
 */
export function PhoneDemo() {
  const [method, setMethod] = useState<"pickup" | "delivery">("pickup")
  const [reservedId, setReservedId] = useState<string | null>(null)

  const handleReserve = (id: string) => {
    setReservedId(id)
    setTimeout(() => setReservedId(null), 3000)
  }

  return (
    <div className="relative mx-auto max-w-sm rounded-[40px] border border-hairline bg-nightSoft p-4 shadow-2xl glow-warm">
      {/* Phone Notch / Speaker bar */}
      <div className="mx-auto mb-4 h-4 w-28 rounded-full bg-night/80 border border-hairline" />

      {/* App Header */}
      <div className="mb-4 flex items-center justify-between px-2">
        <div>
          <span className="text-xs font-medium text-amber uppercase tracking-wider">
            {marketplace.demoLabel}
          </span>
          <h4 className="text-base font-bold text-ink">Ghaziabad Pilot Case</h4>
        </div>
        <div className="rounded-full bg-mint/10 px-2.5 py-1 text-xs font-semibold text-mint">
          9:30 PM Window
        </div>
      </div>

      {/* Toggle Method */}
      <div className="mb-4 flex rounded-full bg-night p-1 border border-hairline text-xs font-medium">
        <button
          type="button"
          onClick={() => setMethod("pickup")}
          className={`flex-1 rounded-full py-1.5 transition-colors ${
            method === "pickup"
              ? "bg-amber text-night font-bold"
              : "text-inkMuted hover:text-ink"
          }`}
        >
          Pickup (Primary)
        </button>
        <button
          type="button"
          onClick={() => setMethod("delivery")}
          className={`flex-1 rounded-full py-1.5 transition-colors ${
            method === "delivery"
              ? "bg-amber text-night font-bold"
              : "text-inkMuted hover:text-ink"
          }`}
        >
          Local Delivery
        </button>
      </div>

      {/* Listings */}
      <div className="space-y-3">
        {sampleListings.map((item) => {
          const isReserved = reservedId === item.id
          return (
            <motion.div
              key={item.id}
              layout
              className="rounded-2xl border border-hairline bg-night p-3.5 transition-colors hover:border-amber/40"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-block rounded bg-amber/10 px-1.5 py-0.5 text-[10px] font-bold text-amber uppercase tracking-wider mb-1">
                    Sample
                  </span>
                  <h5 className="text-sm font-semibold text-ink">{item.name}</h5>
                  <p className="text-xs text-inkMuted mt-0.5">
                    {item.bakeries} · {item.quantity}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-sm font-bold text-mint">{item.price}</div>
                  <div className="text-[11px] text-inkMuted mt-0.5">
                    {method === "pickup" ? "Pickup" : "Delivery"}
                  </div>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-hairline pt-2.5 text-xs">
                <span className="text-inkMuted">
                  {method === "pickup" ? item.handoff : "Eligible local drop"}
                </span>
                <button
                  type="button"
                  onClick={() => handleReserve(item.id)}
                  className={`rounded-full px-3 py-1 font-semibold transition-all ${
                    isReserved
                      ? "bg-mint text-night"
                      : "bg-nightSoft text-ink hover:bg-amber hover:text-night border border-hairline"
                  }`}
                >
                  {isReserved ? "Reserved ✓" : "Reserve item"}
                </button>
              </div>
            </motion.div>
          )
        })}
      </div>

      <div className="mt-4 text-center">
        <p className="text-[11px] text-inkMuted italic">
          {marketplace.demoCaption}
        </p>
      </div>
    </div>
  )
}
