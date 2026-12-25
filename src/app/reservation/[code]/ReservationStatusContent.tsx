"use client"

import { useState, useEffect, use } from "react"
import Link from "next/link"

interface Reservation {
  id: string
  reservationCode: string
  customerName: string
  status: string
  itemName: string
  price: number
  handoffTime: string
}

export default function ReservationStatusContent({
  params,
}: {
  params: Promise<{ code: string }>
}) {
  const { code } = use(params)
  const [reservation, setReservation] = useState<Reservation | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  const fetchReservation = async () => {
    try {
      const res = await fetch(`/api/reservations/${code}`)
      const data = await res.json()
      if (res.ok && data.success) {
        setReservation(data.reservation)
      } else {
        setError(data.error || "Reservation not found.")
      }
    } catch {
      setError("Failed to load reservation.")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    // Dependency-driven fetch: setState runs asynchronously after the HTTP
    // round-trip, not synchronously in the effect body, so the
    // set-state-in-effect heuristic misfires. Scoped disable with justification.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchReservation()
  }, [code])

  const handleCancel = async () => {
    if (!confirm("Are you sure you want to cancel this reservation?")) return
    try {
      const res = await fetch(`/api/reservations/${code}`, { method: "DELETE" })
      if (res.ok) {
        fetchReservation()
      }
    } catch {
      // ignore
    }
  }

  return (
    <div className="min-h-screen bg-bg text-ink flex flex-col justify-center items-center p-6 font-[var(--font-nunito)]">
      <div className="panel bg-white border-2.5 border-ink rounded-[32px] p-8 max-w-md w-full shadow-[0_7px_0_#2A2238] text-center">
        <Link href="/" className="font-[var(--font-fredoka)] text-2xl font-bold inline-block mb-6">
          night<span className="text-[#FF6B8B]">bite</span>
        </Link>

        {loading ? (
          <p className="py-8 text-ink-muted">Loading reservation status...</p>
        ) : error ? (
          <div>
            <p className="text-lg font-bold text-[#FF6B8B] mb-4">{error}</p>
            <Link href="/trays" className="inline-block font-bold text-sm underline">Browse Tonight&apos;s Trays</Link>
          </div>
        ) : reservation ? (
          <div>
            <div className="bg-butter/50 border-2.5 border-ink rounded-[20px] p-6 mb-6">
              <span className="tag text-xs mb-2 inline-block bg-mint">Status: {reservation.status}</span>
              <h1 className="font-[var(--font-fredoka)] text-3xl font-bold tracking-widest my-2">{reservation.reservationCode}</h1>
              <p className="text-lg font-bold text-ink">{reservation.itemName}</p>
              <p className="text-sm text-ink-soft">₹{reservation.price} · Pickup {reservation.handoffTime}</p>
            </div>

            <p className="text-xs text-ink-muted mb-6">Reserved for {reservation.customerName}. Pay at pickup counter.</p>

            {reservation.status === "active" && (
              <button
                onClick={handleCancel}
                className="w-full cursor-pointer font-[800_16px_'Nunito',sans-serif] px-5 py-3 border-2.5 border-ink shadow-[0_5px_0_#2A2238] rounded-full bg-rose text-ink hover:opacity-95 transition-all mb-4"
              >
                Cancel Reservation
              </button>
            )}

            <Link href="/trays" className="inline-block font-bold text-sm underline text-ink">
              ← Back to Trays
            </Link>
          </div>
        ) : null}
      </div>
    </div>
  )
}
