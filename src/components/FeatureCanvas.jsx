import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function FeatureCanvas({ id }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const scene = new THREE.Scene()
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 10)
    camera.position.z = 1

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return
      renderer.setSize(rect.width, rect.height, false)
      if (mat.uniforms) mat.uniforms.uResolution.value.set(rect.width, rect.height)
    }

    const observer = new ResizeObserver(() => resize())
    observer.observe(canvas.parentElement)
    resize()
    window.addEventListener('resize', resize)

    const vs = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `
    const fs = `
      precision highp float;
      varying vec2 vUv;
      uniform float uTime;
      uniform vec2 uResolution;

      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
      float noise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1,0)), f.x), mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), f.x), f.y);
      }
      float fbm(vec2 p) { float v = 0.0, a = 0.5, f = 1.0; for (int i = 0; i < 3; i++) { v += a * noise(p * f); f *= 2.0; a *= 0.5; } return v; }

      void main() {
        vec2 uv = vUv;
        float aspect = uResolution.x / uResolution.y;
        vec2 p = uv * 2.5;
        p.x *= aspect;
        float t = uTime * 0.05;
        float v = fbm(p + t);
        vec3 c1 = vec3(0.949, 0.945, 0.929);
        vec3 c2 = vec3(0.92, 0.90, 0.86);
        float m = smoothstep(0.2, 0.8, v);
        vec3 col = mix(c1, c2, m * 0.4);
        gl_FragColor = vec4(col, 1.0);
      }
    `

    const mat = new THREE.ShaderMaterial({
      vertexShader: vs,
      fragmentShader: fs,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: new THREE.Vector2(600, 400) }
      }
    })

    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat)
    scene.add(mesh)

    let animId

    function animate() {
      mat.uniforms.uTime.value += 1
      const rect = canvas.parentElement.getBoundingClientRect()
      if (rect.width > 0 && rect.height > 0) {
        mat.uniforms.uResolution.value.set(rect.width, rect.height)
      }
      renderer.render(scene, camera)
      animId = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
      observer.disconnect()
      renderer.dispose()
    }
  }, [])

  return <canvas ref={canvasRef} id={id} />
}
