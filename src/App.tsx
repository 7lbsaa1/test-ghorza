import * as React from 'react'
import { Outlet, Route, Routes, useLocation } from 'react-router-dom'

import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import Home from '@/pages/Home'
import SizeChart from '@/pages/SizeChart'
import Policy from '@/pages/Policy'
import NotFound from '@/pages/NotFound'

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
    </>
  )
}
