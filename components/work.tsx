'use client'

import { useState } from 'react'
import { ExtrudeText } from '@/components/extrude-text'
import { ProjectDialog } from '@/components/project-dialog'
import { Reveal } from '@/components/reveal'
import { SectionShapes } from '@/components/section-shapes'
import { WorkCard } from '@/components/work-card'
import { projects } from '@/lib/projects'

export function Work() {
  const [selected, setSelected] = useState<number | null>(null)

  return (
    <section id="work" className="relative scroll-mt-24 overflow-hidden py-24 md:py-32">
      <SectionShapes
        shapes={[
          { name: 'ribbon', className: 'left-[2%] top-[10%] w-[clamp(76px,7.5vw,132px)]', rotate: -14, duration: 12 },
          {
            name: 'orb',
            className: 'right-[2%] top-[7%] w-[clamp(82px,8vw,142px)]',
            rotate: 0,
            duration: 10,
            delay: 400,
          },
        ]}
      />


      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal className="flex flex-col items-center gap-5 text-center">
          <p className="eyebrow">02 — Selected work</p>
          <h2 className="flex flex-col items-center font-display uppercase leading-[0.86] tracking-[-0.02em]">
            <ExtrudeText className="text-[clamp(2rem,10.2vw,8.75rem)]">SOCIAL MEDIA</ExtrudeText>
            <span className="text-outline -mt-[0.08em] translate-x-[2%] text-[clamp(2rem,10.2vw,8.75rem)] italic leading-[0.9]">
              DESIGNS
            </span>
          </h2>
          <p className="max-w-xl text-balance text-sm font-semibold uppercase leading-relaxed tracking-[0.12em] text-muted-foreground">
            Scroll-stopping content built for brands that live on the feed.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          <Reveal className="sm:col-span-2 lg:col-span-2">
            <WorkCard
              project={projects[0]}
              index={0}
              priority
              onOpen={() => setSelected(0)}
              className="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[31.5rem]"
            />
          </Reveal>

          <div className="grid gap-4 sm:col-span-2 sm:grid-cols-2 lg:col-span-1 lg:grid-cols-1 lg:grid-rows-2 lg:gap-5">
            <Reveal delay={80} className="h-full">
              <WorkCard
                project={projects[1]}
                index={1}
                onOpen={() => setSelected(1)}
                className="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[15rem]"
              />
            </Reveal>
            <Reveal delay={160} className="h-full">
              <WorkCard
                project={projects[2]}
                index={2}
                onOpen={() => setSelected(2)}
                className="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[15rem]"
              />
            </Reveal>
          </div>

          {projects.slice(3).map((project, i) => (
            <Reveal key={project.title} delay={i * 90}>
              <WorkCard
                project={project}
                index={i + 3}
                onOpen={() => setSelected(i + 3)}
                className="aspect-[4/5]"
              />
            </Reveal>
          ))}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-4 xl:flex"
      >
        <span className="h-16 w-px bg-gradient-to-b from-transparent via-aqua/70 to-aqua" />
        <span className="text-[11px] font-bold uppercase tracking-[0.6em] text-aqua [writing-mode:vertical-rl]">
          Keep scrolling
        </span>
        <span className="h-16 w-px bg-gradient-to-b from-aqua via-aqua/70 to-transparent" />
      </div>

      {selected !== null && (
        <ProjectDialog
          key={projects[selected].title}
          project={projects[selected]}
          index={selected}
          total={projects.length}
          onClose={() => setSelected(null)}
          onNext={() => setSelected((selected + 1) % projects.length)}
        />
      )}
    </section>
  )
}
