import api from './api'

export async function getLocations() {
  const response = await api.get('/locations')
  return response.data
}

export async function saveLocation(payload) {
  const response = await api.post('/locations', payload)
  return response.data
}

export async function deleteLocation(locationId) {
  const response = await api.delete(`/locations/${encodeURIComponent(locationId)}`)
  return response.data
}
