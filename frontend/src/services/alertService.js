import api from './api'

export async function createAlert(payload) {
  const response = await api.post('/alerts/create', payload)
  return response.data
}

export async function getAlerts() {
  const response = await api.get('/alerts')
  return response.data
}

export async function updateAlert(alertId, payload) {
  const response = await api.patch(`/alerts/${encodeURIComponent(alertId)}`, payload)
  return response.data
}

export async function deleteAlert(alertId) {
  const response = await api.delete(`/alerts/${encodeURIComponent(alertId)}`)
  return response.data
}

export async function getAlertHistory() {
  const response = await api.get('/alerts/history')
  return response.data
}
