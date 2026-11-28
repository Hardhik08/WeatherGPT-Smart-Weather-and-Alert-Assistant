import { useEffect, useRef, useState } from 'react'
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  CircleMarker,
  useMap,
} from 'react-leaflet'
import L from 'leaflet'
import { useMap as useMapContext } from '../../context/MapContext'
import { getPointWeather } from '../../services/weatherService'
import { getTrafficFlow, getTrafficIncidents } from '../../services/trafficService'
import { isValidCoordinate, leafletFromGeoJsonCoordinate } from '../../utils/coordinates'
import MapStyleSelector from './MapStyleSelector'
import WeatherLayers from './WeatherLayers'
import MapControls from './MapControls'
import RouteLayer from './RouteLayer'
import { environment } from '../../config/environment'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: environment.leafletIconRetinaUrl,
  iconUrl: environment.leafletIconUrl,
  shadowUrl: environment.leafletShadowUrl,
})

const tileProviders = {
  standard: {
    url: environment.osmTileUrl,
    attribution: '&copy; OpenStreetMap contributors',
  },
  terrain: {
    url: environment.terrainTileUrl,
    attribution: '&copy; OpenStreetMap contributors &copy; OpenTopoMap',
  },
  dark: {
    url: environment.darkTileUrl,
    attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
  },
}

function MapStateController({ mapState }) {
  const leafletMap = useMap()
  const previousFitRequest = useRef(null)

  useEffect(() => {
    if (mapState.mapCenter && isValidCoordinate(...mapState.mapCenter)) {
      leafletMap.setView(mapState.mapCenter, mapState.zoom, { animate: true })
    }
  }, [leafletMap, mapState.mapCenter, mapState.zoom])

  useEffect(() => {
    if (!mapState.fitBoundsRequest || mapState.fitBoundsRequest === previousFitRequest.current) return
    previousFitRequest.current = mapState.fitBoundsRequest

    const route = mapState.fitBoundsRequest.route
    const coordinates = route?.geometry?.coordinates
      ?.map(leafletFromGeoJsonCoordinate)
      .filter(Boolean)

    if (coordinates?.length >= 2) {
      leafletMap.fitBounds(coordinates, { padding: [32, 32], maxZoom: 13 })
    }
  }, [leafletMap, mapState.fitBoundsRequest])

  return null
}

