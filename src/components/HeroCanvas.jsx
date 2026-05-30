import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function HeroCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const scene = new THREE.Scene()
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10)
    camera.position.z = 1

    const orbScene = new THREE.Scene()
    const orbCamera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100)
    orbCamera.position.z = 12

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.autoClear = false

    function resize() {
      const w = window.innerWidth
      const h = window.innerHeight
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
      renderer.setSize(w, h, false)
      orbCamera.aspect = w / h
      orbCamera.updateProjectionMatrix()
      if (material.uniforms) material.uniforms.uResolution.value.set(w, h)
    }
    resize()
    window.addEventListener('resize', resize)

    const vertexShader = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `
    const fragmentShader = `
      precision highp float;
      varying vec2 vUv;
      uniform float uTime;
      uniform vec2 uResolution;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0, a = 0.5, f = 1.0;
        for (int i = 0; i < 4; i++) { v += a * noise(p * f); f *= 2.0; a *= 0.5; }
        return v;
      }

      void main() {
        vec2 uv = vUv;
        float aspect = uResolution.x / uResolution.y;
        vec2 p = uv * 3.0;
        p.x *= aspect;

        float t = uTime * 0.06;

        float v1 = fbm(p + t * 0.3);
        float v2 = fbm(p * 1.3 - t * 0.15 + vec2(1.5, 0.8));
        float v3 = fbm(p * 0.8 + t * 0.25 + vec2(-1.2, -0.6));

        float blend = v1 * 0.5 + v2 * 0.3 + v3 * 0.2;

        vec3 c1 = vec3(0.965, 0.961, 0.949);
        vec3 c2 = vec3(0.949, 0.945, 0.929);
        vec3 accent = vec3(0.92, 0.90, 0.86);

        float m = smoothstep(0.2, 0.8, blend);
        vec3 col = mix(c1, c2, m * 0.6);
        col = mix(col, accent, smoothstep(0.4, 0.7, v2) * 0.2);

        float dist = length(uv - 0.5);
        col *= 1.0 - dist * 0.1;

        gl_FragColor = vec4(col, 1.0);
      }
    `

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) }
      }
    })

    const bgMesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material)
    scene.add(bgMesh)

    const orbGroup = new THREE.Group()
    orbScene.add(orbGroup)

    const orbCount = 8
    const orbs = []

    for (let i = 0; i < orbCount; i++) {
      const size = 0.3 + Math.random() * 0.8
      const geo = new THREE.SphereGeometry(size, 24, 24)
      const mat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color().setHSL(0.08, 0.15, 0.92 + Math.random() * 0.05),
        metalness: 0.0,
        roughness: 0.1,
        transparent: true,
        opacity: 0.25 + Math.random() * 0.2,
        envMapIntensity: 0.2,
      })
      const mesh = new THREE.Mesh(geo, mat)

      const angle = Math.random() * Math.PI * 2
      const radius = 3 + Math.random() * 4
      mesh.position.x = Math.cos(angle) * radius
      mesh.position.y = Math.sin(angle) * radius * 0.6
      mesh.position.z = -2 + Math.random() * 4

      orbGroup.add(mesh)

      orbs.push({
        mesh,
        radius,
        angle,
        speed: 0.002 + Math.random() * 0.005,
        ampY: 0.2 + Math.random() * 0.5,
        ampZ: 0.1 + Math.random() * 0.3,
        phase: Math.random() * Math.PI * 2,
        rotSpeed: 0.003 + Math.random() * 0.01,
        floatSpeed: 0.003 + Math.random() * 0.008,
      })
    }

    let animId

    function animate() {
      material.uniforms.uTime.value += 1

      const time = Date.now() * 0.001
      orbs.forEach((o) => {
        o.angle += o.speed
        o.mesh.position.x = Math.cos(o.angle + time * 0.0003) * o.radius
        o.mesh.position.y = Math.sin(o.angle * 0.8 + time * 0.0004 + o.phase) * o.radius * 0.5 + Math.sin(time * o.floatSpeed + o.phase) * o.ampY
        o.mesh.position.z = -1 + Math.sin(time * o.floatSpeed * 0.7 + o.phase) * o.ampZ
        o.mesh.rotation.x += o.rotSpeed * 0.5
        o.mesh.rotation.y += o.rotSpeed
      })

      renderer.clear()
      renderer.render(scene, camera)
      renderer.render(orbScene, orbCamera)

      animId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
      renderer.dispose()
    }
  }, [])

  return <canvas ref={canvasRef} id="hero-canvas" />
}
