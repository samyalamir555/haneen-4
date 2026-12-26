const shapes = [
  {
    src: '/images/shapes/torus.png',
    position: 'left-[-3%] top-[9%] w-[clamp(92px,9.5vw,158px)]',
    rotate: '-14deg',
    duration: '12s',
    delay: '0s',
  },
  {
    src: '/images/shapes/sparkle.png',
    position: 'left-[1.5%] top-[44%] w-[clamp(68px,7vw,118px)]',
    rotate: '10deg',
    duration: '9s',
    delay: '1.4s',
  },
  {
    src: '/images/shapes/cube.png',
    position: 'left-[-1.5%] top-[73%] w-[clamp(82px,8.5vw,140px)]',
    rotate: '-8deg',
    duration: '11s',
    delay: '0.6s',
  },
  {
    src: '/images/shapes/ribbon.png',
    position: 'right-[-3%] top-[11%] w-[clamp(86px,8.5vw,146px)]',
    rotate: '12deg',
    duration: '13s',
    delay: '0.8s',
  },
  {
    src: '/images/shapes/orb.png',
    position: 'right-[1.5%] top-[43%] w-[clamp(70px,7.5vw,126px)]',
    rotate: '-6deg',
    duration: '10s',
    delay: '2s',
  },
  {
    src: '/images/shapes/pyramid.png',
    position: 'right-[-1.5%] top-[72%] w-[clamp(82px,8.5vw,140px)]',
    rotate: '9deg',
    duration: '12.5s',
    delay: '0.3s',
  },
]

export function SiteBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(125%_90%_at_50%_-12%,#2b156b_0%,#0e0724_44%,#05030c_80%)]" />
      <div className="backdrop-drift-a absolute -bottom-48 -left-40 size-[46rem] rounded-full bg-[radial-gradient(circle,rgba(130,83,255,0.34),transparent_65%)] blur-2xl" />
      <div className="backdrop-drift-b absolute -right-44 top-1/4 size-[40rem] rounded-full bg-[radial-gradient(circle,rgba(99,228,255,0.16),transparent_65%)] blur-2xl" />
      <div className="backdrop-drift-b absolute -top-32 left-1/3 size-[34rem] rounded-full bg-[radial-gradient(circle,rgba(99,228,255,0.10),transparent_65%)] blur-2xl" />
      <div className="grid-fade absolute inset-0" />

      {shapes.map((shape) => (
        <img
          key={shape.src}
          src={shape.src}
          alt=""
          loading="lazy"
          decoding="async"
          className={`bg-shape absolute hidden h-auto select-none opacity-85 mix-blend-screen md:block ${shape.position}`}
          style={
            {
              '--shape-rotate': shape.rotate,
              '--shape-duration': shape.duration,
              '--shape-delay': shape.delay,
            } as React.CSSProperties
          }
        />
      ))}

      <div className="grain absolute inset-0" />
    </div>
  )
}
