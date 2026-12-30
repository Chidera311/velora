"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import VideoExperienceModal from "@/components/ui/VideoExperienceModal";

export default function HeroText() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [videoOpen, setVideoOpen] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;
      el.style.transform = `translate(${x * 8}px, ${y * 8}px)`;
    };
    window.addEventListener("mousemove", onMouseMove);
    return () => window.removeEventListener("mousemove", onMouseMove);
  }, []);

  return (
    <>
      <div ref={containerRef} className="will-change-transform">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-3 text-[10px] uppercase tracking-[0.4em] text-violet-300 sm:mb-4 sm:text-xs"
          style={{ textShadow: "0 0 20px rgba(139, 92, 246, 0.5)" }}
        >
          New Collection · 2026
        </motion.p>

        <h1
          className="font-display mb-4 text-4xl font-bold leading-[0.95] tracking-tight sm:mb-5 sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl"
          style={{ textShadow: "0 2px 30px rgba(0, 0, 0, 0.5)" }}
        >
          <StaggerLine text="DREAM BIGGER." delay={0.4} />
          <StaggerLine text="SHOP BOLDER." delay={0.8} gradient />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.2 }}
          className="mb-5 max-w-md text-sm leading-relaxed text-white/85 sm:mb-7 sm:text-base"
          style={{ textShadow: "0 1px 15px rgba(0, 0, 0, 0.6)" }}
        >
          Step into a world of limitless style, where innovation meets elegance.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.5 }}
          className="flex flex-wrap items-center gap-3 sm:gap-4"
        >
          <Link href="/shop">
            <Button
              size="lg"
              className="group relative overflow-hidden text-sm sm:text-base"
              aria-label="Explore Collection"
            >
              <span className="relative z-10 flex items-center gap-2">
                Explore Collection
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Button>
          </Link>

          <Button
            size="lg"
            variant="outline"
            onClick={() => setVideoOpen(true)}
            className="group border-white/20 bg-white/5 text-sm backdrop-blur-md hover:border-violet-400 hover:bg-violet-500/10 sm:text-base"
            aria-label="Watch the Experience"
          >
            <Play className="h-4 w-4 fill-current" />
            Watch the Experience
          </Button>
        </motion.div>
      </div>

      <VideoExperienceModal open={videoOpen} onClose={() => setVideoOpen(false)} />
    </>
  );
}

function StaggerLine({
  text,
  delay,
  gradient = false,
}: {
  text: string;
  delay: number;
  gradient?: boolean;
}) {
  const words = text.split(" ");

  return (
    <span className="block overflow-hidden">
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            duration: 0.8,
            delay: delay + i * 0.12,
            ease: [0.16, 1, 0.3, 1],
          }}
          className={`inline-block ${
            i < words.length - 1 ? "mr-2 sm:mr-3" : ""
          } ${gradient ? "text-gradient-violet" : "text-white"}`}
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}