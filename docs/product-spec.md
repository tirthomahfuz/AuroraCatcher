# Aurora Catcher: Product Specification

## Goals
- Provide an intuitive, non-technical platform for users to quickly know if they can see the Northern Lights tonight.
- Abstract the complexities of space weather and meteorology into a single "Viewing Conditions Score."
- Serve as a serious, portfolio-ready React/Next.js application demonstrating clear architectural patterns.

## User Personas
1. **The Planner (Tourist)**: Travelling to Iceland in December. Wants to save 4-5 locations (hotel, national park, beach) and track which one has the clearest sky tonight.
2. **The Local Enthusiast**: Lives in northern Canada. Wants a fast dashboard purely to check if they should drive out of the city tonight.
3. **The Photographer**: Needs to know structural timeline of the KP index to plan their 4-hour freezing outdoor shoot.

## Feature List (v1)
- [x] Immersive landing page with feature highlights and aurora gradient effects.
- [x] Dashboard with live KP data, weather status, and viewing score calculation.
- [x] 72-hour forecast area chart with storm threshold indicator.
- [x] Smart viewing score (0–100) combining KP index, cloud cover, and darkness.
- [x] Best viewing window calculator based on hourly weather data.
- [x] Viewing recommendation panel with conditions breakdown (green/yellow/red indicators).
- [x] Geocoding location search with browser geolocation detection.
- [x] Local storage for saving locations with a user note mechanism.
- [x] Interactive Leaflet map with aurora oval visualization and auto-recentering.
- [x] Mobile-responsive design with hamburger navigation.
- [x] Skeleton loading states for dashboard and locations pages.
- [x] Graceful API fallback with mock data banners.
- [x] Educational "About" and "FAQ" pages.
- [x] Rotating aurora photography tips.

## Non-Goals
- Real-time push notifications or SMS alerts (deferred to v2).
- User Accounts / Auth. A simple local storage approach provides instant value with less friction.
- Cloud-synced itineraries (deferred to v2).
- Paid tiers.

## User Flows
- **Onboarding**: User lands on `/`, sees the hero with feature highlights, clicks "Check Forecast".
- **Primary Use**: Redirects to `/dashboard` defaulting to Tromsø (or geolocation if enabled). Review top cards (Score, Conditions, Best Window, Tips), see timeline, and read the recommendation.
- **Exploration**: User navigates to `/map`, searches "Fairbanks, Alaska" or clicks the geolocation button, saves the pin.
- **Management**: User opens `/locations`, writes a note "Stay here on Tuesday", and clicks "View Forecast" to jump back to the dashboard with Fairbanks context loaded.
