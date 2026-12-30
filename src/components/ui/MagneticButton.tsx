"use client";

import { useRef, ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "ghost";
}

export default function MagneticButton({
  children,
  className = "",
  onClick,
  href,
  variant = "primary",
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    ref.current.style.transform = `translate(${x * 0.18}px, ${y * 0.18}px)`;
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = "translate(0px, 0px)";
  };

  const base =
    "inline-flex items-center justify-center rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-colors duration-300";
  const styles =
    variant === "primary"
      ? "bg-velora-electric text-white shadow-glow hover:bg-velora-purple"
      : "border border-zinc-700 text-zinc-200 hover:border-velora-electric hover:text-white";

  const content = (
    <span className="relative z-10 flex items-center gap-2">{children}</span>
  );

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block transition-transform duration-300 ease-out will-change-transform"
    >
      {href ? (
        <a href={href} className={`${base} ${styles} ${className}`}>
          {content}
        </a>
      ) : (
        <motion.button
          type="button"
          onClick={onClick}
          whileTap={{ scale: 0.97 }}
          className={`${base} ${styles} ${className}`}
        >
          {content}
        </motion.button>
      )}
    </div>
  );
}