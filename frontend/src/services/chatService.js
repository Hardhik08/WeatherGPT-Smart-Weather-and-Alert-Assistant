import api from './api'

export async function sendChatMessage({ sessionId, message, context }) {
  const response = await api.post('/chat', {
    session_id: sessionId,
    message,
    context,
  })
  return response.data
}

export async function getChatHistory(sessionId) {
  const response = await api.get(`/chat/history/${encodeURIComponent(sessionId)}`)
  return response.data
}

export async function clearChatHistory(sessionId) {
  const response = await api.delete(`/chat/history/${encodeURIComponent(sessionId)}`)
  return response.data
}
