# Aurora Catcher

**Can I see the Northern Lights tonight?**

Aurora Catcher takes real-time geomagnetic data, cloud cover forecasts, and time-of-day context and turns them into a simple viewing score. Pick a location anywhere on Earth and get a quick answer on your chances of seeing the aurora tonight.

## Why I Built This

Planning a Northern Lights trip is surprisingly annoying. You have to cross-reference geomagnetic forecasts, weather apps, light pollution maps, and moonrise times across multiple sites. I wanted a single dashboard that pulls it all together and just tells me whether it's worth going outside.

This is also a portfolio project that demonstrates real API integration, server-side rendering, and a polished client-side experience with Next.js.

## Features

- **Viewing Score** — 0 to 100 score combining KP index, cloud cover, and darkness. Labels range from Poor to Excellent with a short explanation of current conditions.
- **Best Viewing Window** — Identifies the best 3-hour nighttime slot based on hourly cloud cover.
- **72-Hour Forecast Chart** — Visual timeline of predicted geomagnetic activity with a storm threshold line at KP 5.
- **Conditions Breakdown** — Individual status indicators for each factor: geomagnetic activity, cloud cover, darkness, and overall score.
- **Interactive Map** — Dark-themed Leaflet map with an approximate aurora oval overlay and markers for saved locations.
- **Location Search** — Search by city name or use browser geolocation. Save favorite spots with personal notes.
- **Graceful Fallbacks** — If NOAA or weather APIs go down, the app falls back to estimated data and shows a clear warning.
- **Mobile Friendly** — Responsive layout with a hamburger menu, stacked cards, and touch-friendly map controls.
- **Photography Tips** — Rotating practical tips on camera settings, location scouting, and patience.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router, Server Components) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Charts | Recharts |
| Maps | React-Leaflet + Leaflet |
| State | Zustand (persisted to localStorage) |
| Icons | Lucide React |
| APIs | NOAA SWPC (aurora), Open-Meteo (weather + geocoding) |

## Architecture

```
app/                  # Next.js App Router pages and layouts
  dashboard/          # Server component for data fetching and scoring
  map/                # Client component wrapping the Leaflet map
  locations/          # Client component for saved locations
  about/              # Static educational content
  faq/                # Static FAQ

components/
  dashboard/          # ScoreCard, CurrentConditions, ForecastChart, etc.
  layout/             # Navbar, Footer
  locations/          # LocationSearch
  map/                # AuroraMap
  ui/                 # Reusable primitives (Button, Card, Input, Badge)

services/             # API layer (aurora, weather, geocoding)
lib/                  # Scoring algorithm and mock data generators
hooks/                # Zustand stores
types/                # TypeScript interfaces
```

## Getting Started

```bash
git clone https://github.com/your-username/aurora-catcher.git
cd aurora-catcher

npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

No API keys needed. Aurora Catcher uses free public APIs from NOAA SWPC and Open-Meteo.

## Screenshots

Screenshots coming soon. Run the app locally to explore.

## Roadmap

See [docs/roadmap.md](docs/roadmap.md) for details.

Coming up next:
- Unit toggling (Celsius/Fahrenheit, 12h/24h)
- Live NOAA GeoJSON map overlay
- Historical KP trends
- Shareable condition cards

## License

MIT
