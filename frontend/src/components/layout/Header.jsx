import { Bell, Menu } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { useLocation } from 'react-router-dom'

const titles = {
  dashboard: 'Dashboard',
  navigation: 'Navigation',
  weather: 'Weather',
  alerts: 'Alerts',
  settings: 'Settings',
  saved: 'Saved locations',
}

export default function Header({ title, onOpenChat }) {
  const { backendStatus } = useApp()
  const location = useLocation()
  const titlesByPath = {
    '/app': 'Dashboard',
    '/app/navigation': 'Navigation',
    '/app/weather': 'Weather',
    '/app/alerts': 'Alerts',
    '/app/saved': 'Saved locations',
    '/app/settings': 'Settings',
  }
  const statusLabel =
    backendStatus.state === 'connected'
      ? 'Backend connected'
      : backendStatus.state === 'checking'
        ? 'Checking backend'
        : 'Backend offline'

  return (
    <header className="app-header">
      <div>
        <p className="header-kicker">WeatherGPT workspace</p>
        <h1>{titlesByPath[location.pathname] || titles[title] || 'Dashboard'}</h1>
      </div>
      <div className="header-actions">
        <span className={`connection-badge ${backendStatus.state}`}>
          <span aria-hidden="true" />
          {statusLabel}
        </span>
        <button type="button" className="icon-button" aria-label="Notifications">
          <Bell size={18} />
        </button>
        <button type="button" className="icon-button mobile-chat-button" onClick={onOpenChat} aria-label="Open chat">
          <Menu size={18} />
        </button>
      </div>
    </header>
  )
}
