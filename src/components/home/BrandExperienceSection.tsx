"use client";

import Reveal from "@/components/ui/Reveal";
import { Sparkles, Shield, Zap } from "lucide-react";

const PILLARS = [
  {
    icon: Sparkles,
    title: "Crafted Obsession",
    text: "Every VELORA piece is engineered with obsessive attention to detail — from material science to the final stitch.",
  },
  {
    icon: Zap,
    title: "Future-Forward",
    text: "We fuse fashion with technology to design products that feel like they belong to the next decade.",
  },
  {
    icon: Shield,
    title: "Uncompromised",
    text: "Premium materials, verified authenticity, and a shopping experience built on trust.",
  },
];

export default function BrandExperienceSection() {
  return (
    <section id="experience" className="relative overflow-hidden bg-velora-ink py-28">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-velora-electric/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs uppercase tracking-[0.3em] text-velora-purple">
              The VELORA Identity
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              Not just products.
              <br />
              <span className="text-gradient-velora">A new standard.</span>
            </h2>
            <p className="mt-6 text-base text-zinc-400">
              VELORA exists at the intersection of luxury and innovation. We
              design for those who refuse to blend in — those who dream bigger
              and shop bolder.
            </p>
          </div>
        </Reveal>

        <div className="mt-20 grid grid-cols-1 gap-8 md:grid-cols-3">
          {PILLARS.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delay={i * 0.12}>
                <div className="glass-panel rounded-2xl p-8 transition-all duration-500 hover:border-velora-electric/40 hover:shadow-glow-sm">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-velora-electric/15 text-velora-purple">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    {pillar.text}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}