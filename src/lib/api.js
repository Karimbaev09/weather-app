const GEOCODE_URL = 'https://geocoding-api.open-meteo.com/v1/search'
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast'
const REVERSE_URL = 'https://geocoding-api.open-meteo.com/v1/reverse'

export async function searchPlaces(query) {
  if (!query || query.trim().length < 2) return []
  const url = `${GEOCODE_URL}?name=${encodeURIComponent(query)}&count=6&language=en&format=json`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Could not reach the geocoding station.')
  const data = await res.json()
  return data.results ?? []
}

export async function reverseGeocode(lat, lon) {
  const url = `${REVERSE_URL}?latitude=${lat}&longitude=${lon}&language=en&format=json`
  try {
    const res = await fetch(url)
    if (!res.ok) return null
    const data = await res.json()
    return data.results?.[0] ?? null
  } catch {
    return null
  }
}

export async function fetchWeather(lat, lon) {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'is_day',
      'precipitation',
      'weather_code',
      'wind_speed_10m',
      'wind_direction_10m',
      'surface_pressure',
    ].join(','),
    hourly: ['temperature_2m', 'weather_code', 'precipitation_probability'].join(','),
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'precipitation_probability_max',
      'wind_speed_10m_max',
      'sunrise',
      'sunset',
    ].join(','),
    timezone: 'auto',
    forecast_days: '6',
  })
  const res = await fetch(`${FORECAST_URL}?${params.toString()}`)
  if (!res.ok) throw new Error('The forecast station did not respond.')
  return res.json()
}
