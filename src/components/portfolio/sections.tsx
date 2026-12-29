import { useState } from 'react'
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Mail,
  Minus,
  Plus,
  Quote,
} from 'lucide-react'
import {
  brands,
  career,
  caseStudies,
  education,
  highlights,
  pillars,
  profile,
  skills,
  testimonials,
  type CaseStudy,
} from '@/content/portfolio'
import { cn } from '@/lib/utils'
import { LinkPill, MediaFrame } from './media'
import { CardStack, Magnetic } from './motion'
import {
  Eyebrow,
  Panel,
  Pill,
  Reveal,
  SpinBadge,
  ThemeToggle,
  cdn,
} from './primitives'

const nav = [
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
]

export function Header() {
  return (
    <header className="sticky top-3 z-50">
      <div className="flex items-center justify-between gap-4 rounded-full bg-card/85 py-2 pl-5 pr-2 shadow-[0_1px_0_rgba(0,0,0,0.03)] backdrop-blur-md">
        <a
          href="#top"
          className="font-display text-lg font-semibold tracking-tight"
          aria-label="Back to top"
        >
          A.A<span className="text-gold">©</span>
        </a>
        <nav className="hidden items-center gap-7 text-sm md:flex">
          {nav.map((n) => (
            <a
              key={n.href}
              href={n.href}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {n.label}
            </a>
          ))}
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener"
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            Resume ↗
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href="#contact"
            className="rounded-full bg-primary px-5 py-2.5 font-mono text-[0.72rem] uppercase tracking-wider text-primary-foreground transition-opacity hover:opacity-85"
          >
            Get in touch
          </a>
        </div>
      </div>
    </header>
  )
}

export function Hero() {
  return (
    <Panel id="top" className="relative overflow-hidden pb-0 sm:pb-0 lg:pb-0">
      <div className="grid items-end gap-6 lg:grid-cols-[1.15fr_1fr] lg:gap-4">
        <div className="pb-10 lg:pb-16">
          <div className="mb-8 flex items-center justify-between gap-6">
            <Pill>{profile.title}</Pill>
            <div className="lg:hidden">
              <SpinBadge text="Product — Growth — Marketing — AI — " />
            </div>
          </div>
          <h1 className="font-title text-[clamp(2.6rem,6.8vw,6rem)] font-bold leading-[0.95] tracking-[-0.02em]">
            {profile.name}, {profile.credential}
            <span className="text-gold">.</span>
          </h1>
          <p className="mt-5 font-mono text-sm uppercase tracking-wider text-muted-foreground">
            {profile.subtitle}
          </p>
          <p className="mt-10 max-w-xl font-display text-2xl font-medium leading-snug tracking-tight sm:text-3xl">
            {profile.headline}
          </p>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
            {profile.subhead}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Magnetic>
              <a
                href={profile.bookCallUrl}
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-85"
              >
                Book a Call
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full border border-foreground/20 px-6 py-3.5 text-sm font-medium transition-colors hover:border-foreground"
              >
                See My Work
                <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[520px] lg:ml-auto lg:mr-0 lg:max-w-[580px]">
          <div className="absolute right-4 top-4 z-10 hidden rounded-full bg-card/90 p-1.5 backdrop-blur lg:block">
            <SpinBadge text="Product — Growth — Marketing — AI — " />
          </div>
          {/* Dark textured studio backdrop sits behind the portrait */}
          <div className="portrait-stage relative mb-6 overflow-hidden rounded-[2rem] lg:mb-10">
            <img
              src={cdn(profile.portrait, 900)}
              srcSet={[600, 896]
                .map((w) => `${cdn(profile.portrait, w)} ${w}w`)
                .join(', ')}
              sizes="(min-width: 1024px) 45vw, 90vw"
              alt={`Portrait of ${profile.name}`}
              width={896}
              height={1200}
              fetchPriority="high"
              className="relative block h-auto w-full"
            />
            <div
              aria-hidden
              className="portrait-grain pointer-events-none absolute inset-0"
            />
          </div>
        </div>
      </div>
    </Panel>
  )
}

