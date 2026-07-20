import { useEffect, useRef, useState } from 'react'
import { searchPlaces } from '../lib/api'

export default function SearchBar({ onSelectPlace, onUseLocation, locating }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const boxRef = useRef(null)

  useEffect(() => {
    function handleClick(e) {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  useEffect(() => {
    if (!query || query.trim().length < 2) {
      setResults([])
      return
    }
    setLoading(true)
    const handle = setTimeout(async () => {
      try {
        const places = await searchPlaces(query)
        setResults(places)
        setOpen(true)
      } catch {
        setResults([])
      } finally {
        setLoading(false)
      }
    }, 350)
    return () => clearTimeout(handle)
  }, [query])

  function handleSelect(place) {
    setQuery('')
    setResults([])
    setOpen(false)
    onSelectPlace(place)
  }

  return (
    <div ref={boxRef} className="relative w-full max-w-xl">
      <div className="flex items-center gap-2 rounded-full border border-white/10 bg-panel/80 px-4 py-2.5 shadow-lg shadow-black/30 backdrop-blur">
        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-white/40" fill="none" stroke="currentColor" strokeWidth="1.6">
          <circle cx="11" cy="11" r="6.5" />
          <line x1="16" y1="16" x2="21" y2="21" strokeLinecap="round" />
        </svg>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => results.length > 0 && setOpen(true)}
          placeholder="Enter a station — city, town, or place"
          className="tick-label w-full bg-transparent text-sm text-[#F4F1EA] placeholder:text-white/30 outline-none"
        />
        <button
          onClick={onUseLocation}
          title="Use current location"
          className="btn btn-circle btn-xs bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20"
        >
          {locating ? (
            <span className="loading loading-spinner loading-xs text-secondary" />
          ) : (
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-secondary" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="12" cy="12" r="2.5" />
              <line x1="12" y1="2" x2="12" y2="5" strokeLinecap="round" />
              <line x1="12" y1="19" x2="12" y2="22" strokeLinecap="round" />
              <line x1="2" y1="12" x2="5" y2="12" strokeLinecap="round" />
              <line x1="19" y1="12" x2="22" y2="12" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>

      {open && (results.length > 0 || loading) && (
        <ul className="tick-label absolute z-20 mt-2 w-full overflow-hidden rounded-2xl border border-white/10 bg-panel shadow-xl shadow-black/40">
          {loading && (
            <li className="px-4 py-3 text-xs text-white/40">searching stations…</li>
          )}
          {!loading &&
            results.map((place) => (
              <li key={place.id}>
                <button
                  onClick={() => handleSelect(place)}
                  className="flex w-full items-center justify-between px-4 py-2.5 text-left text-sm text-white/80 hover:bg-white/5"
                >
                  <span>
                    {place.name}
                    {place.admin1 ? `, ${place.admin1}` : ''}
                    <span className="text-white/40"> — {place.country}</span>
                  </span>
                  <span className="text-[10px] text-white/30">
                    {place.latitude.toFixed(1)}, {place.longitude.toFixed(1)}
                  </span>
                </button>
              </li>
            ))}
        </ul>
      )}
    </div>
  )
}
