"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { expansion, brand } from "@/content"

/**
 * Interactive expansion map demonstrating dense pilot neighborhood vs locked expansion.
 */
export function ExpansionMap() {
  const [activeTab, setActiveTab] = useState<"dense" | "locked">("dense")

  return (
    <div className="mx-auto max-w-2xl rounded-3xl border border-hairline bg-nightSoft p-6 sm:p-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <span className="text-xs font-semibold text-amber uppercase tracking-wider">
            Ghaziabad Pilot Area
          </span>
          <h4 className="text-lg font-bold text-ink">{brand.pilotArea}</h4>
        </div>
        <div className="flex rounded-full bg-night p-1 border border-hairline text-xs font-medium">
          <button
            type="button"
            onClick={() => setActiveTab("dense")}
            className={`rounded-full px-4 py-1.5 transition-colors ${
              activeTab === "dense"
                ? "bg-mint text-night font-bold"
                : "text-inkMuted hover:text-ink"
            }`}
          >
            Active Pilot
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("locked")}
            className={`rounded-full px-4 py-1.5 transition-colors ${
              activeTab === "locked"
                ? "bg-amber text-night font-bold"
                : "text-inkMuted hover:text-ink"
            }`}
          >
            Future Expansion (Locked)
          </button>
        </div>
      </div>

      {/* Visual map simulation */}
      <div className="relative h-64 w-full rounded-2xl border border-hairline bg-night overflow-hidden flex items-center justify-center p-6 text-center">
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(#19F5A0_1px,transparent_1px)] [background-size:16px_16px] opacity-10" />

        {activeTab === "dense" ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative z-10 space-y-3"
          >
            <div className="inline-block rounded-full bg-mint/20 px-3 py-1 text-xs font-bold text-mint border border-mint/30 animate-pulse">
              ● High Density · Kaushambi / Indirapuram
            </div>
            <p className="text-sm text-ink max-w-md">
              10–15 partner bakeries clustered within a 3km radius. Short delivery routes and fast pickup handoffs.
            </p>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative z-10 space-y-3"
          >
            <div className="inline-block rounded-full bg-amber/20 px-3 py-1 text-xs font-bold text-amber border border-amber/30">
              🔒 Locked until pilot metrics validate
            </div>
            <p className="text-sm text-inkMuted max-w-md">
              Expansion is strictly bound to repeat use and smooth closing rituals in the first pilot area. No premature scaling.
            </p>
          </motion.div>
        )}
      </div>

      <div className="mt-4 text-center">
        <p className="text-xs text-inkMuted">{expansion.mapNote}</p>
      </div>
    </div>
  )
}
