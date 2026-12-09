import * as React from 'react'

import { useLang } from '@/i18n/LanguageProvider'
import { products, type Category, type Product } from '@/data/products'
import { GlowCard } from '@/components/ui/spotlight-card'
import { cn } from '@/lib/utils'

export function formatPrice(value: number, currency: string) {
  return `${value.toLocaleString('en-US')} ${currency}`
}

export function discountPercent(product: Product) {
  if (!product.oldPrice) return null
  return Math.round((1 - product.price / product.oldPrice) * 100)
}

type Props = {
  onOpen: (product: Product) => void
}

export function ProductGrid({ onOpen }: Props) {
  const { t, lang } = useLang()
  const [filter, setFilter] = React.useState<'all' | Category>('all')

  const filters: { key: 'all' | Category; label: string }[] = [
    { key: 'all', label: t.filters.all },
    { key: 'scarves', label: t.filters.scarves },
    { key: 'cardigans', label: t.filters.cardigans },
    { key: 'home', label: t.filters.home },
  ]

  const shown = filter === 'all' ? products : products.filter((p) => p.category === filter)

  return (
    <section id="products" className="gh-shell scroll-mt-24 py-14 sm:py-20">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="gh-eyebrow">{t.hero.eyebrow}</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-[1.75rem]">
            {t.nav.shop}
          </h2>
        </div>

        <div
          role="group"
          aria-label={t.filters.label}
          className="flex flex-wrap items-center gap-2"
        >
          {filters.map((f) => {
            const active = filter === f.key
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => setFilter(f.key)}
                aria-pressed={active}
                className={cn(
                  'h-9 rounded-full border px-4 text-[13px] font-medium transition-colors',
                  active
                    ? 'border-transparent bg-primary text-primary-foreground'
                    : 'border-border text-foreground/80 hover:bg-muted/70',
                )}
              >
                {f.label}
              </button>
            )
          })}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 md:grid-cols-3 xl:grid-cols-5">
        {shown.map((product) => {
          const off = discountPercent(product)
          const image = product.images[0]
          // The home piece came photographed on a light studio floor. Rather than
          // recolour his photo, mount it inside the same burgundy card the other
          // four sit on, so the light backdrop never reaches the card edges.
          const framed = product.category === 'home'
          return (
            <button
              key={product.id}
              type="button"
              onClick={() => onOpen(product)}
              data-product={product.id}
              className="group block text-start"
              aria-label={`${t.product.view}: ${product.name}`}
            >
              <GlowCard
                customSize
                glowColor="orange"
                spread={40}
                radius={12}
                borderSize={3}
                spotlightSize={240}
                style={
                  {
                    '--saturation': 85,
                    '--lightness': 66,
                    '--wash-opacity': 0.3,
                  } as React.CSSProperties
                }
                className={cn(
                  'rounded-xl border border-border bg-burgundy',
                  framed && 'p-2.5 sm:p-3',
                )}
              >
                <div className="overflow-hidden rounded-[11px]">
                  <img
                    src={image.src}
                    alt={image.alt[lang]}
                    width={image.w}
                    height={image.h}
                    loading="lazy"
                    decoding="async"
                    className={cn(
                      'aspect-[3/4] w-full object-cover transition-transform duration-[900ms] ease-out',
                      framed
                        ? 'scale-[1.12] group-hover:scale-[1.16]'
                        : 'group-hover:scale-[1.04]',
                    )}
                  />
                </div>
                {off ? (
                  <span className="absolute start-2.5 top-2.5 rounded-full bg-cream/95 px-2 py-0.5 text-[10.5px] font-semibold tracking-wide text-burgundy">
                    −{off}%
                  </span>
                ) : null}
                <span className="pointer-events-none absolute inset-x-2.5 bottom-2.5 translate-y-2 rounded-full bg-cream/95 px-3 py-1.5 text-center text-[11.5px] font-medium text-burgundy opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  {t.product.view}
                </span>
              </GlowCard>

              <div className="mt-3 flex items-start justify-between gap-2">
                <h3 className="text-[14.5px] font-medium leading-snug">{product.name}</h3>
                <span className="mt-0.5 shrink-0 text-[11px] text-muted-foreground">
                  {product.category === 'home'
                    ? t.filters.home
                    : product.category === 'scarves'
                      ? t.filters.scarves
                      : t.filters.cardigans}
                </span>
              </div>

              <div className="mt-1 flex items-baseline gap-2 text-[13.5px]">
                <span className="font-semibold">{formatPrice(product.price, t.currency)}</span>
                {product.oldPrice ? (
                  <span className="text-[12px] text-muted-foreground line-through">
                    {formatPrice(product.oldPrice, t.currency)}
                  </span>
                ) : null}
              </div>
            </button>
          )
        })}
      </div>

      {shown.length === 0 && (
        <p className="mt-10 text-center text-sm text-muted-foreground">{t.filters.empty}</p>
      )}
    </section>
  )
}
