import { useState } from 'react'
import { Search, LoaderCircle } from 'lucide-react'
import CurrentWeather from '../components/weather/CurrentWeather'
import WeatherForecast from '../components/weather/WeatherForecast'
import WeatherCharts from '../components/weather/WeatherCharts'
import {
  getCurrentWeather,
  getWeatherForecast,
  getHourlyWeather,
} from '../services/weatherService'
import { useMap } from '../context/MapContext'

export default function WeatherPage() {
  const { mapState, setMapState } = useMap()
  const [latitude, setLatitude] = useState(mapState.selectedLocation?.latitude?.toString() || '17.385')
  const [longitude, setLongitude] = useState(mapState.selectedLocation?.longitude?.toString() || '78.4867')
  const [current, setCurrent] = useState(null)
  const [forecast, setForecast] = useState([])
  const [hourly, setHourly] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  async function loadWeather(event) {
    event?.preventDefault()
    const lat = Number(latitude)
    const lon = Number(longitude)
    if (!Number.isFinite(lat) || !Number.isFinite(lon) || lat < -90 || lat > 90 || lon < -180 || lon > 180) {
      setError('Enter valid latitude and longitude values.')
      return
    }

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
      selectedLocation: { latitude: lat, longitude: lon, label: currentResult.status === 'fulfilled'
        ? currentResult.value.data?.location?.name || 'Selected location'
        : 'Selected location' },
      mapCenter: [lat, lon],
    }))
    setIsLoading(false)
  }

  return (
    <div className="weather-dashboard">
      <form className="weather-search" onSubmit={loadWeather}>
        <input value={latitude} onChange={(event) => setLatitude(event.target.value)} type="number" step="any" placeholder="Latitude" aria-label="Latitude" />
        <input value={longitude} onChange={(event) => setLongitude(event.target.value)} type="number" step="any" placeholder="Longitude" aria-label="Longitude" />
        <button type="submit" disabled={isLoading}>
          {isLoading ? <LoaderCircle className="spin" size={16} /> : <Search size={16} />}
          {isLoading ? 'Loading' : 'Load weather'}
        </button>
      </form>
      {error && <p className="route-error" role="alert">{error}</p>}
      <CurrentWeather weather={current} />
      <WeatherForecast forecast={forecast} />
      <WeatherCharts hourly={hourly} />
      {!current && !forecast.length && !hourly.length && !isLoading && !error && (
        <div className="simple-page-state">
          <h2>Weather</h2>
          <p>Enter coordinates to load real current and forecast information from the backend.</p>
        </div>
      )}
    </div>
  )
}
