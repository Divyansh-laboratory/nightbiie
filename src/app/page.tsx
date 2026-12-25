"use client"

import { useState, useEffect, useMemo } from "react"
import Link from "next/link"
import { FadeUp, Stagger, StaggerItem } from "@/components/ui/Motion"

const PLUM = "#2A2238"
const STRAWBERRY = "#FF6B8B"
const BUTTER = "#FFF0B8"
const MINT = "#CDF1E2"
const LILAC = "#E3D9FF"
const ROSE = "#FFD2E1"
const SKY = "#D3E9FF"
const PEACH = "#FFD9C7"
const WHITE = "#ffffff"

function pad(n: number) {
  return String(n).padStart(2, "0")
}

const data = [
  { id: "bun", name: "Cardamom Bun", price: 45, cat: "Bakery", tint: PEACH, dl: true, t: "11:10 PM" },
  { id: "cro", name: "Butter Croissant", price: 35, cat: "Bakery", tint: BUTTER, dl: true, t: "11:20 PM" },
  { id: "loaf", name: "Fruit Loaf", price: 180, cat: "Bakery", tint: MINT, dl: false, t: "11:15 PM" },
  { id: "brown", name: "Walnut Brownie", price: 60, cat: "Dessert", tint: LILAC, dl: true, t: "11:00 PM" },
  { id: "tart", name: "Berry Tart", price: 90, cat: "Dessert", tint: ROSE, dl: false, t: "11:25 PM" },
  { id: "puff", name: "Veg Puff", price: 30, cat: "Savoury", tint: SKY, dl: true, t: "11:05 PM" },
]

const CATS = ["All", "Bakery", "Dessert", "Savoury"]

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <svg width="38" height="38" viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="19" fill={LILAC} stroke={PLUM} strokeWidth="2.5" />
        <circle cx="18" cy="21" r="10" fill={BUTTER} />
        <circle cx="24" cy="17" r="9" fill={LILAC} />
      </svg>
      <span className="font-[var(--font-fredoka)] text-lg font-bold tracking-tight text-ink">
        night<span className="text-[#E0456A]">bite</span>
      </span>
    </div>
  )
}

