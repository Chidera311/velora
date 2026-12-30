"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

const ROCK_COUNT = 10;

export default function FloatingRocks() {
  const groupRef = useRef<THREE.Group>(null);

  const rocks = useMemo(() => {
    const geometries: THREE.BufferGeometry[] = [];
    for (let i = 0; i < ROCK_COUNT; i++) {
      const geo = new THREE.IcosahedronGeometry(1, 1);
      // Distort vertices to create rocky irregular shapes
      const pos = geo.attributes.position as THREE.BufferAttribute;
      const arr = pos.array as Float32Array;
      for (let j = 0; j < arr.length; j += 3) {
        const scale = 0.65 + Math.random() * 0.55;
        arr[j] *= scale;
        arr[j + 1] *= scale;
        arr[j + 2] *= scale;
      }
      pos.needsUpdate = true;
      geo.computeVertexNormals();
      geometries.push(geo);
    }
    return geometries;
  }, []);

  const configs = useMemo(() => {
    return Array.from({ length: ROCK_COUNT }).map(() => ({
      position: [
        (Math.random() - 0.5) * 9,
        (Math.random() - 0.5) * 6,
        (Math.random() - 0.5) * 4 - 2,
      ] as [number, number, number],
      scale: 0.1 + Math.random() * 0.18,
      rotation: [
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI,
      ] as [number, number, number],
      phase: Math.random() * Math.PI * 2,
      speed: 0.2 + Math.random() * 0.4,
    }));
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.children.forEach((child, i) => {
      const cfg = configs[i];
      child.position.y =
        cfg.position[1] + Math.sin(t * cfg.speed + cfg.phase) * 0.25;
      child.rotation.x += 0.002;
      child.rotation.y += 0.003;
    });
  });

  return (
    <group ref={groupRef}>
      {configs.map((cfg, i) => (
        <mesh
          key={i}
          geometry={rocks[i]}
          position={cfg.position}
          scale={cfg.scale}
          rotation={cfg.rotation}
        >
          <meshStandardMaterial
            color="#1a1a2e"
            roughness={0.5}
            metalness={0.7}
            emissive="#1e1b4b"
            emissiveIntensity={0.25}
          />
        </mesh>
      ))}
    </group>
  );
}