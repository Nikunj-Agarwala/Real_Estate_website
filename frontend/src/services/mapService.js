import api from './api'

const MOCK_PARCELS = [
  {
    _id: '1',
    area: 2500,
    price: 5000000,
    availability: 'available',
    coordinates: [[77.1025, 28.5665], [77.1035, 28.5665], [77.1035, 28.5675], [77.1025, 28.5675], [77.1025, 28.5665]],
    owner: { name: 'ABC Developers' }
  },
  {
    _id: '2',
    area: 3200,
    price: 7500000,
    availability: 'available',
    coordinates: [[77.1045, 28.5685], [77.1055, 28.5685], [77.1055, 28.5695], [77.1045, 28.5695], [77.1045, 28.5685]],
    owner: { name: 'XYZ Builders' }
  },
  {
    _id: '3',
    area: 1800,
    price: 3500000,
    availability: 'sold',
    coordinates: [[77.1065, 28.5705], [77.1075, 28.5705], [77.1075, 28.5715], [77.1065, 28.5715], [77.1065, 28.5705]],
    owner: { name: 'PQR Realty' }
  },
  {
    _id: '4',
    area: 4000,
    price: 12000000,
    availability: 'available',
    coordinates: [[77.1085, 28.5725], [77.1095, 28.5725], [77.1095, 28.5735], [77.1085, 28.5735], [77.1085, 28.5725]],
    owner: { name: 'LMN Properties' }
  }
]

const USE_MOCK = true

export const mapService = {
  async getParcels(bounds) {
    if (USE_MOCK) return MOCK_PARCELS
    const response = await api.get('/map/parcels', { params: bounds })
    return response.data
  },

  async getParcelById(id) {
    if (USE_MOCK) return MOCK_PARCELS.find(p => p._id === id)
    const response = await api.get(`/map/parcels/${id}`)
    return response.data
  },

  async getParcelByCoordinates(latitude, longitude) {
    if (USE_MOCK) return MOCK_PARCELS[0]
    const response = await api.get('/map/parcels/nearby', {
      params: { lat: latitude, lng: longitude }
    })
    return response.data
  },

  async selectParcel(parcelId) {
    if (USE_MOCK) return { success: true }
    const response = await api.post(`/map/parcels/${parcelId}/select`)
    return response.data
  },

  async releaseParcel(parcelId) {
    if (USE_MOCK) return { success: true }
    const response = await api.delete(`/map/parcels/${parcelId}/select`)
    return response.data
  },

  async getMapConfig() {
    if (USE_MOCK) return { center: [77.1025, 28.5665], zoom: 12 }
    const response = await api.get('/map/config')
    return response.data
  }
}
