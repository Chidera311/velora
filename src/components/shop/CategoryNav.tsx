"use client";

import { motion } from "framer-motion";
import { CATEGORIES, type Category } from "@/config/products";

interface Props {
  active: Category | "all";
  onChange: (category: Category | "all") => void;
}

export default function CategoryNav({ active, onChange }: Props) {
  return (
    <div className="relative">
      <div className="flex flex-wrap items-center gap-2 sm:gap-3 lg:gap-6">
        {CATEGORIES.map((cat, i) => {
          const isActive = cat.value === active;
          return (
            <motion.button
              key={cat.value}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 + i * 0.05 }}
              onClick={() => onChange(cat.value)}
              className={`relative px-4 py-2 text-xs font-medium tracking-[0.2em] uppercase transition-colors duration-300 ${
                isActive
                  ? "text-white"
                  : "text-white/50 hover:text-white/80"
              }`}
            >
              {cat.label}
              {isActive && (
                <motion.span
                  layoutId="category-underline"
                  className="absolute -bottom-1 left-4 right-4 h-px bg-violet-400"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Divider line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-white/10" />
    </div>
  );
}
