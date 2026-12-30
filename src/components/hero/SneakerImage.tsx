"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export default function SneakerImage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const img = imgRef.current;
    if (!container || !img) return;

    let raf: number;
    let mouseX = 0;
    let mouseY = 0;
    const start = performance.now();

    const onMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      mouseY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
    };

    window.addEventListener("mousemove", onMouseMove);

    const animate = (now: number) => {
      const t = (now - start) / 1000;
      const floatY = Math.sin(t * 0.8) * 15;
      const rotateY = mouseX * 25;
      const rotateX = -mouseY * 15;
      const tilt = Math.sin(t * 0.3) * 3;

      img.style.transform = `
        translateY(${floatY}px)
        rotateX(${rotateX + tilt}deg)
        rotateY(${rotateY}deg)
      `;

      raf = requestAnimationFrame(animate);
    };

    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 pointer-events-none flex items-center justify-center lg:justify-end pr-0 sm:pr-0 lg:pr-24"
      style={{ perspective: "1000px", perspectiveOrigin: "70% 50%" }}
    >
      <div
        ref={imgRef}
        className="relative will-change-transform"
        style={{
          transformStyle: "preserve-3d", transformOrigin: "center center",
          width: "min(85%, 700px)",
          aspectRatio: "1 / 1",
        }}
      >
        <Image
          src="/images/sneaker.png"
          alt="VELORA premium sneaker"
          fill
          priority
          sizes="(max-width: 768px) 90vw, (max-width: 1024px) 60vw, 700px"
          style={{
            objectFit: "contain",
            filter:
              "drop-shadow(0 20px 60px rgba(139, 92, 246, 0.5)) drop-shadow(0 0 40px rgba(168, 85, 247, 0.3))",
          }}
        />
      </div>
    </div>
  );
}
