/**
 * NightBite — ALL copy for the site.
 *
 * Single source of truth. Edit here to change text; components stay dumb.
 *
 * HONESTY RULES (do not break):
 * - No fake testimonials, fake bakery names, fake user counts, or revenue claims.
 * - Any demo/marketplace data must be visibly labelled "Sample".
 * - The 20% planning figure MUST be labelled "planning assumption, to be validated in the pilot".
 * - NightBite is a connector marketplace. It does not buy, store, or resell food.
 */

export const brand = {
  name: "NightBite",
  pilotArea: "Ghaziabad, Uttar Pradesh",
  pilotLabel: "first pilot area",
}

export const hero = {
  eyebrow: "Late-night bakery marketplace · Ghaziabad",
  headline: "Give good food a better last 30 minutes.",
  subhead:
    "Real bakery items, priced and counted by the bakery, with a clear handoff. Order between 9:30 PM and 11:30 PM. Pickup first — local delivery where it works locally.",
  orderWindow: "Order window: 9:30 PM – 11:30 PM",
  primaryCta: "Join the pilot",
  primaryCtaHref: "#join",
  secondaryCta: "I'm hungry at 10 PM",
  secondaryCtaHref: "#market",
  merchantCta: "I run a bakery",
  merchantCtaHref: "#merchant",
}

export const problem = {
  eyebrow: "The problem",
  title: "The food is not the loss. The closing cost is.",
  intro:
    "A bakery's hard days end at closing. The customer's hungry night happens after the ovens are cooling. Between the two sit handoff rules that nobody designed for a night shift.",
  cards: [
    {
      id: "for-bakeries",
      title: "For bakeries",
      body: "The closing cost is not the food — it is what happens after the last bake. Unsold stock and an unhelpful late-hour signal both cost more than they look like.",
      icon: "bakery",
    },
    {
      id: "for-customers",
      title: "For customers",
      body: "Hungry at 10 PM, but the bakery is closed. The appetite is real; the channel is missing.",
      icon: "customer",
    },
    {
      id: "the-gap",
      title: "The gap",
      body: "Between an overfull morning case and an empty late-night table is a handoff that has no owner. NightBite gives that handoff a place to exist.",
      icon: "gap",
    },
  ],
}

export const marketplace = {
  eyebrow: "How it works",
  title: "A different kind of market opens at closing.",
  intro:
    "You see the real item. You check the real price, the real quantity, and the real handoff time. You choose pickup or eligible local delivery, and you order inside the window.",
  bullets: [
    {
      id: "real-item",
      title: "Real item",
      body: "The actual item — no blind bags. You know what it is before you commit.",
    },
    {
      id: "price-qty-time",
      title: "Price · quantity · handoff time",
      body: "All three are visible. Not a mystery box, not a promise about the future.",
    },
    {
      id: "pickup-delivery",
      title: "Pickup or local delivery",
      body: "Pickup first. Local delivery only where it works locally.",
    },
    {
      id: "order-window",
      title: "Order window 9:30 PM – 11:30 PM",
      body: "A clear, finite window. No late-night guessing about when to order.",
    },
  ],
  footerLine: "Pickup first. Delivery when it works locally.",
  demoLabel: "Interactive demo — Sample data",
  demoCaption:
    "Sample marketplace listing with a live remaining count. Toggle pickup or delivery to change the handoff details.",
}

export const whyBakeries = {
  eyebrow: "Why bakeries first",
  title: "Bakery is the wedge.",
  intro:
    "Bakeries make it easy to list, easy to value, and easy to learn from. That is why the pilot starts there — and why cafés remain a 'later' item.",
  pillars: [
    {
      id: "easy-to-list",
      title: "Easy to list",
      body: "An item, a price, a quantity, a handoff time. Small structured fields, not a marketing brief.",
    },
    {
      id: "easy-to-value",
      title: "Easy to value",
      body: "The customer can see exactly what they are getting, so the bakery does not have to argue about value after the fact.",
    },
    {
      id: "easy-to-learn",
      title: "Easy to learn from",
      body: "A repeatable late-night slot teaches quickly: what sells, what expires, what should move earlier.",
    },
  ],
  cafésNote: "Cafés are a later item. The pilot does not assume café demand.",
}

