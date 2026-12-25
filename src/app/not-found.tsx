import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="mx-auto max-w-md px-4 py-20 text-center text-ink">
      <h1 className="mb-6 text-4xl font-bold">404 · Page not found</h1>
      <Link href="/" className="rounded-full border-2 border-ink bg-butter px-5 py-3 font-bold">Back to NightBite</Link>
    </section>
  )
}
