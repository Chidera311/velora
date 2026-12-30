"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import ChromeRibbons from "./ChromeRibbons";
import FloatingRocks from "./FloatingRocks";
import HeroParticles from "./HeroParticles";
import SneakerImage from "./SneakerImage";

function PurpleRing() {
  return (
    <group position={[0, 0.3, -2.5]}>
      <mesh>
        <torusGeometry args={[2.2, 0.04, 16, 64]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.8} />
      </mesh>
      <mesh>
        <torusGeometry args={[2.4, 0.02, 16, 64]} />
        <meshBasicMaterial color="#c084fc" transparent opacity={0.4} />
      </mesh>
      <mesh>
        <circleGeometry args={[2.6, 64]} />
        <meshBasicMaterial
          color="#8b5cf6"
          transparent
          opacity={0.08}
          side={THREE.DoubleSide}
        />
      </mesh>
      <pointLight
        position={[0, 0, 0]}
        intensity={15}
        color="#a855f7"
        distance={12}
        decay={2}
      />
    </group>
  );
}

export default function HeroScene() {
  return (
    <>
      <div className="absolute inset-0 h-full w-full pointer-events-none">
        <Canvas
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          camera={{ position: [0, 0, 7], fov: 45 }}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.3} />
            <pointLight
              position={[4, 4, 4]}
              intensity={20}
              color="#a855f7"
              distance={15}
            />
            <pointLight
              position={[-4, -2, 2]}
              intensity={10}
              color="#8b5cf6"
              distance={12}
            />
            <directionalLight position={[0, 5, 5]} intensity={0.8} color="#ffffff" />

            {/* Wrap all animation in a group shifted RIGHT to align with the sneaker */}
            <group position={[3.0, 0, 0]}>
              <PurpleRing />
              <ChromeRibbons />
              <FloatingRocks />
              <HeroParticles />
            </group>
          </Suspense>
        </Canvas>
      </div>

      <SneakerImage />
    </>
  );
}