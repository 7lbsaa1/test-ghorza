import * as React from 'react'
import { Link } from 'react-router-dom'
import { X } from 'lucide-react'

import { useLang } from '@/i18n/LanguageProvider'
import type { Product } from '@/data/products'
import { discountPercent, formatPrice } from './ProductGrid'

const INSTAGRAM = 'https://www.instagram.com/ghor_za6/'

type Props = {
  product: Product | null
  onClose: () => void
}

export function ProductModal({ product, onClose }: Props) {
  const { t, lang } = useLang()
  const [index, setIndex] = React.useState(0)
  const [zoomed, setZoomed] = React.useState(false)
  const [origin, setOrigin] = React.useState({ x: 50, y: 50 })
  const [pan, setPan] = React.useState({ x: 0, y: 0 })
  const [dragging, setDragging] = React.useState(false)
  const drag = React.useRef<{ x: number; y: number; px: number; py: number } | null>(null)
  const panelRef = React.useRef<HTMLDivElement>(null)
  const closeRef = React.useRef<HTMLButtonElement>(null)
  const restoreFocus = React.useRef<Element | null>(null)

  React.useEffect(() => {
    setIndex(0)
    setZoomed(false)
    setPan({ x: 0, y: 0 })
  }, [product?.id])

  React.useEffect(() => {
    if (!product) return
    restoreFocus.current = document.activeElement
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusTimer = window.setTimeout(() => closeRef.current?.focus({ preventScroll: true }), 30)

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      }
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const total = product.images.length
        if (total < 2) return
        setIndex((i) => {
          const next = e.key === 'ArrowRight' ? i + 1 : i - 1
          return (next + total) % total
        })
      }
      if (e.key === 'Tab' && panelRef.current) {
        const nodes = panelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])',
        )
        if (!nodes.length) return
        const first = nodes[0]
        const last = nodes[nodes.length - 1]
        if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        } else if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        }
      }
    }

    document.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
      if (restoreFocus.current instanceof HTMLElement) restoreFocus.current.focus({ preventScroll: true })
    }
  }, [product, onClose])

  if (!product) return null

  const image = product.images[Math.min(index, product.images.length - 1)]
  const off = discountPercent(product)
  const multi = product.images.length > 1

  const track = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = Math.min(100, Math.max(0, ((e.clientX - rect.left) / rect.width) * 100))
    const y = Math.min(100, Math.max(0, ((e.clientY - rect.top) / rect.height) * 100))
    setOrigin({ x, y })
    if (drag.current) {
      setPan({
        x: drag.current.px + (e.clientX - drag.current.x),
        y: drag.current.py + (e.clientY - drag.current.y),
      })
    }
  }

  const startDrag = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!zoomed) return
    drag.current = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y }
    setDragging(true)
  }

  const endDrag = () => {
    drag.current = null
    setDragging(false)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-3 sm:items-center sm:p-6">
      <button
        type="button"
        aria-label={t.product.close}
        onClick={onClose}
        className="fixed inset-0 cursor-default bg-[#16000a]/70 backdrop-blur-[3px]"
        tabIndex={-1}
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        className="gh-pop relative z-10 my-auto w-full max-w-5xl overflow-hidden rounded-3xl border border-border bg-card shadow-2xl"
      >
        <div className="grid gap-0 md:grid-cols-[1.05fr_1fr]">
          {/* ---- gallery ---- */}
          <div className="bg-burgundy p-3 sm:p-4">
            <div
              className="relative aspect-[3/4] w-full select-none overflow-hidden rounded-2xl bg-burgundy"
              onMouseEnter={() => setZoomed(true)}
              onMouseLeave={() => {
                setZoomed(false)
                endDrag()
                setPan({ x: 0, y: 0 })
              }}
              onMouseMove={track}
              onMouseDown={startDrag}
              onMouseUp={endDrag}
              style={{ cursor: dragging ? 'grabbing' : 'zoom-in' }}
            >
              <img
                src={image.src}
                alt={image.alt[lang]}
                width={image.w}
                height={image.h}
                decoding="async"
                draggable={false}
                className="absolute inset-0 size-full object-cover"
                style={{
                  transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoomed ? 2.4 : 1})`,
                  transformOrigin: `${origin.x}% ${origin.y}%`,
                  transition: dragging ? 'none' : 'transform 260ms ease-out',
                  willChange: 'transform',
                }}
              />
              <span className="pointer-events-none absolute bottom-3 start-1/2 -translate-x-1/2 rounded-full bg-cream/90 px-3 py-1 text-[10.5px] font-medium text-burgundy opacity-90 rtl:translate-x-1/2">
                {t.product.zoomHint}
              </span>
            </div>

            {multi && (
              <div
                className="mt-3 flex items-center gap-2"
                role="group"
                aria-label={t.product.thumbnails}
              >
                {product.images.map((img, i) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => {
                      setIndex(i)
                      setPan({ x: 0, y: 0 })
                    }}
                    aria-pressed={i === index}
                    aria-label={`${product.name} — ${i + 1}`}
                    className={
                      'relative h-16 w-[52px] overflow-hidden rounded-lg border-2 transition-colors ' +
                      (i === index ? 'border-cream' : 'border-transparent opacity-70 hover:opacity-100')
                    }
                  >
                    <img src={img.src} alt="" width={img.w} height={img.h} loading="lazy" decoding="async" className="size-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ---- details ---- */}
          <div className="relative flex flex-col gap-5 p-5 sm:p-7">
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label={t.product.close}
              className="absolute end-4 top-4 grid size-9 place-items-center rounded-full border border-border text-foreground/80 transition-colors hover:bg-muted"
            >
              <X className="size-4" />
            </button>

            <div>
              <p className="gh-eyebrow">
                {product.category === 'home'
                  ? t.filters.home
                  : product.category === 'scarves'
                    ? t.filters.scarves
                    : t.filters.cardigans}
              </p>
              <h2 id="product-modal-title" className="mt-2 pe-10 text-2xl font-semibold tracking-tight">
                {product.name}
              </h2>
              <p className="mt-3 text-[13.5px] leading-relaxed text-muted-foreground">
                {product.blurb[lang]}
              </p>
            </div>

            <div className="flex flex-wrap items-baseline gap-2.5">
              <span className="text-xl font-semibold">{formatPrice(product.price, t.currency)}</span>
              {product.oldPrice ? (
                <span className="text-sm text-muted-foreground line-through">
                  {formatPrice(product.oldPrice, t.currency)}
                </span>
              ) : null}
              {off ? (
                <span className="rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-foreground/80">
                  −{off}%
                </span>
              ) : null}
            </div>

            <ul className="grid gap-2 text-[12.5px] text-foreground/85">
              <li className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                {product.category === 'home' ? t.product.oneOff : t.product.madeToOrder}
              </li>
              <li className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                {t.sizeChart.note.split('.')[0]}
              </li>
            </ul>

            <div className="mt-auto flex flex-col gap-2.5 pt-2">
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center justify-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground"
              >
                {t.product.askAbout}
              </a>
              <Link
                to="/size-chart"
                onClick={onClose}
                className="inline-flex h-11 items-center justify-center rounded-full border border-border px-5 text-sm font-medium text-foreground"
              >
                {t.product.sizesLink}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
