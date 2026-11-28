import { LocateFixed, Minus, Plus, X } from 'lucide-react'
import { useMapEvents, useMap as useLeafletMap } from 'react-leaflet'
import { useMap as useMapContext } from '../../context/MapContext'
import { isValidCoordinate } from '../../utils/coordinates'

export default function MapControls({ onWeatherQuery, onLocationError }) {
  const leafletMap = useLeafletMap()
  const { mapState, setMapState } = useMapContext()

  useMapEvents({
    click(event) {
      const { lat, lng } = event.latlng
      if (!isValidCoordinate(lat, lng)) return

      setMapState((state) => ({
        ...state,
        selectedLocation: { latitude: lat, longitude: lng, label: 'Selected location' },
        mapCenter: [lat, lng],
      }))
      onWeatherQuery(lat, lng)
    },
  })

  function useCurrentLocation() {
    if (!navigator.geolocation) {
      onLocationError('Geolocation is not supported by this browser.')
      return
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const latitude = position.coords.latitude
        const longitude = position.coords.longitude
        if (!isValidCoordinate(latitude, longitude)) {
          onLocationError('The browser returned invalid coordinates.')
          return
        }
        setMapState((state) => ({
          ...state,
          selectedLocation: { latitude, longitude, label: 'Current location' },
          mapCenter: [latitude, longitude],
          zoom: 14,
        }))
        leafletMap.flyTo([latitude, longitude], 14)
      },
      (error) => onLocationError(error.message || 'Unable to access your location.'),
      { enableHighAccuracy: true, timeout: 10000 },
    )
  }

  function clearLocation() {
    setMapState((state) => ({ ...state, selectedLocation: null }))
  }

  return (
    <div className="map-toolbar leaf">
      <button type="button" onClick={() => leafletMap.zoomIn()} aria-label="Zoom in"><Plus size={17} /></button>
      <button type="button" onClick={() => leafletMap.zoomOut()} aria-label="Zoom out"><Minus size={17} /></button>
      <button type="button" onClick={useCurrentLocation} aria-label="Use current location"><LocateFixed size={17} /></button>
      {mapState.selectedLocation && (
        <button type="button" onClick={clearLocation} aria-label="Clear selected location"><X size={17} /></button>
      )}
    </div>
  )
}
