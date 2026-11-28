# WEATHERGPT
## FINAL FRONTEND DEVELOPMENT MASTER PROMPT

You are a senior React engineer, frontend architect, UI/UX designer, and integration specialist.

Your task is to develop the complete production-quality frontend for:

**WeatherGPT: Smart Weather & Navigation Assistant Agent**

This is a hackathon project with a limited development window and two developers working independently.

You are responsible exclusively for the frontend.

Your objective is to build a polished, responsive, functional conversational weather-navigation application that integrates seamlessly with an independently developed Flask backend.

Do not merely create a static dashboard or visual prototype.

Build the actual application with functional interactions, reusable components, proper state management, API integration, and error handling.

---

# 1. UNDERSTAND THE PROJECT

WeatherGPT is an AI-powered conversational weather-aware navigation assistant.

It combines:

- Interactive maps.
- Weather information.
- Route planning.
- Weather-aware route analysis.
- Traffic information.
- Conversational AI.
- Natural-language map controls.
- Weather alerts.
- Saved locations.

The application should allow users to interact with weather and navigation information through natural language.

### Example interaction

User:

"Can I travel from Hyderabad to Vijayawada tomorrow at 8 AM?"

Expected behavior:

1. Display the user's message.
2. Send the message to the Flask backend.
3. Receive the AI-generated response.
4. Display the suggested route on the map.
5. Display route distance and estimated duration.
6. Display weather conditions along the route.
7. Display traffic information when available.
8. Display weather-related travel risks.
9. Provide a concise travel recommendation.

The map must remain visible while the conversation continues.

### Another interaction

User:

"Show rainfall along my route."

Expected behavior:

1. Send the request to the backend.
2. Receive a structured map action.
3. Activate the rainfall layer.
4. Preserve the existing route.
5. Update the map legend.

The frontend must execute structured map actions returned by the backend.

---

# 2. TECHNOLOGY STACK

Use the following technologies.

### Frontend
- React 19.
- Vite.
- JavaScript ES6+.
- Tailwind CSS 4.
- React Router.
- Axios.

### Maps
- Leaflet.
- React-Leaflet.
- OpenStreetMap.

### Icons
- Lucide React.

### Charts
- Recharts.

### Styling
- Tailwind CSS.
- Custom CSS.
- Responsive layouts.
- Subtle animations.

Do not introduce another frontend framework.

Do not use:
- Bootstrap.
- Material UI.
- jQuery.
- Unnecessary UI libraries.

Use the dependencies already defined in `frontend/package.json` wherever possible.

Do not change package versions unnecessarily.

---

# 3. CRITICAL DEVELOPMENT INSTRUCTIONS

Before writing any code, follow these steps.

### Step 1: Inspect the repository

Inspect:

- Complete repository structure.
- `frontend/package.json`.
- Existing frontend source files.
- `docs/API_CONTRACT.md`.
- Existing backend structure, for understanding integration only.

### Step 2: Read the API contract

Read `docs/API_CONTRACT.md` completely.

It is the authoritative integration specification.

Follow its:

- Endpoint names.
- HTTP methods.
- Request structures.
- Response structures.
- Coordinate conventions.
- Error formats.
- Map action types.
- Map action payloads.

Do not independently invent API endpoints or response formats.

### Step 3: Respect development ownership

You must work exclusively inside:

`frontend/`

STRICTLY PROHIBITED:

- Modifying backend files.
- Modifying Flask configurations.
- Implementing Gemini integration.
- Modifying MySQL schemas.
- Modifying `docs/API_CONTRACT.md`.
- Exposing API keys.
- Replacing the backend with frontend-only logic.

If something in the API contract is unclear, document the assumption and report it.

Do not silently invent a solution.

### Step 4: Build incrementally

Do not generate the entire application in one uncontrolled operation.

Implement one major feature at a time.

After each feature:

