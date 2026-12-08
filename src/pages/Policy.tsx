import { Link } from 'react-router-dom'

import { useLang } from '@/i18n/LanguageProvider'

export type PolicyKey = 'order' | 'shipping' | 'exchange'

const ROUTES: { key: PolicyKey; slug: string }[] = [
  { key: 'order', slug: '/policies/order-payment' },
  { key: 'shipping', slug: '/policies/shipping' },
  { key: 'exchange', slug: '/policies/exchange-refund' },
]

export default function Policy({ kind }: { kind: PolicyKey }) {
  const { t } = useLang()
  const policy = t.policies[kind]

  return (
    <div className="gh-shell py-10 sm:py-16">
      <div className="mx-auto max-w-2xl">
        <p className="gh-eyebrow">{t.policies.eyebrow}</p>
        <h1 className="mt-3 text-[1.7rem] font-semibold tracking-tight sm:text-4xl">
          {policy.title}
        </h1>
        <div className="mt-5 h-px w-16 bg-primary/60" />

        <ul className="mt-8 grid gap-4">
          {policy.items.map((item, i) => (
            <li key={i} className="flex gap-3.5">
              <span
                aria-hidden="true"
                className="mt-2 grid size-5 shrink-0 place-items-center rounded-full border border-primary/40 text-[10px] font-semibold text-primary"
              >
                {i + 1}
              </span>
              <p className="text-[14px] leading-[1.85] text-foreground/90">{item}</p>
            </li>
          ))}
        </ul>

        <p className="mt-8 rounded-2xl bg-muted/60 px-4 py-3 text-[12.5px] leading-relaxed text-muted-foreground">
          {t.policies.note}
        </p>

        <nav className="mt-10 flex flex-wrap gap-2 border-t border-border pt-6" aria-label={t.policies.eyebrow}>
          {ROUTES.filter((r) => r.key !== kind).map((r) => (
            <Link
              key={r.slug}
              to={r.slug}
              className="rounded-full border border-border px-4 py-2 text-[13px] font-medium hover:bg-muted/70"
            >
              {t.policies[r.key].title}
            </Link>
          ))}
          <Link
            to="/size-chart"
            className="rounded-full border border-border px-4 py-2 text-[13px] font-medium hover:bg-muted/70"
          >
            {t.sizeChart.eyebrow}
          </Link>
        </nav>
      </div>
    </div>
  )
}
