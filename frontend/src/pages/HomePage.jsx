import { ArrowRight, CloudSun, MapPinned, ShieldCheck, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const services = [
  { title: 'AI trip planning', description: 'Ask about journeys and get weather-aware route guidance.', icon: Sparkles, to: '/app/navigation' },
  { title: 'Weather forecasts', description: 'Review current conditions, hourly trends, and daily forecasts.', icon: CloudSun, to: '/app/weather' },
  { title: 'Interactive map', description: 'Explore routes, locations, and available map layers.', icon: MapPinned, to: '/app' },
]

export default function HomePage() {
  const { isAuthenticated, isAuthConfigured } = useAuth()

  return (
    <main className="public-home">
      <header className="public-header">
        <Link to="/" className="public-brand">
          <span className="brand-mark"><CloudSun size={21} /></span>
          <span>WeatherGPT</span>
        </Link>
        <nav aria-label="Account navigation">
          {isAuthenticated ? (
            <Link className="auth-button primary" to="/app">Open dashboard <ArrowRight size={16} /></Link>
          ) : (
            <>
              <Link className="auth-button quiet" to="/login">Log in</Link>
              <Link className="auth-button primary" to="/register">Create account</Link>
            </>
          )}
        </nav>
      </header>

      <section className="home-hero">
        <div className="hero-copy">
          <span className="eyebrow">Weather-aware journeys</span>
          <h1>Plan your next trip with the weather in mind.</h1>
          <p>Talk naturally about your plans, explore routes on the map, and understand conditions along the way.</p>
          <div className="hero-actions">
            {isAuthenticated ? (
              <Link className="auth-button primary" to="/app">Open your services <ArrowRight size={16} /></Link>
            ) : (
              <>
                <Link className="auth-button primary" to="/register">Get started <ArrowRight size={16} /></Link>
                <Link className="auth-button secondary" to="/login">Log in</Link>
              </>
            )}
          </div>
          {!isAuthConfigured && !isAuthenticated && (
            <p className="auth-notice" role="status">
              Account access is not connected yet. You can explore this home page; sign-in services need backend authentication.
            </p>
          )}
        </div>
        <div className="hero-map-card" aria-hidden="true">
          <div className="hero-map-lines" />
          <div className="hero-route-line" />
          <span className="hero-pin start" />
          <span className="hero-pin end" />
          <div className="hero-weather-card">
            <CloudSun size={18} />
            <span>Weather-aware route</span>
            <strong>Plan with confidence</strong>
          </div>
        </div>
      </section>

      <section className="home-services">
        <div className="section-heading">
          <ShieldCheck size={18} />
          <div>
            <span>{isAuthenticated ? 'Your workspace' : 'Explore WeatherGPT'}</span>
            <strong>{isAuthenticated ? 'Home and services' : 'A smarter way to plan'}</strong>
          </div>
        </div>
        <div className="home-service-grid">
          {services.map(({ title, description, icon: Icon, to }) => (
            <article key={title}>
              <Icon size={20} />
              <h2>{title}</h2>
              <p>{description}</p>
              {isAuthenticated && <Link to={to}>Open service <ArrowRight size={14} /></Link>}
            </article>
          ))}
          {isAuthenticated && (
            <>
              <article><h2>Alerts</h2><p>Manage weather thresholds and alert history.</p><Link to="/app/alerts">Open service <ArrowRight size={14} /></Link></article>
              <article><h2>Saved locations</h2><p>Keep places you want to check again.</p><Link to="/app/saved">Open service <ArrowRight size={14} /></Link></article>
              <article><h2>Settings</h2><p>Review connection and configuration details.</p><Link to="/app/settings">Open service <ArrowRight size={14} /></Link></article>
            </>
          )}
        </div>
      </section>
    </main>
  )
}
