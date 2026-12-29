import { useEffect, useId, useRef, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { cn } from '@/lib/utils'

/** Netlify Image CDN URL for local images; remote URLs pass through untouched. */
export function cdn(src: string, width: number) {
  if (!src.startsWith('/')) return src
  return `/.netlify/images?url=${encodeURIComponent(src)}&w=${width}&fm=webp&q=80`
}

/** Fades children in when they scroll into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  as: Tag = 'div',
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  as?: 'div' | 'section' | 'li' | 'article'
}) {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag
      ref={ref as never}
      className={cn('reveal', visible && 'is-visible', className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  )
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow mb-4">// {children}</p>
}

export function Pill({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-foreground/80 px-3 py-0.5 font-mono text-[0.7rem] uppercase tracking-wider',
        className,
      )}
    >
      {children}
    </span>
  )
}

export function Panel({
  children,
  className,
  id,
}: {
  children: React.ReactNode
  className?: string
  id?: string
}) {
  return (
    <section
      id={id}
      className={cn(
        'scroll-mt-24 rounded-[var(--radius)] bg-card p-6 text-card-foreground sm:p-10 lg:p-14',
        className,
      )}
    >
      {children}
    </section>
  )
}

export function ThemeToggle() {
  const [dark, setDark] = useState(false)
  // Counts clicks: remounting the thumb replays its squash, and 0 keeps it still on load.
  const [flips, setFlips] = useState(0)

  useEffect(() => {
    setDark(document.documentElement.classList.contains('dark'))
  }, [])

  const toggle = () => {
    const next = !dark
    setDark(next)
    setFlips((n) => n + 1)
    document.documentElement.classList.toggle('dark', next)
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light')
    } catch {
      /* storage unavailable */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={dark ? 'Light theme' : 'Dark theme'}
      className="relative inline-flex h-9 w-16 items-center rounded-full bg-secondary p-1 transition-[background-color,scale] duration-200 hover:bg-border active:scale-x-108 active:scale-y-90 motion-reduce:transition-none motion-reduce:active:scale-100"
    >
      <span
        className={cn(
          'block transition-transform duration-300 motion-reduce:transition-none',
          dark && 'translate-x-7',
        )}
      >
        <span
          key={flips}
          className={cn(
            'flex h-7 w-7 items-center justify-center rounded-full bg-card shadow-sm',
            flips > 0 && 'squash',
          )}
        >
          {dark ? (
            <Moon className="h-3.5 w-3.5 text-gold" />
          ) : (
            <Sun className="h-3.5 w-3.5 text-gold" />
          )}
        </span>
      </span>
    </button>
  )
}

/** Circular rotating text badge. */
export function SpinBadge({ text }: { text: string }) {
  const pathId = `badge-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  return (
    <div className="relative h-24 w-24 shrink-0" aria-hidden>
      <svg viewBox="0 0 100 100" className="spin-slow h-full w-full">
        <defs>
          <path
            id={pathId}
            d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0"
          />
        </defs>
        <text className="fill-foreground font-mono text-[9px] uppercase tracking-[0.16em]">
          {/* Path circumference (≈226) less one word gap, so the loop closes evenly */}
          <textPath href={`#${pathId}`} textLength={220}>
            {text}
          </textPath>
        </text>
      </svg>
      <span className="absolute inset-0 m-auto h-2.5 w-2.5 rounded-full bg-gold" />
    </div>
  )
}