export const principles = {
  eyebrow: "Product principles",
  title: "The product protects the daytime business.",
  intro:
    "Every feature here has to be defensible to a bakery during its day, not just attractive to a hungry customer at night.",
  customer: [
    "See the real item — no blind bags.",
    "Check price, quantity, and handoff time before ordering.",
    "Choose pickup, or local delivery where it works locally.",
    "Order only inside 9:30 PM – 11:30 PM.",
  ],
  bakery: [
    "List without being asked to build anything.",
    "See who is coming and when — so closing is a process, not a surprise.",
    "Own the price and the quantity.",
    "Keep daytime baking untouched by late-night operations.",
  ],
  guardrails: [
    {
      id: "no-blind-bags",
      title: "No blind bags",
      text: "No blind bags.",
    },
    {
      id: "no-warehouse",
      title: "No warehouse",
      text: "No warehouse.",
    },
    {
      id: "no-inventory-purchases",
      title: "No inventory purchases",
      text: "No NightBite inventory purchases.",
    },
  ],
  guardrailsNote:
    "NightBite is a connector marketplace. It does not buy, store, or resell food.",
}

export const merchantFlow = {
  eyebrow: "The merchant flow",
  title: "At closing, the workflow has to be one minute.",
  intro:
    "Three steps, one minute, repeatable. The merchant lists the real item, sets the handoff, confirms, and closes.",
  steps: [
    {
      id: "list",
      title: "List the real item",
      body: "Name, price, quantity, and handoff time in one small form.",
      detail: "List item",
    },
    {
      id: "handoff",
      title: "Set the handoff",
      body: "Pickup, or local delivery where it works locally.",
      detail: "Set handoff",
    },
    {
      id: "confirm-close",
      title: "Confirm and close",
      body: "The window ends; the record is closed cleanly.",
      detail: "Confirm & close",
    },
  ],
  timerLabel: "60-second close — interactive timer ring",
}

export const economics = {
  eyebrow: "Economics + local liquidity",
  title: "Coordination earns a small share of a completed sale.",
  intro:
    "The loop is simple: recovered sales keep local demand alive, and that demand supports a small coordination fee.",
  loop: {
    steps: ["Recovered sale", "Local demand", "Small share", "Reinvest"],
  },
  planningAssumption:
    "Planning assumption, to be validated in the pilot. This is not a proven rate.",
  planningAssumptionShort: "planning assumption",
  takeaway:
    "The share is not the point. The point is that a completed sale stays local, visible, and repeatable.",
}

export const expansion = {
  eyebrow: "Expansion",
  title: "Start dense, watch the close, earn repeat use, expand.",
  intro:
    "Density first. One neighborhood at a time, with the close watched and repeat behaviour earned before anything expands.",
  steps: [
    {
      id: "dense",
      title: "Start dense",
      body: "One neighborhood, closely watched.",
    },
    {
      id: "watch",
      title: "Watch the close",
      body: "Measure what the close actually produces.",
    },
    {
      id: "repeat",
      title: "Earn repeat use",
      body: "Repeat behaviour is the signal to grow.",
    },
    {
      id: "expand",
      title: "Expand later",
      body: "A locked 'expand later' state — not a promise.",
    },
  ],
  mapNote: "Map-style demo. Clustering in one neighborhood; expansion is intentionally locked.",
}

export const defensibility = {
  eyebrow: "Defensibility",
  title: "The moat is not a logo. It is a merchant habit.",
  intro:
    "Three habits compound faster than any visual identity: a supply habit, a trust habit, and local density.",
  supplyHabit: {
    title: "Supply habit",
    body: "Bakeries keep a repeatable late-night listing ritual.",
  },
  trustHabit: {
    title: "Trust habit",
    body: "Customers learn the real-item / price / handoff pattern and trust it.",
  },
  localDensity: {
    title: "Local density",
    body: "Dense neighbourhoods make coordination cheap and handoffs short.",
  },
}

export const firstTest = {
  eyebrow: "The first test",
  title: "0 / 15 merchants. Fulfilled orders. Repeat behaviour.",
  intro:
    "The pilot is deliberately small. It tests whether the workflow works in the real closing rush — and whether people come back.",
  metrics: [
    {
      id: "merchants",
      label: "Merchants",
      value: "0 / 15",
      note: "Pilot scope",
    },
    {
      id: "fulfilled",
      label: "Fulfilled orders",
      value: "0",
      note: "Real orders only",
    },
    {
      id: "repeat",
      label: "Repeat behaviour",
      value: "—",
      note: "The honest signal",
    },
  ],
}

