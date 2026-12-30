"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Float, ContactShadows } from "@react-three/drei";
import * as THREE from "three";
import Sneaker from "./Sneaker";
import EnergyRings from "./EnergyRings";
import ChromeRibbons from "./ChromeRibbons";
import Particles from "./Particles";

function MouseParallax({ children }: { children: React.ReactNode }) {
  const groupRef = useRef<THREE.Group>(null);
  const { pointer } = useThree();

  useFrame(() => {
    if (!groupRef.current) return;
    const targetY = pointer.x * 0.35;
    const targetX = -pointer.y * 0.2;
    groupRef.current.rotation.y +=
      (targetY - groupRef.current.rotation.y) * 0.05;
    groupRef.current.rotation.x +=
      (targetX - groupRef.current.rotation.x) * 0.05;
  });

  return <group ref={groupRef}>{children}</group>;
}

export default function HeroScene() {
  return (
    <div className="canvas-shell absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.35} />
          <directionalLight position={[5, 6, 4]} intensity={2.2} color="#ffffff" />
          <pointLight position={[-5, 2, 3]} intensity={12} color="#7c3aed" distance={20} />
          <pointLight position={[5, -2, 2]} intensity={9} color="#a855f7" distance={18} />
          <spotLight
            position={[0, 8, 0]}
            angle={0.5}
            penumbra={1}
            intensity={6}
            color="#c4b5fd"
          />

          <Environment preset="city" />

          <MouseParallax>
            <Float speed={1.2} rotationIntensity={0.25} floatIntensity={0.6}>
              <group position={[1.6, 0.1, 0]} scale={1.05}>
                <Sneaker />
              </group>
            </Float>

            <EnergyRings />
            <ChromeRibbons />
            <Particles count={450} />
          </MouseParallax>

          <ContactShadows
            position={[1.6, -1.4, 0]}
            opacity={0.55}
            scale={10}
            blur={2.6}
            far={4}
            color="#000000"
          />
        </Suspense>
      </Canvas>
    </div>
  );
}