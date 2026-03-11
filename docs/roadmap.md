# Aurora Catcher Roadmap

## Current: v1 (MVP)
The baseline application. Provides the core viewing condition score, location saving, and realistic NOAA/Open-Meteo integrations. Complete local-first experience.

## Up Next: v1.1
- **Browser Geolocation Integration**: Auto-detect the user's nearest city on first load using the browser Geolocation API rather than defaulting to Tromsø.
- **Unit Toggling**: Switch between Celsius/Fahrenheit for weather contexts, and 12h/24h time formats.
- **Enhanced Map Layers**: Fetch the live 30-minute NOAA Aurora GeoJSON to plot the actual real-time heat map on Leaflet instead of a static circle proxy.

## Future: v2 Ideas
- **User Accounts (Auth)**: Migrate Zustand store to a PostgreSQL database linked with NextAuth.js (GitHub/Google login) for cross-device syncing.
- **Email/SMS Alerts**: Allow users to set a trigger (e.g., "Alert me if Tromso score > 75 on Friday night").
- **Community Photo Feed**: A structured Instagram-style feed where users can drop photos of the aurora tagged to locations.
- **Advanced Weather Data**: Integration with dark-sky/moon-phase APIs to factor lunar illumination into the viewing score.
