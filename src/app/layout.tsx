import type { Metadata } from "next"
import { Fredoka, Nunito } from "next/font/google"
import "./globals.css"
import { Providers } from "@/components/providers"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["500", "700"],
})

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["600", "800"],
})

export const metadata: Metadata = {
  title: {
    template: "%s | NightBite",
    default: "NightBite — Late-night bakery marketplace, Ghaziabad pilot",
  },
  description:
    "NightBite connects hungry neighbours with real bakery items fresh from the counter at closing time. No blind bags, no warehouse, no NightBite inventory. Join the Ghaziabad pilot: order 9:30 PM–11:30 PM, choose pickup or local delivery where it works locally.",
  alternates: {
    canonical: "https://nightbite.example.in/",
  },
  openGraph: {
    title: "NightBite — Real bakery items, straight from the counter at closing",
    description:
      "Late-night bakery marketplace. Real items, real prices, pickup or eligible local delivery, order window 9:30 PM–11:30 PM. Ghaziabad pilot.",
    type: "website",
    locale: "en_IN",
    siteName: "NightBite",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "NightBite — late-night bakery marketplace",
        type: "image/svg+xml",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NightBite — Real bakery items at closing time",
    description:
      "Late-night bakery marketplace. Real items, real prices, pickup or local delivery. Ghaziabad pilot.",
    images: ["/og-image.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${fredoka.variable} ${nunito.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col antialiased">
        <Providers>
          <Header />
          <main className="flex-1 relative z-10">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  )
}
