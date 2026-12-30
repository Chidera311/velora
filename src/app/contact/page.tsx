"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Mail, Phone, MapPin, Send, Check } from "lucide-react";

const CONTACT_INFO = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@velora.dev",
    href: "mailto:hello@velora.dev",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+234 800 VELORA",
    href: "tel:+234800835672",
  },
  {
    icon: MapPin,
    label: "Studio",
    value: "Lagos · Nigeria",
    href: null,
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Phase 10: no backend contact endpoint yet — log the message.
    // Wire to /api/contact or a mail provider later.
    console.info("Contact form submission (no backend yet):", form);
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-velora-black pt-32 pb-24">
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <div className="mb-12 text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-violet-400">
              Get in Touch
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-6xl">
              Contact Us
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-sm text-white/60">
              Questions about an order, a product, or a collaboration? We&apos;re
              here.
            </p>
          </div>

          <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-white/10 bg-velora-ink/60 p-8"
            >
              <h2 className="mb-6 font-display text-xl font-semibold text-white">
                Send us a message
              </h2>

              <div className="space-y-4">
                <input
                  type="text"
                  required
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-white/40 outline-none focus:border-violet-500/50"
                />
                <input
                  type="email"
                  required
                  placeholder="Your email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-white/40 outline-none focus:border-violet-500/50"
                />
                <textarea
                  required
                  placeholder="Your message"
                  rows={6}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-white/40 outline-none focus:border-violet-500/50"
                />
              </div>

              <button
                type="submit"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-3.5 text-sm font-semibold uppercase tracking-wider text-white"
              >
                {sent ? (
                  <>
                    <Check size={14} /> Message sent
                  </>
                ) : (
                  <>
                    <Send size={14} /> Send Message
                  </>
                )}
              </button>

              {sent && (
                <p className="mt-4 text-xs text-violet-400">
                  Thanks — we&apos;ll be in touch shortly.
                </p>
              )}
            </form>

            {/* Contact info */}
            <aside className="space-y-4">
              {CONTACT_INFO.map((c) => {
                const Icon = c.icon;
                return (
                  <div
                    key={c.label}
                    className="rounded-2xl border border-white/10 bg-velora-ink/60 p-6"
                  >
                    <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
                      <Icon size={18} />
                    </div>
                    <p className="text-xs uppercase tracking-wider text-white/40">
                      {c.label}
                    </p>
                    {c.href ? (
                      <a
                        href={c.href}
                        className="mt-1 block text-sm font-medium text-white hover:text-violet-300"
                      >
                        {c.value}
                      </a>
                    ) : (
                      <p className="mt-1 text-sm font-medium text-white">
                        {c.value}
                      </p>
                    )}
                  </div>
                );
              })}

              <div className="rounded-2xl border border-violet-500/20 bg-gradient-to-br from-violet-950/40 to-black p-6">
                <p className="text-sm leading-relaxed text-white/70">
                  <strong className="text-white">Response time:</strong> We
                  typically reply within 24 hours on business days. For urgent
                  order issues, include your order ID.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}