import * as React from 'react'

import { ClothingRailHero, type RailGarment } from '@/components/ui/product-rail-gallery'
import { Marquee } from '@/components/Marquee'
import { ProductGrid, formatPrice } from '@/components/ProductGrid'
import { ProductModal } from '@/components/ProductModal'
import { OrderTracking } from '@/components/OrderTracking'
import { useLang } from '@/i18n/LanguageProvider'
import { products, type Product } from '@/data/products'

export default function Home() {
  const { t, lang } = useLang()
  const [active, setActive] = React.useState<Product | null>(null)

  // Only pieces that can hang: Flory is a home piece and never goes on the rail.
  const railItems: RailGarment[] = React.useMemo(
    () =>
      products
        .filter((p) => Boolean(p.cutout))
        .map((p) => ({
          id: p.id,
          name: p.name,
          description: p.blurb[lang],
          image: p.cutout,
          tag: formatPrice(p.price, t.currency),
          details: [
            p.category === 'home' ? t.filters.home : p.category === 'scarves' ? t.filters.scarves : t.filters.cardigans,
            p.category === 'home' ? t.product.oneOff : t.product.madeToOrder,
          ],
        })),
    [lang, t],
  )

  return (
    <>
      <section className="relative pt-2 sm:pt-4">
        {/* Dark mode: the pieces are burgundy, so they need a lighter panel behind
            them, not a glow on the same near-black background. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 hidden h-[88%] dark:block"
          style={{
            background:
              'radial-gradient(115% 92% at 50% 6%, #4A1220 0%, #380A14 46%, #24030B 82%, #1E0106 100%)',
          }}
        />
        <ClothingRailHero
          items={railItems}
          caption={t.hero.caption}
          autoplay
          interval={2800}
          hanger="wood"
          labels={{
            front: lang === 'ar' ? 'الأمام' : 'Front',
            back: lang === 'ar' ? 'الخلف' : 'Back',
            close: t.product.close,
            show: t.product.view,
          }}
        />
      </section>

      <div className="gh-shell pb-10 pt-4 text-center sm:pb-14 sm:pt-6">
        <h1 className="text-balance text-[clamp(1.9rem,5.2vw,3.6rem)] font-semibold leading-[1.15] tracking-tight">
          {t.tagline}
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-[13px] uppercase tracking-[0.32em] text-muted-foreground">
          {t.taglineEn}
        </p>
      </div>

      <Marquee />

      <ProductGrid onOpen={setActive} />

      <OrderTracking />

      <ProductModal product={active} onClose={() => setActive(null)} />
    </>
  )
}
