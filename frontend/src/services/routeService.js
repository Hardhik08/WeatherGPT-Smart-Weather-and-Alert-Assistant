import api from './api'

export async function generateRoute(payload) {
  const response = await api.post('/routes/generate', payload)
  return response.data
}

export async function analyzeRouteWeather(payload) {
  const response = await api.post('/routes/weather-analysis', payload)
  return response.data
}
