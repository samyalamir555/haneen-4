'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Download, Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const navLinks = [
  { id: 'top', href: '#top', label: 'Home' },
  { id: 'about', href: '#about', label: 'About' },
  { id: 'work', href: '#work', label: 'Work' },
  { id: 'toolkit', href: '#toolkit', label: 'Toolkit' },
  { id: 'contact', href: '#contact', label: 'Contact' },
]

const pillBase =
  'rounded-full border border-border shadow-[0_16px_50px_-24px_rgba(0,0,0,0.95)] backdrop-blur-xl transition-colors'

export function SiteHeader() {
  const [active, setActive] = useState('top')
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      setScrolled(window.scrollY > 24)

      const probe = window.scrollY + window.innerHeight * 0.35
      let current = navLinks[0].id
      for (const link of navLinks) {
        const section = document.getElementById(link.id)
        if (section && section.offsetTop <= probe) current = link.id
      }
      setActive(current)
    }

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    const onPointerDown = (event: PointerEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setMenuOpen(false)
      }
    }
    const desktop = window.matchMedia('(min-width: 1024px)')
    const onDesktopChange = (event: MediaQueryListEvent) => {
      if (event.matches) setMenuOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    desktop.addEventListener('change', onDesktopChange)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
      desktop.removeEventListener('change', onDesktopChange)
    }
  }, [menuOpen])

  const pillTone = scrolled ? 'bg-surface/90' : 'bg-surface/70'

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-3 z-50 px-3 sm:px-5 md:top-5 md:px-8">
      <div className="mx-auto flex max-w-7xl flex-col">
        <div className="flex items-center justify-between gap-2 sm:gap-3">
          <a
            href="#top"
            aria-label="Haneen El-Sherbeny — back to top"
            onClick={() => setMenuOpen(false)}
            className={cn(
              pillBase,
              pillTone,
              'group inline-flex h-12 items-center gap-2.5 pl-2 pr-4 hover:border-aqua/50',
            )}
          >
            <span className="grid size-8 place-items-center rounded-full bg-aqua/10 ring-1 ring-aqua/35 transition-colors group-hover:bg-aqua/20">
              <img
                src="/images/hero-sparkle.png"
                alt=""
                width={900}
                height={900}
                className="size-[18px] rotate-[-8deg]"
              />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-[11px] uppercase tracking-[0.18em] text-foreground">
                Haneen
              </span>
              <span className="mt-1 text-[8px] font-bold uppercase tracking-[0.22em] text-aqua">
                El Sherbiny
              </span>
            </span>
          </a>

          <nav
            aria-label="Primary"
            className={cn(pillBase, pillTone, 'hidden items-center gap-1 p-1.5 lg:flex')}
          >
            {navLinks.map((link) => {
              const isActive = active === link.id
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={cn(
                    'rounded-full px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] transition-all duration-300',
                    isActive
                      ? 'bg-aqua text-background shadow-[0_0_28px_-6px_rgba(99,228,255,0.85)]'
                      : 'text-muted-foreground hover:bg-foreground/5 hover:text-foreground',
                  )}
                >
                  {link.label}
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="/haneen-el-sherbiny-cv.pdf"
              download
              className={cn(
                pillBase,
                pillTone,
                'hidden h-12 items-center gap-2 px-4 text-[11px] font-extrabold uppercase tracking-[0.18em] text-foreground hover:border-aqua/50 hover:text-aqua md:inline-flex',
              )}
            >
              <Download className="size-3.5" aria-hidden="true" />
              CV
            </a>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="hidden h-12 items-center rounded-full bg-aqua px-5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-background shadow-[0_0_30px_-8px_rgba(99,228,255,0.9)] transition-colors hover:bg-foreground md:inline-flex"
            >
              Hire me
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={cn(
                pillBase,
                pillTone,
                'grid size-12 place-items-center text-foreground hover:border-aqua/50 hover:text-aqua lg:hidden',
              )}
            >
              {menuOpen ? (
                <X className="size-4" aria-hidden="true" />
              ) : (
                <Menu className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {menuOpen && (
          <>
            <button
              type="button"
              tabIndex={-1}
              aria-hidden="true"
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 -z-10 cursor-default bg-background/50 backdrop-blur-sm lg:hidden"
            />
            <nav
              id="mobile-nav"
              aria-label="Mobile"
              className="mt-2 overflow-hidden rounded-3xl border border-border bg-surface/95 p-2.5 shadow-[0_30px_80px_-24px_rgba(0,0,0,0.95)] backdrop-blur-xl lg:hidden"
            >
              <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                <ul className="flex flex-col gap-0.5">
                  {navLinks.map((link) => (
                    <li key={link.id}>
                      <a
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        aria-current={active === link.id ? 'location' : undefined}
                        className={cn(
                          'flex items-center justify-between rounded-2xl px-4 py-3 text-xs font-bold uppercase tracking-[0.2em] transition-colors',
                          active === link.id
                            ? 'bg-aqua/15 text-aqua'
                            : 'text-muted-foreground hover:bg-foreground/5 hover:text-foreground',
                        )}
                      >
                        {link.label}
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="mt-2 flex gap-2 border-t border-border pt-2.5">
                  <a
                    href="/haneen-el-sherbiny-cv.pdf"
                    download
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full border border-border px-3 text-[10px] font-extrabold uppercase tracking-[0.12em] text-foreground transition-colors hover:border-aqua hover:text-aqua"
                  >
                    <Download className="size-3.5" aria-hidden="true" />
                    Download CV
                  </a>
                  <a
                    href="#contact"
                    onClick={() => setMenuOpen(false)}
                    className="inline-flex h-11 flex-1 items-center justify-center rounded-full bg-aqua px-3 text-[10px] font-extrabold uppercase tracking-[0.12em] text-background transition-colors hover:bg-foreground"
                  >
                    Hire me
                  </a>
                </div>
              </div>
            </nav>
          </>
        )}
      </div>
    </header>
  )
}
