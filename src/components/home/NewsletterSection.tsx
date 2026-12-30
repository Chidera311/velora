"use client";

import { useState } from "react";
import Reveal from "@/components/ui/Reveal";
import { ArrowRight, Check } from "lucide-react";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;
    console.info("Newsletter signup (to be wired in Phase 7):", email);
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section id="newsletter" className="relative bg-velora-black py-28">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <Reveal>
          <span className="text-xs uppercase tracking-[0.3em] text-velora-purple">
            Stay in the Loop
          </span>
          <h2 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
            Join the Inner Circle
          </h2>
          <p className="mx-auto mt-4 max-w-md text-sm text-zinc-400">
            Early access to drops, private offers, and stories from the VELORA
            studio.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="flex-1 rounded-full border border-zinc-800 bg-velora-ink px-5 py-3.5 text-sm text-white placeholder-zinc-500 outline-none transition-colors focus:border-velora-electric"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-velora-electric px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-velora-purple"
            >
              {submitted ? (
                <>
                  <Check size={16} /> Subscribed
                </>
              ) : (
                <>
                  Subscribe <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          {submitted && (
            <p className="mt-4 text-xs text-velora-purple">
              You're in. Welcome to the inner circle.
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}