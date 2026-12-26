import { Sparkles } from 'lucide-react'
import { Marquee } from '@/components/marquee'

const items = [
  'Social media design',
  'Brand identity',
  'Campaign visuals',
  'AI-assisted workflow',
  'Arabic & English typography',
]

export function TickerBand() {
  return (
    <div className="relative border-y border-border/60 bg-surface/50 py-5">
      <Marquee duration={40}>
        {items.map((item) => (
          <span
            key={item}
            className="flex items-center gap-8 pr-8 text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground md:text-sm"
          >
            {item}
            <Sparkles className="size-4 shrink-0 text-aqua" aria-hidden="true" />
          </span>
        ))}
      </Marquee>
    </div>
  )
}
