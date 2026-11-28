import { Layers3 } from 'lucide-react'
import { useMap } from '../../context/MapContext'

const styles = [
  { id: 'standard', label: 'Standard' },
  { id: 'terrain', label: 'Terrain' },
  { id: 'dark', label: 'Dark' },
  { id: 'satellite', label: 'Satellite' },
]

export default function MapStyleSelector() {
  const { mapState, setMapState } = useMap()

  function selectStyle(style) {
    setMapState((state) => ({ ...state, mapStyle: style }))
  }

  return (
    <div className="map-style-selector">
      <div className="map-control-title">
        <Layers3 size={15} />
        <span>Map style</span>
      </div>
      <div className="map-style-options">
        {styles.map((style) => (
          <button
            type="button"
            key={style.id}
            className={mapState.mapStyle === style.id ? 'active' : ''}
            onClick={() => selectStyle(style.id)}
            title={
              style.id === 'satellite'
                ? 'Public satellite tiles not configured'
                : style.id === 'dark'
                  ? 'Dark map tiles with a darkened map fallback'
                  : style.label
            }
          >
            {style.label}
            {style.id === 'satellite' && <span className="style-unavailable">Unavailable</span>}
          </button>
        ))}
      </div>
    </div>
  )
}
