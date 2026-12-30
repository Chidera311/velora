"use client";

import { useRef, useState, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { Billboard, useGLTF } from "@react-three/drei";
import * as THREE from "three";
import { ASSETS } from "@/config/assets";

export default function SneakerBillboard() {
  if (ASSETS.sneakerModel) {
    return <SneakerModel url={ASSETS.sneakerModel} />;
  }
  return <SneakerImage />;
}

function SneakerImage() {
  const groupRef = useRef<THREE.Group>(null);
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  const [failed, setFailed] = useState(false);

  // Load first working URL from candidate list
  useEffect(() => {
    let cancelled = false;
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin("anonymous");

    const tryUrl = (idx: number) => {
      if (idx >= ASSETS.sneakerUrls.length) {
        setFailed(true);
        return;
      }
      loader.load(
        ASSETS.sneakerUrls[idx],
        (tex) => {
          if (cancelled) return;
          tex.colorSpace = THREE.SRGBColorSpace;
          setTexture(tex);
        },
        undefined,
        () => {
          // Failed — try next URL
          tryUrl(idx + 1);
        }
      );
    };
    tryUrl(0);

    return () => {
      cancelled = true;
    };
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.position.y = Math.sin(t * 0.8) * 0.15;
    groupRef.current.rotation.y = state.pointer.x * 0.4 + Math.sin(t * 0.3) * 0.1;
    groupRef.current.rotation.x = -state.pointer.y * 0.15;
  });

  return (
    <group ref={groupRef} position={[0, 0.2, 0]}>
      <Billboard follow lockX={false} lockY={false} lockZ={false}>
        {texture ? (
          <mesh>
            <planeGeometry args={[5.5, 3.2]} />
            <meshBasicMaterial
              map={texture}
              transparent
              toneMapped={false}
              depthWrite={false}
            />
          </mesh>
        ) : (
          // Placeholder while loading OR if all URLs failed
          <mesh>
            <planeGeometry args={[3, 2]} />
            <meshBasicMaterial
              color={failed ? "#4c1d95" : "#2a1a4a"}
              transparent
              opacity={0.5}
            />
          </mesh>
        )}
      </Billboard>
    </group>
  );
}

function SneakerModel({ url }: { url: string }) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF(url);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.rotation.y = t * 0.25 + state.pointer.x * 0.5;
    groupRef.current.rotation.x = -state.pointer.y * 0.2;
    groupRef.current.position.y = Math.sin(t * 0.8) * 0.15;
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]} scale={1.5}>
      <primitive object={scene} />
    </group>
  );
}
