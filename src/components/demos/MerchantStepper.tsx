"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { merchantFlow } from "@/content"
import { ProgressRing } from "@/components/ui/ProgressRing"

/**
 * Interactive 60-second merchant stepper with a countdown timer ring.
 */
export function MerchantStepper() {
  const [activeStep, setActiveStep] = useState(0)
  const [secondsLeft, setSecondsLeft] = useState(60)
  const [isRunning, setIsRunning] = useState(false)

  const steps = merchantFlow.steps

  const startTimer = () => {
    setIsRunning(true)
    setSecondsLeft(60)
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval)
          setIsRunning(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)
  }

  const progressPercent = ((60 - secondsLeft) / 60) * 100

  return (
    <div className="mx-auto max-w-2xl rounded-3xl border border-hairline bg-nightSoft p-6 sm:p-8 glow-mint">
      <div className="flex flex-col md:flex-row items-center gap-8">
        {/* Timer Ring */}
        <div className="flex flex-col items-center justify-center shrink-0">
          <ProgressRing value={progressPercent} size={140} stroke={6} color="#19F5A0" label="60s close timer">
            <span className="text-2xl font-bold text-ink">{secondsLeft}s</span>
            <span className="text-[11px] text-inkMuted uppercase tracking-wider mt-0.5">
              {isRunning ? "Closing..." : "60s limit"}
            </span>
          </ProgressRing>
          <button
            type="button"
            onClick={startTimer}
            disabled={isRunning}
            className="mt-4 rounded-full bg-mint px-4 py-2 text-xs font-bold text-night transition-transform hover:scale-105 disabled:opacity-50 cursor-pointer"
          >
            {isRunning ? "Simulating close..." : "Simulate 60s close"}
          </button>
        </div>

        {/* Steps List */}
        <div className="flex-1 space-y-4 w-full">
          {steps.map((step, idx) => {
            const isActive = activeStep === idx
            return (
              <div
                key={step.id}
                onClick={() => setActiveStep(idx)}
                className={`cursor-pointer rounded-2xl border p-4 transition-all ${
                  isActive
                    ? "border-amber bg-night/80 shadow-lg"
                    : "border-hairline bg-night/40 hover:border-hairline/80"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                        isActive ? "bg-amber text-night" : "bg-nightSoft text-inkMuted border border-hairline"
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <h4 className="text-sm font-bold text-ink">{step.title}</h4>
                  </div>
                  <span className="text-xs font-semibold text-amber">{step.detail}</span>
                </div>
                <p className="mt-2 text-xs text-inkMuted pl-9">{step.body}</p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
