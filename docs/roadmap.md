# Aurora Catcher Roadmap

## Current: v1.0 (Complete)
A polished production-quality application with:
- Smart viewing score combining KP index, cloud cover, and darkness
- Best viewing window calculator from hourly weather data
- Recommendation panel with conditions breakdown
- NOAA SWPC + Open-Meteo integrations with graceful fallbacks
- Browser geolocation detection for location search
- Interactive Leaflet map with aurora oval visualization
- Mobile-responsive design with hamburger navigation
- Skeleton loading states and error handling
- Complete local-first experience with saved locations

## Up Next: v1.1
- **Unit Toggling**: Switch between Celsius/Fahrenheit and 12h/24h time formats.
- **Enhanced Map Layers**: Fetch the live 30-minute NOAA Aurora GeoJSON to plot the actual real-time heat map on Leaflet instead of a static circle proxy.
- **Historical Data**: Show past KP activity trends to help users identify patterns.
- **Share Conditions**: Generate shareable links or images of current viewing conditions.

## Future: v2 Ideas
- **User Accounts (Auth)**: Migrate Zustand store to a PostgreSQL database linked with NextAuth.js (GitHub/Google login) for cross-device syncing.
- **Email/SMS Alerts**: Allow users to set a trigger (e.g., "Alert me if Tromsø score > 75 on Friday night").
- **Community Photo Feed**: A structured feed where users can drop photos of the aurora tagged to locations.
- **Advanced Weather Data**: Integration with moon-phase APIs to factor lunar illumination into the viewing score.
- **PWA Support**: Installable progressive web app for quick mobile access.
