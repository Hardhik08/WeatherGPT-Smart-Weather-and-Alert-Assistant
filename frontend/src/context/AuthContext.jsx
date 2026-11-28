import { createContext, useContext, useMemo } from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const value = useMemo(() => ({
    isAuthenticated: false,
    isAuthConfigured: false,
  }), [])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