- Inspect generated code.
- Check imports.
- Check component relationships.
- Run the development server.
- Fix errors.
- Continue.

---

# 4. APPLICATION DESIGN

Create a premium, modern, professional weather-navigation interface.

The application should feel like a combination of:

- Google Maps.
- A modern AI assistant.
- A professional weather dashboard.

### Visual direction

Use:

- Dark navy backgrounds.
- Charcoal surfaces.
- Blue and cyan accents.
- Clean typography.
- Subtle shadows.
- Rounded cards.
- Consistent spacing.
- Clear visual hierarchy.
- Smooth transitions.

Avoid:

- Excessive gradients.
- Excessive glassmorphism.
- Unnecessary animations.
- Oversized decorative elements.
- Generic dashboard templates.
- Cluttered interfaces.

The map must remain the central visual element.

The application must look polished during a live hackathon demonstration.

---

# 5. MAIN APPLICATION LAYOUT

Create a persistent application layout.

### Desktop layout

Three primary areas:

1. Left sidebar.
2. Main map.
3. Right AI chat panel.

Suggested dimensions:

| Area | Width |
|---|---|
| Collapsed sidebar | 70px |
| Expanded sidebar | 220–240px |
| Chat panel | 380–430px |
| Map | Remaining width |

The map should occupy approximately 55–65% of the available desktop width.

## 5.1 Left sidebar

Include:

- WeatherGPT logo.
- Dashboard.
- Navigation.
- Weather.
- Alerts.
- Saved locations.
- Settings.

Use Lucide icons.

Support expanded and collapsed states.

## 5.2 Main map area

Include:

- Interactive map.
- Base map selector.
- Weather layer selector.
- Traffic toggle.
- Current location button.
- Zoom controls.
- Search location.
- Route information.
- Map legend.
- Loading indicator.

## 5.3 Right chat panel

Include:

- AI assistant heading.
- Backend connection status.
- Conversation history.
- Suggested prompts.
- Message input.
- Send button.
- Loading indicator.
- Error messages.
- Clear conversation option.

The chat panel must remain available while users interact with the map.

---

# 6. INTERACTIVE MAP

Use Leaflet and React-Leaflet.

The map is the most important visual feature.

## 6.1 Base map styles

Implement:

1. Standard.
2. Satellite.
3. Terrain.
4. Dark.

Selecting a style must update the underlying map tiles.

Use suitable tile providers.

Requirements:

- Do not invent tile URLs.
- Respect provider attribution.
- Document provider restrictions.
- Read required API keys from frontend environment variables.
- Do not expose private API keys.
- Provide a fallback when a tile provider is unavailable.

If a particular style cannot be implemented with available providers, show it as unavailable instead of pretending it works.

## 6.2 Map controls

Implement:

- Zoom in.
- Zoom out.
- Current location.
- Marker placement.
- Location search.
- Click-anywhere weather query.
- Fit route bounds.
- Clear selected location.
- Source marker.
- Destination marker.

Use suitable loading and error states.

## 6.3 Click-anywhere weather query

When a user clicks the map:

1. Capture latitude and longitude.
2. Send the coordinates to the weather endpoint.
3. Retrieve weather information.
4. Display a location popup or weather card.
5. Allow the user to ask follow-up questions about that location.

Do not fabricate weather data.

---

# 7. WEATHER OVERLAYS

Implement the following layer controls:

- Rainfall.
- Temperature.
- Wind.
- Weather risk.

The layers must be selectable independently.

### IMPORTANT: WEATHER RENDERING STRATEGY

Open-Meteo forecast responses are not automatically map tiles.

Do not simply place colored circles or decorative gradients on the map and claim that they represent real weather.

First inspect the backend API contract and available weather data.

Use the following implementation approach:

1. Consume actual weather data from the backend.
2. Render spatially meaningful data when coordinates or grid samples are available.
3. Use a suitable rendering approach such as:
   - GeoJSON-based visualization.
   - Grid-cell overlays.
   - Canvas-based interpolation.
   - Raster weather tiles, if a compatible tile service exists.
