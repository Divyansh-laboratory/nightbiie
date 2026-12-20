/**
 * NightBite design tokens.
 *
 * Cinematic night-time bakery palette:
 *   near-black background (#070A0B -> #0B1013)
 *   warm amber light accents (#E8A25B) — shop-window glow
 *   signature mint-green (#19F5A0) — CTAs + live order window, used sparingly
 * All copy lives in @/content.ts so non-engineers can edit text without touching components.
 */

export const colors = {
  // Backgrounds
  night: "#070A0B",       // deepest night (hero / page bg)
  nightSoft: "#0B1013",   // slightly lifted night (cards / panels)
  nightCard: "#0E1417",   // card surface
  hairline: "#1A2226",    // thin dividers

  // Foregrounds
  ink: "#F5F1EA",         // near-off-white primary text
  inkSoft: "#B9C2C9",     // secondary text
  inkMuted: "#6B767E",    // tertiary / captions

  // Accents
  amber: "#E8A25B",       // warm shop-window glow
  amberGlow: "rgba(232, 162, 91, 0.35)",
  mint: "#19F5A0",        // signature mint — CTAs + order window (sparingly)
  mintGlow: "rgba(25, 245, 160, 0.35)",

  // States
  sample: "#8A949B",      // "Sample" demo data label (desaturated)
} as const

export const breakpoints = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "4xl": 1800,
} as const

export const spacing = {
  hairline: "1px",
  section: "rem",
} as const

export const radius = {
  pill: "9999px",
  card: "16px",
  tight: "8px",
} as const

export const transitions = {
  default: "300ms cubic-bezier(0.23, 1, 0.32, 1)",
  slow: "700ms cubic-bezier(0.23, 1, 0.32, 1)",
} as const

// Reduced-motion gate. Consume via useReducedMotion() hook.
export const prefersReducedMotionQuery = "(prefers-reduced-motion: reduce)"
