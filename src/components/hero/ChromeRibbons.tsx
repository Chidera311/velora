"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { createChromeMaterial } from "./ChromeShaderMaterial";

export default function ChromeRibbons() {
  const ribbon1 = useRef<THREE.Mesh>(null);
  const ribbon2 = useRef<THREE.Mesh>(null);
  const ribbon3 = useRef<THREE.Mesh>(null);

  const geometries = useMemo(() => {
    const makeRibbon = (offset: number, radius: number, yOffset: number) => {
      const points: THREE.Vector3[] = [];
      for (let i = 0; i <= 40; i++) {
        const t = (i / 40) * Math.PI * 2;
        points.push(
          new THREE.Vector3(
            Math.cos(t + offset) * radius,
            yOffset + Math.sin(t * 2 + offset) * 0.8,
            Math.sin(t + offset) * radius
          )
        );
      }
      const curve = new THREE.CatmullRomCurve3(points);
      return new THREE.TubeGeometry(curve, 80, 0.06, 8, true);
    };
    return [
      makeRibbon(0, 2.8, 0.3),
      makeRibbon(1.6, 3.2, -0.4),
      makeRibbon(3.2, 2.4, 0.8),
    ];
  }, []);

  const materials = useMemo(() => {
    return [
      createChromeMaterial("#a855f7"),
      createChromeMaterial("#c084fc"),
      createChromeMaterial("#8b5cf6"),
    ];
  }, []);

  useEffect(() => {
    return () => {
      materials.forEach((m) => m.dispose());
    };
  }, [materials]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    materials.forEach((m) => {
      m.uniforms.uTime.value = t;
    });

    [ribbon1, ribbon2, ribbon3].forEach((ref, i) => {
      if (ref.current) {
        ref.current.rotation.y = t * (0.15 + i * 0.05);
        ref.current.rotation.x = Math.sin(t * 0.3 + i) * 0.2;
      }
    });
  });

  return (
    <group position={[0, 0, -2]}>
      <mesh ref={ribbon1} geometry={geometries[0]} material={materials[0]} />
      <mesh ref={ribbon2} geometry={geometries[1]} material={materials[1]} />
      <mesh ref={ribbon3} geometry={geometries[2]} material={materials[2]} />
    </group>
  );
}