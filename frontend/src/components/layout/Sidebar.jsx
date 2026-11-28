import {
  CloudSun,
  LayoutDashboard,
  Map,
  Bell,
  Bookmark,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { NavLink } from 'react-router-dom'

const navigation = [
  { path: '/app', id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/app/navigation', id: 'navigation', label: 'Navigation', icon: Map },
  { path: '/app/weather', id: 'weather', label: 'Weather', icon: CloudSun },
  { path: '/app/alerts', id: 'alerts', label: 'Alerts', icon: Bell },
  { path: '/app/saved', id: 'saved', label: 'Saved', icon: Bookmark },
  { path: '/app/settings', id: 'settings', label: 'Settings', icon: Settings },
]

export default function Sidebar() {
  const {
    sidebarExpanded,
    setSidebarExpanded,
  } = useApp()

  return (
    <aside className={`sidebar ${sidebarExpanded ? 'expanded' : 'collapsed'}`}>
      <div className="sidebar-brand">
        <div className="brand-mark" aria-hidden="true">
          <CloudSun size={22} />
        </div>
        {sidebarExpanded && (
          <div>
            <strong>WeatherGPT</strong>
            <span>Travel assistant</span>
          </div>
        )}
      </div>

      <nav className="sidebar-nav" aria-label="Primary navigation">
        {sidebarExpanded && <p className="sidebar-section-label">Primary workspace</p>}
        {navigation.map(({ path, label, icon: Icon }) => {
          return (
            <NavLink
              to={path}
              end={path === '/app'}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
              key={path}
              title={sidebarExpanded ? undefined : label}
              aria-label={label}
            >
              <Icon size={19} strokeWidth={1.8} />
              {sidebarExpanded && <span>{label}</span>}
            </NavLink>
          )
        })}
      </nav>

      <button
        type="button"
        className="sidebar-toggle"
        onClick={() => setSidebarExpanded((expanded) => !expanded)}
        aria-label={sidebarExpanded ? 'Collapse sidebar' : 'Expand sidebar'}
      >
        {sidebarExpanded ? <PanelLeftClose size={19} /> : <PanelLeftOpen size={19} />}
        {sidebarExpanded && <span>Collapse</span>}
      </button>
    </aside>
  )
}

