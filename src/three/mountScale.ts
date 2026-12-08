import {
  ACESFilmicToneMapping,
  CanvasTexture,
  CapsuleGeometry,
  CylinderGeometry,
  DoubleSide,
  ExtrudeGeometry,
  Group,
  LatheGeometry,
  Mesh,
  MeshStandardMaterial,
  PCFShadowMap,
  PerspectiveCamera,
  PMREMGenerator,
  RepeatWrapping,
  Scene,
  Shape,
  SphereGeometry,
  SpotLight,
  DirectionalLight,
  Vector2,
  WebGLRenderer,
  SRGBColorSpace,
  Path,
  TorusGeometry,
  type BufferGeometry,
} from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

/**
 * Balança da justiça em 3D — modelo procedural (geometrias reais + material PBR),
 * sem arquivo GLB externo. Unidade: 1 = ~100px da referência. Origem: centro da base, no chão.
 */

type Mounted = { dispose: () => void; capture: () => string }

function agedGoldMaterial() {
  // Mapa de rugosidade com ruído suave: dá a aparência de metal envelhecido, sem brilho de plástico.
  const size = 256
  const c = document.createElement('canvas')
  c.width = c.height = size
  const ctx = c.getContext('2d')!
  const img = ctx.createImageData(size, size)
  for (let i = 0; i < size * size; i++) {
    const v = 120 + Math.random() * 70 + Math.sin(i * 0.013) * 14
    img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v
    img.data[i * 4 + 3] = 255
  }
  ctx.putImageData(img, 0, 0)
  const rough = new CanvasTexture(c)
  rough.wrapS = rough.wrapT = RepeatWrapping
  rough.repeat.set(2, 2)

  return new MeshStandardMaterial({
    color: 0x8d6d37,
    metalness: 1,
    roughness: 0.62,
    roughnessMap: rough,
    envMapIntensity: 0.55,
    side: DoubleSide,
  })
}

function lathe(points: [number, number][], segments = 72): BufferGeometry {
  const p = new Path()
  p.moveTo(points[0][0], points[0][1])
  for (let i = 1; i < points.length; i++) p.lineTo(points[i][0], points[i][1])
  return new LatheGeometry(p.getPoints(), segments)
}

function buildScale() {
  const mat = agedGoldMaterial()
  const root = new Group()
  const add = (g: BufferGeometry, parent: Group = root) => {
    const m = new Mesh(g, mat)
    m.castShadow = true
    m.receiveShadow = true
    parent.add(m)
    return m
  }

  // Base em degraus, com cúpula suave
  add(
    lathe([
      [0, 0],
      [1.12, 0],
      [1.12, 0.07],
      [1.04, 0.1],
      [1.02, 0.17],
      [0.86, 0.2],
      [0.78, 0.27],
      [0.5, 0.36],
      [0.26, 0.42],
      [0.2, 0.5],
    ]),
  )

  // Coluna: fuso alongado, mais larga no terço inferior
  const col: [number, number][] = []
  const y0 = 0.5
  const y1 = 3.0
  for (let i = 0; i <= 40; i++) {
    const t = i / 40
    const r = 0.055 + 0.105 * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.8)), 0.75)
    col.push([r, y0 + (y1 - y0) * t])
  }
  add(lathe(col, 48))

  // Cubo central (disco com furo), de frente para a câmera
  const hubShape = new Shape()
  hubShape.absarc(0, 0, 0.31, 0, Math.PI * 2, false)
  const hole = new Path()
  hole.absarc(0, 0, 0.115, 0, Math.PI * 2, true)
  hubShape.holes.push(hole)
  const hubGeo = new ExtrudeGeometry(hubShape, {
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.03,
    bevelSegments: 5,
    curveSegments: 64,
  })
  hubGeo.translate(0, 0, -0.07)
  const hub = add(hubGeo)
  const hubMat = mat.clone()
  hubMat.roughness = 0.82
  hubMat.color.setHex(0x7a5d30)
  hub.material = hubMat
  hub.position.set(0, 3.45, 0)

  // Travessa (pivota levemente)
  const beam = new Group()
  beam.position.set(0, 3.2, 0)
  root.add(beam)
  const bar = add(new CapsuleGeometry(0.088, 3.28, 8, 24), beam)
  bar.rotation.z = Math.PI / 2
  const knob = new SphereGeometry(0.11, 32, 24)
  const kl = add(knob, beam)
  kl.position.x = -1.68
  const kr = add(knob, beam)
  kr.position.x = 1.68

  // Pratos pendurados nas extremidades
  const makePan = (x: number) => {
    const pan = new Group()
    pan.position.set(x, 0, 0)
    beam.add(pan)

    const drop = 1.42 // do gancho até a borda do prato
    const R = 0.74
    const bowl = add(
      lathe([
        [R, 0],
        [R - 0.03, -0.05],
        [R - 0.11, -0.16],
        [R - 0.3, -0.3],
        [0.2, -0.4],
        [0, -0.42],
      ]),
      pan,
    )
    bowl.position.y = -drop
    const rim = add(new TorusGeometry(R, 0.018, 12, 72), pan)
    rim.rotation.x = Math.PI / 2
    rim.position.y = -drop

    // três correntes finas do gancho à borda
    for (let k = 0; k < 3; k++) {
      const a = (k / 3) * Math.PI * 2 + Math.PI / 6
      const bx = Math.cos(a) * R
      const bz = Math.sin(a) * R
      const len = Math.hypot(bx, drop, bz)
      const chain = new Mesh(new CylinderGeometry(0.008, 0.008, len, 6), mat)
      chain.castShadow = true
      chain.position.set(bx / 2, -drop / 2, bz / 2)
      chain.lookAt(bx, -drop, bz)
      chain.rotateX(Math.PI / 2)
      pan.add(chain)
    }
    return pan
  }
  const panL = makePan(-1.68)
  const panR = makePan(1.68)

  return { root, beam, panL, panR }
}

