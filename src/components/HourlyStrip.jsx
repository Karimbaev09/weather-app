import WeatherIcon from './WeatherIcon'
import { describeCode } from '../lib/weatherCodes'

export default function HourlyStrip({ hourly, timezone }) {
  if (!hourly) return null

  const now = new Date()
  const startIdx = hourly.time.findIndex((t) => new Date(t) >= now)
  const from = startIdx === -1 ? 0 : startIdx
  const slice = Array.from({ length: 18 }, (_, i) => from + i).filter((i) => i < hourly.time.length)

  return (
    <div>
      <p className="tick-label mb-3 text-xs uppercase tracking-[0.2em] text-white/40">
        next 18 hours
      </p>
      <div className="no-scrollbar flex gap-1 overflow-x-auto rounded-2xl border border-white/10 bg-panel/60 p-4">
        {slice.map((i) => {
          const time = new Date(hourly.time[i])
          const { icon } = describeCode(hourly.weather_code[i])
          const hourLabel = time.toLocaleTimeString('en-US', { hour: 'numeric', hour12: true })
          return (
            <div
              key={hourly.time[i]}
              className="flex min-w-[64px] flex-col items-center gap-2 border-r border-white/5 px-2 last:border-r-0"
            >
              <span className="tick-label text-[10px] text-white/40">{hourLabel}</span>
              <WeatherIcon icon={icon} className="h-6 w-6 text-secondary" />
              <span className="text-sm font-medium text-[#F4F1EA]">
                {Math.round(hourly.temperature_2m[i])}°
              </span>
              <span className="tick-label text-[10px] text-secondary/70">
                {hourly.precipitation_probability[i]}%
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
