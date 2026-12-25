"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { Ticker } from "@/components/ui/Motion"

interface Tray {
  id: string
  name: string
  price: number
  quantity: number
  pickup_time: string
  category: string
  bakery_name: string
  bakery_area: string
}

export default function TraysPage() {
  const [items, setItems] = useState<Tray[]>([])
  const [category, setCategory] = useState("All")
  const [selected, setSelected] = useState<Tray | null>(null)
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [code, setCode] = useState("")
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState("")
  const reduced = useReducedMotion()

  useEffect(() => {
    fetch("/api/trays")
      .then((res) => res.json())
      .then((data) => setItems(data.items || []))
      .catch(() => setError("Could not load tonight's trays."))
      .finally(() => setLoading(false))
  }, [])

  const filtered = useMemo(
    () => category === "All" ? items : items.filter((item) => item.category === category),
    [category, items]
  )

  const tickerItems = useMemo(
    () => items.filter((i) => i.quantity > 0).map((i) => `${i.name} · ${i.bakery_name} · ${i.pickup_time}`),
    [items]
  )

  const closeDrawer = () => { setSelected(null); setName(""); setPhone("") }

  const reserve = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!selected) return
    setSubmitting(true)
    setError("")
    try {
      const res = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ item_id: selected.id, name, phone }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || "Reservation failed.")
      setCode(data.reservation.code)
      setSelected(null)
      setItems((current) => current.map((item) => item.id === selected.id ? { ...item, quantity: item.quantity - 1 } : item).filter((item) => item.quantity > 0))
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Reservation failed.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-bg text-ink p-6 md:p-12 font-[var(--font-nunito)]">
      <div className="max-w-5xl mx-auto">
        <header className="flex justify-between items-center mb-12">
          <Link href="/" className="font-[var(--font-fredoka)] text-2xl font-bold tracking-tight text-ink">night<span className="text-[#FF6B8B]">bite</span></Link>
          <Link href="/" className="font-bold underline text-sm">← Home</Link>
        </header>

        <h1 className="font-[var(--font-fredoka)] text-4xl font-bold text-ink mb-2">Tonight&apos;s Active Trays</h1>
        <p className="text-lg text-ink-soft mb-4">Ghaziabad Pilot Area · Order window 9:30 PM – 11:30 PM IST</p>

        {tickerItems.length > 0 && (
          <div className="ticker overflow-hidden rounded-full border-2 border-ink bg-white px-3 py-2 mb-6 text-sm font-bold" aria-label="Tonight's pickups">
            <Ticker items={tickerItems} />
          </div>
        )}

        <div className="flex flex-wrap gap-2 mb-8" aria-label="Tray categories">
          {["All", "Bakery", "Dessert", "Savoury"].map((value) => (
            <button key={value} onClick={() => setCategory(value)} className={`cursor-pointer tag border-2 border-ink transition-colors ${category === value ? "bg-[#FF6B8B]" : "bg-white"}`}>{value}</button>
          ))}
        </div>

        {code ? (
          <div className="panel bg-mint border-2.5 border-ink rounded-[32px] p-8 text-center shadow-[0_7px_0_#2A2238]">
            <h2 className="font-[var(--font-fredoka)] text-3xl font-bold mb-2">Reservation Confirmed</h2>
            <p className="text-lg mb-4">Your pickup code is:</p>
            <div className="font-[var(--font-fredoka)] text-4xl font-bold bg-white border-2.5 border-ink rounded-2xl py-4 max-w-xs mx-auto mb-6">{code}</div>
            <p className="text-sm text-ink-soft mb-6">Pay at pickup. Show this code at the bakery counter.</p>
            <Link href={`/reservation/${code}`} className="font-bold underline">View reservation status</Link>
          </div>
        ) : loading ? (
          <div className="panel bg-white border-2.5 border-ink rounded-[32px] p-8 text-center">Loading tonight&apos;s trays...</div>
        ) : error ? (
          <div role="alert" className="panel bg-rose border-2.5 border-ink rounded-[32px] p-8 text-center font-bold">{error}</div>
        ) : filtered.length === 0 ? (
          <div className="panel bg-white border-2.5 border-ink rounded-[32px] p-8 text-center"><h2 className="font-[var(--font-fredoka)] text-2xl font-bold">No trays active right now</h2><p className="text-ink-soft mt-2">Check back during tonight&apos;s closing window.</p></div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {filtered.map((item, index) => (
              <motion.div
                key={item.id}
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: reduced ? 0 : Math.min(index, 6) * 0.06, ease: "easeOut" }}
                className="panel bg-white border-2.5 border-ink rounded-[32px] p-6 shadow-[0_7px_0_#2A2238]"
              >
                <div className="flex justify-between items-center mb-3"><span className="tag bg-mint">Available</span><span className="tag">{item.quantity} left</span></div>
                <h3 className="font-[var(--font-fredoka)] text-2xl font-bold mb-1">{item.name}</h3>
                <p className="text-sm text-ink-soft mb-1">{item.bakery_name} · {item.bakery_area}</p>
                <p className="text-sm text-ink-soft mb-4">Pickup at {item.pickup_time}</p>
                <div className="flex justify-between items-center"><span className="font-[var(--font-fredoka)] text-2xl font-bold">₹{item.price}</span><button onClick={() => setSelected(item)} className="cursor-pointer font-bold px-5 py-2.5 border-2.5 border-ink shadow-[0_5px_0_#2A2238] rounded-full bg-[#FF6B8B]">Reserve Now</button></div>
              </motion.div>
            ))}
          </div>
        )}

        <AnimatePresence>
          {selected && (
            <motion.div
              key="drawer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduced ? 0 : 0.2 }}
              className="fixed inset-0 bg-ink/40 flex items-end md:items-center justify-center p-4 z-50"
              role="dialog"
              aria-modal="true"
              onClick={closeDrawer}
            >
              <motion.form
                onSubmit={reserve}
                initial={{ y: reduced ? 0 : 32, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: reduced ? 0 : 24, opacity: 0 }}
                transition={{ duration: reduced ? 0 : 0.25, ease: "easeOut" }}
                onClick={(event) => event.stopPropagation()}
                className="panel bg-white border-2.5 border-ink rounded-[32px] p-6 w-full max-w-md shadow-[0_7px_0_#2A2238]"
              >
                <div className="flex justify-between mb-4"><h2 className="font-[var(--font-fredoka)] text-2xl font-bold">Reserve {selected.name}</h2><button type="button" onClick={closeDrawer} aria-label="Close">×</button></div>
                <p className="text-sm text-ink-soft mb-4">Pay at pickup. We only use your phone to help the bakery identify your reservation.</p>
                <input required value={name} onChange={(event) => setName(event.target.value)} placeholder="Your name" className="w-full border-2 border-ink rounded-xl p-3 mb-3" />
                <input required type="tel" value={phone} onChange={(event) => setPhone(event.target.value)} placeholder="Phone number" className="w-full border-2 border-ink rounded-xl p-3 mb-4" />
                <button disabled={submitting} className="w-full cursor-pointer font-bold px-5 py-3 border-2.5 border-ink rounded-full bg-[#FF6B8B]">{submitting ? "Reserving..." : "Confirm reservation"}</button>
              </motion.form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
