import { useEffect, useRef, useState } from 'react'
import { Bot, Send, Trash2 } from 'lucide-react'
import { useChat } from '../../hooks/useChat'
import ChatMessage from '../chat/ChatMessage'
import SuggestedPrompts from '../chat/SuggestedPrompts'
import TypingIndicator from '../chat/TypingIndicator'

export default function ChatPanel({ onQuerySubmitted }) {
  const [draft, setDraft] = useState('')
  const messagesEndRef = useRef(null)
  const {
    sessionId,
    messages,
    isLoading,
    error,
    sendMessage,
    retryLastMessage,
    clearConversation,
  } = useChat()

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  async function submitMessage(content = draft) {
    if (!content.trim()) return
    setDraft('')
    await sendMessage(content)
    onQuerySubmitted?.()
  }

  function handleKeyDown(event) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      submitMessage()
    }
  }

  return (
    <section className="chat-panel" aria-label="AI assistant">
      <header className="chat-header">
        <div className="assistant-avatar">
          <Bot size={18} />
        </div>
        <div>
          <h2>AI Assistant</h2>
          <p>Weather-aware navigation</p>
        </div>
        <button
          type="button"
          className="chat-clear-button"
          onClick={clearConversation}
          disabled={isLoading}
          aria-label="Clear conversation"
          title="Clear conversation"
        >
          <Trash2 size={15} />
        </button>
        <span className="session-label" title={sessionId}>Session</span>
      </header>

      <div className="chat-content">
        {messages.length === 0 ? (
          <div className="chat-empty">
            <div className="assistant-avatar large">
              <Bot size={22} />
            </div>
            <h3>Welcome to WeatherGPT</h3>
            <p>I can help plan journeys, understand weather conditions, and monitor travel risks.</p>
            <SuggestedPrompts
              onSelect={(prompt) => submitMessage(prompt)}
              disabled={isLoading}
            />
          </div>
        ) : (
          <div className="chat-messages">
            {messages.map((message) => (
              <ChatMessage key={message.message_id} message={message} />
            ))}
          </div>
        )}
        {isLoading && <TypingIndicator />}
        {error && (
          <div className="chat-error">
            <span>{error.message}</span>
            {error.code !== 'NETWORK_ERROR' && (
              <button type="button" onClick={retryLastMessage}>Retry</button>
            )}
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form
        className="chat-form"
        onSubmit={(event) => {
          event.preventDefault()
          submitMessage()
        }}
      >
        <textarea
          rows="2"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isLoading}
          placeholder="Ask about weather or routes..."
          aria-label="Chat message"
        />
        <button type="submit" aria-label="Send message" disabled={isLoading}>
          <Send size={18} />
        </button>
      </form>
    </section>
  )
}
