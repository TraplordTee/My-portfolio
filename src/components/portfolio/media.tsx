import { ArrowUpRight } from 'lucide-react'
import type { MediaSlot, OutboundLink } from '@/content/portfolio'
import { Magnetic } from './motion'
import { cdn } from './primitives'

const aspects = {
  square: 'aspect-square',
  portrait: 'aspect-[3/4]',
}

export function MediaFrame({ slot }: { slot: MediaSlot }) {
  let content: React.ReactNode
  if (slot.type === 'video') {
    content = (
      <video
        src={slot.src}
        controls
        playsInline
        preload="metadata"
        className="h-full w-full rounded-2xl object-cover"
      />
    )
  } else if (slot.type === 'embed') {
    content = (
      <iframe
        src={slot.src}
        title={slot.caption}
        loading="lazy"
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
        className="h-full w-full rounded-2xl"
      />
    )
  } else {
    content = (
      <img
        src={cdn(slot.src, 900)}
        alt={slot.caption}
        loading="lazy"
        className="h-full w-full rounded-2xl object-cover"
      />
    )
  }

  return (
    <figure>
      <div
        className={`${slot.aspect ? aspects[slot.aspect] : 'aspect-[4/3]'} w-full rounded-2xl bg-secondary/60`}
      >
        {content}
      </div>
      <figcaption className="mt-2 font-mono text-xs text-muted-foreground">
        {slot.caption}
      </figcaption>
    </figure>
  )
}

export function LinkPill({ link }: { link: OutboundLink }) {
  return (
    <Magnetic>
      <a
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground transition-opacity hover:opacity-85"
      >
        {link.label}
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </a>
    </Magnetic>
  )
}
