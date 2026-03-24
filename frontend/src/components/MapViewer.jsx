import { useEffect, useRef, useState } from 'react'
import mapboxgl from 'mapbox-gl'
import { MAPBOX_TOKEN } from '../utils/constants'
import './MapViewer.css'

mapboxgl.accessToken = MAPBOX_TOKEN

function MapViewer({ 
  center = [78.9629, 20.5937], 
  zoom = 4, 
  markers = [],
  onMarkerClick,
  onMapClick,
  interactive = true 
}) {
  const mapContainer = useRef(null)
  const map = useRef(null)
  const [mapLoaded, setMapLoaded] = useState(false)

  useEffect(() => {
    if (map.current) return

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/streets-v12',
      center: center,
      zoom: zoom,
      interactive: interactive
    })

    map.current.on('load', () => {
      setMapLoaded(true)
    })

    if (!interactive) {
      map.current.scrollZoom.disable()
      map.current.dragPan.disable()
    }

    return () => {
      if (map.current) {
        map.current.remove()
        map.current = null
      }
    }
  }, [center, zoom, interactive])

  useEffect(() => {
    if (!mapLoaded || !map.current) return

    markers.forEach(marker => {
      const el = document.createElement('div')
      el.className = 'map-marker'
      el.innerHTML = `<span>${marker.price || ''}</span>`
      
      const popup = new mapboxgl.Popup({ offset: 25 })
        .setHTML(`
          <div class="marker-popup">
            <h4>${marker.title}</h4>
            <p>${marker.location}</p>
          </div>
        `)

      const mapMarker = new mapboxgl.Marker(el)
        .setLngLat(marker.coordinates)
        .setPopup(popup)
        .addTo(map.current)

      el.addEventListener('click', () => {
        if (onMarkerClick) onMarkerClick(marker)
      })
    })
  }, [markers, mapLoaded, onMarkerClick])

  return (
    <div className="map-viewer" ref={mapContainer}></div>
  )
}

export default MapViewer