export default function Home() {
  const [now, setNow] = useState<Date | null>(null)
  const [previewOpen, setPreviewOpen] = useState(false)
  const [cat, setCat] = useState("All")
  const [mode, setMode] = useState("pickup")
  const [step, setStep] = useState(1)
  const [role, setRole] = useState("bakery")
  const [sent, setSent] = useState(false)
  const [formData, setFormData] = useState({ name: "", area: "", hp: "" })
  const [bakeryFields, setBakeryFields] = useState({ businessName: "", whatsapp: "" })
  const [email, setEmail] = useState("")
  const [stock, setStock] = useState<Record<string, number>>({ bun: 12, cro: 8, loaf: 3, brown: 6, tart: 4, puff: 9 })
  const [reserved, setReserved] = useState<Record<string, boolean>>({})
  const [formError, setFormError] = useState("")
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  // Clock logic - IST (Asia/Kolkata), window 9:30 PM - 11:30 PM IST
  const clockState = useMemo(() => {
    if (!now) {
      return { open: false, main: "--:--:--", sub: "Window opens at 9:30 PM" }
    }
    const d = now
    const parts = d.toLocaleString("en-GB", {
      timeZone: "Asia/Kolkata",
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }).split(":").map(Number)
    const sec = parts[0] * 3600 + parts[1] * 60 + parts[2]
    const OPEN = 34200 // 9:30 PM IST in seconds
    const CLOSE = 41400 // 11:30 PM IST in seconds
    const open = sec >= OPEN && sec < CLOSE
    let openStr = ""
    let subStr = ""
    if (previewOpen) {
      openStr = "Open · 01:12:44"
      subStr = "Preview of the open window"
    } else if (open) {
      const remainingMs = (CLOSE - sec) * 1000
      const totalSec = Math.max(0, Math.floor(remainingMs / 1000))
      const hh = Math.floor(totalSec / 3600)
      const mm = Math.floor((totalSec % 3600) / 60)
      const ss = totalSec % 60
      openStr = `Open · ${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`
      subStr = "until the window closes at 11:30 PM"
    } else if (sec < OPEN) {
      const remainingMs = (OPEN - sec) * 1000
      const totalSec = Math.max(0, Math.floor(remainingMs / 1000))
      const hh = Math.floor(totalSec / 3600)
      const mm = Math.floor((totalSec % 3600) / 60)
      const ss = totalSec % 60
      openStr = `Opens in ${String(hh).padStart(2, "0")}:${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`
      subStr = "Window opens at 9:30 PM"
    } else {
      openStr = "Closed tonight"
      subStr = "Back tomorrow at 9:30 PM"
    }
    return { open, main: openStr, sub: subStr }
  }, [now, previewOpen])

  const filteredItems = data.filter((d) => cat === "All" || d.cat === cat).map((d) => {
    const left = stock[d.id]
    const isReserved = !!reserved[d.id]
    const soldOut = left <= 0 && !isReserved
    const canReserve = left > 0 && !isReserved
    return {
      name: d.name,
      price: `₹${d.price}`,
      tint: d.tint,
      leftLabel: `${left} left`,
      handoff:
        mode === "pickup"
          ? `Pickup by ${d.t}`
          : d.dl
          ? "Local delivery · where eligible"
          : `Pickup only · ${d.t}`,
      isBun: d.id === "bun",
      isCro: d.id === "cro",
      isLoaf: d.id === "loaf",
      isBrown: d.id === "brown",
      isTart: d.id === "tart",
      isPuff: d.id === "puff",
      canReserve,
      isReserved,
      soldOut,
      reserve: () => {
        if (!canReserve) return
        setReserved((prev) => ({ ...prev, [d.id]: true }))
        setStock((prev) => ({ ...prev, [d.id]: prev[d.id] - 1 }))
      },
    }
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const body: Record<string, unknown> = {
      email: role === "hungry" ? email : "",
      name: formData.name,
      role: role === "bakery" ? "bakery" : "customer",
      businessName: role === "bakery" ? bakeryFields.businessName : null,
      location: role === "bakery" ? bakeryFields.whatsapp : formData.area,
      hp_token: formData.hp,
    }
    setFormError("")
    setSubmitting(true)
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok) {
        setSent(true)
      } else {
        setFormError(data?.error || "Something didn't send. Please try again.")
      }
    } catch {
      setFormError("Something didn't send. Please try again.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-bg text-ink flex flex-col font-[var(--font-nunito)] overflow-x-hidden">
      {/* Nav — floating white pill per design.html */}
      <header className="flex items-center justify-between gap-12 p-6 md:p-12 max-w-[1360px] mx-auto w-full sticky top-4 z-40">
        <div className="flex items-center gap-4 bg-white border-2.5 border-ink rounded-full px-5 py-2 shadow-[0_5px_0_#2A2238]">
          <Link href="#" className="flex items-center gap-2">
            <Logo />
          </Link>
        </div>
        <a
          href="#join"
          className="inline-block cursor-pointer font-[800_16px_'Nunito',sans-serif] px-5 py-3 border-2.5 border-ink shadow-[0_5px_0_#2A2238] rounded-full bg-[#FF6B8B] text-ink hover:bg-[#FF4F77] hover:translate-y-[2px] hover:shadow-[0_3px_0_#2A2238] active:translate-y-[5px] active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
        >
          Join the pilot
        </a>
      </header>

      {/* Hero */}
      <section className="flex flex-wrap items-center gap-16 md:gap-32 p-4 md:p-12 bg-gradient-to-b from-bg to-[#FFE7DA]">
        <FadeUp delay={0.05}>
          <div className="flex-1 min-w-[300px]">
          <span className="inline-block rounded-full bg-mint border-2 border-ink px-4 py-1.5 text-xs font-bold text-ink mb-4">
            Ghaziabad pilot area · 9:30–11:30 PM IST
          </span>
          <h1 className="font-[var(--font-fredoka)] text-[clamp(40px,6vw,76px)] font-bold leading-[1.02] text-ink mb-4">
            Real{" "}
            <span className="inline-block py-1 px-3 rounded-18 border-3 border-ink bg-butter transform -rotate-2">
              bakery
            </span>{" "}
            items, straight from the counter at closing.
          </h1>
          <p className="text-[20px] leading-relaxed max-w-md mb-6 text-ink">
            Real bakery items, priced and counted by the bakery. Still warm. Still good. Pickup first, delivery where it works locally.
          </p>
          <div className="flex gap-4 flex-wrap">
            <a
              href="#trays"
              className="inline-block cursor-pointer font-[800_16px_'Nunito',sans-serif] px-5 py-3 border-2.5 border-ink shadow-[0_5px_0_#2A2238] rounded-full bg-[#FF6B8B] text-ink hover:bg-[#FF4F77] hover:translate-y-[2px] hover:shadow-[0_3px_0_#2A2238] active:translate-y-[5px] active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
            >
              See tonight’s trays
            </a>
            <a
              href="#flow"
              className="inline-block cursor-pointer font-[800_16px_'Nunito',sans-serif] px-5 py-3 border-2.5 border-ink shadow-[0_5px_0_#2A2238] rounded-full bg-white text-ink hover:bg-[#FFF0B8] transition-colors"
            >
              How it works
            </a>
          </div>
        </div>
        </FadeUp>
        <div className="flex-1 flex flex-col items-center gap-4 md:gap-6">
          <svg viewBox="0 0 360 250" width="100%" style={{ maxWidth: 440 }} aria-hidden="true">
            <circle cx="290" cy="50" r="34" fill={BUTTER} stroke={PLUM} strokeWidth="3" />
            <circle cx="302" cy="42" r="28" fill="#FFE7DA" />
            <rect x="40" y="90" width="260" height="140" rx="14" fill="#fff" stroke={PLUM} strokeWidth="3" />
            <path d="M30 90 L50 50 H290 L310 90Z" fill={ROSE} stroke={PLUM} strokeWidth="3" />
            <path d="M90 50 L80 90 M130 50 L130 90 M170 50 L170 90 M210 50 L220 90 M250 50 L260 90" stroke={PLUM} strokeWidth="3" />
            <rect x="70" y="120" width="100" height="70" rx="10" fill={BUTTER} stroke={PLUM} strokeWidth="3" />
            <ellipse cx="105" cy="170" rx="22" ry="12" fill="#E9A25B" />
            <ellipse cx="145" cy="172" rx="16" ry="10" fill="#D98F4E" />
            <rect x="200" y="120" width="70" height="110" rx="10" fill={SKY} stroke={PLUM} strokeWidth="3" />
            <circle cx="256" cy="178" r="4" fill={PLUM} />
            <text x="170" y="82" textAnchor="middle" fontFamily="Fredoka" fontWeight="700" fontSize={22} fill={PLUM}>
              OPEN LATE
            </text>
          </svg>
          <div className="w-full max-w-md border-2.5 border-ink rounded-[28px] p-5 shadow-[0_7px_0_#2A2238] flex items-center gap-4" style={{ backgroundColor: clockState.open ? LILAC : BUTTER }}>
            <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden="true">
              <circle cx="28" cy="28" r="26" fill="#fff" stroke={PLUM} strokeWidth="2.5" />
              {clockState.open ? (
                <>
                  <circle cx="26" cy="29" r="13" fill={LILAC} />
                  <circle cx="33" cy="24" r="12" fill="#fff" />
                </>
              ) : (
                <circle cx="28" cy="28" r="12" fill="#FFC93C" />
              )}
            </svg>
            <div className="flex-1">
              <div className="text-[13px] font-bold tracking-wider text-ink">
                NIGHTBITE CLOCK · IST
              </div>
              <div className="font-[var(--font-fredoka)] text-xl font-bold text-ink">
                {clockState.main}
              </div>
              <div className="text-sm font-bold text-ink">{clockState.sub}</div>
            </div>
            <button
              className="cursor-pointer rounded-full bg-white border-2 border-ink px-3 py-1.5 text-xs font-bold hover:border-[#6B6377] hover:text-ink"
              onClick={() => setPreviewOpen((v) => !v)}
            >
              {previewOpen ? "Live time" : "Preview open"}
            </button>
          </div>
        </div>
      </section>

      {/* Marquee Strip */}
      <div className="overflow-hidden bg-ink py-4">
        <div className="flex gap-8 whitespace-nowrap animate-marquee font-[var(--font-fredoka)] text-[18px] text-butter">
          <span>Visible items ✦ Short local handoff ✦ Repeat the loop ✦ Pickup first ✦ Still warm, still good ✦ Collect before close ✦</span>
          <span>Visible items ✦ Short local handoff ✦ Repeat the loop ✦ Pickup first ✦ Still warm, still good ✦ Collect before close ✦</span>
        </div>
      </div>

      {/* Trays */}
      <section id="trays" className="py-12 md:py-20 px-4 sm:px-6 bg-butter">
        <div className="max-w-7xl mx-auto">
          <div className="text-xs font-bold tracking-widest text-ink mb-2">
            01 · FRESH FROM THE COUNTER
          </div>
          <h2 className="font-[var(--font-fredoka)] text-[clamp(34px,5vw,58px)] font-bold text-ink mb-1">
            Tonight’s trays
          </h2>
          <p className="text-lg text-ink mb-8">
            Sample listings. Tap a filter, switch the handoff, and reserve one.
          </p>
          <div className="flex gap-4 flex-wrap items-center mb-8">
            {CATS.map((c) => (
              <button
                key={c}
                className={`cursor-pointer rounded-full border-2.5 border-ink px-4 py-2 text-sm font-bold ${cat === c ? `bg-[#FF6B8B]` : "bg-white"}`}
                onClick={() => setCat(c)}
              >
                {c}
              </button>
            ))}
            <span className="flex-1"></span>
            <button
              className={`cursor-pointer rounded-full border-2.5 border-ink px-4 py-2 text-sm font-bold ${mode === "pickup" ? "bg-[#FF6B8B]" : "bg-white"}`}
              onClick={() => setMode("pickup")}
            >
              Pickup
            </button>
            <button
              className={`cursor-pointer rounded-full border-2.5 border-ink px-4 py-2 text-sm font-bold ${mode === "delivery" ? "bg-[#FF6B8B]" : "bg-white"}`}
              onClick={() => setMode("delivery")}
            >
              Delivery
            </button>
          </div>
          <div className="flex gap-6 flex-wrap">
            {filteredItems.map((item) => (
              <StaggerItem key={item.name}>
                <div
                key={item.name}
                className={`flex-1 basis-[270px] max-w-[400px] border-2.5 border-ink rounded-[32px] p-5 shadow-[0_7px_0_#2A2238] hover:transform hover:-translate-6 hover:-rotate-1 transition-transform duration-200`}
                style={{ backgroundColor: item.tint }}
              >
                <div className="flex justify-between">
                  <span className="tag">Sample</span>
                  <span className="tag">{item.leftLabel}</span>
                </div>
                <svg viewBox="0 0 120 120" width="130" height="130" className="mx-auto my-2 block" aria-hidden="true">
                  <circle cx="60" cy="60" r="54" fill="#fff" stroke={PLUM} strokeWidth="2.5" />
                  {item.isBun && (
                    <>
                      <circle cx="60" cy="60" r="28" fill="#D98F4E" />
                      <path d="M42 56 Q60 40 78 58 M44 70 Q62 56 78 70" stroke="#FFE2B8" strokeWidth="5" fill="none" strokeLinecap="round" />
                    </>
                  )}
                  {item.isCro && (
                    <path d="M24 74 Q60 24 96 74 Q78 60 60 60 Q42 60 24 74Z" fill="#E9A25B" />
                  )}
                  {item.isLoaf && (
                    <>
                      <rect x="26" y="44" width="68" height="36" rx="18" fill="#C8803F" />
                      <path d="M44 50 L52 74 M60 48 L66 76 M76 50 L82 74" stroke="#F0C98F" strokeWidth="4" strokeLinecap="round" fill="none" />
                    </>
                  )}
                  {item.isBrown && (
                    <>
                      <rect x="34" y="38" width="52" height="44" rx="8" fill="#6B3E26" />
                      <circle cx="48" cy="52" r="5" fill="#D9A066" />
                      <circle cx="68" cy="62" r="5" fill="#D9A066" />
                    </>
                  )}
                  {item.isTart && (
                    <>
                      <circle cx="60" cy="62" r="28" fill="#E9A25B" />
                      <circle cx="60" cy="62" r="20" fill={STRAWBERRY} />
                      <circle cx="52" cy="58" r="5" fill="#fff" />
                      <circle cx="66" cy="66" r="5" fill="#fff" />
                    </>
                  )}
                  {item.isPuff && (
                    <path d="M60 34 L92 80 H28Z" fill="#E9A25B" stroke="#B9702E" strokeWidth="3" strokeLinejoin="round" />
                  )}
                </svg>
                <h3 className="font-[var(--font-fredoka)] text-xl font-bold text-ink mb-1">{item.name}</h3>
                <div className="text-sm text-ink mb-4">{item.handoff}</div>
                <div className="flex justify-between items-center">
                  <span className="font-[var(--font-fredoka)] text-2xl font-bold text-ink">{item.price}</span>
                  {item.isReserved ? (
                    <span className="tag bg-mint text-ink text-sm">Reserved ✓</span>
                  ) : item.soldOut ? (
                    <span className="tag text-ink text-sm">Sold out</span>
                  ) : item.canReserve ? (
                    <button
                      className="inline-block cursor-pointer font-[800_16px_'Nunito',sans-serif] px-4 py-2 border-2.5 border-ink shadow-[0_5px_0_#2A2238] rounded-full bg-[#FF6B8B] text-ink hover:bg-[#FF4F77] transition-colors"
                      onClick={item.reserve}
                    >
                      Reserve
                    </button>
                  ) : null}
                </div>
              </div>
              </StaggerItem>
            ))}
          </div>
        </div>
      </section>

      {/* Merchant Flow */}
      <section id="flow" className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-xs font-bold tracking-widest text-ink mb-2">
            02 · FOR BAKERIES
          </div>
          <h2 className="font-[var(--font-fredoka)] text-[clamp(34px,5vw,58px)] font-bold text-ink mb-1">
            List what’s left. One minute.
          </h2>
          <p className="text-lg text-ink mb-6">Tap each step to see the closing flow.</p>
          <div className="flex gap-3 flex-wrap mb-6">
            {[
              { label: "1 · List the real item", click: () => setStep(1) },
              { label: "2 · Set the handoff", click: () => setStep(2) },
              { label: "3 · Confirm and close", click: () => setStep(3) },
            ].map((b, i) => (
              <button
                key={i}
                className={`cursor-pointer rounded-full border-2.5 border-ink px-4 py-2 text-sm font-bold ${step === i + 1 ? "bg-[#FF6B8B]" : "bg-white"}`}
                onClick={b.click}
              >
                {b.label}
              </button>
            ))}
          </div>
          <div className="h-4 rounded-full border-2.5 border-ink bg-white overflow-hidden w-[760px] mx-auto">
            <div
              className="h-full bg-[#FF6B8B] border-r-2.5 border-ink transition-all duration-500 ease-[cubic-bezier(.3,1.4,.5,1)]"
              style={{ width: `${step * 33.34}%` }}
            />
          </div>
          <div className="panel mt-6 max-w-[700px] bg-lilac rounded-[32px] p-7 shadow-[0_7px_0_#2A2238] border-2.5 border-ink">
            {step === 1 && (
              <>
                <h3 className="font-[var(--font-fredoka)] text-xl font-bold text-ink mb-2">
                  Pick the item, price and count
                </h3>
                <p className="text-lg text-ink">
                  Choose what is genuinely left from your menu. You set the price. Nothing else to fill in.
                </p>
              </>
            )}
            {step === 2 && (
              <>
                <h3 className="font-[var(--font-fredoka)] text-xl font-bold text-ink mb-2">
                  Pickup first, delivery if it works
                </h3>
                <p className="text-lg text-ink">
                  Set a handoff time. Turn on local delivery only for items and areas where it makes sense.
                </p>
              </>
            )}
            {step === 3 && (
              <>
                <h3 className="font-[var(--font-fredoka)] text-xl font-bold text-ink mb-2">
                  Confirm, then lock up
                </h3>
                <p className="text-lg text-ink">
                  You stay in control of price and handoff, and daytime selling is untouched. Done in about 60 seconds.
                </p>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Product Principles */}
      <section className="py-12 md:py-20 px-4 sm:px-6 bg-mint">
        <h2 className="font-[var(--font-fredoka)] text-[clamp(34px,5vw,58px)] font-bold text-ink text-center mb-8">
          Built to protect the daytime
        </h2>
        <div className="flex gap-6 flex-wrap justify-center">
          {[
            {
              title: "For customers",
              bg: WHITE,
              items: [
                "See the real item — no blind bags.",
                "Check price, quantity, and handoff time before ordering.",
                "Choose pickup, or local delivery where it works locally.",
                "Order only inside 9:30 PM – 11:30 PM.",
              ],
            },
            {
              title: "For bakeries",
              bg: ROSE,
              items: [
                "List only what is genuinely left",
                "You control price and handoff",
                "Normal daytime selling stays protected",
              ],
            },
            {
              title: "The rules",
              bg: SKY,
              items: ["No blind bags.", "No warehouse.", "No NightBite inventory purchases."],
            },
          ].map((panel) => (
            <div key={panel.title} className="panel rounded-[32px] p-7 shadow-[0_7px_0_#2A2238] border-2.5 border-ink flex flex-col min-w-[300px] max-w-md" style={{ backgroundColor: panel.bg }}>
              <h3 className="font-[var(--font-fredoka)] text-lg font-bold text-ink mb-3">{panel.title}</h3>
              <div className="text-lg leading-relaxed text-ink space-y-2">
                {panel.items.map((item, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span className="text-ink font-bold">✓</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* The First Test */}
      <section className="py-12 md:py-20 px-4 sm:px-6 bg-peach">
        <div className="text-xs font-bold tracking-widest text-ink mb-4">
          03 · THE FIRST TEST
        </div>
        <h2 className="font-[var(--font-fredoka)] text-[clamp(34px,5vw,58px)] font-bold text-ink mb-6">
          Prove the loop in one neighbourhood
        </h2>
        <div className="flex gap-6 flex-wrap justify-center">
          <div className="panel bg-white rounded-[32px] p-6 shadow-[0_7px_0_#2A2238] border-2.5 border-ink flex-1 basis-[360px] max-w-sm">
            <div className="flex gap-6 flex-wrap">
              <div>
                <div className="font-[var(--font-fredoka)] text-[44px] font-bold text-ink">0 / 15</div>
                <div className="text-sm font-bold text-ink">Bakeries</div>
              </div>
              <div>
                <div className="font-[var(--font-fredoka)] text-[44px] font-bold text-ink">0</div>
                <div className="text-sm font-bold text-ink">Orders</div>
              </div>
              <div>
                <div className="font-[var(--font-fredoka)] text-[44px] font-bold text-ink">—</div>
                <div className="text-sm font-bold text-ink">Repeat use</div>
              </div>
            </div>
            <p className="text-sm font-bold text-ink mt-4">
              Honest status: the pilot has not started. The tracker will not pretend otherwise.
            </p>
          </div>
          <div className="panel bg-butter rounded-[32px] p-6 shadow-[0_7px_0_#2A2238] border-2.5 border-ink flex-1 basis-[360px] max-w-sm">
            <h3 className="font-[var(--font-fredoka)] text-lg font-bold text-ink mb-2">The loop</h3>
            <div className="flex gap-2 flex-wrap mb-2">
              <span className="tag bg-mint">Recovered sale</span>
              <span className="tag bg-lilac">Local demand</span>
              <span className="tag bg-rose">Small share</span>
              <span className="tag bg-sky">Reinvest</span>
            </div>
            <p className="text-sm text-ink mb-2">
              Planning assumption: a 20% share of completed sales, to be validated in the pilot. Not a proven rate.
            </p>
          </div>
        </div>
      </section>

      {/* Join */}
      <section id="join" className="py-20 px-4 sm:px-6">
        <div className="panel bg-lilac rounded-[32px] p-8 max-w-[640px] mx-auto shadow-[0_7px_0_#2A2238] border-2.5 border-ink">
          <h2 className="font-[var(--font-fredoka)] text-[clamp(30px,4.5vw,48px)] font-bold text-ink mb-4">
            Join the pilot
          </h2>
          <div className="flex gap-3 flex-wrap mb-6">
            <button
              className={`cursor-pointer rounded-full border-2.5 border-ink px-4 py-2 text-sm font-bold ${role === "bakery" ? "bg-[#FF6B8B]" : "bg-white"}`}
              onClick={() => setRole("bakery")}
            >
              I run a bakery
            </button>
            <button
              className={`cursor-pointer rounded-full border-2.5 border-ink px-4 py-2 text-sm font-bold ${role === "hungry" ? "bg-[#FF6B8B]" : "bg-white"}`}
              onClick={() => setRole("hungry")}
            >
              I’m hungry at 10 PM
            </button>
          </div>

          {!sent && (
            <>
              <div className="mb-3">
                <label className="block text-xs font-bold text-ink mb-1">Your name</label>
                <input
                  className="w-full border-2.5 border-ink rounded-[16px] p-3 text-sm font-bold bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              {role === "bakery" && (
                <>
                  <div className="mb-3">
                    <label className="block text-xs font-bold text-ink mb-1">Bakery name</label>
                    <input
                      className="w-full border-2.5 border-ink rounded-[16px] p-3 text-sm font-bold bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
                      placeholder="Bakery name"
                      value={bakeryFields.businessName}
                      onChange={(e) => setBakeryFields({ ...bakeryFields, businessName: e.target.value })}
                    />
                  </div>
                  <div className="mb-3">
                    <label className="block text-xs font-bold text-ink mb-1">WhatsApp number</label>
                    <input
                      className="w-full border-2.5 border-ink rounded-[16px] p-3 text-sm font-bold bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
                      placeholder="WhatsApp number"
                      value={bakeryFields.whatsapp}
                      onChange={(e) => setBakeryFields({ ...bakeryFields, whatsapp: e.target.value })}
                    />
                  </div>
                </>
              )}
              {role === "hungry" && (
                <div className="mb-3">
                  <label className="block text-xs font-bold text-ink mb-1">Email address</label>
                  <input
                    className="w-full border-2.5 border-ink rounded-[16px] p-3 text-sm font-bold bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              )}
              <div className="mb-3">
                <label className="block text-xs font-bold text-ink mb-1">Area</label>
                <input
                  className="w-full border-2.5 border-ink rounded-[16px] p-3 text-sm font-bold bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint"
                  placeholder="Area"
                  value={formData.area}
                  onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                />
              </div>
              <input
                type="text"
                className="hidden"
                name="website"
                value={formData.hp}
                onChange={(e) => setFormData({ ...formData, hp: e.target.value })}
              />
              {formError && (
                <p className="mt-3 text-sm text-amber" role="alert">{formError}</p>
              )}
              <div className="mt-4">
                <button
                  className="inline-block cursor-pointer font-[800_16px_'Nunito',sans-serif] px-5 py-3 border-2.5 border-ink shadow-[0_5px_0_#2A2238] rounded-full bg-[#FF6B8B] text-ink hover:bg-[#FF4F77] hover:translate-y-[2px] hover:shadow-[0_3px_0_#2A2238] active:translate-y-[5px] active:shadow-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint disabled:opacity-50 disabled:cursor-not-allowed"
                  onClick={handleSubmit}
                  disabled={submitting}
                >
                  {submitting ? (
                    <>
                      <span aria-hidden="true" className="inline-block h-4 w-4 rounded-full border-2 border-current border-t-transparent align-[-0.4em] mr-2 animate-spin motion-reduce:animate-none" />
                      Joining...
                    </>
                  ) : (
                    "Join the waitlist"
                  )}
                </button>
              </div>
            </>
          )}
          {sent && (
            <p className="font-[var(--font-fredoka)] text-2xl font-bold text-ink mt-8">
              <span aria-hidden="true" className="mr-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-mint border-2.5 border-ink align-middle text-base">✓</span>You’re on the list. We’ll be in touch before the pilot starts.
            </p>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-ink text-butter py-12 px-4 sm:px-6">
        <div className="flex flex-col items-center gap-4 text-center">
          <span className="font-[var(--font-fredoka)] text-xl font-bold tracking-tight">nightbite</span>
          <p className="leading-relaxed">
            A connector marketplace. It does not buy, store or resell food. Ghaziabad, Uttar Pradesh is the first pilot area.
          </p>
          <nav className="flex gap-6" aria-label="Footer links">
            <a href="/privacy" className="hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint">Privacy</a>
            <a href="/terms" className="hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint">Terms</a>
            <a href="/contact" className="hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mint">Contact</a>
          </nav>
        </div>
      </footer>

      <style jsx>{`
        .btn {
          display: inline-block;
          cursor: pointer;
          font: 800 16px 'Nunito', sans-serif;
          padding: 13px 24px;
          border-radius: 99px;
          background: #FF6B8B;
          color: #2A2238;
          border: 2.5px solid #2A2238;
          box-shadow: 0 5px 0 #2A2238;
          text-decoration: none;
          transition: transform 0.12s, box-shadow 0.12s;
        }
        .btn:hover {
          transform: translateY(2px);
          box-shadow: 0 3px 0 #2A2238;
        }
        .btn:active {
          transform: translateY(5px);
          box-shadow: 0 0 0 #2A2238;
        }
        .card:hover {
          transform: translateY(-6px) rotate(-1.2deg);
        }
        .chip {
          cursor: pointer;
          font: 800 15px 'Nunito', sans-serif;
          padding: 10px 18px;
          border-radius: 99px;
          border: 2.5px solid #2A2238;
          color: #2A2238;
        }
        .tag {
          display: inline-block;
          padding: 5px 12px;
          border-radius: 99px;
          font-size: 13px;
          font-weight: 800;
          border: 2px solid #2A2238;
          background: #fff;
        }
        .input {
          width: 100%;
          box-sizing: border-box;
          padding: 13px 16px;
          border-radius: 16px;
          border: 2.5px solid #2A2238;
          font: 700 16px 'Nunito', sans-serif;
          background: #fff;
        }
        @keyframes bob {
          0%, 100% { transform: translate(0, 0) rotate(-4deg); }
          50% { transform: translate(0, -14px) rotate(4deg); }
        }
        @keyframes mq {
          to { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: mq 26s linear infinite;
        }
        .bob {
          animation: bob 3.6s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-marquee, .bob {
            animation: none;
          }
        }
      `}</style>
    </div>
  )
}
