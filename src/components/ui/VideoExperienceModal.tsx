"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function VideoExperienceModal({ open, onClose }: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-xl"
          onClick={onClose}
        >
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute right-6 top-6 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white transition-all hover:border-violet-400 hover:bg-violet-500/20"
          >
            <X size={20} />
          </button>

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative aspect-video w-[90vw] max-w-6xl overflow-hidden rounded-2xl border border-violet-500/30 bg-black shadow-[0_0_80px_rgba(139,92,246,0.35)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Cinematic placeholder — replace with a real <video> once you add /public/videos/experience.mp4 */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 bg-gradient-to-br from-violet-950 via-black to-black">
              <div className="pointer-events-none absolute inset-0 opacity-40">
                <div className="absolute left-1/2 top-1/2 h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-600/20 blur-[120px]" />
              </div>

              <motion.div
                animate={{ scale: [1, 1.08, 1], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="relative z-10 h-32 w-32 rounded-full border-2 border-violet-400"
              >
                <div className="absolute inset-4 rounded-full border border-violet-300/60" />
                <div className="absolute inset-8 rounded-full bg-violet-500/30 blur-md" />
              </motion.div>

              <div className="relative z-10 text-center">
                <p className="font-display text-xs uppercase tracking-[0.4em] text-violet-300">
                  VELORA · The Experience
                </p>
                <p className="mt-3 max-w-md text-sm text-white/60">
                  Add your video at{" "}
                  <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs">
                    public/videos/experience.mp4
                  </code>{" "}
                  and it will play here automatically.
                </p>
              </div>
            </div>

            {/* Once you add the video, uncomment this and delete the placeholder above:
            <video
              src="/videos/experience.mp4"
              autoPlay
              controls
              className="absolute inset-0 h-full w-full object-cover"
            />
            */}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}