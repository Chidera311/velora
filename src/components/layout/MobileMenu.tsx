"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Collections", href: "/collections" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm lg:hidden"
          />
          <motion.aside
            key="panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.45, ease: [0.65, 0, 0.35, 1] }}
            className="fixed inset-y-0 right-0 z-[70] flex w-[82%] max-w-sm flex-col bg-velora-ink p-8 shadow-2xl lg:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl font-bold text-white">
                VELORA
              </span>
              <button
                aria-label="Close menu"
                onClick={onClose}
                className="text-zinc-300 hover:text-white"
              >
                <X size={22} />
              </button>
            </div>

            <ul className="mt-12 flex flex-col gap-7">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className="font-display text-3xl font-semibold text-zinc-200 transition-colors hover:text-velora-purple"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-auto border-t border-zinc-800 pt-6 text-xs uppercase tracking-[0.25em] text-zinc-500">
              Dream Bigger · Shop Bolder
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}