"use client"

import { motion } from "framer-motion"
import { useReducedMotion } from "framer-motion"

/**
 * SVG progress ring used by the pilot tracker and merchant timer.
 * Accepts 0–100. Reduced motion: static ring, no animation.
 */
export function ProgressRing({
  value,
  size = 120,
  stroke = 4,
  color = "#19F5A0",
  label,
  children,
}: {
  value: number // 0–100
  size?: number
  stroke?: number
  color?: string
  label?: string
  children?: React.ReactNode
}) {
  const reduced = useReducedMotion()
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (Math.min(value, 100) / 100) * circumference

  return (
    <div
      className="relative inline-flex items-center justify-center"
      style={{ width: size, height: size }}
      role="img"
      aria-label={label ?? `Progress ${value}%`}
    >
      <svg width={size} height={size} className="rotate-[-90deg]">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth={stroke}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={reduced ? false : { strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: reduced ? 0 : 1.4, ease: [0.23, 1, 0.32, 1] }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center flex-col text-center">
        {children}
      </div>
    </div>
  )
}
