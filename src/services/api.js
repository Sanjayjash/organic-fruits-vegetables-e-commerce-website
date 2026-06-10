const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

class ApiClient {
  constructor() {
    this.baseUrl = API_BASE
  }

  getHeaders() {
    const headers = { 'Content-Type': 'application/json' }
    const token = localStorage.getItem('greenbasket-token')
    if (token) headers.Authorization = `Bearer ${token}`
    return headers
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseUrl}${endpoint}`
    const response = await fetch(url, {
      headers: this.getHeaders(),
      ...options,
    })
    const data = await response.json()
    if (!response.ok) {
      throw new Error(data.message || 'Request failed')
    }
    return data
  }

  get(endpoint)             { return this.request(endpoint) }
  post(endpoint, body)      { return this.request(endpoint, { method: 'POST', body: JSON.stringify(body) }) }
  put(endpoint, body)       { return this.request(endpoint, { method: 'PUT', body: JSON.stringify(body) }) }
  delete(endpoint)          { return this.request(endpoint, { method: 'DELETE' }) }
}

const api = new ApiClient()
export default api
