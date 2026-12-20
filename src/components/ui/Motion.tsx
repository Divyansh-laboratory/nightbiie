"use client"

import { motion, type Variants } from "framer-motion"
import { useReducedMotion } from "framer-motion"

/** Simple fade/slide-up used by sections. Reduced motion = instant. */
export function FadeUp({
  children,
  delay = 0,
  className,
  ...rest
}: {
  children: React.ReactNode
  delay?: number
  className?: string
  [key: string]: unknown
}) {
  const reduced = useReducedMotion()
  if (reduced) {
    return <div className={className}>{children}</div>
  }
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.23, 1, 0.32, 1] }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

/** Scroll-triggered staggered reveal for lists/cards. */
export function Stagger({
  children,
  className,
  stagger = 0.08,
}: {
  children: React.ReactNode
  className?: string
  stagger?: number
}) {
  const reduced = useReducedMotion()
  if (reduced) {
    return <div className={className}>{children}</div>
  }
  return (
    <motion.div
      className={className}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: 0.05 } },
      }}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const reduced = useReducedMotion()
  const variants: Variants = {
    hidden: { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.23, 1, 0.32, 1] } },
  }
  if (reduced) {
    return <div className={className}>{children}</div>
  }
  return <motion.div variants={variants} className={className}>{children}</motion.div>
}
