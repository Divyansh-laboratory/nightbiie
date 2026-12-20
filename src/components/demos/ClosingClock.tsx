"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { useReducedMotion } from "framer-motion"

/** Phase of the night relative to the 9:30 PM–11:30 PM order window. */
type WindowPhase =
  | { key: "before"; label: "Window opens at 9:30 PM" }
  | { key: "open"; label: string } // dynamic
  | { key: "closed"; label: "Closed for tonight" }

/** Ghaziabad is IST (UTC+5:30); we read the browser clock and compare hours. */
const WINDOW_OPEN_HOUR = 21.5 // 21:30
const WINDOW_CLOSE_HOUR = 23.5 // 23:30

function pad(n: number) {
  return String(n).padStart(2, "0")
}

function formatDuration(ms: number) {
  const totalSec = Math.max(0, Math.floor(ms / 1000))
  const h = Math.floor(totalSec / 3600)
  const m = Math.floor((totalSec % 3600) / 60)
  const s = totalSec % 60
  return `${pad(h)}:${pad(m)}:${pad(s)}`
}

/**
 * Live "closing clock".
 * - Shows local time + a status that changes: before / open / closed.
 * - Includes a "preview open state" toggle so it is demoable at any hour.
 * - No external data: the tick is the only input, so there is no hydration
 *   mismatch (server renders the neutral placeholder until mount).
 */
export function ClosingClock({
  className = "",
}: {
  className?: string
}) {
  const [now, setNow] = useState<Date | null>(null)
  const [previewOpen, setPreviewOpen] = useState(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const timeString = useMemo(() => {
    if (!now) return "--:--:--"
    return `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`
  }, [now])

  const phase = useMemo<WindowPhase>(() => {
    if (previewOpen) {
      // Preview shows a fixed remaining time so the toggle is honest and readable.
      return { key: "open", label: "Order window OPEN: closes in 02:00:00" }
    }
    if (!now) return { key: "before", label: "Window opens at 9:30 PM" }
    const minutes = now.getHours() * 60 + now.getMinutes()
    const openMinutes = WINDOW_OPEN_HOUR * 60
    const closeMinutes = WINDOW_CLOSE_HOUR * 60
    if (minutes < openMinutes) {
      return { key: "before", label: "Window opens at 9:30 PM" }
    }
    if (minutes < closeMinutes) {
      const closeMs = (closeMinutes - minutes) * 60 * 1000 - now.getSeconds() * 1000
      return {
        key: "open",
        label: `Order window OPEN: closes in ${formatDuration(closeMs)}`,
      }
    }
    return { key: "closed", label: "Closed for tonight" }
  }, [now, previewOpen])

  const isOpen = phase.key === "open"

  return (
    <div
      className={`relative rounded-2xl border border-hairline bg-night-soft/70 p-5 sm:p-6 ${className}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2">
          <span
            aria-hidden
            className={`inline-block h-2.5 w-2.5 rounded-full ${
              isOpen && !reduced ? "bg-mint animate-pulse" : "bg-ink-muted"
            }`}
          />
          <span className="text-xs uppercase tracking-[0.18em] text-ink-muted">
            Closing clock
          </span>
        </div>
        <button
          type="button"
          onClick={() => setPreviewOpen((v) => !v)}
          aria-pressed={previewOpen}
          className="rounded-full border border-hairline px-3 py-1.5 text-xs font-medium text-ink-soft hover:border-ink-soft hover:text-ink transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
        >
          {previewOpen ? "Exit preview" : "Preview open state"}
        </button>
      </div>

      {/* Big time + status */}
      <div className="mt-4 flex flex-col gap-1">
        <div className="font-display text-4xl sm:text-5xl font-medium tracking-tight text-ink tabular-nums">
          {timeString}
          <span className="ml-2 text-base text-ink-muted">local</span>
        </div>
        <div
          aria-live="polite"
          className={`text-sm font-medium ${isOpen ? "text-mint" : "text-ink-soft"}`}
        >
          {phase.label}
        </div>
      </div>

      {/* Progress bar through window */}
      <WindowProgress now={now} previewOpen={previewOpen} />

      {/* Visual glow */}
      <div
        aria-hidden
        className={`pointer-events-none absolute -inset-4 rounded-3xl -z-10 blur-2xl transition-opacity duration-500 ${
          isOpen ? "bg-mint-glow/40 opacity-100" : "opacity-20"
        }`}
      />
    </div>
  )
}

function WindowProgress({
  now,
  previewOpen,
}: {
  now: Date | null
  previewOpen: boolean
}) {
  const reduced = useReducedMotion()
  const pct = useMemo(() => {
    if (previewOpen) return 42
    if (!now) return 0
    const minutes = now.getHours() * 60 + now.getMinutes()
    const openMinutes = WINDOW_OPEN_HOUR * 60
    const closeMinutes = WINDOW_CLOSE_HOUR * 60
    if (minutes < openMinutes) return 0
    if (minutes >= closeMinutes) return 100
    return ((minutes - openMinutes) / (closeMinutes - openMinutes)) * 100
  }, [now, previewOpen])

  return (
    <div className="mt-4">
      <div className="flex justify-between text-[11px] text-ink-muted mb-1.5">
        <span>9:30 PM</span>
        <span>11:30 PM</span>
      </div>
      <div
        className="relative h-1 rounded-full bg-hairline overflow-hidden"
        role="progressbar"
        aria-valuenow={Math.round(pct)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Order window progress"
      >
        <div
          className={`h-full rounded-full transition-[width] duration-1000 ${
            previewOpen ? "bg-mint" : "bg-amber"
          }`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
