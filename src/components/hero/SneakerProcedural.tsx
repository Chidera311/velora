"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function SneakerProcedural() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.y = t * 0.25 + state.pointer.x * 0.6;
    groupRef.current.rotation.x = -state.pointer.y * 0.3 + Math.sin(t * 0.4) * 0.05;
    groupRef.current.position.y = Math.sin(t * 0.8) * 0.15;
  });

  return (
    <group ref={groupRef} position={[0, 0.2, 0]} scale={1.1} rotation={[0.2, -0.4, 0]}>
      {/* SOLE */}
      <mesh position={[0, -0.65, 0]}>
        <boxGeometry args={[3.2, 0.35, 1.15]} />
        <meshStandardMaterial color="#0a0a0a" roughness={0.5} metalness={0.3} />
      </mesh>
      <mesh position={[0, -0.85, 0]}>
        <boxGeometry args={[3.1, 0.1, 1.05]} />
        <meshStandardMaterial color="#000000" roughness={0.9} metalness={0.1} />
      </mesh>
      <mesh position={[0, -0.7, 0.58]}>
        <boxGeometry args={[2.8, 0.08, 0.05]} />
        <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={0.8} roughness={0.3} metalness={0.7} />
      </mesh>
      <mesh position={[0, -0.7, -0.58]}>
        <boxGeometry args={[2.8, 0.08, 0.05]} />
        <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={0.8} roughness={0.3} metalness={0.7} />
      </mesh>

      {/* UPPER BODY */}
      <mesh position={[0, -0.35, 0]}>
        <boxGeometry args={[3.0, 0.35, 1.05]} />
        <meshStandardMaterial color="#0f0f0f" roughness={0.6} metalness={0.4} />
      </mesh>

      {/* TOE */}
      <mesh position={[1.4, -0.4, 0]}>
        <sphereGeometry args={[0.55, 16, 16]} />
        <meshStandardMaterial color="#0a0a0a" roughness={0.7} metalness={0.3} />
      </mesh>
      <mesh position={[1.55, -0.5, 0]}>
        <sphereGeometry args={[0.35, 16, 16]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.4} metalness={0.5} />
      </mesh>

      {/* ANKLE COLLAR */}
      <mesh position={[-1.1, 0.15, 0]}>
        <boxGeometry args={[0.9, 1.1, 1.05]} />
        <meshStandardMaterial color="#0f0f0f" roughness={0.6} metalness={0.4} />
      </mesh>
      <mesh position={[-1.1, 0.75, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.5, 0.5, 1.05, 12]} />
        <meshStandardMaterial color="#0a0a0a" roughness={0.7} metalness={0.3} />
      </mesh>

      {/* TONGUE */}
      <mesh position={[-0.1, 0.45, 0]}>
        <boxGeometry args={[0.9, 0.9, 0.75]} />
        <meshStandardMaterial color="#0a0a0a" roughness={0.6} metalness={0.3} />
      </mesh>
      <mesh position={[-0.1, 0.9, 0]}>
        <boxGeometry args={[0.9, 0.06, 0.75]} />
        <meshStandardMaterial color="#1f1f1f" roughness={0.4} metalness={0.6} />
      </mesh>

      {/* LACES */}
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh key={i} position={[0.3 + i * 0.15, 0.15 - i * 0.08, 0]}>
          <boxGeometry args={[0.06, 0.06, 0.8]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.3} metalness={0.7} />
        </mesh>
      ))}

      {/* PURPLE SIDE PANELS */}
      <mesh position={[0.2, -0.15, 0.53]} rotation={[0, 0, -0.3]}>
        <boxGeometry args={[1.4, 0.25, 0.02]} />
        <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={1.2} roughness={0.3} metalness={0.6} />
      </mesh>
      <mesh position={[0.2, -0.15, -0.53]} rotation={[0, 0, -0.3]}>
        <boxGeometry args={[1.4, 0.25, 0.02]} />
        <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={1.2} roughness={0.3} metalness={0.6} />
      </mesh>

      {/* HEEL ACCENT */}
      <mesh position={[-1.55, 0, 0]}>
        <boxGeometry args={[0.04, 1.5, 0.6]} />
        <meshStandardMaterial color="#a855f7" emissive="#a855f7" emissiveIntensity={1.5} roughness={0.3} metalness={0.6} />
      </mesh>

      {/* TONGUE ACCENT */}
      <mesh position={[-0.1, 0.55, 0.38]}>
        <boxGeometry args={[0.6, 0.1, 0.02]} />
        <meshStandardMaterial color="#c084fc" emissive="#c084fc" emissiveIntensity={1.5} />
      </mesh>

      {/* HEEL TAB */}
      <mesh position={[-1.6, 0.5, 0]}>
        <boxGeometry args={[0.15, 0.3, 0.6]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.5} metalness={0.5} />
      </mesh>

      {/* Internal glow */}
      <pointLight position={[0, 0, 0]} intensity={3} color="#a855f7" distance={4} decay={2} />
    </group>
  );
}