export const conclusion = {
  eyebrow: "Conclusion",
  title: "Close the gap with a better last 30 minutes.",
  body:
    "NightBite is not a marketplace for everything. It is a careful connector for bakeries and hungry customers at closing time — with the rules stated plainly.",
  cta: "Join the pilot",
  ctaHref: "#join",
  note: "Pilot in progress. Details as they are measured, not as they are imagined.",
}

export const waitlist = {
  eyebrow: "Waitlist",
  title: "Be in the first 10–15 merchant test.",
  intro:
    "Two paths. Tell us whether you run a bakery or you are hungry at 10 PM in the pilot area.",
  bakery: {
    title: "I run a bakery",
    fields: {
      name: { label: "Your name", placeholder: "Full name" },
      bakery: { label: "Bakery name", placeholder: "Bakery or shop name" },
      area: { label: "Area", placeholder: "e.g., Kaushambi, Ghaziabad" },
      contact: { label: "Phone / WhatsApp", placeholder: "Phone or WhatsApp number" },
    },
    submit: "Request to list my bakery",
  },
  customer: {
    title: "I'm hungry at 10 PM",
    fields: {
      name: { label: "Your name", placeholder: "Full name" },
      area: { label: "Area", placeholder: "e.g., Kaushambi, Ghaziabad" },
      email: { label: "Email", placeholder: "you@example.com" },
    },
    submit: "Join the customer waitlist",
  },
  honeypot: "Website (leave this blank)",
  successTitle: "You're on the list.",
  successBody:
    "We'll keep this in the pilot tracker and write only when there is something real to tell you.",
  errorTitle: "Something didn't send.",
  errorBody: "Please check the form and try again.",
  note: "We only use this to contact you about the pilot. No blind bags, no spam.",
}

export const footer = {
  tagline:
    "A connector marketplace for bakeries and hungry customers at closing time. Pickup first; delivery where it works locally.",
  contactEmail: "hello@nightbite.example.in",
  pilotNote: "Pilot in progress · Ghaziabad, Uttar Pradesh",
  links: {
    privacy: "Privacy",
    terms: "Terms",
    contact: "Contact",
  },
  placeholders: "Placeholder pages and email — replace before launch.",
}

export const pilotTracker = {
  title: "Pilot tracker",
  intro:
    "Honest status at 0%. The pilot has not started; the tracker will not pretend otherwise.",
  metric: "Merchants",
  range: "10–15",
  note: "Pilot not started — 0% fulfilled.",
  rings: {
    merchants: 0,
    fulfilledOrders: 0,
    repeatUse: 0,
  },
  sampleLabel: "0% (pilot not started)",
}

export const marqueeItems = [
  "Visible items",
  "Short local handoff",
  "Repeat the loop",
  "Pickup first",
  "Delivery where it works locally",
  "9:30 PM – 11:30 PM",
]

export const nav = [
  { id: "problem", label: "Problem" },
  { id: "market", label: "Market" },
  { id: "bakery", label: "Bakeries" },
  { id: "flow", label: "Flow" },
  { id: "economics", label: "Economics" },
  { id: "test", label: "First test" },
  { id: "join", label: "Join" },
] as const

/** Sample listing data — demo only, visibly labelled "Sample". */
export const sampleListings = [
  {
    id: "sample-1",
    name: "Sample: Cardamom Bun",
    price: "₹45",
    quantity: "12 left",
    handoff: "Pickup at 11:10 PM",
    bakeries: "Sample bakery",
  },
  {
    id: "sample-2",
    name: "Sample: Butter Croissant",
    price: "₹35",
    quantity: "8 left",
    handoff: "Delivery (where local)",
    bakeries: "Sample bakery",
  },
  {
    id: "sample-3",
    name: "Sample: Fruit Loaf",
    price: "₹180",
    quantity: "3 left",
    handoff: "Pickup at 11:15 PM",
    bakeries: "Sample bakery",
  },
]
