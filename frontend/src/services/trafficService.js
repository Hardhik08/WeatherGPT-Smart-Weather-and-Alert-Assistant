import api from './api'

export async function getTrafficFlow(latitude, longitude) {
  const response = await api.get('/traffic/flow', {
    params: { lat: latitude, lon: longitude },
  })
  return response.data
}

export async function getTrafficIncidents(latitude, longitude, radiusKm = 10) {
  const response = await api.get('/traffic/incidents', {
    params: { lat: latitude, lon: longitude, radius_km: radiusKm },
  })
  return response.data
}
