"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { useReducedMotion } from "framer-motion"
import { nav } from "@/content"
import { MagneticButton } from "@/components/ui/MagneticButton"

/**
 * Site header — sticky top bar with NightBite wordmark, desktop nav links,
 * mobile hamburger menu, and "Join the pilot" CTA. Reads all labels from
 * @/content so copy changes never touch this file.
 *
 * Accessibility: sticky landmark role implied by <header>, focus-visible outlines
 * on all links/buttons, mobile menu opens via click (no hover dependency).
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 flex h-16 items-center gap-4 border-b border-hairline bg-night/80 backdrop-blur-md px-4 sm:px-6 py-1.5 transition-colors duration-300 ${
        scrolled ? "bg-night/95" : "bg-night/70"
      }`}
    >
      <div className="flex items-center justify-between w-full px-2 sm:px-0">
        <Link
          href="#"
          className="font-display text-xl font-medium tracking-tight text-ink hover:text-strawberry-soft transition-colors"
        >
          NightBite
        </Link>

        {/* Desktop nav */}
        <nav
          className="hidden sm:flex items-center gap-6 font-text text-sm"
          aria-label="Main navigation"
        >
          {nav.map((item) => (
            <Link
              key={item.id}
              href={`#${item.id}`}
              className="text-ink hover:text-strawberry transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-strawberry-soft"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="#join"
            className="ml-2 text-ink-soft underline underline-offset-4 hover:text-strawberry-soft transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-strawberry-soft"
            onClick={() => setOpen(false)}
          >
            Join the pilot
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Open menu"
            aria-expanded={open}
            className="md:hidden p-1 rounded-full hover:bg-hairline transition-colors"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="block h-[1px] w-5 text-ink-soft mb-1.5"></span>
            <span className="block h-[1px] w-5 text-ink-soft mb-1.5"></span>
            <span className="block h-[1px] w-5 text-ink-soft"></span>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: reduced ? 0 : 0.2 }}
          className="absolute top-full left-0 right-0 border-t border-hairline bg-night p-4 flex flex-col gap-3"
        >
          {nav.map((item) => (
            <Link
              key={item.id}
              href={`#${item.id}`}
              className="text-sm text-ink-soft hover:text-ink py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-strawberry-soft block"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="#join"
            className="text-sm font-medium text-mint py-1 underline underline-offset-4 hover:text-strawberry-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-strawberry-soft block"
            onClick={() => setOpen(false)}
          >
            Join the pilot
          </Link>
        </motion.nav>
      )}
    </header>
  )
}
