import { Droplets, Eye, Gauge, Thermometer, Wind } from 'lucide-react'

function Metric({ icon: Icon, label, value }) {
  return (
    <article className="weather-metric">
      <Icon size={16} />
      <span>{label}</span>
      <strong>{value ?? 'Unavailable'}</strong>
    </article>
  )
}

export default function CurrentWeather({ weather }) {
  if (!weather) return null

  return (
    <section className="current-weather">
      <div className="current-weather-main">
        <div>
          <span>{weather.location?.name || 'Selected location'}</span>
          <strong>{weather.temperature_c != null ? `${weather.temperature_c}°C` : 'Temperature unavailable'}</strong>
        </div>
        <p>{weather.condition || 'Condition unavailable'}</p>
      </div>
      <div className="weather-metrics">
        <Metric icon={Thermometer} label="Feels like" value={weather.feels_like_c != null ? `${weather.feels_like_c}°C` : null} />
        <Metric icon={Droplets} label="Humidity" value={weather.humidity_percent != null ? `${weather.humidity_percent}%` : null} />
        <Metric icon={Wind} label="Wind" value={weather.wind_speed_kmh != null ? `${weather.wind_speed_kmh} km/h` : null} />
        <Metric icon={Gauge} label="Precipitation" value={weather.precipitation_mm != null ? `${weather.precipitation_mm} mm` : null} />
        <Metric icon={Eye} label="Visibility" value={weather.visibility_km != null ? `${weather.visibility_km} km` : null} />
      </div>
    </section>
  )
}
