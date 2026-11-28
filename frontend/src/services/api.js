import axios from 'axios'
import { environment } from '../config/environment'

const api = axios.create({
  baseURL: environment.apiBaseUrl,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: environment.apiTimeoutMs,
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.data?.error) {
      return Promise.reject({
        status: error.response.status,
        ...error.response.data.error,
      })
    }

    if (error.code === 'ECONNABORTED') {
      return Promise.reject({
        code: 'REQUEST_TIMEOUT',
        message: 'The backend did not respond in time.',
      })
    }

    return Promise.reject({
      code: 'NETWORK_ERROR',
      message: 'Unable to connect to the WeatherGPT backend.',
    })
  },
)

export default api
