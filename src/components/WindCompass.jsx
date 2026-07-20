import { compassLabel } from '../lib/weatherCodes'

export default function WindCompass({ speed, direction }) {
  const ticks = Array.from({ length: 16 }, (_, i) => i * 22.5)
  const cardinals = [
    { deg: 0, label: 'N' },
    { deg: 90, label: 'E' },
    { deg: 180, label: 'S' },
    { deg: 270, label: 'W' },
  ]

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative h-36 w-36 shrink-0 sm:h-40 sm:w-40">
        <svg viewBox="0 0 100 100" className="h-full w-full">
          <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(255,255,255,0.10)" strokeWidth="1" />
          <circle cx="50" cy="50" r="33" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />

          {ticks.map((deg) => {
            const isMajor = deg % 90 === 0
            const len = isMajor ? 8 : 4
            return (
              <line
                key={deg}
                x1="50"
                y1="4"
                x2="50"
                y2={4 + len}
                stroke={isMajor ? 'rgba(240,169,63,0.7)' : 'rgba(255,255,255,0.25)'}
                strokeWidth={isMajor ? 1.4 : 1}
                transform={`rotate(${deg} 50 50)`}
              />
            )
          })}

          {cardinals.map(({ deg, label }) => {
            const rad = (deg - 90) * (Math.PI / 180)
            const x = 50 + 37 * Math.cos(rad)
            const y = 50 + 37 * Math.sin(rad)
            return (
              <text
                key={label}
                x={x}
                y={y + 2.5}
                textAnchor="middle"
                fontSize="7"
                fontFamily="'JetBrains Mono', monospace"
                fill={label === 'N' ? '#F0A93F' : 'rgba(244,241,234,0.55)'}
              >
                {label}
              </text>
            )
          })}

          {/* needle points toward wind origin */}
          <g
            style={{
              transform: `rotate(${direction}deg)`,
              transformOrigin: '50px 50px',
              transition: 'transform 700ms ease-out',
            }}
          >
            <polygon points="50,14 45,52 50,58 55,52" fill="#57C7CE" opacity="0.9" />
            <polygon points="50,86 46,58 50,54 54,58" fill="rgba(255,255,255,0.2)" />
          </g>

          <circle cx="50" cy="50" r="3.5" fill="#0B1120" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
        </svg>
      </div>
      <div className="tick-label text-center">
        <div className="text-lg font-medium text-[#F4F1EA]">
          {Math.round(speed)} <span className="text-xs text-white/40">km/h</span>
        </div>
        <div className="text-[11px] text-white/40">
          from {compassLabel(direction)} · {Math.round(direction)}°
        </div>
      </div>
    </div>
  )
}
