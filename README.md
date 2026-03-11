# Aurora Catcher 🌌

Aurora Catcher is a modern built-for-production web app that helps users discover when and where they are most likely to see the Northern Lights. It combines real-time geomagnetic activity (KP index), local cloud cover context, daylight calculations, and interactive maps into a tailored viewing recommendation.

## Why it was built
Aurora chasing is infamously difficult because it requires three separate variables to align: high solar activity, clear skies, and darkness. Most forecast apps only tell you the KP index, leaving users to cross-reference multiple weather apps. Aurora Catcher acts as an all-in-one assistant targeting specific viewing locations, built as a showcase of frontend component design, mapping integrations, and intuitive UX.

## Features
- **Real-time 72-Hour Forecast**: Visualize planetary K-index predictions sourced from NOAA Space Weather Prediction Center.
- **Viewing Conditions Score**: A sophisticated algorithm that combines geomagnetic strength with local cloud cover and daylight to give a clear 0-100 score.
- **Interactive Global Map**: Zoom and pan across an approximated auroral oval to manually locate viewing hot-spots.
- **Saved Locations (Itinerary)**: Pin and note favorite viewing regions directly in your browser's local storage.
- **Beautiful UX/UI**: Immersive "night sky" design system using Next.js 14, Tailwind CSS, and Lucide React.
- **Offline/Fallback Resilient**: Built-in mock data generators instantly take over if public space-weather APIs fail, ensuring the portfolio always works.

## Screenshots

*(Add placeholders for screenshots here)*
- `public/screenshots/home.png`
- `public/screenshots/dashboard.png`
- `public/screenshots/map.png`

## Tech Stack
- **Framework**: Next.js (App Router), React
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand (Persisted)
- **Maps**: Leaflet & React-Leaflet
- **Charts**: Recharts
- **Icons**: Lucide React
- **APIs**: NOAA SWPC (Forecasts), Open-Meteo (Weather & Geocoding)

## Architecture Overview
The app follows a heavily component-driven, modular structure:
- `components/ui`: Generic, highly reusable base elements (Cards, Buttons, Badges).
- `components/features`: Domain-specific components mapped to the Dashboard or Map views.
- `services`: Data fetching layers parsing external JSON into strictly typed `interfaces`.
- `hooks`: Global state tied to `localStorage` to avoid the need for authentication in v1.

## Setup Instructions
1. Clone the repository: `git clone https://github.com/yourusername/aurora-catcher.git`
2. Change directory: `cd aurora-catcher`
3. Install dependencies: `npm install`
4. Run the development server: `npm run dev`
5. Open [http://localhost:3000](http://localhost:3000)

## Future Roadmap
See [docs/roadmap.md](./docs/roadmap.md) for planned v1.1 and v2 features!
