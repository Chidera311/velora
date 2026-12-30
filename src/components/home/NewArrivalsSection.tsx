"use client";

import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/ui/Reveal";

const ARRIVALS = [
  {
    id: "n1",
    name: "Eclipse Tech Jacket",
    price: "₦210,000",
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=800&q=80",
    span: "lg:col-span-2 lg:row-span-2",
  },
  {
    id: "n2",
    name: "Prism Sunglasses",
    price: "₦85,000",
    image:
      "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80",
    span: "",
  },
  {
    id: "n3",
    name: "Obsidian Backpack",
    price: "₦125,000",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
    span: "",
  },
];

export default function NewArrivalsSection() {
  return (
    <section id="new-arrivals" className="relative bg-velora-black py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <div className="mb-14 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] text-velora-purple">
                Just Dropped
              </span>
              <h2 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
                New Arrivals
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-sm font-medium text-velora-purple hover:text-white"
            >
              View all →
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:auto-rows-[280px]">
          {ARRIVALS.map((item, i) => (
            <Reveal key={item.id} delay={i * 0.1} className={item.span}>
              <Link
                href={`/product/${item.id}`}
                className="group relative block h-full min-h-[280px] overflow-hidden rounded-2xl border border-white/5"
              >
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-white">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-sm text-zinc-300">{item.price}</p>
                  </div>
                  <span className="text-velora-purple opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    →
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}