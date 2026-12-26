'use client'

import { useEffect, useRef, useState } from 'react'

type ShapeId = 'torus' | 'sparkle' | 'ribbon' | 'orb' | 'cube' | 'pyramid'

const SHAPE_META: Record<ShapeId, { src: string; rotate: number; width: string }> = {
  torus: { src: '/images/shapes/torus.png', rotate: -12, width: 'w-[clamp(92px,9.5vw,158px)]' },
  sparkle: { src: '/images/shapes/sparkle.png', rotate: 8, width: 'w-[clamp(78px,8.5vw,140px)]' },
  ribbon: { src: '/images/shapes/ribbon.png', rotate: -14, width: 'w-[clamp(88px,9vw,150px)]' },
  orb: { src: '/images/shapes/orb.png', rotate: 0, width: 'w-[clamp(84px,9vw,148px)]' },
  cube: { src: '/images/shapes/cube.png', rotate: 12, width: 'w-[clamp(80px,8.5vw,140px)]' },
  pyramid: { src: '/images/shapes/pyramid.png', rotate: 10, width: 'w-[clamp(80px,8.5vw,140px)]' },
}

const SECTION_SHAPES: ReadonlyArray<{ id: string; left: ShapeId; right: ShapeId }> = [
  { id: 'about', left: 'sparkle', right: 'torus' },
  { id: 'work', left: 'ribbon', right: 'orb' },
  { id: 'toolkit', left: 'cube', right: 'pyramid' },
  { id: 'contact', left: 'pyramid', right: 'sparkle' },
]

export function SiteBackdrop() {
  const [activeSection, setActiveSection] = useState('')
  const intersecting = useRef(new Set<string>())

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) intersecting.current.add(entry.target.id)
          else intersecting.current.delete(entry.target.id)
        }
        const next = SECTION_SHAPES.find((section) => intersecting.current.has(section.id))
        setActiveSection(next?.id ?? '')
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )

    for (const section of SECTION_SHAPES) {
      const element = document.getElementById(section.id)
      if (element) observer.observe(element)
    }

    return () => observer.disconnect()
  }, [])

  const active = SECTION_SHAPES.find((section) => section.id === activeSection)
  const leftShape = active ? SHAPE_META[active.left] : null
  const rightShape = active ? SHAPE_META[active.right] : null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(125%_90%_at_50%_-12%,#2b156b_0%,#0e0724_44%,#05030c_80%)]" />
      <div className="absolute -bottom-48 -left-40 size-[46rem] rounded-full bg-[radial-gradient(circle,rgba(130,83,255,0.34),transparent_65%)] blur-2xl" />
      <div className="absolute -right-44 top-1/4 size-[40rem] rounded-full bg-[radial-gradient(circle,rgba(99,228,255,0.16),transparent_65%)] blur-2xl" />
      <div className="absolute -top-32 left-1/3 size-[34rem] rounded-full bg-[radial-gradient(circle,rgba(99,228,255,0.10),transparent_65%)] blur-2xl" />
      <div className="grid-fade absolute inset-0" />

      {leftShape && (
        <img
          key={`left-${active?.id}`}
          src={leftShape.src}
          alt=""
          decoding="async"
          className={`animate-in fade-in absolute left-[5%] top-[38%] hidden h-auto select-none opacity-65 mix-blend-screen duration-700 md:block ${leftShape.width}`}
          style={{ transform: `rotate(${leftShape.rotate}deg)` }}
        />
      )}
      {rightShape && (
        <img
          key={`right-${active?.id}`}
          src={rightShape.src}
          alt=""
          decoding="async"
          className={`animate-in fade-in absolute right-[2%] top-[16%] hidden h-auto select-none opacity-65 mix-blend-screen duration-700 md:block ${rightShape.width}`}
          style={{ transform: `rotate(${rightShape.rotate}deg)` }}
        />
      )}

      <div className="grain absolute inset-0" />
    </div>
  )
}
