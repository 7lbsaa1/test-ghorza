import * as React from 'react'

import { cn } from '@/lib/utils'

export type GlowColor = 'blue' | 'purple' | 'green' | 'red' | 'orange'

export interface GlowCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode
  className?: string
  glowColor?: GlowColor
  size?: 'sm' | 'md' | 'lg'
  width?: string | number
  height?: string | number
  /** When true the card ignores `size` and takes its size from className. */
  customSize?: boolean
  /** How far the hue travels as the pointer crosses the page. */
  spread?: number
  /** Corner radius of the glow ring in px. Match the card's own radius. */
  radius?: number
  /** Thickness of the glowing edge in px. */
  borderSize?: number
  /** Diameter of the spotlight in px. */
  spotlightSize?: number
}

const glowColorMap: Record<GlowColor, { base: number; spread: number }> = {
  blue: { base: 220, spread: 200 },
  purple: { base: 280, spread: 300 },
  green: { base: 120, spread: 200 },
  red: { base: 0, spread: 200 },
  orange: { base: 30, spread: 200 },
}

const sizeMap = {
  sm: 'w-48 h-64',
  md: 'w-64 h-80',
  lg: 'w-80 h-96',
}

/**
 * The original component attached a pointermove listener to every card and wrote
 * four custom properties per card per move. The light is painted with
 * `background-attachment: fixed`, so it lives in viewport coordinates: the same
 * --x/--y drives every card on the page. One shared, rAF-throttled listener keeps
 * the effect identical while a grid of cards costs a single handler.
 */
let mountedCards = 0
let frame = 0
let pending: { x: number; y: number } | null = null

function paint() {
  frame = 0
  if (!pending) return
  const { x, y } = pending
  pending = null
  const root = document.documentElement
  // Until the pointer is known the cards show no light at all, so a touch
  // screen never gets a glow parked in the middle of the viewport.
  root.dataset.glowLive = 'true'
  root.style.setProperty('--x', x.toFixed(2))
  root.style.setProperty('--xp', (x / window.innerWidth).toFixed(2))
  root.style.setProperty('--y', y.toFixed(2))
  root.style.setProperty('--yp', (y / window.innerHeight).toFixed(2))
}

function onPointerMove(event: PointerEvent) {
  // Touch scrolling fires pointermove too; the glow is a mouse effect.
  if (event.pointerType === 'touch') return
  pending = { x: event.clientX, y: event.clientY }
  if (!frame) frame = window.requestAnimationFrame(paint)
}

function startPointerGlow() {
  document.addEventListener('pointermove', onPointerMove, { passive: true })
}

function stopPointerGlow() {
  document.removeEventListener('pointermove', onPointerMove)
  if (frame) window.cancelAnimationFrame(frame)
  frame = 0
  pending = null
}

export function GlowCard({
  children,
  className = '',
  glowColor = 'blue',
  size = 'md',
  width,
  height,
  customSize = false,
  spread,
  radius = 14,
  borderSize = 3,
  spotlightSize = 200,
  style,
  ...rest
}: GlowCardProps) {
  React.useEffect(() => {
    if (typeof window === 'undefined') return
    mountedCards += 1
    if (mountedCards === 1) startPointerGlow()
    return () => {
      mountedCards -= 1
      if (mountedCards === 0) stopPointerGlow()
    }
  }, [])

  const palette = glowColorMap[glowColor]

  const vars = {
    '--base': palette.base,
    '--spread': spread ?? palette.spread,
    '--radius': radius,
    '--border': borderSize,
    '--size': spotlightSize,
    '--outer': 1,
    ...(width !== undefined ? { width: typeof width === 'number' ? `${width}px` : width } : null),
    ...(height !== undefined ? { height: typeof height === 'number' ? `${height}px` : height } : null),
  } as React.CSSProperties

  return (
    <div
      data-glow=""
      style={{ ...vars, ...style }}
      className={cn('relative', !customSize && sizeMap[size], className)}
      {...rest}
    >
      <span aria-hidden="true" data-glow="" />
      <span aria-hidden="true" data-glow-wash="" />
      {children}
    </div>
  )
}
