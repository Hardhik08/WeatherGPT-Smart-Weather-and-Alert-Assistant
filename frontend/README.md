# WeatherGPT Frontend

React 19 and Vite frontend for the WeatherGPT smart weather and navigation assistant.

## Requirements

- Node.js and npm
- A running Flask backend using `docs/API_CONTRACT.md`

## Setup

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

The default API URL is `http://localhost:5000/api`. Override it with:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

For a local-only override, copy the template and edit `frontend/.env.local`. It is ignored by Git.

Only frontend-safe variables belong in this file. Never place Gemini, TomTom, database, or Flask secret values in `VITE_*` variables.

## Commands

```bash
npm run dev
npm run lint
npm run build
npm run preview
```

## Architecture

- React Context manages application, chat, and persistent map state.
- `src/services/api.js` contains the centralized Axios client.
- Feature services are in `src/services/`.
- `src/utils/mapActionHandler.js` validates and executes structured chat map actions.
- Leaflet route and marker coordinates are converted from contract `[longitude, latitude]` values to Leaflet `[latitude, longitude]` values.
- `BrowserRouter` provides page navigation for Dashboard, Navigation, Weather, Alerts, Saved Locations, and Settings.
- Public home, login, registration, and password-reset screens are UI-only until backend authentication endpoints are documented and implemented. No fake login state or credential persistence is used.
- Authentication was requested to use secure, HTTP-only cookies when backend support is added; the UI-only phase does not create or persist a session.

## API contract

The authoritative contract is [../docs/API_CONTRACT.md](../docs/API_CONTRACT.md).

Integrated capabilities:

- Health
- Chat send/history/clear
- Current, forecast, hourly, and point weather
- Route generation and route weather analysis
- Traffic flow and incidents
- Alert create/list/update/delete/history
- Saved-location list/create/delete

Live provider data requires the corresponding Flask endpoints. The frontend does not generate weather, traffic, route geometry, or travel-risk measurements.
City-name entry is resolved through the public Open-Meteo Geocoding API. The entered city name is sent to Open-Meteo; only the resulting coordinates are sent to the documented Flask endpoints.

## Map providers

- Standard: OpenStreetMap
- Terrain: OpenTopoMap
- Dark: CARTO
- Satellite: unavailable until a provider and any required frontend-safe configuration are available

Spatial rainfall, temperature, wind, and risk overlays require backend-provided grid, raster, GeoJSON, or route-segment data. These values are not invented in the frontend.
