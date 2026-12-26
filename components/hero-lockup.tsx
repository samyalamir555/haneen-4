/**
 * Poster-style wordmark lockup: a condensed PORT row whose T bar stretches
 * across the composition, FOLIO tucked under it, names and year in ice blue.
 * Drawn in user units (1000 wide) so it scales as one fixed graphic.
 */
const EXTRUDE_STEPS = [
  { dx: 4.8, dy: 4.8, fill: '#3a1c86' },
  { dx: 3.6, dy: 3.6, fill: '#47229b' },
  { dx: 2.4, dy: 2.4, fill: '#5429b0' },
  { dx: 1.2, dy: 1.2, fill: '#6131c5' },
]

export function HeroLockup() {
  return (
    <svg
      viewBox="0 0 1000 414"
      className="block h-auto w-full overflow-visible"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient
          id="lockup-violet"
          gradientUnits="userSpaceOnUse"
          x1="180"
          y1="70"
          x2="260"
          y2="415"
        >
          <stop offset="0" stopColor="#cbb0ff" />
          <stop offset="0.45" stopColor="#a480ff" />
          <stop offset="1" stopColor="#7d47f5" />
        </linearGradient>
        <linearGradient
          id="lockup-blue"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="20"
          x2="0"
          y2="400"
        >
          <stop offset="0" stopColor="#bdd8fe" />
          <stop offset="0.5" stopColor="#9bc4f7" />
          <stop offset="1" stopColor="#7fb3f2" />
        </linearGradient>
        <g id="lockup-letters" className="font-display">
          <text x="0" y="280" fontSize="228" letterSpacing="10.3">
            POR
          </text>
          <text x="435" y="398" fontSize="202" letterSpacing="8">
            FOLIO
          </text>
          <rect x="358.5" y="84" width="521.5" height="38" />
          <rect x="384" y="84" width="38" height="196" />
        </g>
      </defs>

      <g className="drop-shadow-[0_0_34px_rgba(160,120,255,0.26)]">
        {EXTRUDE_STEPS.map((step) => (
          <use
            key={step.dx}
            href="#lockup-letters"
            fill={step.fill}
            transform={`translate(${step.dx} ${step.dy})`}
          />
        ))}
        <use href="#lockup-letters" fill="url(#lockup-violet)" />
      </g>

      <g fill="#ffffff">
        <text
          className="font-sans"
          x="619"
          y="82"
          fontSize="76"
          fontWeight="900"
          textAnchor="middle"
          textLength="521.5"
          lengthAdjust="spacingAndGlyphs"
          lang="ar"
        >
          حَـنِـيـنْ الشّـربِـيـنِـي
        </text>
        <text
          className="font-sans"
          x="650"
          y="156"
          fontSize="34"
          fontWeight="800"
          letterSpacing="2.2"
          textAnchor="middle"
        >
          Haneen El-Sherbeny
        </text>
        <text className="font-sans" x="0" y="322" fontSize="29" fontWeight="800" letterSpacing="1.6">
          GRAPHIC
        </text>
        <text className="font-sans" x="50" y="350" fontSize="29" fontWeight="800" letterSpacing="1.6">
          DESIGNER
        </text>
        <text
          className="font-sans"
          x="1000"
          y="300"
          fontSize="78"
          fontWeight="900"
          textAnchor="end"
        >
          20
        </text>
        <text
          className="font-sans"
          x="1000"
          y="367"
          fontSize="78"
          fontWeight="900"
          textAnchor="end"
        >
          26
        </text>
      </g>
    </svg>
  )
}
