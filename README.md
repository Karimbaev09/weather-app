# Station Weather

A weather readout built with React + Vite + Tailwind CSS + DaisyUI, styled like an
old meteorological instrument panel (isobar lines, a rotating wind-rose compass,
mono-spaced data readouts). Weather data comes from [Open-Meteo](https://open-meteo.com/) —
free, no API key required.

## Setup

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Features

- Search any city/town (autocomplete via Open-Meteo geocoding)
- "Use my location" button (browser geolocation + reverse geocoding)
- Current conditions: temperature, feels-like, humidity, pressure, wind speed/direction
- Signature wind-rose compass with an animated needle
- 18-hour ticker strip
- 6-day forecast log with min/max range bars and rain probability

## Stack

- React 18 + Vite 5
- Tailwind CSS 3 + DaisyUI 4 (custom `instrument` theme in `tailwind.config.js`)
- Fonts: Fraunces (display), Inter (body), JetBrains Mono (data readouts)
- No other runtime dependencies — icons are hand-drawn inline SVG
