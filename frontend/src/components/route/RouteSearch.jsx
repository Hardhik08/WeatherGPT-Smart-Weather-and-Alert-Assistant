import { useState } from 'react'
import { Navigation, LoaderCircle } from 'lucide-react'
import { useMap } from '../../context/MapContext'
import { geocodeCity } from '../../services/geocodingService'
import LocationAutocomplete from '../common/LocationAutocomplete'

const initialForm = {
  sourceName: '',
  destinationName: '',
  departureDate: '',
  departureTime: '',
  alternatives: true,
}

function localDepartureTimestamp(date, time) {
  if (!date || !time) return null
  const departure = new Date(`${date}T${time}:00`)
  if (Number.isNaN(departure.getTime())) return null
  return departure.toISOString()
}

export default function RouteSearch({ onSearch, isLoading }) {
  const { mapState } = useMap()
  const [form, setForm] = useState(initialForm)
  const [selectedSource, setSelectedSource] = useState(null)
  const [selectedDestination, setSelectedDestination] = useState(null)
  const [error, setError] = useState('')
  const [isResolving, setIsResolving] = useState(false)

  function updateField(event) {
    const { name, value, type, checked } = event.target
    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  async function submit(event) {
    event.preventDefault()
    setError('')

    const departureTime = localDepartureTimestamp(form.departureDate, form.departureTime)
    if (!departureTime) {
      setError('Choose a valid departure date and time.')
      return
    }

    if (!form.sourceName.trim() || !form.destinationName.trim()) {
      setError('Enter a source and destination location.')
      return
    }

    setIsResolving(true)
    try {
      const [biasLat, biasLon] = mapState.mapCenter || []
      const srcInput =
        selectedSource && (selectedSource.label === form.sourceName || selectedSource.name === form.sourceName)
          ? selectedSource
          : form.sourceName
      const dstInput =
        selectedDestination && (selectedDestination.label === form.destinationName || selectedDestination.name === form.destinationName)
          ? selectedDestination
          : form.destinationName

      const [source, destination] = await Promise.all([
        geocodeCity(srcInput, { lat: biasLat, lon: biasLon }),
        geocodeCity(dstInput, { lat: biasLat, lon: biasLon }),
      ])
      onSearch({
        source,
        destination,
        departure_time: departureTime,
        alternatives: form.alternatives,
      })
    } catch (geocodingError) {
      setError(geocodingError.message || 'Unable to find one of those locations.')
    } finally {
      setIsResolving(false)
    }
  }

  const busy = isLoading || isResolving

  return (
    <form className="route-search" onSubmit={submit}>
      <div className="route-search-heading">
        <Navigation size={18} />
        <div>
          <span>Route planner</span>
          <strong>Plan a journey</strong>
        </div>
      </div>

      <div className="route-fields">
        <fieldset>
          <legend>Source</legend>
          <LocationAutocomplete
            name="sourceName"
            value={form.sourceName}
            onChange={(value) => {
              setForm((current) => ({ ...current, sourceName: value }))
              if (!value) setSelectedSource(null)
            }}
            onSelect={setSelectedSource}
            placeholder="Start address, landmark, or city"
            ariaLabel="Source location"
            biasLat={mapState.mapCenter?.[0]}
            biasLon={mapState.mapCenter?.[1]}
            allowCurrentLocation
            disabled={busy}
          />
        </fieldset>
        <fieldset>
          <legend>Destination</legend>
          <LocationAutocomplete
            name="destinationName"
            value={form.destinationName}
            onChange={(value) => {
              setForm((current) => ({ ...current, destinationName: value }))
              if (!value) setSelectedDestination(null)
            }}
            onSelect={setSelectedDestination}
            placeholder="Destination address, landmark, or city"
            ariaLabel="Destination location"
            biasLat={mapState.mapCenter?.[0]}
            biasLon={mapState.mapCenter?.[1]}
            disabled={busy}
          />
        </fieldset>
        <fieldset className="departure-fields">
          <legend>Departure</legend>
          <input name="departureDate" value={form.departureDate} onChange={updateField} type="date" />
          <input name="departureTime" value={form.departureTime} onChange={updateField} type="time" />
        </fieldset>
      </div>

      <p className="geocoding-note">Pick exact suggestions from the dropdown or enter any place/address; exact coordinates are routed automatically.</p>
      <label className="route-alternatives">
        <input name="alternatives" type="checkbox" checked={form.alternatives} onChange={updateField} />
        Include alternative routes
      </label>

      {error && <p className="route-error" role="alert">{error}</p>}
      <button className="route-submit" type="submit" disabled={busy}>
        {busy ? <LoaderCircle className="spin" size={16} /> : <Navigation size={16} />}
        {isResolving ? 'Finding cities...' : isLoading ? 'Generating route...' : 'Generate route'}
      </button>
    </form>
  )
}
