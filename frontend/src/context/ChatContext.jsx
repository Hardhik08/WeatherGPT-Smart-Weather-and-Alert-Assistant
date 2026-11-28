import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const ChatContext = createContext(null)

function createSessionId() {
  if (globalThis.crypto?.randomUUID) {
    return `session_${globalThis.crypto.randomUUID()}`
  }
  return `session_${Date.now()}_${Math.random().toString(36).slice(2)}`
}

export function ChatProvider({ children }) {
  const [sessionId] = useState(createSessionId)
  const [messages, setMessages] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [lastFailedMessage, setLastFailedMessage] = useState(null)

  const addMessage = useCallback((message) => {
    setMessages((current) => [
      ...current,
      {
        message_id: message.message_id || `${message.role}_${Date.now()}_${Math.random().toString(36).slice(2)}`,
        role: message.role,
        content: message.content,
        created_at: message.created_at || new Date().toISOString(),
      },
    ])
  }, [])

  const clearMessages = useCallback(() => {
    setMessages([])
    setError(null)
    setLastFailedMessage(null)
  }, [])

  const value = useMemo(() => ({
    sessionId,
    messages,
    setMessages,
    isLoading,
    setIsLoading,
    error,
    setError,
    lastFailedMessage,
    setLastFailedMessage,
    addMessage,
    clearMessages,
  }), [sessionId, messages, isLoading, error, lastFailedMessage, addMessage, clearMessages])

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>
}

export function useChat() {
  const context = useContext(ChatContext)
  if (!context) {
    throw new Error('useChat must be used within ChatProvider')
  }
  return context
}
