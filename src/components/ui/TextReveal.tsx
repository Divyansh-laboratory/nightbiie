"use client"

import { useRef, type ReactNode } from "react"
import { motion, useInView } from "framer-motion"
import { useReducedMotion } from "framer-motion"

/**
 * Text-reveal headline: each line slides up from a masked overflow.
 * Reduced motion: renders plainly, no animation.
 * usage: <TextReveal lines={["Line one", "Line two"]} />
 */
export function TextReveal({
  lines,
  className = "",
  stagger = 0.08,
}: {
  lines: string[]
  className?: string
  stagger?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-100px" })
  const reduced = useReducedMotion()

  if (reduced) {
    return (
      <div className={className}>
        {lines.map((line, i) => (
          <span key={i} className="block">
            {line}
          </span>
        ))}
      </div>
    )
  }

  return (
    <div ref={ref} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden">
          <motion.span
            className="block"
            initial={{ y: "110%" }}
            animate={inView ? { y: "0%" } : { y: "110%" }}
            transition={{
              duration: 0.9,
              delay: i * stagger,
              ease: [0.23, 1, 0.32, 1],
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </div>
  )
}
