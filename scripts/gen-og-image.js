// eslint-disable-next-line @typescript-eslint/no-require-imports
const sharp = require("sharp")
// eslint-disable-next-line @typescript-eslint/no-require-imports
const fs = require("fs")
// eslint-disable-next-line @typescript-eslint/no-require-imports
const path = require("path")

const PLUM = "#2A2238"
const BUTTER = "#FFF0B8"
const LILAC = "#E3D9FF"
const STRAWBERRY = "#FF6B8B"
const ROSE = "#FFD2E1"
const SKY = "#D3E9FF"

const W = 1200
const H = 630

;(async () => {
  const svg = `
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${W}" height="${H}" fill="${BUTTER}"/>
  <rect x="0" y="0" width="${W}" height="120" fill="${PLUM}"/>
  <text x="${W / 2}" y="80" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="56" fill="#FFF8EE">NightBite</text>
  <circle cx="${W * 0.82}" cy="${H * 0.72}" r="150" fill="${LILAC}" opacity="0.9"/>
  <circle cx="${W * 0.88}" cy="${H * 0.62}" r="70" fill="${STRAWBERRY}" opacity="0.95"/>
  <circle cx="${W * 0.76}" cy="${H * 0.82}" r="55" fill="${ROSE}" opacity="0.95"/>
  <circle cx="${W * 0.90}" cy="${H * 0.86}" r="40" fill="${SKY}" opacity="0.95"/>
  <circle cx="200" cy="${H * 0.82}" r="40" fill="#E9A25B"/>
  <circle cx="260" cy="${H * 0.78}" r="28" fill="#E9A25B"/>
  <circle cx="${W * 0.5}" cy="${H * 0.5}" r="30" fill="#FFF8EE"/>
  <text x="${W * 0.5}" y="${H * 0.55}" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="30" fill="${PLUM}">Late-night bakery marketplace · Ghaziabad</text>
</svg>
`

  const outPng = path.join("public", "og-image.png")
  await sharp(Buffer.from(svg))
    .resize(W, H, { fit: "fill", background: { r: 255, g: 240, b: 184, alpha: 1 } })
    .png()
    .toFile(outPng)
  console.log("wrote", outPng, fs.statSync(outPng).size, "bytes")

  const moonSvg = `
<svg width="48" height="48" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <circle cx="24" cy="24" r="20" fill="${PLUM}"/>
  <circle cx="30" cy="18" r="14" fill="${BUTTER}"/>
</svg>
`
  const outIco = path.join("public", "favicon-moon.png")
  await sharp(Buffer.from(moonSvg)).png().toFile(outIco)
  console.log("wrote", outIco, fs.statSync(outIco).size, "bytes")
})().catch((e) => {
  console.error(e)
  process.exit(1)
})
