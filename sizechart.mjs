import puppeteer from 'puppeteer-core'
import fs from 'node:fs'

const OUT = '/downloads/ghorza-shots'
const BASE = process.env.BASE || 'http://localhost:4173'
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const browser = await puppeteer.launch({
  executablePath: '/usr/bin/google-chrome',
  headless: 'new',
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--hide-scrollbars', '--force-color-profile=srgb', '--font-render-hinting=none'],
})
const page = await browser.newPage()
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 })
await page.evaluateOnNewDocument(() => {
  localStorage.setItem('ghorza-lang', 'ar')
  localStorage.setItem('ghorza-theme', 'light')
})
await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }])
await page.goto(`${BASE}/size-chart`, { waitUntil: 'networkidle0' })
await page.evaluate(() => document.fonts.ready)
await sleep(800)
const h = await page.evaluate(() => document.body.scrollHeight)
const tall = Math.min(6000, Math.ceil(h / 2) * 2 + 4)
await page.setViewport({ width: 1440, height: tall, deviceScaleFactor: 2 })
await sleep(600)
await page.screenshot({ path: `${OUT}/06-size-chart-ar.png` })
console.log('size chart tall', tall)
await browser.close()
