import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  // Called by Next.js App Router automatically to generate sitemap.xml.
  // No existing sitemap file serves this purpose.
  // Reads static route definitions; no external data schema required.
  // User instruction: Build the NightBite late-night bakery marketplace marketing website in Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, GSAP ScrollTrigger, and Lenis, following strict pilot-honesty constraints.
  const baseUrl = 'https://nightbite.app'
  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ]
}
