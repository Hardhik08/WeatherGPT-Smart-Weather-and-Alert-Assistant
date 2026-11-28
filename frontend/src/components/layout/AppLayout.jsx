import { useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import Header from './Header'
import ChatPanel from './ChatPanel'
import MapView from '../map/MapView'
import Dashboard from '../../pages/Dashboard'
import WeatherPage from '../../pages/WeatherPage'
import AlertsPage from '../../pages/AlertsPage'
import SettingsPage from '../../pages/SettingsPage'
import SavedLocationsPage from '../../pages/SavedLocationsPage'
import NavigationPage from '../../pages/NavigationPage'

const routeTitles = {
  '/': 'dashboard',
  '/navigation': 'navigation',
  '/weather': 'weather',
  '/alerts': 'alerts',
  '/saved': 'saved',
  '/settings': 'settings',
}

export default function AppLayout() {
  const location = useLocation()
  const [mobileChatOpen, setMobileChatOpen] = useState(false)
  const currentPage = routeTitles[location.pathname] || 'dashboard'

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="workspace">
        <Header
          title={currentPage}
          onOpenChat={() => setMobileChatOpen(true)}
        />
        <div className="workspace-body">
          <section className="map-region" aria-label="Map workspace">
            <MapView />
          </section>
          <aside className={`chat-region ${mobileChatOpen ? 'mobile-open' : ''}`}>
            <button
              className="chat-mobile-close"
              type="button"
              onClick={() => setMobileChatOpen(false)}
              aria-label="Close chat"
            >
              Close
            </button>
            <ChatPanel onQuerySubmitted={() => setMobileChatOpen(false)} />
          </aside>
        </div>
        <section className="page-region" aria-label={`${currentPage} panel`}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/navigation" element={<NavigationPage />} />
            <Route path="/weather" element={<WeatherPage />} />
            <Route path="/alerts" element={<AlertsPage />} />
            <Route path="/saved" element={<SavedLocationsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </section>
      </main>
    </div>
  )
}
