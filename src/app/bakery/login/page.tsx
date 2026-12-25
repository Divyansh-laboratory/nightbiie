"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function BakeryLoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")
    setLoading(true)
    try {
      const res = await fetch("/api/bakery/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: email, password }),
      })
      const data = await res.json()
      if (res.ok && data.success) {
        router.push("/bakery/dashboard")
      } else {
        setError(data.error || "Invalid login credentials.")
      }
    } catch {
      setError("Network error. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-bg text-ink flex flex-col justify-center items-center p-6 font-[var(--font-nunito)]">
      <div className="panel bg-white border-2.5 border-ink rounded-[32px] p-8 max-w-md w-full shadow-[0_7px_0_#2A2238]">
        <div className="mb-6 text-center">
          <Link href="/" className="font-[var(--font-fredoka)] text-2xl font-bold">
            night<span className="text-[#FF6B8B]">bite</span>
          </Link>
          <h1 className="font-[var(--font-fredoka)] text-2xl font-bold mt-4 text-ink">Bakery Portal Login</h1>
          <p className="text-sm text-ink-soft mt-1">Manage your closing tray listings and reservations.</p>
        </div>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-ink mb-1">Email address</label>
            <input
              type="email"
              required
              className="w-full border-2.5 border-ink rounded-[16px] p-3 text-sm font-bold bg-white focus-visible:outline-2 focus-visible:outline-mint"
              placeholder="bakery@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-ink mb-1">Password</label>
            <input
              type="password"
              required
              className="w-full border-2.5 border-ink rounded-[16px] p-3 text-sm font-bold bg-white focus-visible:outline-2 focus-visible:outline-mint"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          {error && <p className="text-sm font-bold text-[#FF6B8B]" role="alert">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full cursor-pointer font-[800_16px_'Nunito',sans-serif] px-5 py-3 border-2.5 border-ink shadow-[0_5px_0_#2A2238] rounded-full bg-[#FF6B8B] text-ink hover:bg-[#FF4F77] transition-all disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Log in to Dashboard"}
          </button>
        </form>
        <div className="mt-6 text-center text-xs text-ink-muted">
          <Link href="/" className="hover:underline">← Back to NightBite Home</Link>
        </div>
      </div>
    </div>
  )
}