const nextFrame = () => new Promise<void>((r) => requestAnimationFrame(() => r()))

/**
 * Montagem em etapas (uma por quadro) e com compilação de shaders assíncrona,
 * para não travar a thread principal enquanto o hero ainda está animando.
 */
export async function mountScale(container: HTMLElement, reduceMotion: boolean): Promise<Mounted> {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.setClearColor(0x000000, 0)
  renderer.outputColorSpace = SRGBColorSpace
  renderer.toneMapping = ACESFilmicToneMapping
  renderer.toneMappingExposure = 0.82
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = PCFShadowMap
  const canvas = renderer.domElement
  canvas.setAttribute('aria-hidden', 'true')
  canvas.className = 'scale3d__canvas'
  container.appendChild(canvas)

  const scene = new Scene()
  await nextFrame()
  const { root, beam, panL, panR } = buildScale()
  scene.add(root)

  await nextFrame()
  const pmrem = new PMREMGenerator(renderer)
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environment = envTex
  scene.environmentIntensity = 0.42

  // Iluminação cinematográfica: chave quente lateral, recorte de contraluz, preenchimento mínimo.
  const key = new SpotLight(0xffd9a0, 62, 0, Math.PI / 5, 0.7, 1.6)
  key.position.set(-4.2, 6.2, 5)
  key.target.position.set(0, 2.2, 0)
  key.castShadow = true
  key.shadow.mapSize = new Vector2(1024, 1024)
  key.shadow.bias = -0.0004
  key.shadow.radius = 6
  scene.add(key, key.target)
  const rim = new DirectionalLight(0xc9a568, 0.9)
  rim.position.set(5, 3, -3)
  scene.add(rim)

  const camera = new PerspectiveCamera(26, 1, 0.1, 100)
  const target = { x: 0, y: 1.9, z: 0 }

  const resize = () => {
    const w = container.clientWidth || 1
    const h = container.clientHeight || 1
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    // enquadra a balança inteira (≈4,6 de largura × 4 de altura) em qualquer proporção
    const fov = (camera.fov * Math.PI) / 180
    const needH = 4.95
    const needW = 5.0
    const dH = needH / 2 / Math.tan(fov / 2)
    const dW = needW / 2 / (Math.tan(fov / 2) * camera.aspect)
    const d = Math.max(dH, dW)
    camera.position.set(0.0, target.y + 0.15, d)
    camera.lookAt(target.x, target.y, target.z)
    camera.updateProjectionMatrix()
  }
  resize()
  const ro = new ResizeObserver(resize)
  ro.observe(container)

  const pose = (t: number) => {
    // Oscilação natural da travessa (≈1°), pratos acompanham como pêndulos amortecidos
    const a = Math.sin(t * 0.55) * 0.017 + Math.sin(t * 0.23 + 1.3) * 0.006
    beam.rotation.z = a
    panL.rotation.z = -a + Math.sin(t * 0.9 + 0.5) * 0.004
    panR.rotation.z = -a + Math.sin(t * 0.9 + 2.1) * 0.004
    // deriva de câmera quase imperceptível
    camera.position.x = Math.sin(t * 0.12) * 0.12
    camera.lookAt(target.x, target.y, target.z)
  }

  const draw = () => renderer.render(scene, camera)
  let raf = 0
  let running = false
  const t0 = performance.now()
  const loop = () => {
    pose((performance.now() - t0) / 1000)
    draw()
    raf = requestAnimationFrame(loop)
  }
  const start = () => {
    if (running || reduceMotion) return
    running = true
    raf = requestAnimationFrame(loop)
  }
  const stop = () => {
    running = false
    cancelAnimationFrame(raf)
  }

  pose(0)
  await nextFrame()
  await renderer.compileAsync(scene, camera)
  draw()

  // só anima enquanto visível e com a aba ativa
  const io = new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? start() : stop()))
  io.observe(container)
  const onVis = () => (document.hidden ? stop() : start())
  document.addEventListener('visibilitychange', onVis)

  return {
    capture: () => {
      pose(0)
      draw()
      return canvas.toDataURL('image/webp', 0.92)
    },
    dispose: () => {
      stop()
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', onVis)
      scene.traverse((o) => {
        const m = o as Mesh
        if (m.geometry) m.geometry.dispose()
      })
      envTex.dispose()
      pmrem.dispose()
      renderer.dispose()
      canvas.remove()
    },
  }
}
