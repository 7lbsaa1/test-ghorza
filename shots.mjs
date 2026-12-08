import puppeteer from 'puppeteer-core'
import fs from 'node:fs'

const OUT = '/downloads/ghorza-shots'
fs.mkdirSync(OUT, { recursive: true })

const BASE = process.env.BASE || 'http://localhost:4173'
const CHROME = '/usr/bin/google-chrome'
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: 'new',
  args: [
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--hide-scrollbars',
    '--force-color-profile=srgb',
    '--font-render-hinting=none',
  ],
})

const problems = []

async function newPage({ lang = 'ar', theme = 'light', width = 1440, height = 900, dsf = 2, reduce = true } = {}) {
  const page = await browser.newPage()
  await page.setViewport({ width, height, deviceScaleFactor: dsf })
  await page.evaluateOnNewDocument(
    (l, t) => {
      localStorage.setItem('ghorza-lang', l)
      localStorage.setItem('ghorza-theme', t)
    },
    lang,
    theme,
  )
  if (reduce) await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])
  page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`))
  page.on('console', (m) => {
    if (m.type() === 'error') problems.push(`console: ${m.text()}`)
  })
  return page
}

async function settle(page, ms = 700) {
  await page.evaluate(() => document.fonts.ready)
  await sleep(ms)
}

async function shot(page, name, opts = {}) {
  const file = `${OUT}/${name}.png`
  await page.screenshot({ path: file, ...opts })
  console.log('shot', name)
}

/** Tall-viewport capture: keeps the layout width (and the rail) intact while
 *  showing the whole page, and scrolls through first so the footer reveal runs. */
async function fullShot(page, name, width) {
  const height = await page.evaluate(() => document.body.scrollHeight)
  const tall = Math.min(6000, Math.ceil(height / 2) * 2 + 4)
  await page.setViewport({ width, height: tall, deviceScaleFactor: 2 })
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  await sleep(2800)
  await page.evaluate(() => window.scrollTo(0, 0))
  await sleep(900)
  await shot(page, name)
  await page.setViewport({ width, height: 900, deviceScaleFactor: 2 })
}

const PAGES = [
  { key: '01-home-ar-light', lang: 'ar', theme: 'light', width: 1440, height: 900 },
  { key: '02-home-ar-dark', lang: 'ar', theme: 'dark', width: 1440, height: 900 },
  { key: '03-home-en-light', lang: 'en', theme: 'light', width: 1440, height: 900 },
  { key: '04-home-ar-mobile', lang: 'ar', theme: 'light', width: 390, height: 844, dsf: 3 },
]

for (const cfg of PAGES) {
  const page = await newPage(cfg)
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle0' })
  await settle(page, 1000)
  await shot(page, `${cfg.key}-hero`)
  await fullShot(page, `${cfg.key}-full`, cfg.width)
  await page.close()
}

// Footer on its own, Arabic light and English dark
for (const cfg of [
  { key: '09-footer-ar-light', lang: 'ar', theme: 'light' },
  { key: '10-footer-en-dark', lang: 'en', theme: 'dark' },
]) {
  const page = await newPage(cfg)
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle0' })
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
  await settle(page, 2600)
  await shot(page, cfg.key)
  await page.close()
}

// Product modal with the zoom in use
{
  const page = await newPage({ lang: 'ar', theme: 'light' })
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle0' })
  await settle(page, 700)
  await page.evaluate(() => {
    document.querySelector('#products [data-product="odd"]').click()
  })
  await page.waitForSelector('[role="dialog"]')
  await settle(page, 700)
  const box = await page.evaluate(() => {
    const dialog = document.querySelector('[role="dialog"]')
    const stage = dialog.querySelector('img').parentElement
    const r = stage.getBoundingClientRect()
    return { x: r.x, y: r.y, w: r.width, h: r.height }
  })
  await page.mouse.move(box.x + box.w * 0.5, box.y + box.h * 0.5)
  await sleep(150)
  await page.mouse.move(box.x + box.w * 0.42, box.y + box.h * 0.32, { steps: 14 })
  await sleep(700)
  await shot(page, '05-product-modal-zoom')
  await page.close()
}

// Size chart
{
  const page = await newPage({ lang: 'ar', theme: 'light' })
  await page.goto(`${BASE}/size-chart`, { waitUntil: 'networkidle0' })
  await settle(page, 700)
  await fullShot(page, '06-size-chart-ar', 1440)
  await page.close()
}

// Policy page (Arabic, full)
{
  const page = await newPage({ lang: 'ar', theme: 'light' })
  await page.goto(`${BASE}/policies/order-payment`, { waitUntil: 'networkidle0' })
  await settle(page, 700)
  await fullShot(page, '07-policy-order-payment-ar', 1440)
  await page.close()
}

// 404
{
  const page = await newPage({ lang: 'ar', theme: 'dark' })
  await page.goto(`${BASE}/this-page-does-not-exist`, { waitUntil: 'networkidle0' })
  await settle(page, 1600)
  await shot(page, '08-not-found')
  await page.close()
}

await browser.close()
console.log('\n--- page problems ---')
console.log(problems.length ? problems.slice(0, 20).join('\n') : 'none')