export default function MapView() {
  const { mapState } = useMapContext()
  const [pointWeather, setPointWeather] = useState(null)
  const [mapError, setMapError] = useState(null)
  const [trafficData, setTrafficData] = useState({ flow: [], incidents: [], unavailable: false, loaded: false })
  const [darkTilesUnavailable, setDarkTilesUnavailable] = useState(false)

  useEffect(() => {
    setDarkTilesUnavailable(false)
  }, [mapState.mapStyle])

  useEffect(() => {
    if (!mapState.activeLayers.includes('traffic') || !mapState.mapCenter) {
      return
    }

    let active = true
    async function loadTraffic() {
      const [latitude, longitude] = mapState.mapCenter
      if (!isValidCoordinate(latitude, longitude)) return

      const results = await Promise.allSettled([
        getTrafficFlow(latitude, longitude),
        getTrafficIncidents(latitude, longitude, 10),
      ])

      if (!active) return
      const [flowResult, incidentResult] = results
      const flowData = flowResult.status === 'fulfilled' ? flowResult.value.data : null
      const incidentData = incidentResult.status === 'fulfilled' ? incidentResult.value.data : null
      setTrafficData({
        flow: flowData?.available ? flowData.traffic || [] : [],
        incidents: incidentData?.available ? incidentData.incidents || [] : [],
        unavailable: flowData?.available === false && incidentData?.available === false,
        loaded: true,
      })
      if (flowResult.status === 'rejected' && incidentResult.status === 'rejected') {
        setMapError('Traffic information is unavailable.')
      }
    }

    loadTraffic()
    return () => {
      active = false
    }
  }, [mapState.activeLayers, mapState.mapCenter])

  if (!mapState.isMapVisible) {
    return (
      <div className="leaflet-map-shell map-hidden-state" role="status">
        <strong>Map hidden</strong>
        <span>Ask the assistant to open the map.</span>
      </div>
    )
  }

  async function queryPointWeather(latitude, longitude) {
    setMapError(null)
    setPointWeather({ latitude, longitude, loading: true })
    try {
      const response = await getPointWeather(latitude, longitude)
      setPointWeather({
        ...response.data,
        latitude,
        longitude,
        loading: false,
      })
    } catch (error) {
      setPointWeather({
        latitude,
        longitude,
        loading: false,
        unavailable: true,
      })
      setMapError(error.message || 'Weather information is unavailable.')
    }
  }

  const usingDarkFallback = mapState.mapStyle === 'dark' && darkTilesUnavailable
  const provider = mapState.mapStyle === 'satellite' || usingDarkFallback
    ? tileProviders.standard
    : tileProviders[mapState.mapStyle] || tileProviders.standard

  return (
    <div className="leaflet-map-shell">
      <MapContainer
        center={mapState.mapCenter || [17.385, 78.4867]}
        zoom={mapState.zoom || 6}
        scrollWheelZoom
        className="leaflet-map"
      >
        <TileLayer
          key={`${mapState.mapStyle}-${usingDarkFallback}`}
          url={provider.url}
          attribution={provider.attribution}
          className={usingDarkFallback ? 'leaflet-dark-fallback-tiles' : undefined}
          eventHandlers={{
            tileerror: () => {
              if (mapState.mapStyle === 'dark' && !usingDarkFallback) {
                setDarkTilesUnavailable(true)
              }
            },
          }}
        />
        <MapStateController mapState={mapState} />
        <MapControls
          onWeatherQuery={queryPointWeather}
          onLocationError={(message) => setMapError(message)}
        />
        {mapState.selectedLocation && (
          <Marker position={[mapState.selectedLocation.latitude, mapState.selectedLocation.longitude]}>
            <Popup>
              {pointWeather?.loading
                ? 'Loading weather...'
                : pointWeather?.unavailable
                  ? 'Weather unavailable'
                  : (
                    <div className="weather-popup">
                      <strong>{pointWeather.location?.name || mapState.selectedLocation.label}</strong>
                      {pointWeather.temperature_c != null && (
                        <span>{pointWeather.temperature_c}&deg;C</span>
                      )}
                      {pointWeather.condition && <span>{pointWeather.condition}</span>}
                    </div>
                  )}
            </Popup>
          </Marker>
        )}
        <RouteLayer route={mapState.activeRoute} selectedRoute={mapState.selectedRoute} />
        {mapState.activeLayers.includes('traffic') && trafficData.loaded && (
          <>
            {trafficData.flow.map((item, index) => (
              isValidCoordinate(item.latitude, item.longitude) && (
                <CircleMarker
                  key={`flow-${item.latitude}-${item.longitude}-${index}`}
                  center={[item.latitude, item.longitude]}
                  radius={8}
                  pathOptions={{
                    color: item.congestion_level === 'HIGH' || item.congestion_level === 'SEVERE' ? '#ef6a70'
                      : item.congestion_level === 'MODERATE' ? '#f0bd62' : '#48c78e',
                    fillOpacity: 0.7,
                  }}
                >
                  <Popup>
                    <strong>Traffic flow</strong>
                    <span>{item.congestion_level || 'Congestion unavailable'}</span>
                    {item.current_speed_kmh != null && <span>{item.current_speed_kmh} km/h</span>}
                    {item.free_flow_speed_kmh != null && <span>Free flow: {item.free_flow_speed_kmh} km/h</span>}
                  </Popup>
                </CircleMarker>
              )
            ))}
            {trafficData.incidents.map((incident, index) => (
              isValidCoordinate(incident.latitude, incident.longitude) && (
                <CircleMarker
                  key={`incident-${incident.incident_id || index}`}
                  center={[incident.latitude, incident.longitude]}
                  radius={7}
                  pathOptions={{ color: '#ef8c67', fillColor: '#ef8c67', fillOpacity: 0.9 }}
                >
                  <Popup>
                    <strong>{incident.type || 'Traffic incident'}</strong>
                    <span>{incident.description || 'Description unavailable'}</span>
                    {incident.severity && <span>{incident.severity}</span>}
                  </Popup>
                </CircleMarker>
              )
            ))}
          </>
        )}
      </MapContainer>
      {mapState.mapStyle === 'satellite' && (
        <div className="satellite-unavailable">Satellite tiles unavailable: no public provider configured</div>
      )}
      {usingDarkFallback && (
        <div className="map-style-fallback" role="status">
          Dark tile provider unavailable; using darkened OpenStreetMap tiles.
        </div>
      )}
      {mapState.actionErrors?.length > 0 && (
        <div className="map-action-errors" role="alert">
          {mapState.actionErrors.map((error, index) => (
            <span key={`${error}-${index}`}>{error}</span>
          ))}
        </div>
      )}
      {mapState.activeLayers.includes('traffic') && trafficData.loaded && (
        <div className="traffic-map-legend">
          <strong>Traffic</strong>
          {trafficData.unavailable
            ? <span>Unavailable</span>
            : (
              <>
                <span><i className="traffic-low" /> Low / free flow</span>
                <span><i className="traffic-moderate" /> Moderate</span>
                <span><i className="traffic-high" /> High / severe</span>
                <span><i className="traffic-incident" /> Incident</span>
              </>
            )}
        </div>
      )}
      {mapState.activeLayers.some((layer) => ['rainfall', 'temperature', 'wind', 'risk'].includes(layer)) && (
        <div className="weather-map-unavailable" role="status">
          <strong>Forecast layer</strong>
          <span>
            Spatial weather data unavailable. Backend must provide grid, raster, GeoJSON, or route-segment data.
          </span>
        </div>
      )}
      <MapStyleSelector />
      <WeatherLayers />
      {mapError && <div className="map-error" role="alert">{mapError}</div>}
    </div>
  )
}
