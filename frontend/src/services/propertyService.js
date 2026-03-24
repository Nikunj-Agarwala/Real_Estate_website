import api from './api'

const MOCK_PROPERTIES = [
  {
    _id: '1',
    title: 'Luxury 3BHK Apartment in Cyber City',
    description: 'Beautiful 3 bedroom apartment with modern amenities, fully furnished, located in the heart of the city.',
    price: 8500000,
    priceType: 'sale',
    type: 'apartment',
    status: 'available',
    location: 'Sector 21',
    city: 'Gurgaon',
    state: 'Haryana',
    area: 1800,
    bedrooms: 3,
    bathrooms: 2,
    furnishing: 'furnished',
    verified: true,
    images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800'],
    owner: { name: 'John Sharma', phone: '+91 9876543210' },
    createdAt: new Date().toISOString()
  },
  {
    _id: '2',
    title: 'Spacious 4BHK Villa with Garden',
    description: 'Stunning独立式别墅 with private garden, swimming pool, and modern interiors.',
    price: 25000000,
    priceType: 'sale',
    type: 'villa',
    status: 'available',
    location: 'Whitefield',
    city: 'Bangalore',
    state: 'Karnataka',
    area: 3500,
    bedrooms: 4,
    bathrooms: 4,
    furnishing: 'furnished',
    verified: true,
    images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800'],
    owner: { name: 'Priya Patel', phone: '+91 9876543211' },
    createdAt: new Date().toISOString()
  },
  {
    _id: '3',
    title: 'Modern 2BHK Flat in IT Park',
    description: 'Great location near IT companies, with gym, club house, and 24/7 security.',
    price: 4500000,
    priceType: 'sale',
    type: 'apartment',
    status: 'available',
    location: 'Hinjewadi',
    city: 'Pune',
    state: 'Maharashtra',
    area: 1100,
    bedrooms: 2,
    bathrooms: 2,
    furnishing: 'semi-furnished',
    verified: true,
    images: ['https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800'],
    owner: { name: 'Rahul Mehta', phone: '+91 9876543212' },
    createdAt: new Date().toISOString()
  },
  {
    _id: '4',
    title: 'Commercial Office Space in Business Park',
    description: 'Prime office space in downtown business district, fully fitted with modern amenities.',
    price: 15000000,
    priceType: 'sale',
    type: 'office',
    status: 'available',
    location: 'Connaught Place',
    city: 'Delhi',
    state: 'Delhi',
    area: 2500,
    bedrooms: 0,
    bathrooms: 2,
    furnishing: 'furnished',
    verified: true,
    images: ['https://images.unsplash.com/photo-1497366216548-37526070297c?w=800'],
    owner: { name: 'Amit Kumar', phone: '+91 9876543213' },
    createdAt: new Date().toISOString()
  },
  {
    _id: '5',
    title: 'Residential Plot in Gated Society',
    description: 'Clear title plot in premium gated community, ready to build.',
    price: 3500000,
    priceType: 'sale',
    type: 'plot',
    status: 'available',
    location: 'ECity',
    city: 'Hyderabad',
    state: 'Telangana',
    area: 2400,
    bedrooms: 0,
    bathrooms: 0,
    furnishing: 'unfurnished',
    verified: false,
    images: ['https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800'],
    owner: { name: 'Suresh Reddy', phone: '+91 9876543214' },
    createdAt: new Date().toISOString()
  },
  {
    _id: '6',
    title: 'Cozy 1BHK Studio Apartment',
    description: 'Perfect for young professionals, close to metro station and shopping mall.',
    price: 25000,
    priceType: 'rent',
    type: 'apartment',
    status: 'available',
    location: 'Andheri East',
    city: 'Mumbai',
    state: 'Maharashtra',
    area: 550,
    bedrooms: 1,
    bathrooms: 1,
    furnishing: 'furnished',
    verified: true,
    images: ['https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800'],
    owner: { name: 'Mumbai Realty', phone: '+91 9876543215' },
    createdAt: new Date().toISOString()
  }
]

const USE_MOCK = true

export const propertyService = {
  async getProperties(filters = {}) {
    if (USE_MOCK) {
      let results = [...MOCK_PROPERTIES]
      if (filters.type) results = results.filter(p => p.type === filters.type)
      if (filters.city) results = results.filter(p => p.city.toLowerCase().includes(filters.city.toLowerCase()))
      if (filters.minPrice) results = results.filter(p => p.price >= parseInt(filters.minPrice))
      if (filters.maxPrice) results = results.filter(p => p.price <= parseInt(filters.maxPrice))
      return results
    }
    const response = await api.get('/properties', { params: filters })
    return response.data
  },

  async getPropertyById(id) {
    if (USE_MOCK) {
      const property = MOCK_PROPERTIES.find(p => p._id === id)
      return { property }
    }
    const response = await api.get(`/properties/${id}`)
    return response.data
  },

  async addProperty(propertyData) {
    if (USE_MOCK) {
      return { property: { ...propertyData, _id: Date.now().toString() } }
    }
    const response = await api.post('/properties', propertyData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
    return response.data
  },

  async updateProperty(id, propertyData) {
    if (USE_MOCK) {
      return { property: { ...propertyData, _id: id } }
    }
    const response = await api.put(`/properties/${id}`, propertyData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
    return response.data
  },

  async deleteProperty(id) {
    if (USE_MOCK) return { success: true }
    const response = await api.delete(`/properties/${id}`)
    return response.data
  },

  async getMyProperties() {
    if (USE_MOCK) return MOCK_PROPERTIES
    const response = await api.get('/properties/my-properties')
    return response.data
  },

  async addToWishlist(propertyId) {
    if (USE_MOCK) return { success: true }
    const response = await api.post(`/properties/${propertyId}/wishlist`)
    return response.data
  },

  async removeFromWishlist(propertyId) {
    if (USE_MOCK) return { success: true }
    const response = await api.delete(`/properties/${propertyId}/wishlist`)
    return response.data
  },

  async getWishlist() {
    if (USE_MOCK) return MOCK_PROPERTIES.slice(0, 3)
    const response = await api.get('/properties/wishlist')
    return response.data
  },

  async searchProperties(query) {
    if (USE_MOCK) {
      return MOCK_PROPERTIES.filter(p => 
        p.title.toLowerCase().includes(query.toLowerCase()) ||
        p.city.toLowerCase().includes(query.toLowerCase())
      )
    }
    const response = await api.get('/properties/search', { params: { q: query } })
    return response.data
  },

  async getFeaturedProperties() {
    if (USE_MOCK) return MOCK_PROPERTIES.slice(0, 4)
    const response = await api.get('/properties/featured')
    return response.data
  },

  async getNearbyProperties(latitude, longitude, radius = 5) {
    if (USE_MOCK) return MOCK_PROPERTIES
    const response = await api.get('/properties/nearby', {
      params: { lat: latitude, lng: longitude, radius }
    })
    return response.data
  }
}
