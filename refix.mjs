import puppeteer from 'puppeteer-core'
import fs from 'node:fs'

const OUT = '/downloads/ghorza-shots'
fs.mkdirSync(OUT, { recursive: true })
const BASE = process.env.BASE || 'http://localhost:4173'
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--hide-scrollbars', '--force-color-profile=srgb', '--font-render-hinting=none'],
})
const problems = []

async function page(cfg) {
  const p = await browser.newPage()
  await p.setViewport({ width: cfg.width, height: cfg.height, deviceScaleFactor: 2 })
  await p.evaluateOnNewDocument((l, t) => {
    localStorage.setItem('ghorza-lang', l)
    localStorage.setItem('ghorza-theme', t)
  }, cfg.lang, cfg.theme)
  await p.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])
  p.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`))
  p.on('console', (m) => { if (m.type() === 'error') problems.push(`console: ${m.text()}`) })
  await p.goto(`${BASE}/`, { waitUntil: 'networkidle0' })
  await p.evaluate(() => document.fonts.ready)
  await sleep(900)
  return p
}

async function fullShot(p, name, width) {
  const height = await p.evaluate(() => document.body.scrollHeight)
  const tall = Math.min(6000, Math.ceil(height / 2) * 2 + 4)
  await p.setViewport({ width, height: tall, deviceScaleFactor: 2 })
  await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  await sleep(2600)
  await p.evaluate(() => window.scrollTo(0, 0))
  await sleep(900)
  await p.screenshot({ path: `${OUT}/${name}.png` })
  console.log('shot', name, tall)
}

const CFG = [
  { key: '01-home-ar-light', lang: 'ar', theme: 'light', width: 1440, height: 900 },
  { key: '02-home-ar-dark', lang: 'ar', theme: 'dark', width: 1440, height: 900 },
  { key: '03-home-en-light', lang: 'en', theme: 'light', width: 1440, height: 900 },
  { key: '04-home-ar-mobile', lang: 'ar', theme: 'light', width: 390, height: 844 },
]

for (const cfg of CFG) {
  const p = await page(cfg)
  await fullShot(p, `${cfg.key}-full`, cfg.width)
  await p.close()
}

// mobile footer on its own, at full height so nothing is cut
{
  const p = await page({ lang: 'ar', theme: 'light', width: 390, height: 844 })
  await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  await sleep(2600)
  await p.screenshot({ path: `${OUT}/11-footer-ar-mobile.png` })
  console.log('shot 11-footer-ar-mobile')
  await p.close()
}

await browser.close()
console.log('--- problems ---')
console.log(problems.length ? problems.slice(0, 10).join('\n') : 'none')
