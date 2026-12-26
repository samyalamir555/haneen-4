'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { Project } from '@/lib/projects'

type ProjectDialogProps = {
  project: Project
  index: number
  total: number
  onClose: () => void
  onNext: () => void
}

function WordReveal({ text, delay, step }: { text: string; delay: number; step: number }) {
  const words = text.split(' ')

  return (
    <>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="dialog-word"
          style={{ '--word-delay': `${delay + i * step}ms` } as React.CSSProperties}
        >
          {word}
          {i < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </>
  )
}

export function ProjectDialog({ project, index, total, onClose, onNext }: ProjectDialogProps) {
  const [imageIndex, setImageIndex] = useState(0)
  const [mounted, setMounted] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  const galleryLength = project.gallery.length
  const activeImage = project.gallery[imageIndex]

  const showImage = useCallback(
    (next: number) => setImageIndex(((next % galleryLength) + galleryLength) % galleryLength),
    [galleryLength],
  )

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus?.()
    }
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        showImage(imageIndex + 1)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        showImage(imageIndex - 1)
      } else if (event.key === 'Tab' && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>('a[href], button')
        if (!focusable.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [imageIndex, onClose, showImage])

  if (!mounted) return null

  const descriptionWords = project.description.split(' ').length
  const deliverablesStart = 620 + descriptionWords * 14 + 140
  const toolsStart = deliverablesStart + project.deliverables.length * 75 + 140
  const actionsStart = toolsStart + 180

  return createPortal(
    <div
      className="dialog-overlay fixed inset-0 z-[70] overflow-y-auto bg-background/85 backdrop-blur-xl"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(60%_55%_at_50%_0%,rgba(130,83,255,0.3),transparent_72%)]"
      />
      <div
        className="relative flex min-h-full items-start justify-center p-3 [perspective:1600px] sm:p-6 lg:items-center"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose()
        }}
      >
        <div
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby={`project-title-${index}`}
          className="dialog-panel relative grid w-full max-w-5xl overflow-hidden rounded-3xl border border-border bg-surface shadow-[0_60px_160px_-40px_rgba(0,0,0,0.95),0_0_110px_-45px_rgba(130,83,255,0.65)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-[radial-gradient(70%_100%_at_25%_0%,rgba(99,228,255,0.14),transparent_70%)]"
          />

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="dialog-rise absolute right-4 top-4 z-20 grid size-10 cursor-pointer place-items-center rounded-full border border-border bg-background/70 text-foreground backdrop-blur transition-colors hover:border-aqua hover:text-aqua"
            style={{ '--d': '320ms' } as React.CSSProperties}
          >
            <X className="size-4" aria-hidden="true" />
          </button>

          <div
            className="dialog-media relative flex flex-col gap-3 p-4 sm:p-5 lg:p-6"
            style={{ '--d': '120ms' } as React.CSSProperties}
          >
            <div className="relative aspect-square overflow-hidden rounded-2xl border border-border bg-background">
              <img
                key={activeImage.src}
                src={activeImage.src}
                alt={activeImage.alt}
                decoding="async"
                className="animate-in fade-in zoom-in-95 size-full object-cover duration-700"
              />
              <span className="dialog-rise absolute left-4 top-4 rounded-full border border-border bg-background/70 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-foreground backdrop-blur">
                {imageIndex + 1} / {galleryLength}
              </span>
              {galleryLength > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => showImage(imageIndex - 1)}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-border bg-background/70 text-foreground backdrop-blur transition-colors hover:border-aqua hover:bg-aqua hover:text-background"
                  >
                    <ChevronLeft className="size-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => showImage(imageIndex + 1)}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-border bg-background/70 text-foreground backdrop-blur transition-colors hover:border-aqua hover:bg-aqua hover:text-background"
                  >
                    <ChevronRight className="size-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            {galleryLength > 1 && (
              <div className="grid grid-cols-4 gap-2 sm:gap-3">
                {project.gallery.map((image, i) => (
                  <button
                    key={image.src}
                    type="button"
                    onClick={() => setImageIndex(i)}
                    aria-label={`Show image ${i + 1} of ${galleryLength}`}
                    aria-current={i === imageIndex}
                    className={cn(
                      'dialog-chip relative aspect-square cursor-pointer overflow-hidden rounded-xl border transition-all duration-300',
                      i === imageIndex
                        ? 'border-aqua ring-2 ring-aqua/40'
                        : 'border-border opacity-55 hover:opacity-100',
                    )}
                    style={{ '--chip-delay': `${340 + i * 70}ms` } as React.CSSProperties}
                  >
                    <img
                      src={image.src}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="relative flex flex-col gap-5 p-6 sm:p-8 lg:border-l lg:border-border lg:p-9">
            <div className="flex flex-col gap-3">
              <p
                className="dialog-rise text-[10px] font-bold uppercase tracking-[0.28em] text-aqua"
                style={{ '--d': '160ms' } as React.CSSProperties}
              >
                {project.category}
              </p>
              <h3
                id={`project-title-${index}`}
                className="font-display text-3xl uppercase leading-[0.95] tracking-tight text-foreground sm:text-4xl"
              >
                <WordReveal text={project.title} delay={220} step={95} />
              </h3>
              <p
                className="dialog-rise text-[10px] font-bold uppercase tracking-[0.28em] text-muted-foreground"
                style={{ '--d': '360ms' } as React.CSSProperties}
              >
                {project.year} — Project {String(index + 1).padStart(2, '0')} /{' '}
                {String(total).padStart(2, '0')}
              </p>
            </div>

            <p className="text-sm font-medium leading-relaxed text-foreground/85">
              <WordReveal text={project.description} delay={580} step={14} />
            </p>

            <div className="flex flex-col gap-2.5 border-t border-border pt-5">
              <h4
                className="dialog-rise text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground"
                style={{ '--d': `${deliverablesStart - 140}ms` } as React.CSSProperties}
              >
                Deliverables
              </h4>
              <ul className="flex flex-wrap gap-2">
                {project.deliverables.map((item, i) => (
                  <li
                    key={item}
                    className="dialog-chip rounded-full border border-border bg-background/60 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-foreground/85"
                    style={
                      { '--chip-delay': `${deliverablesStart + i * 75}ms` } as React.CSSProperties
                    }
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-2.5 border-t border-border pt-5">
              <h4
                className="dialog-rise text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground"
                style={{ '--d': `${toolsStart - 140}ms` } as React.CSSProperties}
              >
                Tools
              </h4>
              <p className="text-sm font-semibold text-foreground/85">
                <WordReveal text={project.tools.join(' · ')} delay={toolsStart} step={70} />
              </p>
            </div>

            <div
              className="dialog-rise mt-auto flex flex-col gap-2.5 border-t border-border pt-5 sm:flex-row"
              style={{ '--d': `${actionsStart}ms` } as React.CSSProperties}
            >
              <a
                href="#contact"
                onClick={onClose}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-aqua px-5 py-3 text-[11px] font-extrabold uppercase tracking-[0.2em] text-background transition-colors hover:bg-foreground"
              >
                Start a project
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onNext}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-border px-5 py-3 text-[11px] font-extrabold uppercase tracking-[0.2em] text-foreground transition-colors hover:border-aqua hover:text-aqua"
              >
                Next project
                <ChevronRight className="size-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
