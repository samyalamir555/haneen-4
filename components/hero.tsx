import { ArrowDown } from 'lucide-react'
import { HeroLockup } from '@/components/hero-lockup'

export function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <p
        aria-hidden="true"
        className="absolute left-5 top-1/2 hidden -translate-y-1/2 rotate-180 text-[10px] font-bold uppercase tracking-[0.6em] text-ultra [writing-mode:vertical-rl] xl:block"
      >
        CREATIVE PORTFOLIO — 2026
      </p>

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col px-5 pb-8 pt-24 md:px-8 md:pb-10 md:pt-32">
        <h1 className="sr-only">
          Haneen El-Sherbeny (حنين الشربيني) — Portfolio 2026, graphic designer
        </h1>

        <div className="flex flex-1 items-center justify-center py-6 md:py-10">
          <div className="hero-rise relative w-full max-w-[74rem]">
            <HeroLockup />
          </div>
        </div>

        <div
          className="hero-rise flex flex-wrap items-center justify-between gap-5"
          style={{ '--rise-delay': '420ms' } as React.CSSProperties}
        >
          <p className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/60 px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.22em] text-foreground backdrop-blur">
            <span aria-hidden="true" className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-aqua opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-aqua" />
            </span>
            Available for freelance
          </p>

          <a
            href="#about"
            className="group inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.26em] text-muted-foreground transition-colors hover:text-foreground"
          >
            Scroll to explore
            <span className="grid size-9 place-items-center rounded-full border border-border transition-colors group-hover:border-aqua group-hover:text-aqua">
              <ArrowDown className="size-4" aria-hidden="true" />
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
