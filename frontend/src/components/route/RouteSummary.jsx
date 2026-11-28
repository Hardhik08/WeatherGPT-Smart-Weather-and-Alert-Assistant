import { Clock3, Route, Flag, CalendarClock } from 'lucide-react'

export default function RouteSummary({ route, risk }) {
  if (!route) return null

  return (
    <section className="route-summary" aria-label="Route summary">
      <div className="route-summary-title">
        <div>
          <span>Selected route</span>
          <strong>{route.route_id}</strong>
        </div>
        {risk?.level && <span className={`risk-badge ${risk.level.toLowerCase()}`}>{risk.level}</span>}
      </div>
      <div className="route-metrics">
        <article><Route size={15} /><span>Distance</span><strong>{route.distance_km != null ? `${route.distance_km} km` : 'Unavailable'}</strong></article>
        <article><Clock3 size={15} /><span>Duration</span><strong>{route.duration_minutes != null ? `${route.duration_minutes} min` : 'Unavailable'}</strong></article>
        <article><CalendarClock size={15} /><span>Arrival</span><strong>{route.estimated_arrival ? new Date(route.estimated_arrival).toLocaleString() : 'Unavailable'}</strong></article>
        <article><Flag size={15} /><span>Route risk</span><strong>{risk?.summary || 'Not analyzed'}</strong></article>
      </div>
    </section>
  )
}
