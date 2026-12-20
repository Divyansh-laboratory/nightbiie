"use client"

import { useRef, type ReactNode, type ButtonHTMLAttributes } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"
import { useReducedMotion } from "framer-motion"

/**
 * Magnetic button — leans toward the pointer on desktop.
 * Disabled on touch and reduced-motion; still fully functional otherwise.
 * Usage: <MagneticButton href="#join">Join the pilot</MagneticButton>
 */
export function MagneticButton({
  children,
  className = "",
  href,
  onClick,
  ...rest
}: {
  children: ReactNode
  className?: string
  href?: string
  onClick?: () => void
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 250, damping: 18, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 250, damping: 18, mass: 0.4 })

  const handleMove = (e: React.MouseEvent) => {
    if (reduced || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const relX = e.clientX - (rect.left + rect.width / 2)
    const relY = e.clientY - (rect.top + rect.height / 2)
    x.set(relX * 0.18)
    y.set(relY * 0.18)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
  }

  const classes =
    "group inline-flex items-center justify-center gap-2 rounded-full bg-[#FF6B8B] text-white border-2 border-[#2A2238] shadow-[0_5px_0_#2A2238] font-semibold text-sm px-6 py-3 transition-colors hover:bg-[#00e396] cursor-pointer select-none"

  const content = (
    <>
      {children}
      <span className="transition-transform group-hover:translate-x-1">→</span>
    </>
  )

  if (href) {
    return (
      <motion.div
        ref={ref}
        style={{ x: sx, y: sy }}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        className="inline-block"
      >
        <a href={href} className={`${classes} ${className}`}>
          {content}
        </a>
      </motion.div>
    )
  }

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="inline-block"
    >
      <button
        type="button"
        onClick={onClick}
        className={`${classes} ${className}`}
        {...rest}
      >
        {content}
      </button>
    </motion.div>
  )
}
