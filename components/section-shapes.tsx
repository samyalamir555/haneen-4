import type { CSSProperties } from 'react'

type ShapeName = 'torus' | 'sparkle' | 'ribbon' | 'orb' | 'cube' | 'pyramid'

const SHAPE_SRC: Record<ShapeName, string> = {
  torus: '/images/shapes/torus.png',
  sparkle: '/images/shapes/sparkle.png',
  ribbon: '/images/shapes/ribbon.png',
  orb: '/images/shapes/orb.png',
  cube: '/images/shapes/cube.png',
  pyramid: '/images/shapes/pyramid.png',
}

export type SectionShape = {
  name: ShapeName
  className: string
  rotate: number
  duration?: number
  delay?: number
}

export function SectionShapes({ shapes }: { shapes: SectionShape[] }) {
  return (
    <>
      {shapes.map((shape) => (
        <img
          key={`${shape.name}-${shape.className}`}
          src={SHAPE_SRC[shape.name]}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className={`shape-float pointer-events-none absolute -z-10 hidden h-auto select-none opacity-65 mix-blend-screen md:block ${shape.className}`}
          style={
            {
              '--shape-rotate': `${shape.rotate}deg`,
              '--shape-duration': `${shape.duration ?? 10}s`,
              '--shape-delay': `${shape.delay ?? 0}ms`,
            } as CSSProperties
          }
        />
      ))}
    </>
  )
}
