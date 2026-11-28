# WeatherGPT Frontend Implementation Plan

**Status:** Planning complete; application implementation not started

## Repository baseline

- Frontend dependencies are installed and declared in `frontend/package.json`.
- `frontend/implementationplan.md` contains the authoritative UI, architecture, and feature requirements.
- `docs/API_CONTRACT.md` contains the authoritative API and map-action contract.
- `frontend/src/`, `frontend/public/`, `frontend/index.html`, Vite configuration, ESLint configuration, and `.env.example` are missing.
- `backend/test.py` and `backend/reqs.txt` exist, but `test.py` is empty and no backend route implementation is visible.
- No README is present.

## Global constraints

- Keep all application modifications under `frontend/`.
- Use `docs/API_CONTRACT.md` as the only API source of truth.
- Never expose backend secrets or Gemini credentials in React.
- Use isolated contract-shaped mocks only until the relevant backend endpoints exist.
- Clearly distinguish real provider data from unavailable or mock data.
- Execute backend chat `map_actions` through one centralized handler.
- Preserve map state and conversation state across navigation and messages.

## Phase 0: Repository inspection and planning

**Objectives**
- Inspect repository structure and required specifications.
- Establish frontend architecture and delivery dependencies.
- Identify missing source files and backend capabilities.
- Create implementation and progress documents.

**Tasks**
- Read `frontend/implementationplan.md`.
- Read `docs/API_CONTRACT.md`.
- Read `frontend/package.json`.
- Inspect existing frontend and backend structure.
- Define phase boundaries and acceptance criteria.

**Dependencies**
- None.

**Expected files**
- `docs/FRONTEND_IMPLEMENTATION_PLAN.md`
- `docs/FRONTEND_PROGRESS.md`

**Acceptance criteria**
- Required specifications are documented and understood.
- The implementation sequence has no hidden feature gaps.
- Missing repository areas and API dependencies are explicit.
- No application code is changed during Phase 0.

**Testing requirements**
- Verify that required documents exist and are readable.
- Verify that no frontend application files were modified.

**Status:** COMPLETED

## Phase 1: Project foundation and configuration

**Objectives**
- Create the Vite React application foundation.
- Configure Tailwind, ESLint, routing, environment variables, and shared contexts.
- Establish centralized API access and common UI primitives.

**Tasks**
- Add `index.html`, Vite and ESLint configuration, and the React entry point.
- Add `frontend/.env.example` with only `VITE_API_BASE_URL`.
- Create the centralized Axios client and API error normalization.
- Create App, Map, Chat, and application contexts.
- Add session ID generation and backend health checking.
- Establish common loading, error, empty, button, and card components.
- Add baseline responsive styling and Leaflet icon/CSS setup.

**Dependencies**
- Phase 0.

**Expected files**
- Vite/ESLint entry configuration.
- `src/main.jsx`, `src/App.jsx`, `src/index.css`.
- `src/services/api.js`.
- Shared contexts and common components.
- `frontend/.env.example`.

**Acceptance criteria**
- The app starts with Vite.
- Environment configuration is documented.
- The Axios client uses the contract base URL.
- Shared state exists for map, chat, and application concerns.
- Backend health status can be shown without crashing when unavailable.

**Testing requirements**
- `npm run build`.
- `npm run lint` where configuration is available.
- Development-server startup check.

**Status:** NOT_STARTED

## Phase 2: Main application layout

**Objectives**
- Build the persistent three-area application shell.
- Provide responsive navigation and page switching.

**Tasks**
- Build expanded/collapsible sidebar.
- Build Header and AppLayout.
- Build persistent map and chat regions.
- Add Dashboard, Weather, Alerts, Settings, and navigation pages.
- Implement desktop, tablet, and mobile layouts.
- Provide accessible labels and touch targets.

**Dependencies**
- Phase 1.

**Acceptance criteria**
- Sidebar, map, and chat remain coherent at desktop widths.
- Tablet and mobile layouts preserve access to map and chat.
- Navigation does not reset existing map or chat state.

**Testing requirements**
- Build check.
- Responsive visual inspection.
- Navigation and sidebar interaction checks.

**Status:** NOT_STARTED

## Phase 3: Interactive map foundation

**Objectives**
- Initialize Leaflet and implement core map controls.

**Tasks**
- Create the persistent MapView.
- Add standard, satellite, terrain, and documented dark/fallback behavior.
- Add zoom, current-location, location search, marker, click-weather, and fit-bounds controls.
- Create route, location-marker, legend, and map-loading components.
- Implement coordinate validation and GeoJSON-to-Leaflet conversion.

**Dependencies**
- Phase 1; Phase 2.

**Acceptance criteria**
- Leaflet initializes without console errors.
- Base styles and route state can change independently.
- GeoJSON route coordinates are converted correctly once.
- Invalid coordinates are ignored safely.
- Tile providers and unavailable styles are attributed or clearly marked.

**Testing requirements**
- Build check.
- Map initialization and tile fallback check.
- Marker and base-style interaction checks.

**Status:** NOT_STARTED

## Phase 4: Chat interface and API integration

**Objectives**
- Implement conversation state and contract-compliant chat communication.

**Tasks**
- Create chat message, input, typing, prompt, and error components.
- Implement session reuse and chat history loading/clearing.
- Add contract-shaped `chatService`.
- Add Enter/Shift+Enter behavior, timestamps, scrolling, retry, and loading states.
- Render supported assistant text safely without arbitrary HTML.

**Dependencies**
- Phase 1; Phase 2.

