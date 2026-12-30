"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { Instagram, Twitter, Youtube, Linkedin } from "@/components/ui/BrandIcons";
import HeroScene from "@/components/hero/HeroScene";
import HeroText from "@/components/hero/HeroText";

const SLIDES = ["01", "02", "03", "04"];

const CATEGORY_CARDS = [
  {
    name: "Fashion",
    tagline: "Wear the future",
    href: "/shop?category=fashion",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Accessories",
    tagline: "Complete your look",
    href: "/shop?category=accessories",
    image:
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Tech",
    tagline: "Smarter. Sleeker.",
    href: "/shop?category=tech",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=600&q=80",
  },
  {
    name: "Fragrances",
    tagline: "Leave a lasting impression",
    href: "/shop?category=fragrance",
    image:
      "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=600&q=80",
  },
];

const SOCIALS = [
  { Icon: Instagram, href: "https://instagram.com" },
  { Icon: Twitter, href: "https://twitter.com" },
  { Icon: Youtube, href: "https://youtube.com" },
  { Icon: Linkedin, href: "https://linkedin.com" },
];

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState("01");

  return (
    <section className="relative h-[100svh] min-h-[720px] w-full overflow-hidden bg-velora-black">
      <HeroScene />

      <div className="hero-vignette pointer-events-none absolute inset-0 z-[1]" />

      {/* Left content block */}
      <div className="relative z-20 mx-auto flex h-full max-w-[1600px] px-6 lg:px-12">
        <div className="flex w-full flex-col justify-center pt-24 pb-20 lg:w-1/2 lg:pb-0">
          <span className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-violet-500/40 bg-violet-500/10 px-4 py-1.5 text-[10px] font-medium uppercase tracking-[0.25em] text-violet-200 backdrop-blur">
            <Sparkles size={12} className="text-violet-400" />
            Premium Lifestyle Brand
          </span>

          <HeroText />
        </div>
      </div>

      {/* Slide counter */}
      <div className="absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 flex-col items-center gap-4 lg:flex">
        {SLIDES.map((num) => (
          <button
            key={num}
            onClick={() => setActiveSlide(num)}
            className={`font-display text-xs tracking-[0.2em] transition-all duration-300 ${
              activeSlide === num
                ? "text-white"
                : "text-white/40 hover:text-white/70"
            }`}
          >
            {num}
            {activeSlide === num && (
              <span className="ml-2 inline-block h-px w-6 bg-violet-400 align-middle" />
            )}
          </button>
        ))}
      </div>

      {/* Vertical "SCROLL TO EXPLORE" */}
      <div className="absolute left-4 top-1/2 z-10 hidden -translate-y-1/2 items-center gap-3 lg:flex">
        <span className="h-10 w-px bg-white/30" />
        <span
          className="text-[10px] uppercase tracking-[0.4em] text-white/60"
          style={{ writingMode: "vertical-rl" }}
        >
          Scroll to explore
        </span>
      </div>

      {/* Desktop category cards strip */}
      <div className="absolute inset-x-0 bottom-4 z-10 mx-auto hidden max-w-[1400px] px-6 lg:block">
        <div className="grid grid-cols-4 gap-4">
          {CATEGORY_CARDS.map((cat) => (
            <Link
              key={cat.name}
              href={cat.href}
              className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-white/10 bg-black/40 p-4 backdrop-blur-xl transition-all duration-500 hover:border-violet-400/50 hover:bg-black/60"
            >
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-display text-base font-semibold text-white">
                  {cat.name}
                </div>
                <div className="truncate text-xs text-white/60">
                  {cat.tagline}
                </div>
              </div>
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-white/80 transition-all duration-300 group-hover:border-violet-400 group-hover:bg-violet-500/20 group-hover:text-white">
                <ArrowRight size={14} />
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Mobile category cards ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Â horizontal scroll */}
      <div className="absolute inset-x-0 bottom-4 z-10 px-6 lg:hidden">
        <div className="flex gap-3 overflow-x-auto pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {CATEGORY_CARDS.map((cat) => (
            <Link
              key={cat.name}
              href={cat.href}
              className="group flex shrink-0 items-center gap-3 rounded-2xl border border-white/10 bg-black/40 p-3 backdrop-blur-xl"
            >
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <div className="font-display text-sm font-semibold text-white">
                  {cat.name}
                </div>
                <div className="text-[10px] text-white/60">{cat.tagline}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom-left socials */}
      <div className="absolute bottom-6 left-6 z-10 hidden items-center gap-5 lg:flex">
        {SOCIALS.map(({ Icon, href }, i) => (
          <a
            key={i}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/50 transition-colors hover:text-violet-400"
          >
            <Icon size={18} />
          </a>
        ))}
      </div>

      {/* Bottom-right trust bar */}
      <div className="absolute bottom-6 right-6 z-10 hidden lg:flex">
        <div className="flex items-center gap-6 rounded-full border border-white/10 bg-black/40 px-6 py-3 text-[10px] uppercase tracking-[0.15em] text-white/70 backdrop-blur-xl">
          <span className="flex items-center gap-2">
            <Sparkles size={12} className="text-violet-400" />
            Free Shipping Worldwide
          </span>
          <span className="h-3 w-px bg-white/20" />
          <span>Secure Payments</span>
          <span className="h-3 w-px bg-white/20" />
          <span>24/7 Support</span>
        </div>
      </div>
    </section>
  );
}