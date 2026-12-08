import CurvedLoop from '@/components/ui/curved-loop'

/** The four brand phrases, in this order, one loop. */
export const MARQUEE_TEXT =
  'HANDMADE ✦ ONE STITCH AT A TIME ✦ CREATE YOUR OWN STYLE ✦ Handmade with love'

/**
 * The curved marquee strip that sits directly under the rail.
 * One loop of the four phrases, separated by a ✦, on an arc.
 */
export function Marquee() {
  return (
    <section
      aria-label={MARQUEE_TEXT}
      className="relative overflow-hidden border-y border-border/70 bg-muted/40 py-3 text-foreground sm:py-5"
    >
      <CurvedLoop
        className="gh-marquee-text"
        marqueeText={MARQUEE_TEXT}
        shape="arc"
        curveAmount={120}
        speed={1.1}
        fontSize={42}
        fontWeight={600}
        separator="✦"
        separatorColor="currentColor"
        color="currentColor"
        interactive
        pauseOnHover={false}
        edgeFade={0}
      />
    </section>
  )
}
