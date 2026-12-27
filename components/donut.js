import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls'
import { createDonut } from '../lib/donut-model'
import { DonutContainer } from './donut-loader'

const VIEW = 3.35

const Donut = () => {
  const ref = useRef()

  useEffect(() => {
    const container = ref.current
    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    } catch {
      return // No WebGL: show the page without the donut instead of crashing
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.outputEncoding = THREE.sRGBEncoding
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const donut = createDonut()
    const tilt = new THREE.Group()
    tilt.rotation.set(-0.7, 0.3, 0)
    tilt.add(donut)
    const sun = new THREE.DirectionalLight(0xffffff, 2)
    sun.position.set(-5, 9, 9)
    scene.add(tilt, sun, new THREE.HemisphereLight(0xffffff, 0xb0607f, 0.9))

    const camera = new THREE.OrthographicCamera(-VIEW, VIEW, VIEW, -VIEW, 0.01, 100)
    camera.position.set(0, 0, 20)
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enablePan = false
    // Let the page scroll when the pointer or finger is on the donut
    controls.enableZoom = false
    renderer.domElement.style.touchAction = 'pan-y'

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0
    let req
    const animate = () => {
      req = requestAnimationFrame(animate)
      if (!still) donut.rotation.z += 0.003 + 0.1 * Math.max(0, 1 - frame++ / 90) ** 2
      controls.update()
      renderer.render(scene, camera)
    }
    const resize = new ResizeObserver(() => {
      renderer.setSize(container.clientWidth, container.clientHeight)
      renderer.render(scene, camera) // resizing clears the canvas
    })
    resize.observe(container)
    animate()

    return () => {
      cancelAnimationFrame(req)
      resize.disconnect()
      controls.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <DonutContainer ref={ref} />
}

export default Donut