**Acceptance criteria**
- `/api/chat` requests use the documented session and context structure.
- Messages persist until explicitly cleared or changed.
- Loading, backend, validation, and provider errors are understandable.
- History and clear-history operations follow the contract.

**Testing requirements**
- Build check.
- Chat success and failure checks.
- Session reuse and history behavior checks.

**Status:** NOT_STARTED

## Phase 5: Conversational map controls

**Objectives**
- Execute structured chat responses against shared map state.

**Tasks**
- Create `utils/mapActionHandler.js` and `hooks/useMapActions.js`.
- Implement all 10 documented action types.
- Validate action payloads and coordinates.
- Execute multiple actions in received order.
- Route chat response data into route and marker state.
- Preserve state for unrelated actions.

**Dependencies**
- Phase 3; Phase 4.

**Acceptance criteria**
- All contract actions are handled centrally.
- Unsupported actions are ignored safely.
- Route IDs are matched against available route data.
- Invalid actions display useful feedback and do not crash the app.

**Testing requirements**
- Contract-shaped unit or component checks for every action.
- Multiple-action sequence check.
- Invalid payload and missing-route checks.

**Status:** NOT_STARTED

## Phase 6: Route planning and visualization

**Objectives**
- Provide dedicated route search and route weather analysis.

**Tasks**
- Implement route form, route service, route summary, alternative route selection, and route weather display.
- Draw route polylines and source/destination markers.
- Fit map bounds only when requested or for a newly generated route.
- Convert departure date/time to contract ISO 8601 with timezone.
- Add loading, provider-unavailable, and validation states.

**Dependencies**
- Phase 3; Phase 5.

**Acceptance criteria**
- Dedicated route requests match `POST /api/routes/generate`.
- Route geometry originates only from backend responses.
- Alternative routes can be selected without clearing weather or map state.
- Weather analysis requests match the documented route payload.

**Testing requirements**
- Build check.
- Route success and unavailable-provider checks.
- Coordinate conversion and alternative route checks.

**Status:** NOT_STARTED

## Phase 7: Weather and traffic visualization

**Objectives**
- Add real weather pages and spatially honest map layers.

**Tasks**
- Implement current weather, forecast, hourly forecast, point weather, charts, and missing-data states.
- Implement rainfall, temperature, wind, risk, and traffic controls.
- Render only data supplied by backend coordinates or contract data.
- Mark unavailable or insufficient spatial data explicitly.
- Add traffic incidents and flow handling.

**Dependencies**
- Phase 3; Phase 4; Phase 6.

**Acceptance criteria**
- No weather or traffic measurement is fabricated.
- Missing and unavailable values remain `null` or unavailable states.
- Weather and traffic failures do not break route/map/chat functionality.
- Legends use correct units and risk labels.

**Testing requirements**
- Build check.
- Point-weather click check.
- Missing-data and provider-unavailable checks.
- Chart rendering checks.

**Status:** NOT_STARTED

## Phase 8: Alerts and saved locations

**Objectives**
- Complete persistent alerts and location management.

**Tasks**
- Implement alert list, create, update, delete, and history views.
- Implement saved locations list, add, delete, select, and point-weather actions.
- Use alert/location services exclusively against documented endpoints.
- Add threshold validation by alert type.

**Dependencies**
- Phase 1; Phase 7.

**Acceptance criteria**
- Every alert/location operation follows the API contract.
- Alerts can be enabled or disabled without deleting them.
- Saved locations persist only through backend endpoints.
- Missing backend capabilities are documented and isolated.

**Testing requirements**
- Build check.
- Alert CRUD and history checks.
- Saved-location CRUD and selection checks.

**Status:** NOT_STARTED

## Phase 9: Integration testing and optimization

**Objectives**
- Complete end-to-end integration readiness and polish.

**Tasks**
- Verify the required chat-to-route-to-map workflow.
- Verify all map actions and state persistence.
- Check mobile and desktop behavior.
- Audit console, imports, API errors, loading states, and accessibility.
- Optimize re-renders and asynchronous cleanup.
- Update progress and missing-dependency documentation.
- Run production build.

**Dependencies**
- Phases 1–8.

**Acceptance criteria**
- No unrelated route/chat/map state resets.
- The primary workflow works with contract-shaped responses.
- Optional traffic failure does not break the workflow.
- Production build succeeds.
- Missing backend endpoints are explicitly documented.

**Testing requirements**
- `npm run build`.
- `npm run lint`.
- Development server startup.
- Browser console and responsive checks.
- Contract mock or live backend end-to-end checks.

**Status:** NOT_STARTED

## Identified API dependencies

The following backend behavior is required but no visible implementation is present in the repository:

- Health
- Chat send/history/clear
- Current, forecast, hourly, and point weather
- Route generation and route weather analysis
- Traffic flow and incidents
- Alert CRUD and history
- Saved locations CRUD

Until these endpoints are implemented, only non-destructive UI work should proceed. Isolated development mocks must match the response envelopes in `docs/API_CONTRACT.md` and must be replaceable with the centralized Axios services.

## Technical risks

- The frontend has no source scaffold, entry document, or build configuration despite installed dependencies.
- The backend source implementation is not present, so live integration cannot be verified during planning.
- Satellite and terrain tiles need public provider decisions, attribution, and fallback behavior.
- Spatial weather rendering is constrained by whether the backend supplies grid or route-segment data.
- Traffic is optional and must not become a dependency of core chat or route state.
- Route IDs may be chat-response IDs rather than dedicated-route IDs; route state must match by ID safely.
- The application must avoid timezone and coordinate conversion mistakes.
