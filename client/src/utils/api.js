import axios from 'axios'

const api = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL || '/api' })

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// An expired token sends the user back to log in
api.interceptors.response.use(undefined, (error) => {
  if (error.response?.status === 401) {
    localStorage.clear()
    window.location.assign('/login')
  }
  return Promise.reject(error)
})

export const errorText = (error) =>
  error.response?.data?.message || 'Could not reach the server. Is it running?'

export default api