const shapes = [
  {
    src: '/images/shapes/torus.png',
    position: 'right-[2%] top-[14%] w-[clamp(96px,10vw,168px)]',
    rotate: '-12deg',
  },
  {
    src: '/images/shapes/pyramid.png',
    position: 'right-[1.5%] bottom-[12%] w-[clamp(84px,9vw,148px)]',
    rotate: '10deg',
  },
  {
    src: '/images/shapes/sparkle.png',
    position: 'left-[1.5%] top-[22%] w-[clamp(80px,9vw,148px)]',
    rotate: '8deg',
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
          className={`absolute hidden h-auto select-none opacity-85 mix-blend-screen md:block ${shape.position}`}
          style={{ transform: `rotate(${shape.rotate})` }}
        />
      ))}

      <div className="grain absolute inset-0" />
    </div>
  )
}
