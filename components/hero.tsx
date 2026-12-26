import { ArrowDown } from 'lucide-react'
import { HeroLockup } from '@/components/hero-lockup'

export function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(125%_90%_at_50%_-12%,#2b156b_0%,#0e0724_44%,#05030c_80%)]" />
        <div className="absolute -bottom-48 -left-40 size-[46rem] rounded-full bg-[radial-gradient(circle,rgba(130,83,255,0.34),transparent_65%)] blur-2xl" />
        <div className="absolute -right-44 top-1/4 size-[40rem] rounded-full bg-[radial-gradient(circle,rgba(99,228,255,0.16),transparent_65%)] blur-2xl" />
        <div className="grid-fade absolute inset-0" />
        <div className="grain absolute inset-0" />
      </div>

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