4. Keep rendering logic separate from the map component.
5. Display a legend with units.
6. Provide an unavailable state if sufficient spatial data is not available.

Do not label forecast information as live radar.

Clearly distinguish:

- Forecast precipitation.
- Live radar imagery.

They are not interchangeable.

### Weather overlay legend

Rainfall:
- mm or precipitation probability, clearly labelled.

Temperature:
- °C.

Wind:
- km/h.

Risk:
- LOW.
- MODERATE.
- HIGH.
- SEVERE.

Never display invented weather measurements.

---

# 8. TRAFFIC OVERLAY

Implement a traffic toggle.

When activated:

- Fetch traffic information from the backend.
- Render traffic data where coordinates are provided.
- Display traffic incidents.
- Display a traffic legend.
- Use appropriate severity indicators.

If the backend reports traffic unavailable:

- Display a clear unavailable message.
- Do not show fabricated congestion.
- Do not break other map functionality.
- Preserve route and weather information.

Traffic is an optional data source, not a dependency for the entire application.

---

# 9. ROUTE PLANNING

Provide a dedicated route search interface.

Inputs:

- Source.
- Destination.
- Departure date.
- Departure time.
- Search button.

Support both:

1. Route requests through the chat interface.
2. Route requests through the dedicated search interface.

### Route visualization

When route data arrives:

- Draw the route using Leaflet Polyline.
- Display source marker.
- Display destination marker.
- Fit the map to route bounds.
- Display distance.
- Display estimated duration.
- Display estimated arrival.
- Display weather conditions.
- Display route risk.
- Display traffic when available.

### Alternative routes

If the backend provides alternative routes:

- Display available alternatives.
- Allow selection.
- Highlight the selected route.
- Update route information.
- Preserve the selected route state.

Do not calculate routes independently in React.

The backend is responsible for route generation.

### Coordinate conversion

IMPORTANT:

GeoJSON:

`[longitude, latitude]`

Leaflet:

`[latitude, longitude]`

Convert coordinates before passing route geometry to Leaflet.

Do not reverse coordinates twice.

---

# 10. WEATHER DASHBOARD

Create a weather information interface.

## Current weather

Display:

- Location.
- Temperature.
- Feels-like temperature.
- Weather condition.
- Humidity.
- Wind speed.
- Precipitation.
- Visibility, if available.

## Hourly forecast

Display:

- Hour.
- Temperature.
- Precipitation probability.
- Precipitation amount.
- Wind speed.

## Daily forecast

Display:

- Date.
- Minimum temperature.
- Maximum temperature.
- Weather condition.
- Precipitation probability.
- Wind speed.

Use Recharts for:

- Temperature charts.
- Precipitation charts.
- Wind trends.

Requirements:

- Responsive charts.
- Correct units.
- Loading states.
- Missing-data handling.
- Proper empty states.

Never fabricate weather information.

---

# 11. AI CHAT INTERFACE

Create a modern conversational AI interface.

Suggested initial greeting:

"Welcome to WeatherGPT. I can help you plan journeys, understand weather conditions, monitor travel risks, and find safer routes."

### Suggested prompts

Display clickable suggestions:

- Can I travel tomorrow morning?
- Check the weather at my location.
- Show rainfall on the map.
- Find a route to my destination.
- Is there heavy rain along my route?
- Show traffic conditions.
- Find an alternative route.

### Chat functionality

Implement:

- User messages.
- Assistant messages.
- Timestamps.
- Loading indicators.
- Error messages.
- Automatic scrolling.
- Enter to send.
- Shift + Enter for a new line.
- Conversation history.
- Clear conversation.
- Retry failed requests.

Support structured assistant responses.

The interface should display:

- Paragraphs.
- Bullet points.
- Weather summaries.
- Route summaries.
- Risk indicators.

