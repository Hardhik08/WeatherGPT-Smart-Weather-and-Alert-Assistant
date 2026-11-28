import { useState } from 'react'
import { Search, LoaderCircle } from 'lucide-react'
import CurrentWeather from '../components/weather/CurrentWeather'
import WeatherForecast from '../components/weather/WeatherForecast'
import WeatherCharts from '../components/weather/WeatherCharts'
import LocationAutocomplete from '../components/common/LocationAutocomplete'
import {
  getCurrentWeather,
  getWeatherForecast,
  getHourlyWeather,
} from '../services/weatherService'
import { useMap } from '../context/MapContext'
import { geocodeCity } from '../services/geocodingService'

export default function WeatherPage() {
  const { mapState, setMapState } = useMap()
  const [city, setCity] = useState(mapState.selectedLocation?.label || '')
  const [selectedPlace, setSelectedPlace] = useState(null)
  const [current, setCurrent] = useState(null)
  const [forecast, setForecast] = useState([])
  const [hourly, setHourly] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  async function fetchWeatherForLocation(location) {
    const { latitude: lat, longitude: lon } = location
    setIsLoading(true)
    setError('')
    setCurrent(null)
    setForecast([])
    setHourly([])

    const results = await Promise.allSettled([
      getCurrentWeather(lat, lon),
      getWeatherForecast(lat, lon, 7),
      getHourlyWeather(lat, lon, 24),
    ])

    const [currentResult, forecastResult, hourlyResult] = results
    if (currentResult.status === 'fulfilled') setCurrent(currentResult.value.data)
    if (forecastResult.status === 'fulfilled') setForecast(forecastResult.value.data?.forecast || [])
    if (hourlyResult.status === 'fulfilled') setHourly(hourlyResult.value.data?.hourly || [])

    const failures = results.filter((result) => result.status === 'rejected')
    if (failures.length === results.length) {
      setError(failures[0].reason?.message || 'Weather information is unavailable.')
    } else if (failures.length) {
      setError('Some weather data is unavailable; showing only successful responses.')
    }

    setMapState((state) => ({
      ...state,
      selectedLocation: {
        latitude: lat,
        longitude: lon,
        label:
          location.label ||
          location.name ||
          (currentResult.status === 'fulfilled'
            ? currentResult.value.data?.location?.name || 'Selected location'
            : 'Selected location'),
      },
      mapCenter: [lat, lon],
      zoom: 14,
    }))
    setIsLoading(false)
  }

  async function loadWeather(event) {
    event?.preventDefault()
    if (!city.trim()) {
      setError('Enter a location, address, landmark, or city.')
      return
    }

    setIsLoading(true)
    setError('')

    let location
    try {
      const target =
        selectedPlace && (selectedPlace.label === city || selectedPlace.name === city)
          ? selectedPlace
          : city
      const [biasLat, biasLon] = mapState.mapCenter || []
      location = await geocodeCity(target, { lat: biasLat, lon: biasLon })
    } catch (geocodingError) {
      setError(geocodingError.message || 'Unable to find that location.')
      setIsLoading(false)
      return
    }

    await fetchWeatherForLocation(location)
  }

  return (
    <div className="weather-dashboard">
      <form className="weather-search" onSubmit={loadWeather}>
        <LocationAutocomplete
          value={city}
          onChange={(nextValue) => {
            setCity(nextValue)
            if (!nextValue) setSelectedPlace(null)
          }}
          onSelect={(place) => {
            setSelectedPlace(place)
            if (place) {
              fetchWeatherForLocation(place)
            }
          }}
          placeholder="Search exact place, address, or city"
          ariaLabel="Location"
          biasLat={mapState.mapCenter?.[0]}
          biasLon={mapState.mapCenter?.[1]}
          allowCurrentLocation
          disabled={isLoading}
        />
        <button type="submit" disabled={isLoading}>
          {isLoading ? <LoaderCircle className="spin" size={16} /> : <Search size={16} />}
          {isLoading ? 'Loading' : 'Load weather'}
        </button>
      </form>
      <p className="geocoding-note">Type an exact place, street, landmark, or city to pick suggestions like on a map.</p>
      {error && <p className="route-error" role="alert">{error}</p>}
      <CurrentWeather weather={current} />
      <WeatherForecast forecast={forecast} />
      <WeatherCharts hourly={hourly} />
      {!current && !forecast.length && !hourly.length && !isLoading && !error && (
        <div className="simple-page-state">
          <h2>Weather</h2>
          <p>Enter a city to load real current and forecast information from the backend.</p>
        </div>
      )}
    </div>
  )
}
