export default function WeatherIcon({ icon, isDay = true, className = 'w-8 h-8' }) {
  const stroke = 'currentColor'
  const common = { fill: 'none', stroke, strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round' }

  switch (icon) {
    case 'sun':
      return isDay ? (
        <svg viewBox="0 0 48 48" className={className} {...common}>
          <circle cx="24" cy="24" r="9" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="24"
              y1="6"
              x2="24"
              y2="11"
              transform={`rotate(${deg} 24 24)`}
            />
          ))}
        </svg>
      ) : (
        <svg viewBox="0 0 48 48" className={className} {...common}>
          <path d="M31 8a15 15 0 1 0 9 27 12 12 0 0 1-9-27z" />
        </svg>
      )
    case 'cloud-sun':
      return (
        <svg viewBox="0 0 48 48" className={className} {...common}>
          <circle cx="17" cy="16" r="6" />
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <line key={deg} x1="17" y1="5" x2="17" y2="8" transform={`rotate(${deg} 17 16)`} />
          ))}
          <path d="M14 33h18a7 7 0 0 0 0-14 9 9 0 0 0-17-2 6 6 0 0 0-1 16z" />
        </svg>
      )
    case 'cloud':
      return (
        <svg viewBox="0 0 48 48" className={className} {...common}>
          <path d="M12 34h22a8 8 0 0 0 0-16 10 10 0 0 0-19-2 7 7 0 0 0-3 18z" />
        </svg>
      )
    case 'fog':
      return (
        <svg viewBox="0 0 48 48" className={className} {...common}>
          <path d="M14 20h20a7 7 0 0 0-13-3 6 6 0 0 0-7 3z" />
          <line x1="8" y1="28" x2="40" y2="28" />
          <line x1="12" y1="34" x2="36" y2="34" />
          <line x1="8" y1="40" x2="40" y2="40" />
        </svg>
      )
    case 'drizzle':
      return (
        <svg viewBox="0 0 48 48" className={className} {...common}>
          <path d="M12 24h22a7 7 0 0 0 0-14 9 9 0 0 0-17-2 6 6 0 0 0-5 16z" />
          <line x1="16" y1="32" x2="14" y2="38" />
          <line x1="24" y1="32" x2="22" y2="38" />
          <line x1="32" y1="32" x2="30" y2="38" />
        </svg>
      )
    case 'rain':
      return (
        <svg viewBox="0 0 48 48" className={className} {...common}>
          <path d="M12 22h22a7 7 0 0 0 0-14 9 9 0 0 0-17-2 6 6 0 0 0-5 16z" />
          <line x1="15" y1="30" x2="12" y2="40" />
          <line x1="24" y1="30" x2="21" y2="40" />
          <line x1="33" y1="30" x2="30" y2="40" />
        </svg>
      )
    case 'snow':
      return (
        <svg viewBox="0 0 48 48" className={className} {...common}>
          <path d="M12 20h22a7 7 0 0 0 0-14 9 9 0 0 0-17-2 6 6 0 0 0-5 16z" />
          <g strokeWidth="1.2">
            <line x1="15" y1="30" x2="15" y2="40" />
            <line x1="10.5" y1="35" x2="19.5" y2="35" />
            <line x1="24" y1="30" x2="24" y2="40" />
            <line x1="19.5" y1="35" x2="28.5" y2="35" />
            <line x1="33" y1="30" x2="33" y2="40" />
            <line x1="28.5" y1="35" x2="37.5" y2="35" />
          </g>
        </svg>
      )
    case 'storm':
      return (
        <svg viewBox="0 0 48 48" className={className} {...common}>
          <path d="M12 20h22a7 7 0 0 0 0-14 9 9 0 0 0-17-2 6 6 0 0 0-5 16z" />
          <path d="M25 28l-6 10h6l-4 8" strokeWidth="1.6" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 48 48" className={className} {...common}>
          <circle cx="24" cy="24" r="10" />
        </svg>
      )
  }
}
