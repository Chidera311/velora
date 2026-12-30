"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import Shop3DObject from "./Shop3DObject";

export default function ShopHeader() {
  return (
    <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-20 overflow-hidden">
      {/* Purple radial glow behind */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(139, 92, 246, 0.15) 0%, transparent 70%)",
        }}
      />

      {/* 3D object on the right side (desktop only — hidden on mobile) */}
      <div className="hidden lg:block absolute right-0 top-0 bottom-0 w-1/2 pointer-events-none">
        <Shop3DObject />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-10 relative z-10">
        {/* Breadcrumb */}
        <motion.nav
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-white/40 mb-6"
          aria-label="Breadcrumb"
        >
          <Link href="/" className="hover:text-violet-400 transition-colors duration-300">
            Home
          </Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-white/70">Shop</span>
        </motion.nav>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[0.95]"
        >
          <span className="text-gradient-chrome">SHOP</span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="mt-4 text-base md:text-lg text-white/60 max-w-xl leading-relaxed"
        >
          Discover the VELORA universe — a curated collection of fashion, accessories,
          technology, and fragrances crafted for those who dream bigger.
        </motion.p>
      </div>
    </section>
  );
}

