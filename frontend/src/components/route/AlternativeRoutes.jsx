export default function AlternativeRoutes({ routes, selectedRoute, onSelect }) {
  if (!routes?.length) return null

  return (
    <section className="alternative-routes" aria-label="Alternative routes">
      <h3>Alternative routes</h3>
      <div className="alternative-route-list">
        {routes.map((route) => (
          <button
            type="button"
            key={route.route_id}
            className={selectedRoute?.route_id === route.route_id ? 'active' : ''}
            onClick={() => onSelect(route)}
          >
            <strong>{route.route_id}</strong>
            <span>{route.distance_km != null ? `${route.distance_km} km` : 'Distance unavailable'}</span>
            <span>{route.duration_minutes != null ? `${route.duration_minutes} min` : 'Duration unavailable'}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
