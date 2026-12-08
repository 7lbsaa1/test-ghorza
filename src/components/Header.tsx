import * as React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, ShoppingBag, X } from 'lucide-react'

import { useLang } from '@/i18n/LanguageProvider'
import { useTheme } from '@/theme/ThemeProvider'
import { SkyToggle } from '@/components/ui/sky-toggle'
import { cn } from '@/lib/utils'
import { asset } from '@/lib/asset'

const INSTAGRAM = 'https://www.instagram.com/ghor_za6/'

function Logo() {
  const { t } = useLang()
  return (
    <Link to="/" aria-label={`${t.brand} — ${t.brandLatin}`} className="flex items-center gap-2">
      <img
        src={asset('/images/logo-mark-on-light.webp')}
        alt={t.brand}
        width={236}
        height={160}
        fetchPriority="high"
        className="h-10 w-auto sm:h-11 dark:hidden"
      />
      <img
        src={asset('/images/logo-mark-on-dark.webp')}
        alt={t.brand}
        width={236}
        height={160}
        className="hidden h-10 w-auto sm:h-11 dark:block"
      />
      <span className="sr-only">{t.brandLatin}</span>
    </Link>
  )
}

function LangToggle() {
  const { lang, setLang, t } = useLang()
  const options: { key: 'ar' | 'en'; label: string }[] = [
    { key: 'ar', label: 'AR' },
    { key: 'en', label: 'EN' },
  ]
  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className="flex items-center rounded-full border border-border bg-card/70 p-0.5"
    >
      {options.map((o) => (
        <button
          key={o.key}
          type="button"
          lang={o.key}
          onClick={() => setLang(o.key)}
          aria-pressed={lang === o.key}
          className={cn(
            'rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-[0.08em] transition-colors',
            lang === o.key
              ? 'bg-primary text-primary-foreground'
              : 'text-muted-foreground hover:text-foreground',
          )}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

function CartStub() {
  const { t } = useLang()
  const [open, setOpen] = React.useState(false)
  const ref = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (!open) return
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={t.nav.cart}
        className="relative grid size-10 place-items-center rounded-full border border-border text-foreground transition-colors hover:bg-muted/70"
      >
        <ShoppingBag className="size-[18px]" strokeWidth={1.7} />
        <span className="absolute -end-0.5 -top-0.5 grid size-4 place-items-center rounded-full bg-primary text-[9px] font-semibold text-primary-foreground">
          0
        </span>
      </button>
      {open && (
        <div
          role="dialog"
          aria-label={t.nav.cart}
          className="gh-pop absolute end-0 top-12 z-50 w-72 rounded-2xl border border-border bg-card p-4 text-start shadow-xl"
        >
          <p className="text-sm font-semibold">{t.nav.cartEmpty}</p>
          <p className="mt-1 text-[12.5px] leading-relaxed text-muted-foreground">{t.nav.cartNote}</p>
          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex h-9 items-center rounded-full bg-primary px-3.5 text-[12.5px] font-medium text-primary-foreground"
          >
            {t.nav.cartAction}
          </a>
        </div>
      )}
    </div>
  )
}

export function Header() {
  const { t, lang } = useLang()
  const { theme, setTheme } = useTheme()
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [policiesOpen, setPoliciesOpen] = React.useState(false)
  const location = useLocation()
  const policyRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    setMenuOpen(false)
    setPoliciesOpen(false)
  }, [location.pathname])

  React.useEffect(() => {
    if (!policiesOpen) return
    const onDoc = (e: MouseEvent) => {
      if (policyRef.current && !policyRef.current.contains(e.target as Node)) setPoliciesOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [policiesOpen])

  const policies = [
    { to: '/policies/order-payment', label: t.policies.order.title },
    { to: '/policies/shipping', label: t.policies.shipping.title },
    { to: '/policies/exchange-refund', label: t.policies.exchange.title },
  ]

  const navLink = 'rounded-full px-3 py-2 text-[13.5px] font-medium text-foreground/85 transition-colors hover:bg-muted/70 hover:text-foreground'

  return (
    <header
      className="sticky top-0 z-40 border-b border-border/80 backdrop-blur-md"
      style={{ backgroundColor: 'color-mix(in srgb, var(--gh-bg) 88%, transparent)' }}
    >
      <div className="gh-shell flex h-16 items-center justify-between gap-3 sm:h-[72px]">
        <div className="flex items-center gap-1">
          <Logo />
        </div>

        <nav aria-label={t.nav.menu} className="hidden items-center gap-0.5 md:flex">
          <Link to="/" className={navLink}>
            {t.nav.home}
          </Link>
          <Link to="/#products" className={navLink}>
            {t.nav.shop}
          </Link>
          <Link to="/size-chart" className={navLink}>
            {t.nav.sizes}
          </Link>
          <div className="relative" ref={policyRef}>
            <button
              type="button"
              onClick={() => setPoliciesOpen((v) => !v)}
              aria-expanded={policiesOpen}
              aria-haspopup="true"
              className={cn(navLink, 'inline-flex items-center gap-1')}
            >
              {t.nav.policies}
              <svg viewBox="0 0 12 12" className="size-2.5 opacity-60" aria-hidden="true">
                <path d="M2 4.5 6 8.5 10 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>
            {policiesOpen && (
              <div className="gh-pop absolute start-0 top-11 z-50 w-56 overflow-hidden rounded-2xl border border-border bg-card py-1.5 shadow-xl">
                {policies.map((p) => (
                  <Link
                    key={p.to}
                    to={p.to}
                    className="block px-4 py-2.5 text-[13px] text-foreground/90 transition-colors hover:bg-muted/70"
                  >
                    {p.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="flex items-center gap-2">
          <LangToggle />
          <SkyToggle
            checked={theme === 'dark'}
            onCheckedChange={(next) => setTheme(next ? 'dark' : 'light')}
            label={lang === 'ar' ? 'النهار / الليل' : 'Day / night'}
          />
          <CartStub />
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t.nav.close : t.nav.menu}
            className="grid size-10 place-items-center rounded-full border border-border text-foreground md:hidden"
          >
            {menuOpen ? <X className="size-[18px]" /> : <Menu className="size-[18px]" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-border bg-background md:hidden">
          <div className="gh-shell flex flex-col py-2">
            {[
              { to: '/', label: t.nav.home },
              { to: '/#products', label: t.nav.shop },
              { to: '/size-chart', label: t.nav.sizes },
              ...policies,
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-2 py-3 text-sm font-medium text-foreground/90"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
