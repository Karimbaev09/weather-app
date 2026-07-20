import { useEffect, useState, useCallback } from 'react'
import SearchBar from './components/SearchBar'
import CurrentPanel from './components/CurrentPanel'
import HourlyStrip from './components/HourlyStrip'
import ForecastList from './components/ForecastList'
import { fetchWeather, reverseGeocode } from './lib/api'

const DEFAULT_PLACE = {
  name: 'Tashkent',
  country: 'Uzbekistan',
  admin1: '',
  latitude: 41.2995,
  longitude: 69.2401,
}

export default function App() {
  const [place, setPlace] = useState(DEFAULT_PLACE)
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(true)
  const [locating, setLocating] = useState(false)
  const [error, setError] = useState(null)

  const loadWeather = useCallback(async (p) => {
    setLoading(true)
    setError(null)
    try {
      const data = await fetchWeather(p.latitude, p.longitude)
      setWeather(data)
    } catch (err) {
      setError(err.message || 'Could not load the forecast.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadWeather(place)
  }, [place, loadWeather])

  function handleSelectPlace(p) {
    setPlace({
      name: p.name,
      country: p.country,
      admin1: p.admin1 ?? '',
      latitude: p.latitude,
      longitude: p.longitude,
    })
  }

  function handleUseLocation() {
    if (!navigator.geolocation) {
      setError('Geolocation is not available in this browser.')
      return
    }
    setLocating(true)
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords
        const found = await reverseGeocode(latitude, longitude)
        setPlace({
          name: found?.name ?? 'Current location',
          country: found?.country ?? '',
          admin1: found?.admin1 ?? '',
          latitude,
          longitude,
        })
        setLocating(false)
      },
      () => {
        setError('Location permission was denied.')
        setLocating(false)
      },
    )
  }

  return (
    <div className="min-h-screen w-full">
      <div className="mx-auto flex max-w-4xl flex-col gap-8 px-4 py-10 sm:px-6 sm:py-14">
        <header className="flex flex-col items-center gap-6 text-center">
          <div>
            <p className="tick-label text-[11px] uppercase tracking-[0.3em] text-white/30">
              open-meteo network
            </p>
            <h2 className="font-display text-xl font-medium text-[#F4F1EA] sm:text-2xl">
              Station Weather
            </h2>
          </div>
          <SearchBar
            onSelectPlace={handleSelectPlace}
            onUseLocation={handleUseLocation}
            locating={locating}
          />
        </header>

        {error && (
          <div role="alert" className="alert bg-error/10 border border-error/30 text-error text-sm">
            <span>{error}</span>
          </div>
        )}

        {loading && !weather && (
          <div className="flex flex-col items-center gap-3 py-24 text-white/40">
            <span className="loading loading-ring loading-lg text-secondary" />
            <span className="tick-label text-xs">calibrating instruments…</span>
          </div>
        )}

        {weather && (
          <main className="flex flex-col gap-8">
            <CurrentPanel
              place={place}
              current={weather.current}
              todayHigh={weather.daily.temperature_2m_max[0]}
              todayLow={weather.daily.temperature_2m_min[0]}
            />
            <HourlyStrip hourly={weather.hourly} timezone={weather.timezone} />
            <ForecastList daily={weather.daily} />
          </main>
        )}

        <footer className="tick-label mt-4 flex flex-col items-center gap-1 text-center text-[10px] text-white/25">
          <span>data from open-meteo.com · no key required</span>
          {weather && <span>last updated {new Date().toLocaleTimeString()}</span>}
        </footer>
      </div>
    </div>
  )
}
