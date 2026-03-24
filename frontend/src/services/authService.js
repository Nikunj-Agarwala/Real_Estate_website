import api from './api'

const USE_MOCK = true

export const authService = {
  async login(email, password) {
    if (USE_MOCK) {
      if (email && password) {
        return {
          token: 'mock-jwt-token',
          user: { _id: '1', name: 'Demo User', email, role: 'user' }
        }
      }
      throw new Error('Invalid credentials')
    }
    const response = await api.post('/auth/login', { email, password })
    return response.data
  },

  async register(userData) {
    if (USE_MOCK) {
      return {
        token: 'mock-jwt-token',
        user: { _id: Date.now().toString(), ...userData, role: 'user' }
      }
    }
    const response = await api.post('/auth/register', userData)
    return response.data
  },

  async getCurrentUser() {
    if (USE_MOCK) {
      const token = localStorage.getItem('token')
      if (token) {
        return { user: { _id: '1', name: 'Demo User', email: 'demo@example.com', role: 'user' } }
      }
      throw new Error('Not authenticated')
    }
    const response = await api.get('/auth/me')
    return response.data
  },

  async updateProfile(userData) {
    if (USE_MOCK) return { user: userData }
    const response = await api.put('/auth/profile', userData)
    return response.data
  },

  async changePassword(currentPassword, newPassword) {
    if (USE_MOCK) return { success: true }
    const response = await api.put('/auth/password', { currentPassword, newPassword })
    return response.data
  }
}