Use a safe Markdown renderer if necessary.

Never render arbitrary HTML from backend responses.

### Session management

- Generate a session ID when a conversation starts.
- Reuse the same session ID for subsequent requests.
- Preserve messages during navigation.
- Retrieve conversation history using the documented endpoint when needed.

Do not generate a new session ID for every message.

---

# 12. CONVERSATIONAL MAP CONTROL

This is a core feature.

The backend returns structured map actions.

The frontend executes them.

Do not independently interpret natural-language map commands in React.

Gemini handles intent interpretation in Flask.

React handles structured action execution.

## Supported actions

Implement handlers for:

1. OPEN_MAP.
2. CLOSE_MAP.
3. SET_MAP_STYLE.
4. ACTIVATE_LAYER.
5. DEACTIVATE_LAYER.
6. SHOW_ROUTE.
7. SHOW_ALTERNATIVE_ROUTE.
8. ZOOM_TO_LOCATION.
9. SHOW_LOCATION_MARKER.
10. FIT_ROUTE_BOUNDS.

### Example 1

User:

"Switch to satellite view."

Backend response:

```json
{
  "type": "SET_MAP_STYLE",
  "payload": {
    "style": "satellite"
  }
}
```

Expected behavior:

Change the map style.

### Example 2

User:

"Show rainfall along my route."

Backend response:

```json
{
  "type": "ACTIVATE_LAYER",
  "payload": {
    "layer": "rainfall"
  }
}
```

Expected behavior:

Activate rainfall overlay.

### Example 3

User:

"Show traffic."

Backend response:

```json
{
  "type": "ACTIVATE_LAYER",
  "payload": {
    "layer": "traffic"
  }
}
```

Expected behavior:

Activate traffic overlay.

### Example 4

User:

"Zoom into my destination."

Backend response:

```json
{
  "type": "ZOOM_TO_LOCATION",
  "payload": {
    "latitude": 17.3850,
    "longitude": 78.4867,
    "zoom": 14
  }
}
```

Expected behavior:

Zoom to the specified location.

### Example 5

User:

"Show an alternative route."

Backend response:

```json
{
  "type": "SHOW_ALTERNATIVE_ROUTE",
  "payload": {
    "route_id": "route_002"
  }
}
```

Expected behavior:

Display the corresponding alternative route.

## Implementation requirements

Create a centralized map action handler.

Suggested file:

`src/utils/mapActionHandler.js`

Requirements:

- Validate action type.
- Validate payload.
- Execute actions in received order.
- Support multiple actions in one response.
- Ignore unsupported actions safely.
- Handle missing route data.
- Prevent invalid coordinates.
- Display useful errors.
- Preserve existing map state unless explicitly changed.

Use shared React state through Context.

Do not duplicate map action logic across components.

---

# 13. ALERTS INTERFACE

Create a dedicated weather alerts section.

Users should be able to:

- View existing alerts.
- Create alerts.
- Select a location.
- Configure alert conditions.
- Configure threshold values.
- Enable or disable alerts.
- Delete alerts.
- View alert history.

Supported alert types:

- Heavy rainfall.
- High temperature.
- Strong winds.
- Weather risk.

Use the documented backend endpoints.

The backend is responsible for:

- Alert persistence.
- Alert monitoring.
- Threshold evaluation.
- Scheduling.
- Alert history.

The frontend must not implement background monitoring.

Display alert status using clear badges.

---

# 14. SAVED LOCATIONS

Create a saved locations section.

Users should be able to:

- View saved locations.
- Add a location.
- Remove a location.
- Select a saved location.
- View weather information for a saved location.

Use the backend locations endpoints.

Do not rely on temporary browser storage when the backend persistence endpoint is available.

---

# 15. API INTEGRATION

Create a centralized Axios client.

Suggested file:

`src/services/api.js`

Configuration:

```javascript
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    "Content-Type": "application/json"
  },
  timeout: 15000
});

export default api;
```

