import { Download, Mail } from 'lucide-react'
import { ExtrudeText } from '@/components/extrude-text'
import { WhatsAppIcon } from '@/components/icons/whatsapp'
import { Reveal } from '@/components/reveal'
import { SectionShapes } from '@/components/section-shapes'

const CV_PATH = '/haneen-el-sherbiny-cv.pdf'
// Placeholder inbox — swap in Haneen's real email before publishing.
const CONTACT_EMAIL = 'your-email@example.com'

const footerLinks = [
  { href: '#about', label: 'About' },
  { href: '#work', label: 'Work' },
  { href: '#toolkit', label: 'Toolkit' },
]

export function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden">
      <SectionShapes
        shapes={[
          { name: 'torus', className: 'left-[4%] top-[18%] w-[clamp(86px,8.5vw,148px)]', rotate: -10, duration: 11 },
          {
            name: 'sparkle',
            className: 'right-[4%] top-[10%] w-[clamp(64px,6.5vw,112px)]',
            rotate: 10,
            duration: 9,
            delay: 500,
          },
        ]}
      />
      <div className="mx-auto flex max-w-7xl flex-col items-center px-5 pb-20 pt-24 text-center md:px-8 md:pb-24 md:pt-32">
        <Reveal>
          <p className="eyebrow">04 — Let’s work together</p>
        </Reveal>

        <Reveal delay={90} className="mt-8">
          <h2 className="font-display uppercase leading-[0.92] tracking-[-0.02em]">
            <ExtrudeText className="block text-[clamp(2.1rem,9.4vw,8.25rem)]">THANKS FOR</ExtrudeText>
            <span className="text-outline mt-[0.28em] block italic text-[clamp(2.1rem,9.4vw,8.25rem)] md:mt-[0.18em]">
              WATCHING!
            </span>
          </h2>
        </Reveal>

        <Reveal delay={160}>
          <p className="mx-auto mt-7 max-w-xl text-balance text-sm font-semibold uppercase leading-relaxed tracking-[0.14em] text-muted-foreground">
            Have a brand, a campaign or a feed that needs a sharper look? Let’s build something
            people stop scrolling for.
          </p>
        </Reveal>

        <Reveal delay={220} className="mt-10 w-full">
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
            <a
              href={CV_PATH}
              download
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-aqua px-8 py-4 text-xs font-extrabold uppercase tracking-[0.24em] text-background shadow-[0_18px_50px_-16px_rgba(99,228,255,0.7)] transition-colors hover:bg-foreground sm:w-auto"
            >
              <Download className="size-4" aria-hidden="true" />
              <span>Download my CV</span>
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border px-8 py-4 text-xs font-extrabold uppercase tracking-[0.24em] text-foreground transition-colors hover:border-aqua hover:text-aqua sm:w-auto"
            >
              <Mail className="size-4" aria-hidden="true" />
              <span>My Email</span>
            </a>
            <a
              href="https://wa.me/201099504763"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border px-8 py-4 text-xs font-extrabold uppercase tracking-[0.24em] text-foreground transition-colors hover:border-aqua hover:text-aqua sm:w-auto"
            >
              <WhatsAppIcon className="size-4" />
              <span>{"Let's talk on WhatsApp"}</span>
            </a>
          </div>
        </Reveal>
      </div>

      <footer className="bg-footer">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-6 text-[10px] font-bold uppercase tracking-[0.24em] text-muted-foreground sm:flex-row md:px-8">
          <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
            <p className="flex items-center gap-2">
              <span>© 2026</span>
              <span dir="rtl" lang="ar" className="text-[15px] font-extrabold normal-case tracking-normal">
                سامي الأمير الشربيني
              </span>
            </p>
            <a
              href="https://wa.me/201068154059"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-aqua px-4 py-2 text-[9px] font-extrabold uppercase tracking-[0.18em] text-background shadow-[0_10px_30px_-14px_rgba(99,228,255,0.8)] transition-colors hover:bg-foreground"
            >
              <WhatsAppIcon className="size-3.5" />
              <span dir="ltr">WhatsApp 010 6815 4059</span>
            </a>
          </div>
          <nav aria-label="Footer" className="flex items-center gap-7">
            {footerLinks.map((link) => (
              <a key={link.href} href={link.href} className="transition-colors hover:text-aqua">
                {link.label}
              </a>
            ))}
          </nav>
          <a href="#top" className="transition-colors hover:text-aqua">
            Back to top ↑
          </a>
        </div>
      </footer>
    </section>
  )
}
