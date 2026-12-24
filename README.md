# WeatherPro - Professional Weather Intelligence Platform

A comprehensive, multi-page weather intelligence platform with interactive radar, multi-source forecasting, and specialized weather centers.

## Features

- 🗺️ **Interactive Radar** - Live precipitation maps with playback
- 📊 **Multi-Source Data** - Aggregates 6 weather APIs
- ❄️ **Snow Day Calculator** - AI-powered school closure predictions
- ⚠️ **Severe Weather** - Real-time alerts and analysis
- 🚢 **Marine Weather** - Boating and coastal forecasts
- ✈️ **Aviation Weather** - METAR, TAF, and flight conditions
- 🔥 **Fire Weather** - Wildfire risk assessment
- 🌀 **Tropical Tracking** - Hurricane and storm monitoring
- 🌌 **Space Weather** - Aurora forecasts
- 📈 **Historical Data** - Climate records and trends
- 🔍 **Location Compare** - Side-by-side analysis

## Tech Stack

- React + TypeScript
- TanStack Router & Query
- Tailwind CSS
- Leaflet Maps
- Recharts

## Getting Started

```bash
npm install
npm run dev
```

## API Keys

Copy `.env.example` to `.env` and fill in the keys you have (Open-Meteo and
NOAA/NWS need none). On your host (Vercel, Netlify, etc.) set the same
`VITE_*` variables. Any provider left unset is skipped.

`npm run typecheck` runs the TypeScript checker; `npm run build` runs it before
bundling.

Providers that take a key:
- Weatherbit
- Tomorrow.io
- Visual Crossing
- Pirate Weather

## License

MIT
