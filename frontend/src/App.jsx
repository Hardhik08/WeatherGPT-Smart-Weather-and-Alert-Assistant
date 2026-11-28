import { AppProvider } from './context/AppContext'
import { MapProvider } from './context/MapContext'
import { ChatProvider } from './context/ChatContext'
import AppLayout from './components/layout/AppLayout'

export default function App() {
  return (
    <AppProvider>
      <MapProvider>
        <ChatProvider>
          <AppLayout />
        </ChatProvider>
      </MapProvider>
    </AppProvider>
  )
}