export function BrandMarquee() {
  const row = [...brands, ...brands]
  return (
    <section
      aria-label="Brands I have worked with"
      className="marquee overflow-hidden rounded-[var(--radius)] bg-card py-6"
    >
      <p className="eyebrow mb-4 px-6 sm:px-10">// done growth for</p>
      <div className="relative [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
        <ul className="marquee-track flex w-max items-center gap-14 pr-14">
          {row.map((b, i) => (
            <li
              key={`${b.name}-${i}`}
              aria-hidden={i >= brands.length}
              className="flex items-center gap-14 whitespace-nowrap"
            >
              {b.logo ? (
                <img
                  src={cdn(b.logo, 240)}
                  alt={b.name}
                  className="h-8 w-auto opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0 dark:invert"
                />
              ) : (
                <span className="font-display text-2xl font-medium tracking-tight text-foreground/70 sm:text-3xl">
                  {b.name}
                </span>
              )}
              <span className="text-gold">✦</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function About() {
  return (
    <Panel id="about">
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div className="max-w-4xl">
          <Eyebrow>what I do</Eyebrow>
          <Reveal>
            <h2 className="font-display text-[clamp(2rem,4.6vw,3.75rem)] font-medium leading-[1.05] tracking-[-0.03em]">
              Most growth problems are adoption problems.{' '}
              <span className="text-muted-foreground">
                I connect the product to the person who needs it, then make that
                story scale.
              </span>
            </h2>
          </Reveal>
        </div>
        <Pill>About</Pill>
      </div>

      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {pillars.map((p, i) => (
          <Reveal
            key={p.num}
            delay={i * 120}
            className="rounded-2xl bg-secondary p-7 transition-colors hover:bg-gold-soft"
          >
            <span className="font-mono text-xs text-gold">({p.num})</span>
            <h3 className="mt-10 font-display text-2xl font-medium tracking-tight">
              {p.title}
            </h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              {p.body}
            </p>
          </Reveal>
        ))}
      </div>

      <div className="mt-16 grid gap-10 border-t pt-10 sm:grid-cols-3">
        {highlights.map((h, i) => (
          <Reveal key={h.label} delay={i * 120}>
            <p className="font-display text-6xl font-medium tracking-[-0.04em] sm:text-7xl">
              {h.value}
            </p>
            <p className="mt-3 text-sm text-muted-foreground">— {h.label}</p>
          </Reveal>
        ))}
      </div>
    </Panel>
  )
}

function CaseStudyCard({
  study,
  index,
  open,
  onToggle,
}: {
  study: CaseStudy
  index: number
  open: boolean
  onToggle: () => void
}) {
  const panelId = `cs-${study.id}`
  const hasMedia = study.media.length > 0
  // Counts clicks: remounting the icon replays its pulse, and 0 keeps it still on load.
  const [clicks, setClicks] = useState(0)
  return (
    <article
      className={cn(
        'rounded-2xl border transition-colors',
        // Opaque, so the card underneath doesn't show through in the stack.
        open
          ? 'border-foreground/15 bg-[color-mix(in_srgb,var(--secondary)_50%,var(--card))]'
          : 'bg-card hover:bg-secondary',
      )}
    >
      <button
        type="button"
        onClick={() => {
          setClicks((n) => n + 1)
          onToggle()
        }}
        aria-expanded={open}
        aria-controls={panelId}
        className="grid w-full grid-cols-[auto_1fr_auto] items-start gap-4 p-5 text-left sm:gap-8 sm:p-7"
      >
        <span className="pt-1 font-mono text-xs text-muted-foreground">
          ({String(index + 1).padStart(2, '0')})
        </span>
        <span>
          <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-display text-xl font-semibold tracking-tight">
              {study.brand}
            </span>
            <span className="font-mono text-[0.7rem] uppercase tracking-wider text-gold">
              {study.tags}
            </span>
            <span className="font-mono text-[0.7rem] uppercase tracking-wider text-muted-foreground">
              {study.period}
            </span>
          </span>
          <span className="mt-3 block max-w-3xl font-display text-lg leading-snug tracking-tight text-foreground/85 sm:text-2xl">
            {study.headline}
          </span>
        </span>
        <span
          key={clicks}
          className={cn(
            clicks > 0 && 'pulse-click',
            'flex h-10 w-10 items-center justify-center rounded-full border border-foreground/20 transition-colors duration-300',
            open && 'bg-primary text-primary-foreground',
          )}
        >
          {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        </span>
      </button>

      <div
        id={panelId}
        className={cn(
          'grid transition-[grid-template-rows] duration-500 ease-out',
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        )}
      >
        <div className="overflow-hidden">
          <div
            className={cn(
              'grid gap-10 px-5 pb-7 sm:px-7 lg:pl-[5.25rem]',
              hasMedia && 'lg:grid-cols-[1.1fr_1fr]',
            )}
          >
            <div className={cn(!hasMedia && 'max-w-3xl')}>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {study.metrics.map((m) => (
                  <div key={m.label} className="rounded-xl bg-card p-4">
                    <p className="font-display text-3xl font-medium tracking-tight sm:text-4xl">
                      {m.value}
                    </p>
                    <p className="mt-1 text-xs leading-snug text-muted-foreground">
                      {m.label}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-8 space-y-6">
                {study.sections.map((s) => (
                  <div key={s.title}>
                    <h4 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                      {s.title}
                    </h4>
                    <p className="mt-2 leading-relaxed">{s.body}</p>
                  </div>
                ))}
              </div>
              {study.links.length > 0 && (
                <div className="mt-8 flex flex-wrap gap-2">
                  {study.links.map((l) => (
                    <LinkPill key={l.label} link={l} />
                  ))}
                </div>
              )}
            </div>
            {hasMedia && (
              <div
                className={cn(
                  'grid content-start gap-5',
                  study.media.length > 1
                    ? 'sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2'
                    : 'max-w-lg',
                )}
              >
                {study.media.map((m) => (
                  <MediaFrame key={m.caption} slot={m} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

export function Work() {
  // Every study starts open so its visuals are seen without a click.
  const [closedIds, setClosedIds] = useState<string[]>([])
  const toggle = (id: string) =>
    setClosedIds((ids) =>
      ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id],
    )
  return (
    <Panel id="work">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <Eyebrow>selected work</Eyebrow>
          <h2 className="font-display text-[clamp(2.4rem,6vw,5rem)] font-medium leading-none tracking-[-0.035em]">
            Case Studies
            <span className="align-super text-2xl text-gold">©</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Use + and − to expand or collapse a story.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Pill>Portfolio</Pill>
          <span className="font-mono text-sm text-muted-foreground">
            ({String(caseStudies.length).padStart(2, '0')})
          </span>
        </div>
      </div>
      <CardStack className="mt-12 gap-6">
        {caseStudies.map((s, i) => (
          <Reveal key={s.id} delay={Math.min(i, 4) * 60}>
            <CaseStudyCard
              study={s}
              index={i}
              open={!closedIds.includes(s.id)}
              onToggle={() => toggle(s.id)}
            />
          </Reveal>
        ))}
      </CardStack>
    </Panel>
  )
}

export function Experience() {
  return (
    <div
      id="experience"
      className="grid scroll-mt-24 gap-3 lg:grid-cols-[1.4fr_1fr]"
    >
      <Panel>
        <Eyebrow>career history</Eyebrow>
        <h2 className="font-display text-4xl font-medium tracking-[-0.03em] sm:text-5xl">
          Where I’ve been
        </h2>
        <ol className="mt-10 divide-y border-y">
          {career.map((c, i) => (
            <Reveal as="li" key={c.company} delay={i * 100} className="py-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-2xl font-medium tracking-tight">
                  {c.company}
                </h3>
                <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  {c.period}
                </span>
              </div>
              <p className="mt-1 font-medium text-gold">{c.role}</p>
              <p className="mt-1 text-sm text-muted-foreground">{c.detail}</p>
            </Reveal>
          ))}
        </ol>
        <a
          href={profile.resumeUrl}
          target="_blank"
          rel="noopener"
          className="mt-8 inline-flex items-center gap-2 text-sm font-medium underline-offset-4 hover:underline"
        >
          View full resume <ArrowUpRight className="h-4 w-4" />
        </a>
      </Panel>

      <div className="grid gap-3">
        <Panel className="lg:p-10">
          <Eyebrow>toolkit</Eyebrow>
          <h2 className="font-display text-3xl font-medium tracking-[-0.03em]">
            What I bring
          </h2>
          <ul className="mt-6 flex flex-wrap gap-2">
            {skills.map((s) => (
              <li
                key={s}
                className="rounded-full bg-secondary px-3.5 py-1.5 text-sm transition-colors hover:bg-gold-soft"
              >
                {s}
              </li>
            ))}
          </ul>
        </Panel>
        <Panel className="lg:p-10">
          <Eyebrow>education & training</Eyebrow>
          <ul className="space-y-4">
            {education.map((e) => (
              <li
                key={e.title}
                className="flex items-start justify-between gap-4"
              >
                <div>
                  <p className="font-medium leading-snug">{e.title}</p>
                  <p className="text-sm text-muted-foreground">{e.org}</p>
                </div>
                <span className="font-mono text-xs text-muted-foreground">
                  {e.year}
                </span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  )
}

export function Testimonials() {
  return (
    <Panel>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Eyebrow>what people say</Eyebrow>
          <h2 className="font-display text-4xl font-medium tracking-[-0.03em] sm:text-5xl">
            Don’t take my word for it
          </h2>
        </div>
      </div>
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {testimonials.map((t, i) => (
          <Reveal
            key={i}
            delay={i * 120}
            className="flex flex-col justify-between rounded-2xl bg-secondary p-7"
          >
            <Quote className="h-6 w-6 text-gold" />
            <p className="mt-6 font-display text-xl leading-snug tracking-tight">
              “{t.quote}”
            </p>
            <div className="mt-8 flex items-center gap-3">
              {t.avatar && (
                <img
                  src={cdn(t.avatar, 96)}
                  alt=""
                  width={48}
                  height={48}
                  loading="lazy"
                  className="h-12 w-12 shrink-0 rounded-full object-cover"
                />
              )}
              <div>
                <p className="text-sm font-medium">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
                <p className="mt-0.5 font-mono text-[0.68rem] uppercase tracking-wider text-muted-foreground">
                  {t.context}
                </p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Panel>
  )
}

export function Contact() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden rounded-[var(--radius)] bg-primary p-6 text-primary-foreground sm:p-10 lg:p-14"
    >
      <div
        aria-hidden
        className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-gold/30 blur-3xl"
      />
      <p className="eyebrow relative mb-4 text-primary-foreground/60!">
        // let’s talk
      </p>
      <h2 className="relative max-w-4xl font-display text-[clamp(2.4rem,6vw,5.25rem)] font-medium leading-[1] tracking-[-0.035em]">
        Got a product that needs its people?
      </h2>
      <p className="relative mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/70">
        Open to full-time and contract roles in product marketing, growth, GTM
        and digital strategy, especially in fintech, Web3 and other
        emerging-market products. Happy to work remotely anywhere.
      </p>
      <div className="relative mt-10 flex flex-wrap gap-3">
        <Magnetic>
          <a
            href={profile.bookCallUrl}
            className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-medium text-[#141417] transition-opacity hover:opacity-90"
          >
            Book a Call <ArrowUpRight className="h-4 w-4" />
          </a>
        </Magnetic>
        <a
          href={`mailto:${profile.email}`}
          className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/25 px-6 py-3.5 text-sm font-medium transition-colors hover:border-primary-foreground"
        >
          Say Hello <Mail className="h-4 w-4" />
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/25 px-6 py-3.5 text-sm font-medium transition-colors hover:border-primary-foreground"
        >
          LinkedIn <ArrowUpRight className="h-4 w-4" />
        </a>
        <a
          href={profile.resumeUrl}
          download
          className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/25 px-6 py-3.5 text-sm font-medium transition-colors hover:border-primary-foreground"
        >
          Download CV <Download className="h-4 w-4" />
        </a>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="flex flex-col gap-3 px-2 pb-8 pt-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
      <p>
        <span className="font-medium text-foreground">{profile.name}</span> ·{' '}
        {profile.title} · {profile.location}
      </p>
      <p className="font-mono text-xs">
        © {new Date().getFullYear()} All rights reserved
      </p>
    </footer>
  )
}
