import { Marker, Polyline, Popup } from 'react-leaflet'
import { leafletFromGeoJsonCoordinate } from '../../utils/coordinates'

export default function RouteLayer({ route, selectedRoute }) {
  const routeToRender = selectedRoute || route
  if (!routeToRender?.geometry?.coordinates) return null

  const positions = routeToRender.geometry.coordinates
    .map(leafletFromGeoJsonCoordinate)
    .filter(Boolean)

  if (positions.length < 2) return null

  return (
    <>
      <Polyline
        positions={positions}
        pathOptions={{ color: '#38bdf8', weight: 5, opacity: 0.92 }}
      />
      <Marker position={positions[0]}>
        <Popup>Route source</Popup>
      </Marker>
      <Marker position={positions[positions.length - 1]}>
        <Popup>Route destination</Popup>
      </Marker>
    </>
  )
}
