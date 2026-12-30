"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

export default function Sneaker() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.position.y = Math.sin(t * 0.9) * 0.15;
    groupRef.current.rotation.y = t * 0.35 + Math.sin(t * 0.5) * 0.15;
    groupRef.current.rotation.x = Math.sin(t * 0.6) * 0.08;
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      <RoundedBox
        args={[3.2, 0.32, 1.2]}
        radius={0.16}
        smoothness={6}
        position={[0, -0.65, 0]}
        castShadow
      >
        <meshStandardMaterial color="#f4f4f5" metalness={0.1} roughness={0.35} />
      </RoundedBox>

      <mesh position={[0, -0.48, 0]}>
        <boxGeometry args={[3.22, 0.06, 1.22]} />
        <meshStandardMaterial
          color="#8b5cf6"
          emissive="#7c3aed"
          emissiveIntensity={1.2}
          roughness={0.3}
          metalness={0.4}
        />
      </mesh>

      <mesh position={[-0.2, -0.1, 0]} castShadow>
        <capsuleGeometry args={[0.55, 1.6, 8, 24]} />
        <meshStandardMaterial color="#18181b" metalness={0.65} roughness={0.25} />
      </mesh>

      <mesh position={[1.15, -0.15, 0]} castShadow>
        <sphereGeometry args={[0.5, 24, 24]} />
        <meshStandardMaterial color="#27272a" metalness={0.7} roughness={0.2} />
      </mesh>

      <mesh position={[-1.3, -0.35, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <capsuleGeometry args={[0.42, 0.7, 8, 24]} />
        <meshStandardMaterial color="#e4e4e7" metalness={0.5} roughness={0.3} />
      </mesh>

      <mesh position={[0, 0.15, 0.62]} rotation={[0, 0, -0.2]} castShadow>
        <torusGeometry args={[0.75, 0.04, 12, 48, Math.PI]} />
        <meshStandardMaterial
          color="#fafafa"
          metalness={1}
          roughness={0.08}
          envMapIntensity={2}
        />
      </mesh>

      <mesh position={[0.75, 0.28, 0]}>
        <torusGeometry args={[0.38, 0.1, 12, 32]} />
        <meshStandardMaterial color="#18181b" metalness={0.5} roughness={0.4} />
      </mesh>

      {[0, 1, 2, 3].map((i) => (
        <mesh
          key={i}
          position={[-0.9 + i * 0.28, 0.15 - i * 0.03, 0.58]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <cylinderGeometry args={[0.025, 0.025, 0.72, 8]} />
          <meshStandardMaterial color="#d4d4d8" metalness={0.8} roughness={0.3} />
        </mesh>
      ))}
    </group>
  );
}