// GitHub Pages has no SPA rewrite. Serving the built index.html as 404.html
// makes every unknown path (a deep link, a refresh on /size-chart) boot the
// app, which then renders its own 404 route instead of GitHub's page.
import { copyFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const dist = join(process.cwd(), 'dist')
const index = join(dist, 'index.html')

if (!existsSync(index)) {
  console.error('spa-fallbacks: dist/index.html missing, did the build run?')
  process.exit(1)
}

copyFileSync(index, join(dist, '404.html'))
console.log('spa-fallbacks: wrote dist/404.html')
