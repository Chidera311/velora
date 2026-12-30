"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

function Pedestal() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.4;
  });

  return (
    <mesh ref={ref} position={[0, -1.3, 0]}>
      <cylinderGeometry args={[1.6, 1.9, 0.35, 64]} />
      <meshStandardMaterial
        color="#1a1a2e"
        metalness={0.9}
        roughness={0.15}
        emissive="#7c3aed"
        emissiveIntensity={0.15}
      />
    </mesh>
  );
}

function HaloRing() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.z += delta * 0.3;
    }
  });
  return (
    <mesh ref={ref} position={[0, -1.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[1.9, 0.02, 16, 96]} />
      <meshBasicMaterial color="#a855f7" transparent opacity={0.8} />
    </mesh>
  );
}

function Orb() {
  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.6}>
      <mesh position={[0, 0.3, 0]}>
        <icosahedronGeometry args={[1.1, 2]} />
        <meshStandardMaterial
          color="#d4d4d8"
          metalness={1}
          roughness={0.12}
          emissive="#8b5cf6"
          emissiveIntensity={0.35}
        />
      </mesh>
    </Float>
  );
}

export default function Product3DPreview() {
  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-2xl border border-violet-500/20 bg-gradient-to-b from-violet-950/30 via-black to-black">
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-72 w-72 rounded-full bg-violet-600/20 blur-[90px]" />
      </div>
      <Canvas camera={{ position: [0, 0.6, 5.5], fov: 45 }} dpr={[1, 1.5]}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.4} />
          <directionalLight position={[4, 5, 4]} intensity={2} color="#ffffff" />
          <pointLight position={[-4, 2, 3]} intensity={10} color="#a855f7" distance={14} />
          <pointLight position={[4, -2, 2]} intensity={8} color="#7c3aed" distance={14} />
          <Orb />
          <Pedestal />
          <HaloRing />
        </Suspense>
      </Canvas>
      <div className="pointer-events-none absolute bottom-4 left-4 text-[10px] uppercase tracking-[0.3em] text-white/40">
        3D Preview · Move cursor
      </div>
    </div>
  );
}