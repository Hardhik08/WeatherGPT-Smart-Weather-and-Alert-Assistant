import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { checkBackendHealth } from '../services/healthService'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [sidebarExpanded, setSidebarExpanded] = useState(true)
  const [backendStatus, setBackendStatus] = useState({
    state: 'checking',
    data: null,
    error: null,
  })

  useEffect(() => {
    let active = true

    async function checkHealth() {
      try {
        const result = await checkBackendHealth()
        if (active) {
          setBackendStatus({ state: 'connected', data: result.data, error: null })
        }
      } catch (error) {
        if (active) {
          setBackendStatus({ state: 'offline', data: null, error })
        }
      }
    }

    checkHealth()
    return () => {
      active = false
    }
  }, [])

  const value = useMemo(() => ({
    sidebarExpanded,
    setSidebarExpanded,
    backendStatus,
  }), [sidebarExpanded, backendStatus])

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}
