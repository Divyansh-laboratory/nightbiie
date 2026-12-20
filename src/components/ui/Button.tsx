import type { ButtonHTMLAttributes, AnchorHTMLAttributes } from "react"
import { cn } from "@/lib/utils"

/**
 * Minimal button/link primitive — ink or amber variants.
 * Prefer MagneticButton for the hero CTA; this is for section CTAs.
 */
type Variant = "ink" | "amber" | "ghost"

const variants: Record<Variant, string> = {
  ink: "bg-ink text-night hover:bg-white",
  amber: "bg-amber text-night hover:bg-[#f0b478]",
  ghost: "border border-hairline text-ink-soft hover:border-ink-soft hover:text-ink",
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold text-sm px-6 py-3 transition-colors cursor-pointer select-none"

export function Button({
  variant = "ink",
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button className={cn(base, variants[variant], className)} {...props} />
}

export function LinkButton({
  variant = "ink",
  className,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant }) {
  return <a className={cn(base, variants[variant], className)} {...props} />
}
