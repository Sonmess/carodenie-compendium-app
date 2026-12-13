// Generates iOS launch (splash) screens into public/splash and writes the
// matching <link rel="apple-touch-startup-image"> tags into index.html.
// Run: node scripts/generate-splash.cjs
const fs = require('fs')
const path = require('path')
const sharp = require('sharp')

const root = path.resolve(__dirname, '..')
// Portrait iPhone sizes: CSS width × height @ device pixel ratio.
const DEVICES = [
  [440, 956, 3], // 16 Pro Max
  [402, 874, 3], // 16 Pro
  [430, 932, 3], // 14 Pro Max, 15 Plus / Pro Max, 16 Plus
  [393, 852, 3], // 14 Pro, 15, 15 Pro, 16
  [428, 926, 3], // 12/13 Pro Max, 14 Plus
  [390, 844, 3], // 12, 13, 14
  [375, 812, 3], // X, XS, 11 Pro, 12/13 mini
  [414, 896, 3], // XS Max, 11 Pro Max
  [414, 896, 2], // XR, 11
  [414, 736, 3], // 6/7/8 Plus
  [375, 667, 2], // 6/7/8, SE 2/3
  [320, 568, 2], // SE 1
]

const logo = fs.readFileSync(path.join(root, 'public/favicon.svg'))

async function splash(w, h) {
  const logoSize = Math.round(w * 0.34)
  const titleSize = Math.round(w * 0.12)
  const bg = `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="g" cx="50%" cy="42%" r="70%">
        <stop offset="0" stop-color="#3a2860"/><stop offset="0.55" stop-color="#2a1b47"/><stop offset="1" stop-color="#1a1030"/>
      </radialGradient>
      <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0.1" stop-color="#fff6d8"/><stop offset="0.55" stop-color="#e8b84a"/><stop offset="1" stop-color="#b9832a"/>
      </linearGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#g)"/>
    <text x="50%" y="${Math.round(h * 0.44 + logoSize * 0.5 + titleSize * 1.4)}" text-anchor="middle"
      font-family="Georgia, serif" font-weight="bold" font-size="${titleSize}" fill="url(#gold)">Čarodenie</text>
  </svg>`
  const icon = await sharp(logo).resize(logoSize, logoSize).png().toBuffer()
  return sharp(Buffer.from(bg))
    .composite([{ input: icon, left: Math.round((w - logoSize) / 2), top: Math.round(h * 0.44 - logoSize / 2) }])
    .png({ compressionLevel: 9, palette: true })
}

;(async () => {
  const links = []
  for (const [cw, ch, dpr] of DEVICES) {
    const w = cw * dpr
    const h = ch * dpr
    const file = `splash/apple-splash-${w}x${h}.png`
    await (await splash(w, h)).toFile(path.join(root, 'public', file))
    links.push(
      `    <link rel="apple-touch-startup-image" href="/${file}" media="(device-width: ${cw}px) and (device-height: ${ch}px) and (-webkit-device-pixel-ratio: ${dpr}) and (orientation: portrait)" />`,
    )
  }
  const indexPath = path.join(root, 'index.html')
  const html = fs.readFileSync(indexPath, 'utf8')
  const block = `    <!-- SPLASH -->\n${links.join('\n')}\n    <!-- /SPLASH -->`
  const next = html.includes('<!-- /SPLASH -->')
    ? html.replace(/ {4}<!-- SPLASH -->[\s\S]*?<!-- \/SPLASH -->/, block)
    : html.replace('    <!-- SPLASH -->', block)
  fs.writeFileSync(indexPath, next)
  console.log(`Generated ${links.length} splash screens`)
})().catch((e) => {
  console.error(e)
  process.exit(1)
})
