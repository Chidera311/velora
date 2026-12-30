"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { ArrowLeft, Lock, CreditCard } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import { useCartStore } from "@/store/cart";

export default function CheckoutPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);

  const [form, setForm] = useState({
    line1: "",
    line2: "",
    city: "",
    state: "",
    postalCode: "",
    country: "Nigeria",
    phone: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const shipping = subtotal > 500 || subtotal === 0 ? 0 : 25;
  const total = subtotal + shipping;

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login?callbackUrl=/checkout");
  }, [status, router]);

  useEffect(() => {
    if (items.length === 0 && status === "authenticated") {
      router.push("/cart");
    }
  }, [items.length, status, router]);

  if (status === "loading" || !session?.user) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({
            productId: i.id,
            name: i.name,
            image: i.image,
            price: i.price,
            quantity: i.quantity,
          })),
          subtotal,
          shipping,
          total,
          email: session.user?.email ?? "",
          address: form,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Could not create order");
        setSubmitting(false);
        return;
      }

      if (data.authorizationUrl) {
        clearCart();
        window.location.href = data.authorizationUrl;
      } else {
        clearCart();
        router.push(`/order-confirmation?orderId=${data.orderId}&pending=1`);
      }
    } catch (err) {
      console.error(err);
      setError("Something went wrong. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-velora-black pt-32 pb-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <Link
            href="/cart"
            className="mb-8 inline-flex items-center gap-2 text-xs uppercase tracking-wider text-white/50 hover:text-violet-400"
          >
            <ArrowLeft size={14} /> Back to Cart
          </Link>

          <h1 className="mb-10 font-display text-4xl font-bold text-white">
            Checkout
          </h1>

          <div className="grid gap-10 lg:grid-cols-[1fr_400px]">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="rounded-2xl border border-white/10 bg-velora-ink/60 p-6">
                <h2 className="mb-4 font-display text-lg font-semibold text-white">
                  Shipping Address
                </h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    required
                    placeholder="Address line 1"
                    value={form.line1}
                    onChange={(e) => setForm({ ...form, line1: e.target.value })}
                    className="col-span-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-white/40 outline-none focus:border-violet-500/50"
                  />
                  <input
                    placeholder="Address line 2 (optional)"
                    value={form.line2}
                    onChange={(e) => setForm({ ...form, line2: e.target.value })}
                    className="col-span-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-white/40 outline-none focus:border-violet-500/50"
                  />
                  <input
                    required
                    placeholder="City"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-white/40 outline-none focus:border-violet-500/50"
                  />
                  <input
                    required
                    placeholder="State"
                    value={form.state}
                    onChange={(e) => setForm({ ...form, state: e.target.value })}
                    className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-white/40 outline-none focus:border-violet-500/50"
                  />
                  <input
                    placeholder="Postal code (optional)"
                    value={form.postalCode}
                    onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                    className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-white/40 outline-none focus:border-violet-500/50"
                  />
                  <input
                    required
                    placeholder="Country"
                    value={form.country}
                    onChange={(e) => setForm({ ...form, country: e.target.value })}
                    className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-white/40 outline-none focus:border-violet-500/50"
                  />
                  <input
                    placeholder="Phone (optional)"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="col-span-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-white/40 outline-none focus:border-violet-500/50"
                  />
                </div>
              </div>

              {error && (
                <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white shadow-[0_4px_15px_rgba(139,92,246,0.4)] transition-all hover:shadow-[0_4px_25px_rgba(139,92,246,0.6)] disabled:opacity-60"
              >
                <CreditCard size={16} />
                {submitting ? "Processing..." : `Pay $${total.toLocaleString()}`}
              </button>

              <p className="flex items-center justify-center gap-1.5 text-[10px] uppercase tracking-wider text-white/40">
                <Lock size={10} /> Secure checkout Â· Powered by Paystack
              </p>
            </form>

            <aside className="h-fit rounded-2xl border border-white/10 bg-velora-ink/60 p-6">
              <h2 className="mb-4 font-display text-lg font-semibold text-white">
                Order Summary
              </h2>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item.id} className="flex justify-between text-sm">
                    <span className="text-white/70">
                      {item.name} Ã— {item.quantity}
                    </span>
                    <span className="text-white">
                      ${(item.price * item.quantity).toLocaleString()}
                    </span>
                  </li>
                ))}
              </ul>
              <dl className="mt-6 space-y-2 border-t border-white/10 pt-4 text-sm">
                <div className="flex justify-between">
                  <dt className="text-white/60">Subtotal</dt>
                  <dd className="text-white">${subtotal.toLocaleString()}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-white/60">Shipping</dt>
                  <dd className="text-white">
                    {shipping === 0 ? "Free" : `$${shipping}`}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-white/10 pt-3">
                  <dt className="font-semibold text-white">Total</dt>
                  <dd className="font-display text-xl font-bold text-white">
                    ${total.toLocaleString()}
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </main>
    </>
  );
}