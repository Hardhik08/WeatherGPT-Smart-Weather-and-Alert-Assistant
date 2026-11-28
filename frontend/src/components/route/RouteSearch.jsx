import { useState } from 'react'
import { Navigation, LoaderCircle } from 'lucide-react'

const initialForm = {
  sourceName: '',
  sourceLatitude: '',
  sourceLongitude: '',
  destinationName: '',
  destinationLatitude: '',
  destinationLongitude: '',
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
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')

  function updateField(event) {
    const { name, value, type, checked } = event.target
    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  function submit(event) {
    event.preventDefault()
    setError('')

    const departureTime = localDepartureTimestamp(form.departureDate, form.departureTime)
    if (!departureTime) {
      setError('Choose a valid departure date and time.')
      return
    }

    const payload = {
      source: {
        name: form.sourceName.trim(),
        latitude: Number(form.sourceLatitude),
        longitude: Number(form.sourceLongitude),
      },
      destination: {
        name: form.destinationName.trim(),
        latitude: Number(form.destinationLatitude),
        longitude: Number(form.destinationLongitude),
      },
      departure_time: departureTime,
      alternatives: form.alternatives,
    }

    if (
      !payload.source.name ||
      !payload.destination.name ||
      !Number.isFinite(payload.source.latitude) ||
      !Number.isFinite(payload.source.longitude) ||
      !Number.isFinite(payload.destination.latitude) ||
      !Number.isFinite(payload.destination.longitude)
    ) {
      setError('Enter names and valid numeric coordinates for both locations.')
      return
    }

    if (
      payload.source.latitude < -90 ||
      payload.source.latitude > 90 ||
      payload.destination.latitude < -90 ||
      payload.destination.latitude > 90 ||
      payload.source.longitude < -180 ||
      payload.source.longitude > 180 ||
      payload.destination.longitude < -180 ||
      payload.destination.longitude > 180
    ) {
      setError('Latitude must be between -90 and 90; longitude must be between -180 and 180.')
      return
    }

    onSearch(payload)
  }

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
          <input name="sourceName" value={form.sourceName} onChange={updateField} placeholder="City or location name" />
          <div className="coordinate-fields">
            <input name="sourceLatitude" value={form.sourceLatitude} onChange={updateField} type="number" step="any" placeholder="Latitude" />
            <input name="sourceLongitude" value={form.sourceLongitude} onChange={updateField} type="number" step="any" placeholder="Longitude" />
          </div>
        </fieldset>
        <fieldset>
          <legend>Destination</legend>
          <input name="destinationName" value={form.destinationName} onChange={updateField} placeholder="City or location name" />
          <div className="coordinate-fields">
            <input name="destinationLatitude" value={form.destinationLatitude} onChange={updateField} type="number" step="any" placeholder="Latitude" />
            <input name="destinationLongitude" value={form.destinationLongitude} onChange={updateField} type="number" step="any" placeholder="Longitude" />
          </div>
        </fieldset>
        <fieldset className="departure-fields">
          <legend>Departure</legend>
          <input name="departureDate" value={form.departureDate} onChange={updateField} type="date" />
          <input name="departureTime" value={form.departureTime} onChange={updateField} type="time" />
        </fieldset>
      </div>

      <label className="route-alternatives">
        <input name="alternatives" type="checkbox" checked={form.alternatives} onChange={updateField} />
        Include alternative routes
      </label>

      {error && <p className="route-error" role="alert">{error}</p>}
      <button className="route-submit" type="submit" disabled={isLoading}>
        {isLoading ? <LoaderCircle className="spin" size={16} /> : <Navigation size={16} />}
        {isLoading ? 'Generating route...' : 'Generate route'}
      </button>
    </form>
  )
}
