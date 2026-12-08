/**
 * Resolve a public asset path against the deploy base.
 * Vite only rewrites URLs that live in index.html or CSS, so anything the app
 * points at itself (product photos, logos) has to go through this or it breaks
 * on a GitHub Pages project site served from /<repo>/.
 */
export const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
