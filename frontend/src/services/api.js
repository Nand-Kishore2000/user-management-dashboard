import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'
})

api.interceptors.response.use(
  res => res,
  err => {
    // Normalize error
    if (err.response) return Promise.reject(err.response.data)
    return Promise.reject({ message: err.message })
  }
)

export default api
