"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function ChromeRibbons() {
  const ribbon1 = useRef<THREE.Mesh>(null);
  const ribbon2 = useRef<THREE.Mesh>(null);

  const curves = useMemo(() => {
    const makeCurve = (phase: number, amp: number) => {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 40; i++) {
        const t = i / 40;
        const x = (t - 0.5) * 14;
        const y = Math.sin(t * Math.PI * 3 + phase) * amp;
        const z = Math.cos(t * Math.PI * 2 + phase) * 1.5 - 2;
        pts.push(new THREE.Vector3(x, y, z));
      }
      return new THREE.CatmullRomCurve3(pts);
    };
    return [makeCurve(0, 1.4), makeCurve(Math.PI, 1.0)];
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ribbon1.current) {
      ribbon1.current.rotation.z = Math.sin(t * 0.25) * 0.06;
      ribbon1.current.position.y = Math.sin(t * 0.4) * 0.15;
    }
    if (ribbon2.current) {
      ribbon2.current.rotation.z = Math.cos(t * 0.22) * 0.08;
      ribbon2.current.position.y = Math.cos(t * 0.35) * 0.2;
    }
  });

  return (
    <group position={[0, 0, -2.5]}>
      <mesh ref={ribbon1}>
        <tubeGeometry args={[curves[0], 120, 0.08, 12, false]} />
        <meshStandardMaterial
          color="#e4e4e7"
          metalness={1}
          roughness={0.15}
          envMapIntensity={1.4}
        />
      </mesh>
      <mesh ref={ribbon2} rotation={[0, 0, Math.PI / 6]}>
        <tubeGeometry args={[curves[1], 120, 0.06, 12, false]} />
        <meshStandardMaterial
          color="#a1a1aa"
          metalness={1}
          roughness={0.2}
          envMapIntensity={1.2}
        />
      </mesh>
    </group>
  );
}