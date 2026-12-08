/**
 * Order tracking data.
 *
 * For now this is mocked in the browser. The shape below is what an admin
 * page will write and what the tracking block reads, so swapping the mock for
 * a real source is a one-function change: keep `lookupOrder` async and return
 * the same `Order` shape from `GET /api/orders/:code`.
 */

export type StepKey = 'placed' | 'confirmed' | 'shipped' | 'out' | 'delivered'

export type OrderStep = {
  key: StepKey
  /** ISO timestamp, or null while the step is still pending. */
  at: string | null
}

export type Order = {
  code: string
  placedAt: string
  items: { name: string; qty: number }[]
  total: number
  currency: 'EGP'
  steps: OrderStep[]
}

const MOCK_ORDERS: Record<string, Order> = {
  'GH-1001': {
    code: 'GH-1001',
    placedAt: '2026-11-28T10:12:00+02:00',
    items: [{ name: 'The Oddly Knitted Cardigan', qty: 1 }],
    total: 949,
    currency: 'EGP',
    steps: [
      { key: 'placed', at: '2026-11-28T10:12:00+02:00' },
      { key: 'confirmed', at: '2026-11-28T14:40:00+02:00' },
      { key: 'shipped', at: '2026-12-02T09:05:00+02:00' },
      { key: 'out', at: null },
      { key: 'delivered', at: null },
    ],
  },
  'GH-1002': {
    code: 'GH-1002',
    placedAt: '2026-11-11T18:03:00+02:00',
    items: [
      { name: 'Rouge', qty: 1 },
      { name: 'Flory', qty: 2 },
    ],
    total: 947,
    currency: 'EGP',
    steps: [
      { key: 'placed', at: '2026-11-11T18:03:00+02:00' },
      { key: 'confirmed', at: '2026-11-12T11:20:00+02:00' },
      { key: 'shipped', at: '2026-11-19T08:45:00+02:00' },
      { key: 'out', at: '2026-11-21T09:30:00+02:00' },
      { key: 'delivered', at: '2026-11-21T16:10:00+02:00' },
    ],
  },
}

export const STEP_ORDER: StepKey[] = ['placed', 'confirmed', 'shipped', 'out', 'delivered']

export function normaliseCode(raw: string) {
  return raw.trim().toUpperCase().replace(/\s+/g, '')
}

/** Replace the body of this function with a fetch to the orders API later. */
export async function lookupOrder(raw: string): Promise<Order | null> {
  const code = normaliseCode(raw)
  if (!code) return null
  await new Promise((r) => setTimeout(r, 520))
  return MOCK_ORDERS[code] ?? null
}

export const DEMO_CODES = Object.keys(MOCK_ORDERS)
