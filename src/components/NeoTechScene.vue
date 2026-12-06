<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import * as THREE from 'three'
import gsap from 'gsap'

const canvasRef = ref<HTMLCanvasElement | null>(null)
const failed = ref(false)

let cleanup: (() => void) | undefined

function createRing(radius: number, segments = 96) {
  const points: THREE.Vector3[] = []
  for (let i = 0; i < segments; i += 1) {
    const angle = (i / segments) * Math.PI * 2
    points.push(new THREE.Vector3(Math.cos(angle) * radius, Math.sin(angle) * radius, 0))
  }
  return points
}

onMounted(() => {
  const canvas = canvasRef.value
  const container = canvas?.parentElement
  if (!canvas || !container) return

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  let renderer: THREE.WebGLRenderer
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    })
  } catch {
    failed.value = true
    return
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setSize(container.clientWidth, container.clientHeight, false)
  renderer.setClearColor(0x000000, 0)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(
    38,
    container.clientWidth / Math.max(container.clientHeight, 1),
    0.1,
    100
  )
  camera.position.set(0, 0, 9)

  const group = new THREE.Group()
  scene.add(group)

  // 主几何体：低多边形骨架，营造未来感
  const coreGeometry = new THREE.IcosahedronGeometry(2.2, 1)
  const wireGeometry = new THREE.WireframeGeometry(coreGeometry)
  const wireMaterial = new THREE.LineBasicMaterial({
    color: 0x34d399,
    transparent: true,
    opacity: 0.55
  })
  const wireframe = new THREE.LineSegments(wireGeometry, wireMaterial)
  group.add(wireframe)

  // 内部暗面，让骨架产生遮挡层次
  const coreMesh = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.55, 0),
    new THREE.MeshBasicMaterial({ color: 0x071814 })
  )
  group.add(coreMesh)

  // 顶点光点
  const vertexDots = new THREE.Points(
    coreGeometry,
    new THREE.PointsMaterial({
      color: 0xf0fdf9,
      size: 0.055,
      transparent: true,
      opacity: 0.85,
      sizeAttenuation: true
    })
  )
  group.add(vertexDots)

  // 环绕轨道
  const ringMaterial = new THREE.LineBasicMaterial({
    color: 0x10b981,
    transparent: true,
    opacity: 0.3
  })
  const ringA = new THREE.LineLoop(
    new THREE.BufferGeometry().setFromPoints(createRing(2.95)),
    ringMaterial
  )
  ringA.rotation.x = Math.PI / 2.7
  group.add(ringA)

  const ringB = new THREE.LineLoop(
    new THREE.BufferGeometry().setFromPoints(createRing(3.35, 128)),
    ringMaterial.clone()
  )
  ringB.rotation.y = Math.PI / 2.4
  ringB.rotation.x = Math.PI / 3.4
  group.add(ringB)

  // 粒子云
  const particleCount = 460
  const positions = new Float32Array(particleCount * 3)
  for (let i = 0; i < particleCount; i += 1) {
    const radius = 3.6 + Math.random() * 4.2
    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(2 * Math.random() - 1)
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
    positions[i * 3 + 2] = radius * Math.cos(phi)
  }
  const particleGeometry = new THREE.BufferGeometry()
  particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  const particles = new THREE.Points(
    particleGeometry,
    new THREE.PointsMaterial({
      color: 0x34d399,
      size: 0.022,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  )
  scene.add(particles)

  const pointer = { x: 0, y: 0 }
  const target = { x: 0, y: 0 }

  const handlePointerMove = (event: PointerEvent) => {
    const rect = container.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    target.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
    target.y = ((event.clientY - rect.top) / rect.height) * 2 - 1
  }

  window.addEventListener('pointermove', handlePointerMove, { passive: true })

  const startedAt = performance.now()
  let frameId = 0

  const render = () => {
    frameId = window.requestAnimationFrame(render)
    if (document.hidden) return

    const time = (performance.now() - startedAt) / 1000
    pointer.x += (target.x - pointer.x) * 0.045
    pointer.y += (target.y - pointer.y) * 0.045

    group.rotation.y = time * 0.16 + pointer.x * 0.4
    group.rotation.x = Math.sin(time * 0.22) * 0.12 + pointer.y * 0.26
    ringA.rotation.z = time * 0.14
    ringB.rotation.z = -time * 0.09
    particles.rotation.y = -time * 0.018
    particles.rotation.x = Math.sin(time * 0.05) * 0.08

    renderer.render(scene, camera)
  }

  if (reduced) {
    group.rotation.set(0.25, 0.6, 0)
    renderer.render(scene, camera)
  } else {
    render()
    gsap.from(group.scale, {
      x: 0.35,
      y: 0.35,
      z: 0.35,
      duration: 1.9,
      ease: 'power3.out'
    })
    gsap.from(camera.position, {
      z: 14,
      duration: 2.4,
      ease: 'power3.out'
    })
  }

  const resizeObserver = new ResizeObserver(() => {
    const width = container.clientWidth
    const height = Math.max(container.clientHeight, 1)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    renderer.setSize(width, height, false)
    if (reduced) renderer.render(scene, camera)
  })
  resizeObserver.observe(container)

  cleanup = () => {
    window.cancelAnimationFrame(frameId)
    window.removeEventListener('pointermove', handlePointerMove)
    resizeObserver.disconnect()
    scene.traverse((object) => {
      if (object instanceof THREE.Mesh || object instanceof THREE.Line || object instanceof THREE.Points) {
        object.geometry.dispose()
        const material = object.material
        if (Array.isArray(material)) material.forEach((m) => m.dispose())
        else material.dispose()
      }
    })
    renderer.dispose()
    scene.clear()
  }
})

onBeforeUnmount(() => {
  cleanup?.()
})
</script>

<template>
  <div class="relative size-full">
    <canvas ref="canvasRef" class="size-full" aria-hidden="true" />
    <div
      v-if="failed"
      class="absolute left-1/2 top-1/2 size-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/30 bg-accent/5"
    />
  </div>
</template>
