"use client"

import { useEffect, Suspense, lazy } from "react"
import { MotionConfig } from "framer-motion"
import { useReducedMotion } from "framer-motion"

const LenisProvider = lazy(() => import("./providers/LenisProvider"))

export function Providers({ children }: { children: React.ReactNode }) {
  const reduced = useReducedMotion()

  return (
    <MotionConfig reducedMotion="user">
      <Suspense fallback={children}>
        {reduced ? children : (
          <LenisProvider>{children}</LenisProvider>
        )}
      </Suspense>
    </MotionConfig>
  )
}
