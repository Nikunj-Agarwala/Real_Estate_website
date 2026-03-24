export const formatPrice = (price) => {
  if (!price) return 'Price on Request'
  
  if (price >= 10000000) {
    return `₹${(price / 10000000).toFixed(2)} Cr`
  } else if (price >= 100000) {
    return `₹${(price / 100000).toFixed(2)} L`
  }
  return `₹${price.toLocaleString('en-IN')}`
}

export const formatArea = (area, unit = 'sq ft') => {
  if (!area) return 'N/A'
  return `${area.toLocaleString('en-IN')} ${unit}`
}

export const formatDate = (dateString) => {
  if (!dateString) return 'N/A'
  const date = new Date(dateString)
  return date.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  })
}

export const getPropertyTypeLabel = (type) => {
  const types = {
    apartment: 'Apartment',
    house: 'House',
    villa: 'Villa',
    plot: 'Plot/Land',
    commercial: 'Commercial',
    office: 'Office',
    shop: 'Shop',
    warehouse: 'Warehouse'
  }
  return types[type] || type
}

export const getStatusColor = (status) => {
  const colors = {
    available: '#22c55e',
    sold: '#ef4444',
    under_agreement: '#f59e0b'
  }
  return colors[status] || '#6b7280'
}

export const truncateText = (text, maxLength = 100) => {
  if (!text || text.length <= maxLength) return text
  return text.substring(0, maxLength) + '...'
}

export const debounce = (func, delay) => {
  let timeoutId
  return (...args) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => func(...args), delay)
  }
}

export const generateSlug = (text) => {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/--+/g, '-')
    .trim()
}

export const getImageUrl = (imagePath) => {
  if (!imagePath) return '/placeholder-property.jpg'
  if (imagePath.startsWith('http')) return imagePath
  return `${import.meta.env.VITE_API_URL || ''}/uploads/${imagePath}`
}

export const getPanoramaUrl = (panoramaPath) => {
  if (!panoramaPath) return null
  if (panoramaPath.startsWith('http')) return panoramaPath
  return `${import.meta.env.VITE_API_URL || ''}/uploads/${panoramaPath}`
}

export const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLon = (lon2 - lon1) * Math.PI / 180
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}