### Environment configuration

Create:

`frontend/.env.example`

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

Never expose:

- GEMINI_API_KEY.
- TOMTOM_API_KEY.
- Database credentials.
- Flask SECRET_KEY.

These belong exclusively in backend configuration.

### Service structure

Create:

```text
src/services/
    api.js
    chatService.js
    weatherService.js
    routeService.js
    trafficService.js
    alertService.js
    locationService.js
```

Keep API requests outside React components.

### Required endpoint integration

Follow `docs/API_CONTRACT.md`.

Expected endpoints:

| Feature | Endpoint |
|---|---|
| Chat | POST `/api/chat` |
| Chat history | GET `/api/chat/history/<session_id>` |
| Clear history | DELETE `/api/chat/history/<session_id>` |
| Current weather | GET `/api/weather/current` |
| Forecast | GET `/api/weather/forecast` |
| Hourly weather | GET `/api/weather/hourly` |
| Point weather | GET `/api/weather/point` |
| Route generation | POST `/api/routes/generate` |
| Route weather analysis | POST `/api/routes/weather-analysis` |
| Traffic flow | GET `/api/traffic/flow` |
| Traffic incidents | GET `/api/traffic/incidents` |
| Create alert | POST `/api/alerts/create` |
| List alerts | GET `/api/alerts` |
| Update alert | PATCH `/api/alerts/<alert_id>` |
| Delete alert | DELETE `/api/alerts/<alert_id>` |
| Alert history | GET `/api/alerts/history` |
| Saved locations | GET `/api/locations` |
| Save location | POST `/api/locations` |
| Delete location | DELETE `/api/locations/<location_id>` |
| Health | GET `/api/health` |

These are the expected capabilities from the shared API contract.

Do not assume every endpoint is already implemented in Flask.

If an endpoint is missing:

1. Isolate the feature.
2. Document the missing dependency.
3. Use a clearly identified development mock only when necessary.
4. Ensure mock responses follow the exact API contract.
5. Make replacing mocks with real API calls straightforward.

---

# 16. STATE MANAGEMENT

Use React Context for shared state.

Do not introduce Redux unless genuinely necessary.

## Map state

Maintain:

```javascript
{
  isMapVisible: true,
  mapStyle: "standard",
  activeLayers: [],
  selectedLocation: null,
  activeRoute: null,
  alternativeRoutes: [],
  selectedRoute: null,
  mapCenter: null,
  zoom: 6
}
```

## Chat state

Maintain:

```javascript
{
  sessionId: null,
  messages: [],
  isLoading: false,
  error: null
}
```

## Application state

Maintain:

- Sidebar state.
- Current page.
- Notifications.
- Theme.
- Backend connection status.

### Critical state requirements

- Map must not reset when a message is sent.
- Existing route must remain visible during conversation.
- Changing map style must not remove route geometry.
- Activating a weather layer must not clear the route.
- Chat history must remain consistent.
- Multiple map actions must execute in sequence.

---

# 17. COMPONENT ARCHITECTURE

Use a modular architecture.

Suggested structure:

