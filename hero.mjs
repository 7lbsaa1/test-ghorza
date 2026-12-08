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
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--hide-scrollbars', '--force-color-profile=srgb', '--font-render-hinting=none'],
})

const problems = []

async function hero(theme, name) {
  const page = await browser.newPage()
  await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 })
  await page.evaluateOnNewDocument((t) => {
    localStorage.setItem('ghorza-lang', 'ar')
    localStorage.setItem('ghorza-theme', t)
  }, theme)
  await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])
  page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`))
  page.on('console', (m) => { if (m.type() === 'error') problems.push(`console: ${m.text()}`) })
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle0' })
  await page.evaluate(() => document.fonts.ready)
  await sleep(1400)
  // measure the rail for the log
  const m = await page.evaluate(() => {
    const sec = document.querySelector('[data-slot="clothing-rail-hero"]')
    const imgs = [...sec.querySelectorAll('img')].map((i) => {
      const r = i.getBoundingClientRect()
      return { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) }
    })
    const stage = sec.querySelector('[data-stage]').getBoundingClientRect()
    return { imgs, stage: { y: Math.round(stage.y), h: Math.round(stage.height) }, sec: Math.round(sec.getBoundingClientRect().height) }
  })
  console.log(name, JSON.stringify(m))
  await page.screenshot({ path: `${OUT}/${name}.png` })
  await page.close()
}

await hero('light', '01-home-ar-light-hero')
await hero('dark', '02-home-ar-dark-hero')
await browser.close()
console.log('--- problems ---')
console.log(problems.length ? problems.slice(0, 10).join('\n') : 'none')
