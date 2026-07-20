import WeatherIcon from './WeatherIcon'
import { describeCode } from '../lib/weatherCodes'

export default function ForecastList({ daily }) {
  if (!daily) return null

  const days = daily.time.slice(0, 6)
  const weekMin = Math.min(...daily.temperature_2m_min.slice(0, 6))
  const weekMax = Math.max(...daily.temperature_2m_max.slice(0, 6))
  const span = Math.max(weekMax - weekMin, 1)

  return (
    <div>
      <p className="tick-label mb-3 text-xs uppercase tracking-[0.2em] text-white/40">
        6-day log
      </p>
      <div className="divide-y divide-white/5 overflow-hidden rounded-2xl border border-white/10 bg-panel/60">
        {days.map((date, i) => {
          const { label, icon } = describeCode(daily.weather_code[i])
          const min = daily.temperature_2m_min[i]
          const max = daily.temperature_2m_max[i]
          const leftPct = ((min - weekMin) / span) * 100
          const widthPct = ((max - min) / span) * 100
          const dayLabel = new Date(date + 'T00:00:00').toLocaleDateString('en-US', {
            weekday: 'short',
          })

          return (
            <div
              key={date}
              className="flex flex-col gap-3 px-4 py-3.5 sm:flex-row sm:items-center sm:gap-4"
            >
              <div className="flex w-24 items-center gap-2 shrink-0">
                <span className="tick-label text-sm text-[#F4F1EA]">{dayLabel}</span>
              </div>

              <div className="flex w-32 items-center gap-2 shrink-0">
                <WeatherIcon icon={icon} className="h-5 w-5 text-primary" />
                <span className="truncate text-xs text-white/50">{label}</span>
              </div>

              <div className="flex flex-1 items-center gap-3">
                <span className="tick-label w-8 text-right text-xs text-white/40">
                  {Math.round(min)}°
                </span>
                <div className="relative h-1.5 flex-1 rounded-full bg-white/5">
                  <div
                    className="absolute h-1.5 rounded-full bg-gradient-to-r from-secondary to-primary"
                    style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                  />
                </div>
                <span className="tick-label w-8 text-xs text-[#F4F1EA]">{Math.round(max)}°</span>
              </div>

              <span className="tick-label w-16 shrink-0 text-right text-xs text-secondary/70">
                {daily.precipitation_probability_max[i]}% rain
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
