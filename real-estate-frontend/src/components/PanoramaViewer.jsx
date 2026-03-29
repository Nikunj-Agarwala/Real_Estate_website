import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { FaCompress, FaExpand } from 'react-icons/fa'
import { getPanoramaUrl } from '../utils/helpers'
import './PanoramaViewer.css'

function PanoramaViewer({ panoramaUrl, hotspots = [] }) {
  const containerRef = useRef(null)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!containerRef.current || !panoramaUrl) return

    setIsLoading(true)

    const container = containerRef.current
    const width = container.clientWidth
    const height = container.clientHeight

    const scene = new THREE.Scene()

    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000)
    camera.position.set(0, 0, 0.1)

    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setSize(width, height)
    container.appendChild(renderer.domElement)

    const textureLoader = new THREE.TextureLoader()
    textureLoader.load(
      getPanoramaUrl(panoramaUrl),
      (texture) => {
        texture.colorSpace = THREE.SRGBColorSpace
        const geometry = new THREE.SphereGeometry(500, 60, 40)
        geometry.scale(-1, 1, 1)

        const material = new THREE.MeshBasicMaterial({ map: texture })
        const sphere = new THREE.Mesh(geometry, material)
        scene.add(sphere)
        setIsLoading(false)
      },
      undefined,
      (error) => {
        console.error('Error loading panorama:', error)
        setIsLoading(false)
      }
    )

    let isMouseDown = false
    let mouseX = 0
    let mouseY = 0
    let lon = 0
    let lat = 0
    let phi = 0
    let theta = 0

    const onMouseDown = (e) => {
      isMouseDown = true
      mouseX = e.clientX
      mouseY = e.clientY
    }

    const onMouseMove = (e) => {
      if (!isMouseDown) return
      lon -= (e.clientX - mouseX) * 0.1
      lat += (e.clientY - mouseY) * 0.1
      lat = Math.max(-85, Math.min(85, lat))
      mouseX = e.clientX
      mouseY = e.clientY
    }

    const onMouseUp = () => {
      isMouseDown = false
    }

    const onWheel = (e) => {
      camera.fov += e.deltaY * 0.05
      camera.fov = Math.max(30, Math.min(90, camera.fov))
      camera.updateProjectionMatrix()
    }

    container.addEventListener('mousedown', onMouseDown)
    container.addEventListener('mousemove', onMouseMove)
    container.addEventListener('mouseup', onMouseUp)
    container.addEventListener('mouseleave', onMouseUp)
    container.addEventListener('wheel', onWheel)

    const animate = () => {
      requestAnimationFrame(animate)

      phi = THREE.MathUtils.degToRad(90 - lat)
      theta = THREE.MathUtils.degToRad(lon)

      camera.lookAt(
        500 * Math.sin(phi) * Math.cos(theta),
        500 * Math.cos(phi),
        500 * Math.sin(phi) * Math.sin(theta)
      )

      renderer.render(scene, camera)
    }

    animate()

    const handleResize = () => {
      const w = container.clientWidth
      const h = container.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      container.removeEventListener('mousedown', onMouseDown)
      container.removeEventListener('mousemove', onMouseMove)
      container.removeEventListener('mouseup', onMouseUp)
      container.removeEventListener('mouseleave', onMouseUp)
      container.removeEventListener('wheel', onWheel)
      renderer.dispose()
      container.innerHTML = ''
    }
  }, [panoramaUrl])

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }

  if (!panoramaUrl) {
    return (
      <div className="panorama-viewer">
        <div className="panorama-placeholder">
          <span>360° view not available</span>
        </div>
      </div>
    )
  }

  return (
    <div className="panorama-viewer" ref={containerRef}>
      {isLoading && (
        <div className="panorama-loading">
          <div className="spinner"></div>
          <span>Loading 360° view...</span>
        </div>
      )}
      <button className="fullscreen-btn" onClick={toggleFullscreen}>
        {isFullscreen ? <FaCompress /> : <FaExpand />}
      </button>
      <div className="panorama-hint">
        Click and drag to look around
      </div>
    </div>
  )
}

export default PanoramaViewer
