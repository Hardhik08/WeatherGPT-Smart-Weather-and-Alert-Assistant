export default function WeatherForecast({ forecast }) {
  if (!forecast?.length) return null

  return (
    <section className="daily-forecast">
      <h3>7-day forecast</h3>
      <div className="daily-forecast-grid">
        {forecast.map((day) => (
          <article key={day.date}>
            <strong>{day.date ? new Date(`${day.date}T12:00:00`).toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' }) : 'Date unavailable'}</strong>
            <span>{day.condition || 'Condition unavailable'}</span>
            <span>{day.min_temperature_c != null ? `${day.min_temperature_c}°` : 'Min unavailable'} / {day.max_temperature_c != null ? `${day.max_temperature_c}°` : 'Max unavailable'}</span>
            <small>{day.precipitation_probability != null ? `${day.precipitation_probability}% precipitation` : 'Precipitation unavailable'}</small>
          </article>
        ))}
      </div>
    </section>
  )
}
