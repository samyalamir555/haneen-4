import { Reveal } from '@/components/reveal'
import { SectionShapes } from '@/components/section-shapes'

type AppIcon = {
  name: string
  src: string
  frame: string
  glow: string
  pad?: string
}

type Tool = {
  name: string
  use: string
  apps: AppIcon[]
}

const tools: Tool[] = [
  {
    name: 'Photoshop',
    use: 'Photo Manipulation, Digital Compositing & Social Media Design',
    apps: [
      { name: 'Adobe Photoshop', src: '/icons/photoshop.svg', frame: 'bg-[#001e36]', glow: 'rgba(49,168,255,0.55)' },
    ],
  },
  {
    name: 'Illustrator',
    use: 'Brand Identity, Vector Design & Creative Typography',
    apps: [
      { name: 'Adobe Illustrator', src: '/icons/illustrator.svg', frame: 'bg-[#330000]', glow: 'rgba(255,154,0,0.5)' },
    ],
  },
  {
    name: 'AI Tools',
    use: 'AI-Assisted Ideation, Visual Exploration & Creative Production',
    apps: [
      { name: 'Midjourney', src: '/icons/midjourney.svg', frame: 'bg-[#0c0c12]', glow: 'rgba(255,255,255,0.35)' },
      { name: 'Adobe Firefly', src: '/icons/adobe-firefly.svg', frame: 'bg-[#1c0a09]', glow: 'rgba(235,16,0,0.55)' },
      { name: 'Runway', src: '/icons/runway.svg', frame: 'bg-[#0c0c12]', glow: 'rgba(255,255,255,0.35)' },
    ],
  },
]

export function Toolkit() {
  return (
    <section
      id="toolkit"
      className="relative scroll-mt-24 overflow-hidden py-24 md:py-32"
    >
      <SectionShapes
        shapes={[
          {
            name: 'cube',
            className: 'left-[3%] top-[11%] w-[clamp(74px,7.5vw,130px)]',
            rotate: 12,
            duration: 11,
            delay: 300,
          },
          { name: 'pyramid', className: 'right-[3%] top-[8%] w-[clamp(74px,7.5vw,128px)]', rotate: 10, duration: 9 },
        ]}
      />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col items-center gap-5 text-center">
          <Reveal className="flex flex-col items-center gap-5">
            <p className="eyebrow">03 — Toolkit</p>
            <h2 className="font-display text-[clamp(2rem,5.6vw,4.75rem)] uppercase leading-[0.9] tracking-[-0.02em] text-foreground">
              Software
              <br />
              <span className="text-outline italic">I work in</span>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="mx-auto max-w-md text-balance text-xs font-semibold uppercase leading-relaxed tracking-[0.14em] text-muted-foreground">
              From the first sketch to the final export — a daily stack tuned for speed, polish and
              AI-assisted iteration.
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {tools.map((tool, index) => {
            const compact = tool.apps.length > 1
            return (
              <li key={tool.name} className="h-full">
                <Reveal delay={(index % 3) * 90} className="h-full">
                  <article className="group flex h-full flex-col gap-6 rounded-2xl border border-border bg-background/70 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-aqua/40 hover:shadow-[0_24px_60px_-30px_rgba(99,228,255,0.5)]">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-2.5" aria-hidden="true">
                        {tool.apps.map((app) => (
                          <span
                            key={app.name}
                            style={{ '--app-glow': app.glow } as React.CSSProperties}
                            className={`flex shrink-0 items-center justify-center overflow-hidden ring-1 ring-white/12 transition-shadow duration-500 group-hover:shadow-[0_16px_34px_-14px_var(--app-glow)] ${
                              compact ? 'size-12 rounded-full' : 'size-14 rounded-[14px]'
                            } ${app.frame} ${app.pad ?? ''}`}
                          >
                            <img
                              src={app.src}
                              alt=""
                              width={112}
                              height={112}
                              loading="lazy"
                              decoding="async"
                              className="size-full object-contain"
                            />
                          </span>
                        ))}
                      </div>
                      <span className="pt-1 text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <div className="flex flex-col gap-2">
                      <h3 className="font-display text-xl uppercase leading-none tracking-tight text-foreground md:text-2xl">
                        {tool.name}
                      </h3>
                      <p className="text-sm font-medium leading-relaxed text-muted-foreground">
                        {tool.use}
                      </p>
                    </div>
                  </article>
                </Reveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
