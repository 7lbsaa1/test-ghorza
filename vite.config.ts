import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

// Base path:
//   default            -> '/'        (local dev, local preview, Vercel/root deploy)
//   VITE_BASE set      -> that path  (GitHub Pages project site: '/test-ghorza/')
export default defineConfig(() => {
  const base = process.env.VITE_BASE || '/'
  return {
    base,
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    server: { port: 5173 },
    preview: { port: 4173 },
  }
})
