"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";

/**
 * Orchestrates the overall page scroll: parallax on hero, subtle reveals
 * on all below-fold sections. Complements the per-section Reveal components.
 */
export default function HomeScrollOrchestrator() {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    gsap.registerPlugin(ScrollTrigger);

    // Parallax: hero content fades + moves up as you scroll past
    const hero = document.querySelector("[data-hero-content]") as HTMLElement | null;
    if (hero) {
      gsap.to(hero, {
        yPercent: -15,
        opacity: 0.4,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, [prefersReducedMotion]);

  return null;
}