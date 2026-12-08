import { Link } from 'react-router-dom'

import { useLang } from '@/i18n/LanguageProvider'

function Bow() {
  return (
    <svg viewBox="0 0 64 28" className="h-6 w-14" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <path d="M32 14c-6-9-18-11-22-4s4 12 11 10 9-4 11-6z" />
        <path d="M32 14c6-9 18-11 22-4s-4 12-11 10-9-4-11-6z" />
        <path d="M32 14c-3 4-4 8-3 11M32 14c3 4 4 8 3 11" />
      </g>
    </svg>
  )
}

function Heart({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 20s-7.5-4.6-7.5-9.4A4.1 4.1 0 0 1 12 8a4.1 4.1 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Yarn({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
        <circle cx="16" cy="16" r="10" />
        <path d="M8 10c5 2 9 7 10 13M10 25C13 19 19 13 25 11M6 16c6 1 13 5 17 11" />
      </g>
    </svg>
  )
}

export default function SizeChart() {
  const { t, lang } = useLang()

  return (
    <div className="gh-shell py-10 sm:py-16">
      <div className="mx-auto max-w-3xl text-center">
        <p className="gh-eyebrow">{t.sizeChart.eyebrow}</p>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
          {t.sizeChart.eyebrow}
        </h1>
        <p className="mt-2 text-[13px] text-muted-foreground">{t.sizeChart.subtitle}</p>
      </div>

      <div className="relative mx-auto mt-8 max-w-3xl overflow-hidden rounded-[1.75rem] bg-burgundy px-3 py-9 text-cream sm:px-8 sm:py-12">
        <span className="pointer-events-none absolute inset-0 opacity-[0.09]" aria-hidden="true">
          <span className="absolute -start-16 -top-16 size-56 rounded-full border border-cream" />
          <span className="absolute -end-20 bottom-0 size-64 rounded-full border border-cream" />
        </span>

        <div className="relative">
          <div className="flex items-center justify-center gap-4 text-cream/80">
            <span className="h-px w-10 bg-current sm:w-16" />
            <Bow />
            <span className="h-px w-10 bg-current sm:w-16" />
          </div>

          <h2 className="mt-3 text-center text-[1.35rem] font-semibold tracking-[0.22em] sm:text-[1.9rem]">
            {t.sizeChart.title}
          </h2>
          <p className="mt-1 text-center text-[11px] tracking-[0.3em] text-cream/60">
            {lang === 'ar' ? 'GHORZA' : 'غرزة'}
          </p>

          <table className="mt-7 w-full border-separate border-spacing-1 text-center sm:border-spacing-2">
            <caption className="sr-only">{t.sizeChart.subtitle}</caption>
            <thead>
              <tr>
                {t.sizeChart.columns.map((c) => (
                  <th
                    key={c}
                    scope="col"
                    className="rounded-lg border border-cream/35 px-1 py-2 text-[12px] font-medium sm:px-3 sm:py-2.5 sm:text-[14px]"
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {t.sizeChart.rows.map((row) => (
                <tr key={row[0]}>
                  {row.map((cell, i) => (
                    <td
                      key={`${row[0]}-${i}`}
                      dir={i === 0 ? undefined : 'ltr'}
                      className={
                        'rounded-lg border border-cream/30 px-1 py-2 text-[12px] sm:px-3 sm:py-2.5 sm:text-[14px] ' +
                        (i === 0 ? 'font-semibold' : 'text-cream/90')
                      }
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>

          <div className="mt-7 flex items-center justify-center gap-3 text-[12.5px] text-cream/90">
            <span className="h-px w-8 bg-cream/40 sm:w-14" />
            <span className="text-center">{t.sizeChart.footnote}</span>
            <span className="h-px w-8 bg-cream/40 sm:w-14" />
          </div>

          <div className="mt-8 flex items-end justify-between text-cream/50" aria-hidden="true">
            <Yarn className="size-7" />
            <span className="text-[10px] tracking-[0.28em]">{t.sizeChart.unit}</span>
            <Heart className="size-6" />
          </div>
        </div>
      </div>

      <p className="mx-auto mt-6 max-w-xl text-center text-[12.5px] leading-relaxed text-muted-foreground">
        {t.sizeChart.note}
      </p>

      <div className="mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-3 text-[13px]">
        <Link
          to="/policies/exchange-refund"
          className="rounded-full border border-border px-4 py-2 font-medium hover:bg-muted/70"
        >
          {t.policies.exchange.title}
        </Link>
        <Link
          to="/#products"
          className="rounded-full bg-primary px-4 py-2 font-medium text-primary-foreground"
        >
          {t.nav.shop}
        </Link>
      </div>
    </div>
  )
}
