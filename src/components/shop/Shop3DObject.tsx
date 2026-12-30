"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Suspense } from "react";
import * as THREE from "three";

// ============================================================
// LIQUID CHROME SPHERE — shader vertex displacement
// ============================================================
function LiquidChromeSphere() {
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color("#e2e8f0") },
      uColorB: { value: new THREE.Color("#94a3b8") },
      uColorGlow: { value: new THREE.Color("#a855f7") },
    }),
    []
  );

  useFrame((state) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.12;
    }
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[1.1, 64, 64]} />
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={`
          uniform float uTime;
          varying vec3 vNormal;
          varying vec3 vPosition;
          varying float vDisplacement;

          float hash(vec3 p) {
            p = fract(p * 0.3183099 + 0.1);
            p *= 17.0;
            return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
          }

          float noise(vec3 x) {
            vec3 i = floor(x);
            vec3 f = fract(x);
            f = f * f * (3.0 - 2.0 * f);
            return mix(
              mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x),
                  mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
              mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
                  mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
              f.z
            );
          }

          void main() {
            vec3 pos = position;
            float n = noise(pos * 2.0 + uTime * 0.25);
            float n2 = noise(pos * 4.0 - uTime * 0.15);
            float displace = (n * 0.12 + n2 * 0.06);
            vDisplacement = displace;
            pos += normal * displace;

            vNormal = normalize(normalMatrix * normal);
            vPosition = pos;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `}
        fragmentShader={`
          uniform float uTime;
          uniform vec3 uColorA;
          uniform vec3 uColorB;
          uniform vec3 uColorGlow;
          varying vec3 vNormal;
          varying vec3 vPosition;
          varying float vDisplacement;

          void main() {
            vec3 n = normalize(vNormal);
            vec3 viewDir = normalize(cameraPosition - vPosition);
            float fresnel = pow(1.0 - clamp(dot(n, viewDir), 0.0, 1.0), 2.5);
            float sweep = sin((n.x + n.y + n.z) * 1.5 + uTime * 0.5) * 0.5 + 0.5;
            vec3 base = mix(uColorB, uColorA, sweep);
            vec3 glow = uColorGlow * (vDisplacement * 2.0);
            vec3 color = base + glow;
            color = mix(color, uColorGlow, fresnel * 0.6);
            gl_FragColor = vec4(color, 1.0);
          }
        `}
      />
    </mesh>
  );
}

// ============================================================
// 2 RINGS — one horizontal, one vertical (clean orbit)
// ============================================================
function OrbitalRings() {
  const horizontalRing = useRef<THREE.Mesh>(null);
  const verticalRing = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    // Horizontal ring spins in XZ plane (flat)
    if (horizontalRing.current) {
      horizontalRing.current.rotation.z = t * 0.4;
    }
    // Vertical ring spins in YZ plane (standing)
    if (verticalRing.current) {
      verticalRing.current.rotation.x = t * 0.35;
    }
  });

  return (
    <>
      {/* Horizontal ring — flat, spins around Y axis */}
      <mesh ref={horizontalRing} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.75, 0.035, 16, 96]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.85} />
      </mesh>

      {/* Vertical ring — standing, spins around X axis */}
      <mesh ref={verticalRing}>
        <torusGeometry args={[1.75, 0.025, 16, 96]} />
        <meshBasicMaterial color="#e2e8f0" transparent opacity={0.6} />
      </mesh>
    </>
  );
}

// ============================================================
// 2 CHROME RIBBONS — flowing calmly
// ============================================================
function ChromeRibbon({ phase = 0 }: { phase?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  const geometry = useMemo(() => {
    const points: THREE.Vector3[] = [];
    for (let i = 0; i <= 40; i++) {
      const t = (i / 40) * Math.PI * 2;
      points.push(
        new THREE.Vector3(
          Math.cos(t + phase) * 2.0,
          Math.sin(t) * 0.5,
          Math.sin(t + phase) * 2.0
        )
      );
    }
    const curve = new THREE.CatmullRomCurve3(points);
    return new THREE.TubeGeometry(curve, 64, 0.035, 8, true);
  }, [phase]);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.15 + phase;
    }
  });

  return (
    <mesh ref={meshRef} geometry={geometry}>
      <meshStandardMaterial
        color="#e2e8f0"
        metalness={1}
        roughness={0.12}
        envMapIntensity={2}
        emissive="#a855f7"
        emissiveIntensity={0.08}
      />
    </mesh>
  );
}

// ============================================================
// 8 ORBITING PARTICLES — evenly distributed
// ============================================================
function OrbitingParticle({ index, total }: { index: number; total: number }) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    const angle = (index / total) * Math.PI * 2 + t * 0.3;
    const radius = 2.0 + Math.sin(t * 0.5 + index) * 0.15;
    const y = Math.sin(t * 0.4 + index * 1.5) * 0.5;
    ref.current.position.set(
      Math.cos(angle) * radius,
      y,
      Math.sin(angle) * radius
    );
    const scale = 0.7 + Math.sin(t * 2 + index) * 0.3;
    ref.current.scale.setScalar(scale);
  });

  const isViolet = index % 2 === 0;

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.05, 12, 12]} />
      <meshBasicMaterial color={isViolet ? "#c084fc" : "#e2e8f0"} />
    </mesh>
  );
}

// ============================================================
// MAIN GROUP — everything centered and aligned
// ============================================================
function SceneGroup() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.position.y = Math.sin(t * 0.6) * 0.12;
    groupRef.current.rotation.y = state.pointer.x * 0.25;
    groupRef.current.rotation.x = -state.pointer.y * 0.15;
  });

  return (
    <group ref={groupRef}>
      <LiquidChromeSphere />
      <OrbitalRings />
      <ChromeRibbon phase={0} />
      <ChromeRibbon phase={Math.PI} />

      {Array.from({ length: 8 }).map((_, i) => (
        <OrbitingParticle key={i} index={i} total={8} />
      ))}
    </group>
  );
}

// ============================================================
// LIGHTING — clean, focused
// ============================================================
function Lights() {
  const pulseLightRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    if (pulseLightRef.current) {
      const t = state.clock.elapsedTime;
      pulseLightRef.current.intensity = 10 + Math.sin(t * 1.2) * 4;
    }
  });

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight ref={pulseLightRef} position={[0, 0, 0]} intensity={10} color="#a855f7" distance={10} decay={2} />
      <pointLight position={[3, 3, 3]} intensity={12} color="#c084fc" distance={12} />
      <pointLight position={[-3, -2, 2]} intensity={8} color="#8b5cf6" distance={10} />
      <directionalLight position={[0, 4, 4]} intensity={0.9} color="#ffffff" />
    </>
  );
}

// ============================================================
// MAIN COMPONENT
// ============================================================
export default function Shop3DObject() {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none">
      <Canvas
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        camera={{ position: [0, 0, 5.5], fov: 50 }}
      >
        <Suspense fallback={null}>
          <Lights />
          <SceneGroup />
        </Suspense>
      </Canvas>
    </div>
  );
}
