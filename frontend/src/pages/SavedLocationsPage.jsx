import { useEffect, useState } from 'react'
import { Bookmark, MapPin, Plus, Trash2, LoaderCircle } from 'lucide-react'
import { deleteLocation, getLocations, saveLocation } from '../services/locationService'
import { useMap } from '../context/MapContext'
import { geocodeCity } from '../services/geocodingService'

export default function SavedLocationsPage() {
  const { setMapState } = useMap()
  const [locations, setLocations] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ name: '', city: '' })

  async function loadLocations() {
    setIsLoading(true)
    setError('')
    try {
      const result = await getLocations()
      setLocations(result.data?.locations || [])
    } catch (requestError) {
      setError(requestError.message || 'Unable to load saved locations.')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadLocations()
  }, [])

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  async function addLocation(event) {
    event.preventDefault()
    if (!form.name.trim() || !form.city.trim()) {
      setError('Enter a saved location name and city.')
      return
    }

    setIsLoading(true)
    setError('')
    try {
      const location = await geocodeCity(form.city)
      await saveLocation({
        name: form.name.trim(),
        latitude: location.latitude,
        longitude: location.longitude,
      })
      setForm({ name: '', city: '' })
      await loadLocations()
    } catch (requestError) {
      setError(requestError.message || 'Unable to save location.')
      setIsLoading(false)
    }
  }

  async function removeLocation(locationId) {
    setIsLoading(true)
    setError('')
    try {
      await deleteLocation(locationId)
      setLocations((current) => current.filter((location) => location.location_id !== locationId))
    } catch (requestError) {
      setError(requestError.message || 'Unable to delete location.')
    } finally {
      setIsLoading(false)
    }
  }

  function selectLocation(location) {
    setMapState((state) => ({
      ...state,
      selectedLocation: {
        latitude: location.latitude,
        longitude: location.longitude,
        label: location.name,
      },
      mapCenter: [location.latitude, location.longitude],
      zoom: 12,
    }))
  }

  return (
    <div className="saved-locations-layout">
      <section className="saved-location-form">
        <div className="section-heading">
          <Bookmark size={18} />
          <div><span>Persistence</span><strong>Saved locations</strong></div>
        </div>
        <form onSubmit={addLocation}>
          <input name="name" value={form.name} onChange={updateField} placeholder="Saved location name" aria-label="Saved location name" />
          <input name="city" value={form.city} onChange={updateField} placeholder="City" aria-label="City" autoComplete="address-level2" />
          <button type="submit" disabled={isLoading}>
            {isLoading ? <LoaderCircle className="spin" size={16} /> : <Plus size={16} />}
            Save location
          </button>
        </form>
        <p className="geocoding-note">Enter a city; its coordinates are resolved automatically.</p>
      </section>

      <section className="saved-location-list">
        {error && <p className="route-error" role="alert">{error}</p>}
        {locations.length === 0 && !isLoading && !error && (
          <p className="simple-empty">No saved locations.</p>
        )}
        {locations.map((location) => (
          <article key={location.location_id}>
            <button type="button" className="location-select" onClick={() => selectLocation(location)}>
              <MapPin size={16} />
              <div>
                <strong>{location.name}</strong>
                <span>Select to view on map</span>
              </div>
            </button>
            <button
              type="button"
              className="location-delete"
              onClick={() => removeLocation(location.location_id)}
              aria-label={`Delete ${location.name}`}
            >
              <Trash2 size={15} />
            </button>
          </article>
        ))}
      </section>
    </div>
  )
}
