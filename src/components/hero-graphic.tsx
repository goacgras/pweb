const stripes = [
  { y: 82, h: 3 },
  { y: 94, h: 4 },
  { y: 107, h: 5 },
  { y: 121, h: 6 },
]

const spokes = [0, 40, 80, 120, 160, 200, 240, 280, 320, 360, 400]

export function HeroGraphic() {
  return (
    <svg viewBox="0 0 400 300" role="img" aria-label="Retro sunset over a neon grid" className="w-full">
      <defs>
        <linearGradient id="sun" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="140">
          <stop offset="0" stopColor="#ffd36e" />
          <stop offset="1" stopColor="#ff5d9b" />
        </linearGradient>
        <clipPath id="sun-clip">
          <rect x="0" y="0" width="400" height="140" />
        </clipPath>
      </defs>
      <g clipPath="url(#sun-clip)">
        <circle cx="200" cy="140" r="100" fill="url(#sun)" />
        {stripes.map((s) => (
          <rect key={s.y} x="90" y={s.y + 20} width="220" height={s.h} fill="#070a1a" />
        ))}
      </g>
      <line x1="10" y1="140" x2="390" y2="140" stroke="#22e5f0" strokeWidth="2" />
      {[155, 172, 196, 232, 280].map((y) => (
        <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="#22e5f0" strokeOpacity="0.35" />
      ))}
      {spokes.map((x) => (
        <line key={x} x1="200" y1="140" x2={x} y2="300" stroke="#22e5f0" strokeOpacity="0.45" />
      ))}
    </svg>
  )
}