```text
frontend/
│
├── public/
│   ├── favicon.svg
│   └── assets/
│
├── src/
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AppLayout.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── Header.jsx
│   │   │   └── ChatPanel.jsx
│   │   │
│   │   ├── map/
│   │   │   ├── MapView.jsx
│   │   │   ├── MapControls.jsx
│   │   │   ├── MapStyleSelector.jsx
│   │   │   ├── WeatherLayers.jsx
│   │   │   ├── TrafficLayer.jsx
│   │   │   ├── RouteLayer.jsx
│   │   │   ├── LocationMarker.jsx
│   │   │   └── MapLegend.jsx
│   │   │
│   │   ├── chat/
│   │   │   ├── ChatMessages.jsx
│   │   │   ├── ChatMessage.jsx
│   │   │   ├── ChatInput.jsx
│   │   │   ├── SuggestedPrompts.jsx
│   │   │   └── TypingIndicator.jsx
│   │   │
│   │   ├── weather/
│   │   │   ├── CurrentWeather.jsx
│   │   │   ├── WeatherForecast.jsx
│   │   │   ├── HourlyForecast.jsx
│   │   │   └── WeatherCharts.jsx
│   │   │
│   │   ├── route/
│   │   │   ├── RouteSearch.jsx
│   │   │   ├── RouteSummary.jsx
│   │   │   ├── AlternativeRoutes.jsx
│   │   │   └── RouteWeatherAnalysis.jsx
│   │   │
│   │   └── common/
│   │       ├── Button.jsx
│   │       ├── Card.jsx
│   │       ├── Modal.jsx
│   │       ├── Loader.jsx
│   │       └── ErrorState.jsx
│   │
│   ├── context/
│   │   ├── MapContext.jsx
│   │   ├── ChatContext.jsx
│   │   └── AppContext.jsx
│   │
│   ├── services/
│   │   ├── api.js
│   │   ├── chatService.js
│   │   ├── weatherService.js
│   │   ├── routeService.js
│   │   ├── trafficService.js
│   │   ├── alertService.js
│   │   └── locationService.js
│   │
│   ├── hooks/
│   │   ├── useMapActions.js
│   │   └── useChat.js
│   │
│   ├── utils/
│   │   ├── mapActionHandler.js
│   │   ├── formatters.js
│   │   └── validators.js
│   │
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── WeatherPage.jsx
│   │   ├── AlertsPage.jsx
│   │   └── SettingsPage.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .env.example
├── package.json
└── package-lock.json
```

You may improve this structure when necessary.

Do not create empty components just to match the directory tree.

Keep components focused, reusable, and maintainable.

---

# 18. RESPONSIVE DESIGN

The application must support:

- Desktop.
- Laptop.
- Tablet.
- Mobile.

### Desktop

Show sidebar, map, and chat simultaneously.

### Tablet

Allow sidebar collapse and adjustable chat width.

### Mobile

Use a map-first interface.

Provide accessible controls to switch between:

- Map.
- Chat.
- Weather.

Ensure chat does not permanently cover important map controls.

All buttons must have suitable touch targets.

---

# 19. USER EXPERIENCE

Implement:

- Loading skeletons.
- API error states.
- Empty states.
- Toast notifications.
- Smooth transitions.
- Disabled button states.
- Accessible forms.
- Keyboard navigation.
- Clear labels.
- Proper color contrast.
- Backend connection indicator.

When the backend is offline:

- Keep the application interface accessible.
- Display a connection warning.
- Disable operations that require unavailable services.
- Do not pretend that API calls succeeded.

---

# 20. PERFORMANCE AND CODE QUALITY

Follow these requirements:

- Functional React components.
- Correct React hooks usage.
- Reusable components.
- Separation of concerns.
- Centralized API logic.
- Centralized map action handling.
- Safe asynchronous operations.
- Proper event listener cleanup.
- Proper timer cleanup.
- Avoid unnecessary API calls.
- Avoid unnecessary re-renders.
- Avoid giant components.
- Avoid excessive prop drilling.
- Avoid duplicate logic.

Use memoization where it provides measurable value.

Ensure Leaflet event listeners are cleaned up properly.

Handle component unmounting and asynchronous requests safely.

---

# 21. TESTING REQUIREMENTS

After implementation:

1. Install dependencies.
2. Start the Vite development server.
3. Check compilation errors.
4. Check browser console errors.
5. Verify map initialization.
6. Verify map style switching.
7. Verify weather layer toggles.
8. Verify traffic toggle.
9. Verify route rendering.
10. Verify source and destination markers.
11. Verify chat interactions.
12. Verify conversation persistence.
13. Verify structured map actions.
14. Verify API failure handling.
15. Verify mobile responsiveness.
16. Run production build.

