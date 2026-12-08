import * as React from 'react'
import { Check, Loader2 } from 'lucide-react'

import { useLang } from '@/i18n/LanguageProvider'
import { lookupOrder, type Order } from '@/data/orders'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { formatPrice } from '@/components/ProductGrid'

function formatStamp(iso: string, lang: 'ar' | 'en') {
  const d = new Date(iso)
  return new Intl.DateTimeFormat(lang === 'ar' ? 'ar-EG-u-nu-latn' : 'en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(d)
}

export function OrderTracking() {
  const { t, lang } = useLang()
  const [code, setCode] = React.useState('')
  const [busy, setBusy] = React.useState(false)
  const [order, setOrder] = React.useState<Order | null>(null)
  const [error, setError] = React.useState<string | null>(null)

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!code.trim()) {
      setError(t.tracking.empty)
      setOrder(null)
      return
    }
    setBusy(true)
    setError(null)
    try {
      const found = await lookupOrder(code)
      if (!found) {
        setOrder(null)
        setError(t.tracking.notFound)
      } else {
        setOrder(found)
      }
    } finally {
      setBusy(false)
    }
  }

  const steps = order
    ? order.steps.map((s, i) => ({ ...s, label: t.tracking.steps[i] }))
    : []

  return (
    <section id="tracking" className="gh-shell scroll-mt-24 pb-16 sm:pb-24">
      <div className="gh-panel gh-card-shadow overflow-hidden">
        <div className="grid gap-8 p-6 sm:p-9 md:grid-cols-[1fr_1.1fr] md:gap-12">
          <div>
            <p className="gh-eyebrow">{t.tracking.eyebrow}</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              {t.tracking.title}
            </h2>
            <p className="mt-3 max-w-sm text-[13.5px] leading-relaxed text-muted-foreground">
              {t.tracking.subtitle}
            </p>

            <form onSubmit={submit} className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <label htmlFor="order-code" className="sr-only">
                {t.tracking.placeholder}
              </label>
              <Input
                id="order-code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder={t.tracking.placeholder}
                dir="ltr"
                autoComplete="off"
                spellCheck={false}
                className="sm:max-w-[220px]"
              />
              <Button type="submit" disabled={busy} className="shrink-0">
                {busy ? <Loader2 className="size-4 animate-spin" /> : null}
                {busy ? t.tracking.searching : t.tracking.button}
              </Button>
            </form>

            <p className="mt-3 text-[11.5px] text-muted-foreground">{t.tracking.demo}</p>
            {error && (
              <p role="alert" className="mt-3 rounded-xl bg-muted px-3 py-2 text-[12.5px] text-foreground/90">
                {error}
              </p>
            )}
          </div>

          <div className="rounded-2xl border border-border/80 bg-background/40 p-5 sm:p-6 md:border-0 md:border-s md:border-border/80 md:bg-transparent md:p-0 md:ps-10 md:rounded-none">
            {!order && (
              <div aria-hidden={false}>
                <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                  {t.tracking.eyebrow}
                </p>
                <ol className="mt-4">
                  {t.tracking.steps.map((label, i) => (
                    <li key={label} className="relative flex gap-3 pb-6 last:pb-0">
                      {i < t.tracking.steps.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="absolute start-[11px] top-6 h-[calc(100%-1.5rem)] w-px bg-border"
                        />
                      )}
                      <span className="relative z-10 mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border border-border bg-background">
                        <span className="size-1.5 rounded-full bg-muted-foreground/50" />
                      </span>
                      <div>
                        <p className="text-[13.5px] font-medium text-muted-foreground">{label}</p>
                        <p className="mt-0.5 text-[11.5px] text-muted-foreground/80">
                          {t.tracking.pending}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {order && (
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                      {t.tracking.order}
                    </p>
                    <p className="mt-1 font-mono text-[15px] font-semibold" dir="ltr">
                      {order.code}
                    </p>
                  </div>
                  <div className="text-end">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                      {t.tracking.total}
                    </p>
                    <p className="mt-1 text-[15px] font-semibold">
                      {formatPrice(order.total, t.currency)}
                    </p>
                  </div>
                </div>

                <p className="mt-3 text-[12px] text-muted-foreground">
                  {t.tracking.items}: {order.items.map((i) => `${i.name} ×${i.qty}`).join(' · ')}
                </p>

                <ol className="mt-5">
                  {steps.map((step, i) => {
                    const done = Boolean(step.at)
                    const isLast = i === steps.length - 1
                    return (
                      <li key={step.key} className="relative flex gap-3 pb-6 last:pb-0">
                        {!isLast && (
                          <span
                            aria-hidden="true"
                            className={
                              'absolute start-[11px] top-6 h-[calc(100%-1.5rem)] w-px ' +
                              (steps[i + 1].at ? 'bg-primary/45' : 'bg-border')
                            }
                          />
                        )}
                        <span
                          className={
                            'relative z-10 mt-0.5 grid size-6 shrink-0 place-items-center rounded-full border ' +
                            (done
                              ? 'border-transparent bg-primary text-primary-foreground'
                              : 'border-border bg-background text-muted-foreground')
                          }
                        >
                          {done ? (
                            <Check className="size-3.5" strokeWidth={3} />
                          ) : (
                            <span className="size-1.5 rounded-full bg-current" />
                          )}
                        </span>
                        <div className="min-w-0">
                          <p
                            className={
                              'text-[13.5px] font-medium ' + (done ? '' : 'text-muted-foreground')
                            }
                          >
                            {step.label}
                          </p>
                          <p className="mt-0.5 text-[11.5px] text-muted-foreground">
                            {step.at ? formatStamp(step.at, lang) : t.tracking.pending}
                          </p>
                        </div>
                      </li>
                    )
                  })}
                </ol>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
