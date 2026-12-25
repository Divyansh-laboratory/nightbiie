"use client"

import { useState, useEffect } from "react"
import Link from "next/link"

interface Item {
  id: string
  name: string
  price: number
  quantity: number
  handoffTime: string
  category: string
  isCollected: number
}

export default function BakeryDashboardPage() {
  const [items, setItems] = useState<Item[]>([])
  const [name, setName] = useState("")
  const [price, setPrice] = useState("")
  const [quantity, setQuantity] = useState("")
  const [handoffTime, setHandoffTime] = useState("11:15 PM")
  const [category, setCategory] = useState("Bakery")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  const fetchItems = () => {
    fetch("/api/bakery/items")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setItems(data.items ?? [])
      })
      .catch(() => setError("Failed to load items."))
  }

  useEffect(() => {
    fetchItems()
  }, [])

  const handleListItem = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setSuccess("")
    setLoading(true)
    try {
      const res = await fetch("/api/bakery/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          price: Number(price),
          quantity: Number(quantity),
          handoffTime,
          category,
        }),
      })
      const data = await res.json()
      if (res.ok && data.success) {
        setSuccess("Item listed successfully!")
        setName("")
        setPrice("")
        setQuantity("")
        fetchItems()
      } else {
        setError(data.error || "Failed to list item.")
      }
    } catch {
      setError("Network error.")
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateStatus = async (id: string, isCollected: number) => {
    try {
      await fetch(`/api/bakery/items/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isCollected }),
      })
      fetchItems()
    } catch {
      // ignore
    }
  }

  const handleCloseNight = async () => {
    if (!confirm("Are you sure you want to close the night and archive remaining stock?")) return
    try {
      await fetch("/api/bakery/close-night", { method: "POST" })
      fetchItems()
    } catch {
      // ignore
    }
  }

  return (
    <div className="min-h-screen bg-bg text-ink flex flex-col font-[var(--font-nunito)] p-6 md:p-12 max-w-5xl mx-auto">
      <header className="flex justify-between items-center mb-8 bg-white border-2.5 border-ink rounded-full px-6 py-3 shadow-[0_5px_0_#2A2238]">
        <Link href="/" className="font-[var(--font-fredoka)] text-xl font-bold">
          night<span className="text-[#FF6B8B]">bite</span> <span className="text-sm font-normal">· Bakery Dashboard</span>
        </Link>
        <button
          onClick={handleCloseNight}
          className="cursor-pointer font-bold text-xs px-4 py-2 border-2.5 border-ink rounded-full bg-[#FFF0B8] hover:bg-[#FFE7DA]"
        >
          Close Night & Archive
        </button>
      </header>

      <div className="grid md:grid-cols-2 gap-8">
        {/* List new item form */}
        <div className="panel bg-butter border-2.5 border-ink rounded-[32px] p-6 shadow-[0_7px_0_#2A2238]">
          <h2 className="font-[var(--font-fredoka)] text-2xl font-bold mb-2">List an Item (&lt; 1 min)</h2>
          <p className="text-sm text-ink-soft mb-6">List what is genuinely left at closing time.</p>
          <form onSubmit={handleListItem} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-ink mb-1">Item Name</label>
              <input
                type="text"
                required
                className="w-full border-2.5 border-ink rounded-[16px] p-3 text-sm font-bold bg-white"
                placeholder="e.g. Cardamom Bun"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-ink mb-1">Price (₹)</label>
                <input
                  type="number"
                  required
                  className="w-full border-2.5 border-ink rounded-[16px] p-3 text-sm font-bold bg-white"
                  placeholder="45"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-ink mb-1">Quantity Left</label>
                <input
                  type="number"
                  required
                  className="w-full border-2.5 border-ink rounded-[16px] p-3 text-sm font-bold bg-white"
                  placeholder="12"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-ink mb-1">Handoff Time</label>
                <input
                  type="text"
                  required
                  className="w-full border-2.5 border-ink rounded-[16px] p-3 text-sm font-bold bg-white"
                  value={handoffTime}
                  onChange={(e) => setHandoffTime(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-ink mb-1">Category</label>
                <select
                  className="w-full border-2.5 border-ink rounded-[16px] p-3 text-sm font-bold bg-white"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="Bakery">Bakery</option>
                  <option value="Dessert">Dessert</option>
                  <option value="Savoury">Savoury</option>
                </select>
              </div>
            </div>
            {error && <p className="text-sm font-bold text-[#FF6B8B]">{error}</p>}
            {success && <p className="text-sm font-bold text-emerald-700">{success}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full cursor-pointer font-[800_16px_'Nunito',sans-serif] px-5 py-3 border-2.5 border-ink shadow-[0_5px_0_#2A2238] rounded-full bg-[#FF6B8B] text-ink hover:bg-[#FF4F77] transition-all"
            >
              {loading ? "Listing..." : "List Closing Item"}
            </button>
          </form>
        </div>

        {/* Current Listings & Reservations */}
        <div className="panel bg-white border-2.5 border-ink rounded-[32px] p-6 shadow-[0_7px_0_#2A2238] flex flex-col">
          <h2 className="font-[var(--font-fredoka)] text-2xl font-bold mb-4">Tonight&apos;s Closing Tray</h2>
          <div className="flex-1 overflow-y-auto space-y-4">
            {items.length === 0 ? (
              <p className="text-sm text-ink-muted text-center py-8">No items listed for tonight yet.</p>
            ) : (
              items.map((item) => (
                <div key={item.id} className="border-2.5 border-ink rounded-[20px] p-4 bg-peach/30 flex justify-between items-center">
                  <div>
                    <h3 className="font-[var(--font-fredoka)] font-bold text-lg">{item.name}</h3>
                    <p className="text-xs text-ink-soft">₹{item.price} · {item.quantity} left · Pickup {item.handoffTime}</p>
                  </div>
                  <button
                    onClick={() => handleUpdateStatus(item.id, item.isCollected ? 0 : 1)}
                    className={`cursor-pointer text-xs font-bold px-3 py-1.5 border-2 border-ink rounded-full ${item.isCollected ? "bg-mint" : "bg-white"}`}
                  >
                    {item.isCollected ? "Collected ✓" : "Mark Collected"}
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
