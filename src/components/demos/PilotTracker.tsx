"use client"

import { pilotTracker } from "@/content"
import { ProgressRing } from "@/components/ui/ProgressRing"

/**
 * Pilot tracker component showing honest 0% status.
 */
export function PilotTracker() {
  return (
    <div className="mx-auto max-w-xl rounded-3xl border border-hairline bg-nightSoft p-6 sm:p-8 text-center glow-mint">
      <span className="inline-block rounded bg-mint/10 px-3 py-1 text-xs font-bold text-mint uppercase tracking-wider mb-2">
        {pilotTracker.title}
      </span>
      <h3 className="text-xl font-bold text-ink mb-2">
        {pilotTracker.intro}
      </h3>

      <div className="my-8 flex justify-center">
        <ProgressRing value={0} size={140} stroke={6} color="#19F5A0" label="Pilot progress 0%">
          <span className="text-2xl font-bold text-ink">0%</span>
          <span className="text-[11px] text-inkMuted uppercase tracking-wider mt-0.5">
            Fulfilled
          </span>
        </ProgressRing>
      </div>

      <div className="grid grid-cols-3 gap-3 border-t border-hairline pt-6 text-center">
        <div>
          <div className="text-xs text-inkMuted uppercase">Merchants</div>
          <div className="text-sm font-bold text-ink mt-0.5">0 / 15</div>
        </div>
        <div>
          <div className="text-xs text-inkMuted uppercase">Orders</div>
          <div className="text-sm font-bold text-ink mt-0.5">0</div>
        </div>
        <div>
          <div className="text-xs text-inkMuted uppercase">Repeat %</div>
          <div className="text-sm font-bold text-ink mt-0.5">—</div>
        </div>
      </div>

      <div className="mt-6 text-xs text-inkMuted italic">
        {pilotTracker.note}
      </div>
    </div>
  )
}
