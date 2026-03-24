import { useEffect, useRef, useState } from 'react'
import mapboxgl from 'mapbox-gl'
import { MAPBOX_TOKEN } from '../utils/constants'
import './SatelliteMap.css'

mapboxgl.accessToken = MAPBOX_TOKEN

function SatelliteMap({ 
  center = [78.9629, 20.5937], 
  zoom = 10,
  parcels = [],
  onParcelClick,
  selectedParcel 
}) {
  const mapContainer = useRef(null)
  const map = useRef(null)
  const [mapLoaded, setMapLoaded] = useState(false)

  useEffect(() => {
    if (map.current) return

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/satellite-streets-v12',
      center: center,
      zoom: zoom
    })

    map.current.addControl(new mapboxgl.NavigationControl(), 'top-right')

    map.current.on('load', () => {
      setMapLoaded(true)
    })

    return () => {
      if (map.current) {
        map.current.remove()
        map.current = null
      }
    }
  }, [center, zoom])

  useEffect(() => {
    if (!mapLoaded || !map.current) return

    if (map.current.getSource('parcels')) {
      map.current.removeLayer('parcels-layer')
      map.current.removeSource('parcels')
    }

    if (parcels.length === 0) return

    const geojson = {
      type: 'FeatureCollection',
      features: parcels.map(parcel => ({
        type: 'Feature',
        properties: {
          id: parcel._id,
          area: parcel.area,
          price: parcel.price,
          status: parcel.availability
        },
        geometry: {
          type: 'Polygon',
          coordinates: [parcel.coordinates]
        }
      }))
    }

    map.current.addSource('parcels', {
      type: 'geojson',
      data: geojson
    })

    map.current.addLayer({
      id: 'parcels-layer',
      type: 'fill',
      source: 'parcels',
      paint: {
        'fill-color': [
          'case',
          ['==', ['get', 'status'], 'available'], '#22c55e',
          ['==', ['get', 'status'], 'sold'], '#ef4444',
          '#f59e0b'
        ],
        'fill-opacity': 0.4
      }
    })

    map.current.addLayer({
      id: 'parcels-outline',
      type: 'line',
      source: 'parcels',
      paint: {
        'line-color': [
          'case',
          ['==', ['get', 'status'], 'available'], '#16a34a',
          ['==', ['get', 'status'], 'sold'], '#dc2626',
          '#d97706'
        ],
        'line-width': 2
      }
    })

    map.current.on('click', 'parcels-layer', (e) => {
      if (e.features.length > 0 && onParcelClick) {
        const parcelId = e.features[0].properties.id
        const parcel = parcels.find(p => p._id === parcelId)
        onParcelClick(parcel)
      }
    })

    map.current.on('mouseenter', 'parcels-layer', () => {
      map.current.getCanvas().style.cursor = 'pointer'
    })

    map.current.on('mouseleave', 'parcels-layer', () => {
      map.current.getCanvas().style.cursor = ''
    })

  }, [parcels, mapLoaded, onParcelClick])

  return (
    <div className="satellite-map" ref={mapContainer}></div>
  )
}

export default SatelliteMap
