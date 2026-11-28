 import { Bot, User } from 'lucide-react'

function formatTimestamp(value) {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export default function ChatMessage({ message }) {
  const assistant = message.role === 'assistant'

  return (
    <article className={`chat-message ${assistant ? 'assistant' : 'user'}`}>
      <div className="chat-message-avatar" aria-hidden="true">
        {assistant ? <Bot size={16} /> : <User size={16} />}
      </div>
      <div className="chat-message-body">
        <p>{message.content}</p>
        {message.created_at && (
          <time dateTime={message.created_at}>{formatTimestamp(message.created_at)}</time>
        )}
      </div>
    </article>
  )
}
