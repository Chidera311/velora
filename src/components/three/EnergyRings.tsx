"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function EnergyRings() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.children.forEach((child, i) => {
      child.rotation.z += delta * (0.15 + i * 0.1);
      child.rotation.x += delta * 0.05 * (i % 2 === 0 ? 1 : -1);
    });
  });

  return (
    <group ref={groupRef} position={[0, 0, -1.2]}>
      <mesh>
        <torusGeometry args={[2.6, 0.012, 16, 120]} />
        <meshBasicMaterial color="#7c3aed" transparent opacity={0.9} />
      </mesh>
      <mesh rotation={[Math.PI / 3, 0, 0]}>
        <torusGeometry args={[3.1, 0.008, 16, 120]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.6} />
      </mesh>
      <mesh rotation={[Math.PI / 5, Math.PI / 4, 0]}>
        <torusGeometry args={[3.6, 0.006, 16, 120]} />
        <meshBasicMaterial color="#8b5cf6" transparent opacity={0.4} />
      </mesh>
    </group>
  );
}