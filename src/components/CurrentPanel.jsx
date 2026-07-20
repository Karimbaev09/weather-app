import WeatherIcon from './WeatherIcon'
import WindCompass from './WindCompass'
import { describeCode } from '../lib/weatherCodes'

export default function CurrentPanel({ place, current, todayHigh, todayLow }) {
  const { label, icon } = describeCode(current.weather_code)
  const isDay = current.is_day === 1

  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-panel/70 p-6 shadow-2xl shadow-black/40 sm:p-10">
      {/* isobar contour texture */}
      <svg className="isobar-field" viewBox="0 0 400 200" preserveAspectRatio="none">
        {[20, 45, 70, 95, 120, 145, 170].map((y, i) => (
          <path
            key={y}
            d={`M0 ${y} C 80 ${y - 18}, 160 ${y + 18}, 240 ${y - 10} S 360 ${y + 14}, 400 ${y}`}
            fill="none"
            stroke="rgba(240,169,63,0.5)"
            strokeWidth="0.6"
            opacity={0.15 + i * 0.03}
          />
        ))}
      </svg>

      <div className="relative flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="tick-label text-xs uppercase tracking-[0.2em] text-secondary/80">
            station readout
          </p>
          <h1 className="mt-1 font-display text-3xl font-medium text-[#F4F1EA] sm:text-4xl">
            {place.name}
          </h1>
          <p className="tick-label mt-1 text-xs text-white/40">
            {place.admin1 ? `${place.admin1}, ` : ''}
            {place.country} · {place.latitude.toFixed(2)}, {place.longitude.toFixed(2)}
          </p>

          <div className="mt-6 flex items-end gap-4">
            <span className="font-display text-7xl font-light leading-none text-[#F4F1EA] sm:text-8xl">
              {Math.round(current.temperature_2m)}°
            </span>
            <div className="mb-2 flex items-center gap-2 text-white/70">
              <WeatherIcon icon={icon} isDay={isDay} className="h-9 w-9 text-primary" />
              <span className="text-sm">{label}</span>
            </div>
          </div>

          <div className="tick-label mt-4 flex flex-wrap gap-x-6 gap-y-1 text-xs text-white/50">
            <span>feels {Math.round(current.apparent_temperature)}°</span>
            <span>
              H {Math.round(todayHigh)}° / L {Math.round(todayLow)}°
            </span>
            <span>humidity {current.relative_humidity_2m}%</span>
            <span>pressure {Math.round(current.surface_pressure)} hPa</span>
          </div>
        </div>

        <WindCompass speed={current.wind_speed_10m} direction={current.wind_direction_10m} />
      </div>
    </div>
  )
}
