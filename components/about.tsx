import { ArrowUpRight } from 'lucide-react'
import { ExtrudeText } from '@/components/extrude-text'
import { Reveal } from '@/components/reveal'
import { SectionShapes } from '@/components/section-shapes'

export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 overflow-hidden py-24 md:py-32">
      <SectionShapes
        shapes={[
          { name: 'torus', className: 'right-[2%] top-[9%] w-[clamp(88px,8.5vw,150px)]', rotate: -10, duration: 11 },
          {
            name: 'sparkle',
            className: 'right-[1.5%] top-[54%] w-[clamp(60px,6vw,104px)]',
            rotate: 10,
            duration: 9,
            delay: 500,
          },
        ]}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-52 top-1/4 -z-10 size-[38rem] rounded-full bg-[radial-gradient(circle,rgba(130,83,255,0.22),transparent_65%)] blur-2xl"
      />

      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:items-center lg:gap-16">
        <Reveal className="mx-auto w-full max-w-sm lg:mx-0">
          <figure>
            <div className="relative overflow-hidden rounded-[2rem] border border-aqua/30 bg-aqua/10 shadow-[0_0_90px_-24px_rgba(99,228,255,0.55)]">
              <img
                src="/images/portrait.jpg"
                alt="Portrait of Haneen El-Sherbeny, senior graphic designer, in a taupe headscarf and pink corduroy shirt against a soft blue backdrop"
                width={895}
                height={1120}
                className="aspect-[4/5] w-full object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ultra/50 to-transparent"
              />
              <span className="absolute left-4 top-4 rounded-full border border-background/25 bg-background/70 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.24em] text-aqua backdrop-blur">
                Portrait — 26
              </span>
            </div>
            <figcaption className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-b border-border pb-4 text-center">
              <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-ultra">
                Haneen El-Sherbeny
              </span>
              <span lang="ar" dir="rtl" className="text-base font-extrabold leading-none text-ultra">
                حَـنِـيـنْ الشّـربِـيـنِـي
              </span>
            </figcaption>
          </figure>
        </Reveal>

        <div className="flex flex-col gap-8">
          <Reveal className="flex flex-col gap-5">
            <p className="eyebrow">01 — About</p>
            <h2 className="font-display leading-[0.85]">
              <ExtrudeText className="text-[clamp(3.4rem,8.5vw,8.5rem)] uppercase tracking-[-0.03em]">
                HELLO!
              </ExtrudeText>
            </h2>
          </Reveal>

          <Reveal delay={100}>
            <div className="max-w-2xl space-y-4 text-sm font-medium leading-relaxed text-foreground/85 md:text-[15px]">
              <p>
                I&apos;m a Graphic Designer passionate about creating impactful visual experiences.
                I specialize in social media design, advertising, branding, and visual identities,
                combining creativity and storytelling to bring ideas to life.
              </p>
              <p>
                I&apos;m always eager to learn, explore new styles, and create meaningful designs
                that make a lasting impression.
              </p>
            </div>
          </Reveal>

          <Reveal delay={180}>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full bg-aqua px-6 py-3 text-xs font-extrabold uppercase tracking-[0.22em] text-background transition-colors hover:bg-foreground"
              >
                Contact
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href="#work"
                className="inline-flex items-center rounded-full border border-border px-6 py-3 text-xs font-extrabold uppercase tracking-[0.22em] text-foreground transition-colors hover:border-aqua hover:text-aqua"
              >
                Experience
              </a>
              <a
                href="#toolkit"
                className="inline-flex items-center rounded-full border border-border px-6 py-3 text-xs font-extrabold uppercase tracking-[0.22em] text-foreground transition-colors hover:border-aqua hover:text-aqua"
              >
                Software
              </a>
            </div>
          </Reveal>

          <Reveal delay={240}>
            <dl className="grid gap-6 border-t border-border pt-7 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <dt className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">
                  Phone
                </dt>
                <dd className="text-base font-bold tracking-wide text-foreground">
                  <a href="tel:+201099504763" className="transition-colors hover:text-aqua">
                    010 9950 4763
                  </a>
                </dd>
              </div>
              <div className="flex flex-col gap-1.5">
                <dt className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground">
                  Portfolio
                </dt>
                <dd className="text-base font-bold tracking-wide text-foreground">
                  2022 – Present | Graphic Designer
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
