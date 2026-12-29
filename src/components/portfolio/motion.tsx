import { Children, useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

const reducedMotion = '(prefers-reduced-motion: reduce)'

/** How far outside its edges, in px, a magnetic button still feels a finger. */
const MAGNET_REACH = 64
/** Furthest a magnetic button travels, in px. */
const MAGNET_PULL = 14

const clamp = (n: number, min: number, max: number) =>
  Math.min(Math.max(n, min), max)

/**
 * Pulls its child towards a nearby finger and springs it back on release. Touch only.
 * Listeners are passive, so taps and scrolling keep working as normal.
 */
export function Magnetic({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const motion = window.matchMedia(reducedMotion)
    let x = 0
    let y = 0

    const release = () => {
      x = 0
      y = 0
      el.style.translate = ''
      delete el.dataset.pulled
    }

    const pull = (e: TouchEvent) => {
      const touch = e.touches[0]
      if (!touch || motion.matches) return release()
      // A finger that started on one magnetic button shouldn't drag its neighbours.
      const owner = e.target instanceof Element && e.target.closest('.magnetic')
      if (owner && owner !== el) return release()

      const rect = el.getBoundingClientRect()
      // Measure from the resting position, not the currently pulled one.
      const left = rect.left - x
      const top = rect.top - y
      const gapX = Math.max(
        left - touch.clientX,
        0,
        touch.clientX - left - rect.width,
      )
      const gapY = Math.max(
        top - touch.clientY,
        0,
        touch.clientY - top - rect.height,
      )
      const strength = 1 - Math.hypot(gapX, gapY) / MAGNET_REACH
      if (strength <= 0) return release()

      const dx = touch.clientX - (left + rect.width / 2)
      const dy = touch.clientY - (top + rect.height / 2)
      x = clamp(dx * 0.4, -MAGNET_PULL, MAGNET_PULL) * strength
      y = clamp(dy * 0.4, -MAGNET_PULL, MAGNET_PULL) * strength
      el.style.translate = `${x}px ${y}px`
      el.dataset.pulled = ''
    }

    const options = { passive: true }
    window.addEventListener('touchstart', pull, options)
    window.addEventListener('touchmove', pull, options)
    window.addEventListener('touchend', release, options)
    window.addEventListener('touchcancel', release, options)
    return () => {
      window.removeEventListener('touchstart', pull)
      window.removeEventListener('touchmove', pull)
      window.removeEventListener('touchend', release)
      window.removeEventListener('touchcancel', release)
    }
  }, [])

  return (
    <span ref={ref} className="magnetic inline-flex">
      {children}
    </span>
  )
}

/** Where a pinned card rests: below the sticky header, with room for the deck edges. */
const STACK_TOP = 96
/** Space kept under a card that is taller than the screen when it pins. */
const STACK_BOTTOM = 16

/**
 * Stacks its children like a deck of cards. Each card pins once it has been fully scrolled
 * through, then shrinks and fades as the next one slides over it. Without JavaScript or with
 * reduced motion it is a plain list.
 */
export function CardStack({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const list = ref.current
    if (!list) return
    const motion = window.matchMedia(reducedMotion)
    const items = Array.from(list.children) as HTMLElement[]
    let cards: { start: number; pin: number }[] = []
    let frame = 0

    const draw = () => {
      frame = 0
      const listTop = list.getBoundingClientRect().top
      items.forEach((item, i) => {
        const next = cards[i + 1]
        let covered = 0
        if (next && !motion.matches) {
          // 0 when this card pins, 1 when the next card's top reaches the resting line.
          const from = cards[i].pin + next.start - cards[i].start
          covered = clamp(
            (from - (listTop + next.start)) / (from - STACK_TOP),
            0,
            1,
          )
        }
        item.style.setProperty('--covered', covered.toFixed(3))
        items[i + 1]?.style.setProperty('--deck', covered.toFixed(3))
        item.toggleAttribute('data-covered', covered === 1)
      })
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(draw)
    }

    const measure = () => {
      // clientHeight ignores the mobile address bar sliding away, so pins don't jump.
      const screen = document.documentElement.clientHeight
      const gap = parseFloat(getComputedStyle(list).rowGap) || 0
      let start = 0
      cards = items.map((item) => {
        const height = item.offsetHeight
        const pin = Math.min(STACK_TOP, screen - height - STACK_BOTTOM)
        item.style.top = `${pin}px`
        const card = { start, pin }
        start += height + gap
        return card
      })
      list.toggleAttribute('data-stacked', !motion.matches)
      schedule()
    }

    // A pinned card counts as "in view" to the browser, so tabbing back to one hidden under
    // the deck wouldn't scroll. Bring the focused control out from underneath.
    const onFocus = (e: FocusEvent) => {
      const target = e.target as HTMLElement
      const i = items.findIndex((item) => item.contains(target))
      if (i < 0 || motion.matches || !target.matches(':focus-visible')) return
      if (Number(items[i].style.getPropertyValue('--covered')) === 0) return
      // Covered cards are scaled down, so convert back to unscaled distance from the top.
      const layer = items[i].firstElementChild as HTMLElement
      const box = layer.getBoundingClientRect()
      const offset =
        ((target.getBoundingClientRect().top - box.top) / box.height) *
        layer.offsetHeight
      const listTop = list.getBoundingClientRect().top + window.scrollY
      window.scrollTo({
        // Never past the pin point, where the next card starts to cover this one.
        top:
          listTop +
          cards[i].start +
          Math.min(offset - STACK_TOP - 32, -cards[i].pin),
      })
    }

    measure()
    const resize = new ResizeObserver(measure)
    items.forEach((item) => resize.observe(item))
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', measure)
    motion.addEventListener('change', measure)
    list.addEventListener('focusin', onFocus)
    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', measure)
      motion.removeEventListener('change', measure)
      list.removeEventListener('focusin', onFocus)
    }
  }, [])

  return (
    <div ref={ref} className={cn('card-stack grid', className)}>
      {Children.map(children, (child) => (
        <div className="card-stack-item min-w-0">
          <div className="card-stack-layer">{child}</div>
        </div>
      ))}
    </div>
  )
}
