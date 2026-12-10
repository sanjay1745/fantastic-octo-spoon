// Per-page share images (Open Graph, 1200x630): a site photo, darkened, with the official emblem.
// Run: npm run og   (re-run after changing a page's photo below, or the photo itself)
// Sources are the web versions in public/media (from `npm run media`). Output: public/og/<page>.jpg,
// referenced by `image` in src/routes.tsx.
import fs from 'node:fs'
import sharp from 'sharp'
import { fileURLToPath } from 'node:url'

const p = (u) => fileURLToPath(u)
const media = new URL('../public/media/', import.meta.url)
const out = new URL('../public/og/', import.meta.url)
fs.mkdirSync(out, { recursive: true })

/** page → media slot (and optional crop focus for the 1200x630 frame) */
const pages = {
  home: { slot: 'hero-poster', position: 'centre' },
  memberships: { slot: 'gallery-floor', position: 'centre' },
  coaching: { slot: 'coaching-group', position: 'centre' },
  'personal-training': { slot: 'coaching-in-person', position: 'centre' },
  challenge: { slot: 'challenge-group', position: 'centre' },
  // Coach pages (one per coach with a bio)
  'coach-alan-smith': { slot: 'coach-alan-smith', position: 'north' },
  'coach-kevin-zaragoza': { slot: 'coach-kevin-zaragoza', position: 'north' },
  'the-gym': { slot: 'equipment', position: 'centre' },
  reviews: { slot: 'coaching-hero', position: 'centre' },
  about: { slot: 'gallery-mural', position: 'centre' },
  locations: { slot: 'final-cta', position: 'centre' },
  contact: { slot: 'gallery-floor-2', position: 'centre' },
}

const W = 1200
const H = 630
const emblemSvg = fs.readFileSync(new URL('../src/assets/brand/emblem.svg', import.meta.url), 'utf8')
const d = emblemSvg.match(/<path d="([^"]+)"/)[1]
const [, eh] = emblemSvg.match(/viewBox="0 0 (\d+) (\d+)"/).slice(1).map(Number)
const es = 120 / eh

// Darken toward the lower left so the emblem always reads, and keep the photo moody overall
const overlay = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">
<defs>
  <linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0.35" stop-color="#0a0a0a" stop-opacity="0"/><stop offset="1" stop-color="#0a0a0a" stop-opacity="0.75"/></linearGradient>
  <linearGradient id="l" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0a0a0a" stop-opacity="0.6"/><stop offset="0.6" stop-color="#0a0a0a" stop-opacity="0"/></linearGradient>
</defs>
<rect width="${W}" height="${H}" fill="#0a0a0a" opacity="0.08"/>
<rect width="${W}" height="${H}" fill="url(#b)"/>
<rect width="${W}" height="${H}" fill="url(#l)"/>
<path transform="translate(64 ${H - 64 - eh * es}) scale(${es.toFixed(5)})" fill="#fff" d="${d}"/>
</svg>`

for (const [page, { slot, position }] of Object.entries(pages)) {
  const src = new URL(`${slot}-1800.webp`, media)
  if (!fs.existsSync(src)) {
    console.warn(`! ${page}: missing ${slot}-1800.webp (run npm run media)`)
    continue
  }
  await sharp(p(src))
    .resize(W, H, { fit: 'cover', position })
    .composite([{ input: Buffer.from(overlay) }])
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(p(new URL(`${page}.jpg`, out)))
  console.log(`✓ og/${page}.jpg`)
}
