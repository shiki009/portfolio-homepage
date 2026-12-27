import * as THREE from 'three'

const RING = 2
const TUBE = 1
const srgb = hex => new THREE.Color(hex).convertSRGBToLinear()
const material = (hex, roughness) =>
  new THREE.MeshStandardMaterial({ color: srgb(hex), roughness, side: THREE.DoubleSide })

// Point on the ring: u goes around the donut, v around the tube (0 = top)
const onTube = (u, v, r) => {
  const out = RING + r * Math.sin(v)
  return new THREE.Vector3(out * Math.cos(u), out * Math.sin(u), r * Math.cos(v))
}
// How far the icing runs down the sides, uneven like real drips
const drip = u => 1.5 + 0.17 * Math.sin(5 * u) + 0.12 * Math.sin(9 * u + 1)

function icing() {
  const around = 200
  const across = 48
  const points = []
  const index = []
  for (let i = 0; i <= around; i++) {
    const u = (i / around) * Math.PI * 2
    for (let j = 0; j <= across; j++) {
      const t = (j / across) * 2 - 1
      points.push(...onTube(u, t * drip(u), TUBE - 0.02 + 0.12 * Math.sqrt(1 - t ** 10)).toArray())
      if (i < around && j < across) {
        const a = i * (across + 1) + j
        const b = a + across + 1
        index.push(a, b, a + 1, b, b + 1, a + 1)
      }
    }
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3))
  geometry.setIndex(index)
  geometry.computeVertexNormals()
  return new THREE.Mesh(geometry, material('#ff5f9f', 0.3))
}

function sprinkles(count = 110) {
  const colors = ['#fff4d6', '#ffd23f', '#5a1238', '#7fe0d2', '#ffffff'].map(srgb)
  const mesh = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), material('#ffffff', 0.45), count)
  const dummy = new THREE.Object3D()
  for (let i = 0; i < count; i++) {
    // Golden-angle steps spread them evenly without looking like a grid
    const u = i * 2.39996
    const v = Math.sin(i * 12.9898) * 1.05
    const at = onTube(u, v, TUBE + 0.12)
    const normal = onTube(u, v, TUBE + 1).sub(at)
    dummy.position.copy(at)
    dummy.up.set(Math.sin(i * 7.1), Math.cos(i * 7.1), 0.3)
    dummy.lookAt(at.clone().add(normal))
    dummy.scale.set(0.035, 0.13, 0.035)
    dummy.updateMatrix()
    mesh.setMatrixAt(i, dummy.matrix)
    mesh.setColorAt(i, colors[i % colors.length])
  }
  return mesh
}

export function createDonut() {
  const donut = new THREE.Group()
  donut.add(new THREE.Mesh(new THREE.TorusGeometry(RING, TUBE, 48, 160), material('#dc9a4a', 0.75)))
  donut.add(icing(), sprinkles())
  return donut
}
