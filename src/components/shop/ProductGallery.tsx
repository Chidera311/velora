"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80&auto=format&fit=crop";

interface Props {
  images: string[];
  name: string;
}

export default function ProductGallery({ images, name }: Props) {
  const list = images.length > 0 ? images : [FALLBACK_IMAGE];
  const [active, setActive] = useState(0);
  const [errorIds, setErrorIds] = useState<number[]>([]);
  const [direction, setDirection] = useState(1);

  const currentSrc = errorIds.includes(active) ? FALLBACK_IMAGE : list[active];

  const go = (dir: 1 | -1) => {
    setDirection(dir);
    setActive((i) => (i + dir + list.length) % list.length);
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Main image */}
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0f]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={{ opacity: 0, x: direction * 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -40 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={currentSrc}
              alt={`${name} — image ${active + 1}`}
              fill
              unoptimized
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              onError={() => setErrorIds((prev) => [...prev, active])}
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>

        {/* Arrows */}
        {list.length > 1 && (
          <>
            <button
              onClick={() => go(-1)}
              aria-label="Previous image"
              className="absolute left-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md transition-all hover:border-violet-400 hover:bg-violet-500/20"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Next image"
              className="absolute right-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-md transition-all hover:border-violet-400 hover:bg-violet-500/20"
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}

        {/* Dots */}
        {list.length > 1 && (
          <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
            {list.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to image ${i + 1}`}
                onClick={() => {
                  setDirection(i > active ? 1 : -1);
                  setActive(i);
                }}
                className={`h-1.5 rounded-full transition-all ${
                  i === active ? "w-6 bg-violet-400" : "w-1.5 bg-white/40"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {list.length > 1 && (
        <div className="flex gap-3">
          {list.map((src, i) => {
            const thumbSrc = errorIds.includes(i) ? FALLBACK_IMAGE : src;
            return (
              <button
                key={i}
                onClick={() => {
                  setDirection(i > active ? 1 : -1);
                  setActive(i);
                }}
                className={`relative aspect-square h-20 w-20 overflow-hidden rounded-xl border transition-all ${
                  i === active
                    ? "border-violet-400 shadow-[0_0_20px_rgba(168,85,247,0.4)]"
                    : "border-white/10 opacity-60 hover:opacity-100"
                }`}
              >
                <Image
                  src={thumbSrc}
                  alt={`${name} thumbnail ${i + 1}`}
                  fill
                  unoptimized
                  sizes="80px"
                  onError={() =>
                    setErrorIds((prev) =>
                      prev.includes(i) ? prev : [...prev, i]
                    )
                  }
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}