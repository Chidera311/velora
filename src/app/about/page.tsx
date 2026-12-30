import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Sparkles, Zap, Shield, Globe, Award, Users } from "lucide-react";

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

const STATS = [
  { icon: Globe, value: "40+", label: "Countries served" },
  { icon: Users, value: "50K+", label: "Customers worldwide" },
  { icon: Award, value: "4.9", label: "Average rating" },
  { icon: Sparkles, value: "2026", label: "Founded" },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-velora-black pt-32 pb-24">
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          {/* Hero */}
          <div className="text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-violet-400">
              Our Story
            </p>
            <h1 className="mt-4 font-display text-4xl font-bold leading-tight text-white sm:text-6xl">
              Dream Bigger.
              <br />
              <span className="text-gradient-violet">Shop Bolder.</span>
            </h1>
            <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-white/70">
              VELORA exists at the intersection of luxury and innovation. We
              design for those who refuse to blend in — those who see the
              future before it arrives and want to live in it now.
            </p>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {STATS.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.label}
                  className="rounded-2xl border border-white/10 bg-velora-ink/60 p-6 text-center"
                >
                  <Icon className="mx-auto mb-3 h-5 w-5 text-violet-400" />
                  <p className="font-display text-2xl font-bold text-white">
                    {s.value}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-wider text-white/50">
                    {s.label}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Pillars */}
          <div className="mt-20">
            <h2 className="text-center font-display text-3xl font-bold text-white sm:text-4xl">
              What we stand for
            </h2>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {PILLARS.map((p) => {
                const Icon = p.icon;
                return (
                  <div
                    key={p.title}
                    className="rounded-2xl border border-white/10 bg-velora-ink/60 p-7"
                  >
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
                      <Icon size={22} />
                    </div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      {p.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/60">
                      {p.text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Manifesto */}
          <div className="mt-20 rounded-3xl border border-violet-500/20 bg-gradient-to-br from-violet-950/40 via-black to-black p-10 text-center">
            <p className="mx-auto max-w-3xl font-display text-xl leading-relaxed text-white/90 sm:text-2xl">
              &ldquo;We don&apos;t make products. We make statements. Every
              VELORA piece is designed to make the person who wears it feel
              unmistakably, permanently different.&rdquo;
            </p>
            <p className="mt-6 text-xs uppercase tracking-[0.3em] text-violet-400">
              — The VELORA Studio
            </p>
          </div>

          {/* CTA */}
          <div className="mt-16 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/shop"
              className="rounded-full bg-gradient-to-r from-violet-600 to-purple-600 px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-white"
            >
              Explore the Collection
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-white/15 px-8 py-3.5 text-sm font-semibold uppercase tracking-wider text-white/80 hover:border-violet-400 hover:text-white"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}