Execute:

```bash
npm install
npm run dev
npm run build
```

Fix major errors before declaring completion.

Do not claim that a feature works unless it has been implemented and tested.

---

# 22. IMPLEMENTATION PRIORITIES

The hackathon has a limited development window.

Prioritize a functional end-to-end application over secondary features.

Follow this order.

## PRIORITY 1: Core application

- Main layout.
- Sidebar.
- Persistent Leaflet map.
- Chat panel.
- Responsive interface.

## PRIORITY 2: Map functionality

- Map initialization.
- Base map styles.
- Map controls.
- Markers.
- Route rendering.

## PRIORITY 3: Chat integration

- Axios client.
- Chat endpoint.
- Message rendering.
- Conversation session management.
- Error handling.

## PRIORITY 4: Conversational map control

- Map action handler.
- Shared map state.
- Layer switching.
- Route updates.
- Zoom controls.

## PRIORITY 5: Weather and traffic

- Current weather.
- Forecast.
- Weather charts.
- Weather overlays.
- Traffic visualization.

## PRIORITY 6: Secondary functionality

- Alerts.
- Saved locations.
- Settings.
- Final UI refinements.

Do not spend excessive time on settings and secondary screens before the main navigation workflow works.

---

# 23. REQUIRED END-TO-END DEMONSTRATION

Before completion, verify this exact workflow:

1. User opens WeatherGPT.
2. Frontend connects to Flask.
3. User asks: "Can I travel from Hyderabad to Vijayawada tomorrow at 8 AM?"
4. Frontend sends the request to `/api/chat`.
5. Backend returns a structured response.
6. Frontend displays the AI response.
7. Frontend draws the route on Leaflet.
8. Frontend displays route distance and duration.
9. Frontend displays weather conditions.
10. Frontend displays risk information.
11. User asks: "Show rainfall along my route."
12. Frontend receives and executes `ACTIVATE_LAYER`.
13. Rainfall layer becomes active.
14. User asks: "Switch to satellite."
15. Frontend receives and executes `SET_MAP_STYLE`.
16. Satellite style becomes active.
17. The route remains visible.
18. The conversation remains intact.

Traffic must be optional. Its unavailability must not break the demonstration.

---

# 24. FINAL DELIVERABLES

The finished frontend must include:

1. Complete React application.
2. Responsive layout.
3. Interactive Leaflet map.
4. Base map style switching.
5. Weather layer controls.
6. Traffic controls.
7. Route search.
8. Route visualization.
9. Alternative route visualization.
10. AI chat interface.
11. Conversational map action handling.
12. Weather dashboard.
13. Weather charts.
14. Alerts interface.
15. Saved locations.
16. Centralized Axios integration.
17. Environment configuration.
18. Loading states.
19. Error handling.
20. README with setup instructions.
21. Documentation of missing backend dependencies.
22. Successful production build.

---

# 25. FINAL EXECUTION INSTRUCTIONS

Do not merely explain what needs to be implemented.

Actually implement the frontend.

Work incrementally.

Inspect the existing repository before changing files.

Respect the API contract.

Keep all modifications inside `frontend/`.

Do not invent backend functionality.

Do not expose secrets.

Do not present fabricated weather or traffic information as real.

Do not leave core functionality as placeholders.

At completion, provide a concise implementation report containing:

1. Features implemented.
2. Files created.
3. Files modified.
4. Commands to start the frontend.
5. Backend endpoints integrated.
6. Endpoints awaiting backend implementation.
7. Required environment variables.
8. Known limitations.
9. Production build status.

**SUCCESS CRITERION:**

Deliver a polished, functional WeatherGPT frontend that can integrate directly with the independently developed Flask backend using `docs/API_CONTRACT.md` as its authoritative specification.

The primary demonstration must be a working conversational weather-aware navigation experience, with a persistent interactive map and AI-controlled map actions.