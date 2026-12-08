import * as React from 'react'
import { Outlet, Route, Routes, useLocation } from 'react-router-dom'

import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import Home from '@/pages/Home'
import NotFound from '@/pages/NotFound'

// Split the two secondary pages out of the first-paint bundle. The 404 stays
// eager: it has to boot instantly on any unknown path.
const SizeChart = React.lazy(() => import('@/pages/SizeChart'))
const Policy = React.lazy(() => import('@/pages/Policy'))

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  React.useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash)
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, hash])

  return null
}

function SiteLayout() {
  return (
    <div className="flex min-h-svh flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

function NotFoundLayout() {
  return (
    <div className="flex min-h-svh flex-col">
      <Header />
      <main className="flex-1">
        <NotFound />
      </main>
    </div>
  )
}

export default function App() {
  // Tells index.html's boot guard that the app really painted, so its
  // "could not load" message only shows when the bundle genuinely failed.
  React.useEffect(() => {
    ;(window as unknown as { __ghorzaMounted?: boolean }).__ghorzaMounted = true
  }, [])

  return (
    <>
      <ScrollToTop />
      <React.Suspense fallback={null}>
        <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<Home />} />
          <Route path="size-chart" element={<SizeChart />} />
          <Route path="policies/order-payment" element={<Policy kind="order" />} />
          <Route path="policies/shipping" element={<Policy kind="shipping" />} />
          <Route path="policies/exchange-refund" element={<Policy kind="exchange" />} />
        </Route>
        <Route path="*" element={<NotFoundLayout />} />
        </Routes>
      </React.Suspense>
    </>
  )
}
