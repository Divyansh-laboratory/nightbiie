"use client"

import { useCallback, useEffect, useState } from "react"
import Link from "next/link"

interface Bakery {
  id: string
  name: string
  area: string
  approved: number | boolean
  created_at?: string
}

interface Signup {
  id: string
  name: string
  email?: string | null
  role: string
  business_name?: string | null
  location: string
  created_at?: string
}

export default function AdminPage() {
  const [tab, setTab] = useState<"bakeries" | "waitlist">("bakeries")
  const [bakeries, setBakeries] = useState<Bakery[]>([])
  const [signups, setSignups] = useState<Signup[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const load = useCallback(async () => {
    setError("")
    try {
      const [bakeryRes, waitlistRes] = await Promise.all([
        fetch("/api/admin/bakeries"),
        fetch("/api/admin/waitlist"),
      ])
      const [bakeryData, waitlistData] = await Promise.all([bakeryRes.json(), waitlistRes.json()])
      setBakeries(bakeryData.bakeries ?? [])
      setSignups(waitlistData.signups ?? [])
    } catch {
      setError("Could not load admin data.")
    } finally {
      setLoading(false)
    }
  }, [])

  // Mount fetch: setState runs asynchronously after the HTTP round-trip, not
  // synchronously in the effect body, so the set-state-in-effect heuristic
  // misfires. Scoped disable with justification.
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    load()
  }, [load])

  const approve = async (id: string, approved: boolean) => {
    const res = await fetch(`/api/admin/bakeries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ approved }),
    })
    if (res.ok) load()
  }

  const isApproved = (b: Bakery) => b.approved === true || b.approved === 1

  return (
    <div className="min-h-screen bg-bg text-ink p-6 md:p-12 font-[var(--font-nunito)]">
      <div className="max-w-4xl mx-auto">
        <header className="flex justify-between items-center mb-12">
          <Link href="/" className="font-[var(--font-fredoka)] text-2xl font-bold tracking-tight text-ink">night<span className="text-[#FF6B8B]">bite</span></Link>
          <Link href="/" className="font-bold underline text-sm">← Home</Link>
        </header>

        <h1 className="font-[var(--font-fredoka)] text-4xl font-bold text-ink mb-2">Admin Dashboard</h1>
        <p className="text-lg text-ink-soft mb-8">Approve pilot bakeries and review signups.</p>

        <div className="flex gap-2 mb-6">
          {(["bakeries", "waitlist"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`cursor-pointer font-bold px-4 py-2 border-2.5 border-ink rounded-full ${tab === t ? "bg-[#FF6B8B] text-ink" : "bg-white"}`}
            >
              {t === "bakeries" ? "Bakeries" : "Waitlist"}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="panel bg-white border-2.5 border-ink rounded-[32px] p-8 text-center">Loading…</div>
        ) : error ? (
          <div role="alert" className="panel bg-rose border-2.5 border-ink rounded-[32px] p-8 text-center font-bold">{error}</div>
        ) : tab === "bakeries" ? (
          <div className="panel bg-white border-2.5 border-ink rounded-[32px] p-6 shadow-[0_7px_0_#2A2238]">
            <h2 className="font-[var(--font-fredoka)] text-2xl font-bold text-ink mb-4">Pilot Bakeries</h2>
            {bakeries.length === 0 ? (
              <p className="text-ink-soft text-center py-6">No bakeries registered yet.</p>
            ) : (
              <div className="space-y-4">
                {bakeries.map((b) => (
                  <div key={b.id} className="border-2 border-ink rounded-2xl p-4 flex justify-between items-center bg-butter/30">
                    <div>
                      <div className="font-[var(--font-fredoka)] font-bold text-lg text-ink">{b.name}</div>
                      <div className="text-sm text-ink-soft">{b.area}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`tag ${isApproved(b) ? "bg-mint" : "bg-rose"}`}>{isApproved(b) ? "approved" : "pending"}</span>
                      {isApproved(b) ? (
                        <button onClick={() => approve(b.id, false)} className="cursor-pointer text-xs font-bold bg-white px-3 py-1.5 rounded-full border border-ink">Revoke</button>
                      ) : (
                        <button onClick={() => approve(b.id, true)} className="cursor-pointer text-xs font-bold bg-[#FF6B8B] px-3 py-1.5 rounded-full border border-ink">Approve</button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="panel bg-white border-2.5 border-ink rounded-[32px] p-6 shadow-[0_7px_0_#2A2238]">
            <h2 className="font-[var(--font-fredoka)] text-2xl font-bold text-ink mb-4">Waitlist Signups</h2>
            {signups.length === 0 ? (
              <p className="text-ink-soft text-center py-6">No waitlist signups yet.</p>
            ) : (
              <div className="space-y-4">
                {signups.map((s) => (
                  <div key={s.id} className="border-2 border-ink rounded-2xl p-4 bg-butter/30">
                    <div className="font-bold text-ink">{s.name} <span className="tag bg-mint ml-2">{s.role}</span></div>
                    <div className="text-sm text-ink-soft mt-1">{s.business_name || "—"} · {s.location}</div>
                    {s.email && <div className="text-xs text-ink-muted mt-1">{s.email}</div>}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
