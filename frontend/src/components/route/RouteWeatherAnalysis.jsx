export default function RouteWeatherAnalysis({ analysis, isLoading, error }) {
  if (isLoading) return <p className="route-status">Analyzing route weather...</p>
  if (error) return <p className="route-error" role="alert">{error}</p>
  if (!analysis) return null

  return (
    <section className="route-weather-analysis">
      <h3>Route weather analysis</h3>
      {analysis.overall_risk?.summary && (
        <p>{analysis.overall_risk.summary}</p>
      )}
      {analysis.segments?.length > 0 && (
        <div className="route-segments">
          {analysis.segments.map((segment, index) => (
            <article key={`${segment.latitude}-${segment.longitude}-${index}`}>
              <strong>{segment.risk_level || 'UNKNOWN'}</strong>
              <span>{segment.temperature_c != null ? `${segment.temperature_c}°C` : 'Temperature unavailable'}</span>
              <span>{segment.precipitation_probability != null ? `${segment.precipitation_probability}% rain probability` : 'Precipitation unavailable'}</span>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
