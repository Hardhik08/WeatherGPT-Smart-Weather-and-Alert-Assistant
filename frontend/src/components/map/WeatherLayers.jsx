import { CloudRain, Thermometer, Wind, TriangleAlert, CarFront } from 'lucide-react'
import { useMap } from '../../context/MapContext'

const layers = [
  { id: 'rainfall', label: 'Rainfall', icon: CloudRain },
  { id: 'temperature', label: 'Temperature', icon: Thermometer },
  { id: 'wind', label: 'Wind', icon: Wind },
  { id: 'risk', label: 'Risk', icon: TriangleAlert },
  { id: 'traffic', label: 'Traffic', icon: CarFront },
]

export default function WeatherLayers() {
  const { mapState, setMapState } = useMap()

  function toggleLayer(layer) {
    setMapState((state) => ({
      ...state,
      activeLayers: state.activeLayers.includes(layer)
        ? state.activeLayers.filter((item) => item !== layer)
        : [...state.activeLayers, layer],
    }))
  }

  return (
    <div className="weather-layer-control">
      {layers.map(({ id, label, icon: Icon }) => (
        <button
          type="button"
          key={id}
          className={mapState.activeLayers.includes(id) ? 'active' : ''}
          onClick={() => toggleLayer(id)}
          title={`${label} layer - spatial data unavailable until the backend provides it`}
        >
          <Icon size={15} />
          <span>{label}</span>
        </button>
      ))}
    </div>
  )
}
