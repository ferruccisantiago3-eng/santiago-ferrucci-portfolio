import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import type { ChapterAtmosphere } from '../data/projects'

interface FluidAtmosphereProps {
  atmosphere: ChapterAtmosphere
}

const VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`

// Organic FORM-inspired multi-color mesh gradient shader with subtle cursor glow & tactile grain
const FRAG = /* glsl */ `
  precision highp float;
  varying vec2 vUv;

  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uResolution;
  uniform vec3 uColor0;
  uniform vec3 uColor1;
  uniform vec3 uColor2;
  uniform vec3 uColor3;
  uniform vec3 uColor4;

  // Smooth value noise for organic ink-like drift
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 1.9;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
    vec2 m = (uMouse - 0.5) * vec2(aspect, 1.0);

    float t = uTime * 0.14;

    // Gentle cursor gravitational warp
    float md = length(p - m);
    vec2 warp = (p - m) * exp(-md * 2.2) * 0.11;
    vec2 q = p + warp;

    // Layered domain warping reminiscent of silk/metallic mesh gradients
    float n1 = fbm(q * 1.15 + vec2(t * 0.55, -t * 0.35));
    float n2 = fbm(q * 1.45 + vec2(-t * 0.4, t * 0.5) + n1 * 0.85);
    float n3 = fbm(q * 0.9 + vec2(n2 * 0.7, -n1 * 0.6) + t * 0.2);

    // Build flowing 5-color composition
    vec3 col = mix(uColor0, uColor1, smoothstep(0.15, 0.85, n1 + uv.y * 0.32));

    // Soft floating color blooms
    vec2 b1 = vec2(sin(t * 0.9) * 0.42 * aspect, cos(t * 0.7) * 0.28);
    vec2 b2 = vec2(cos(t * 0.65) * -0.45 * aspect, sin(t * 0.85) * -0.25);
    vec2 b3 = vec2(sin(t * 0.5 + 1.8) * 0.28 * aspect, cos(t * 0.6 + 2.4) * 0.36);

    float w1 = exp(-length(q - b1) * 1.45) * 0.75;
    float w2 = exp(-length(q - b2) * 1.35) * 0.72;
    float w3 = exp(-length(q - b3) * 1.55) * 0.6;
    float wm = exp(-md * 2.15) * 0.42;

    col = mix(col, uColor2, clamp(w1 + n2 * 0.32, 0.0, 0.88));
    col = mix(col, uColor3, clamp(w2 + n3 * 0.26, 0.0, 0.85));
    col = mix(col, uColor4, clamp(w3 * 0.85 + smoothstep(0.55, 0.95, 1.0 - uv.y + n1 * 0.25) * 0.5, 0.0, 0.82));
    col = mix(col, uColor4, wm * 0.45);

    // Subtle diagonal studio sheen
    float sheen = smoothstep(-0.6, 0.9, dot(uv - 0.5, vec2(0.75, -0.65)) + (n2 - 0.5) * 0.35);
    col += (sheen - 0.45) * 0.045;

    // Gentle vignette for editorial depth
    float vig = smoothstep(1.35, 0.28, length((uv - 0.5) * vec2(1.15, 1.05)));
    col = mix(col * 0.9, col, vig);

    // Micro dither prevents gradient banding
    float dither = (hash(gl_FragCoord.xy + fract(uTime)) - 0.5) * 0.012;
    col += dither;

    gl_FragColor = vec4(col, 1.0);
  }
`

export function FluidAtmosphere({ atmosphere }: FluidAtmosphereProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const targetColorsRef = useRef<THREE.Color[]>(
    atmosphere.colors.map((hex) => new THREE.Color(hex))
  )

  // Update target colors whenever active chapter changes
  useEffect(() => {
    targetColorsRef.current = atmosphere.colors.map((hex) => new THREE.Color(hex))
    document.documentElement.setAttribute('data-theme', atmosphere.theme)
    document.documentElement.style.setProperty('--accent', atmosphere.accent)
    document.documentElement.style.setProperty(
      '--halftone-opacity',
      String(atmosphere.halftoneOpacity)
    )
    document.documentElement.style.setProperty(
      '--grain-opacity',
      String(atmosphere.grainOpacity)
    )
  }, [atmosphere])

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: false,
        powerPreference: 'high-performance',
      })
    } catch {
      // Fallback CSS gradient handles environments without WebGL
      return
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    renderer.setPixelRatio(dpr)
    renderer.setSize(window.innerWidth, window.innerHeight)
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)

    const initialColors = atmosphere.colors.map((hex) => new THREE.Color(hex))
    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uResolution: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) },
      uColor0: { value: initialColors[0].clone() },
      uColor1: { value: initialColors[1].clone() },
      uColor2: { value: initialColors[2].clone() },
      uColor3: { value: initialColors[3].clone() },
      uColor4: { value: initialColors[4].clone() },
    }

    const material = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      uniforms,
      depthWrite: false,
      depthTest: false,
    })

    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material)
    scene.add(quad)

    const mouseTarget = new THREE.Vector2(0.5, 0.5)
    const onPointerMove = (e: PointerEvent) => {
      mouseTarget.set(e.clientX / window.innerWidth, 1 - e.clientY / window.innerHeight)
    }

    const onResize = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      renderer.setSize(w, h)
      uniforms.uResolution.value.set(w, h)
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })

    let rafId = 0
    const clock = new THREE.Clock()

    const render = () => {
      const dt = Math.min(clock.getDelta(), 0.05)
      if (!prefersReduced) {
        uniforms.uTime.value += dt
      }

      // Smooth cursor damping
      uniforms.uMouse.value.lerp(mouseTarget, 0.045)

      // Silky progressive color morphing across projects
      const lerpRate = prefersReduced ? 0.14 : 0.042
      const targets = targetColorsRef.current
      uniforms.uColor0.value.lerp(targets[0], lerpRate)
      uniforms.uColor1.value.lerp(targets[1], lerpRate)
      uniforms.uColor2.value.lerp(targets[2], lerpRate)
      uniforms.uColor3.value.lerp(targets[3], lerpRate)
      uniforms.uColor4.value.lerp(targets[4], lerpRate)

      renderer.render(scene, camera)
      rafId = requestAnimationFrame(render)
    }
    rafId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('resize', onResize)
      quad.geometry.dispose()
      material.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      {/* WebGL shader canvas with instant CSS gradient fallback */}
      <div
        ref={containerRef}
        className="absolute inset-0 transition-colors duration-700"
        style={{
          background: `radial-gradient(circle at 20% 20%, ${atmosphere.colors[4]}88, transparent 55%), radial-gradient(circle at 80% 75%, ${atmosphere.colors[2]}aa, transparent 60%), linear-gradient(135deg, ${atmosphere.colors[0]}, ${atmosphere.colors[1]})`,
        }}
      />
      {/* Subtle organic halftone print dot matrix */}
      <div
        className="halftone-overlay absolute inset-0"
        style={{ color: atmosphere.theme === 'dark' ? '#f4f2ec' : '#1b1917' }}
      />
      {/* Tactile film grain & paper texture */}
      <div className="grain-overlay absolute inset-0" />
    </div>
  )
}
