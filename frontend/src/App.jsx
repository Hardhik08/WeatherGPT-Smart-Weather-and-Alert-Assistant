import { AppProvider } from './context/AppContext'
import { MapProvider } from './context/MapContext'
import { ChatProvider } from './context/ChatContext'
import { AuthProvider } from './context/AuthContext'
import AppRouter from './components/routing/AppRouter'

export default function App() {
  return (
    <AppProvider>
      <MapProvider>
        <ChatProvider>
          <AuthProvider>
            <AppRouter />
          </AuthProvider>
        </ChatProvider>
      </MapProvider>
    </AppProvider>
  )
}
