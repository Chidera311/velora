"use client";

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, X, ShoppingBag, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useCartStore } from "@/store/cart";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80&auto=format&fit=crop";

export default function CartPage() {
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const clearCart = useCartStore((s) => s.clearCart);

  const subtotal = items.reduce((sum, it) => sum + it.price * it.quantity, 0);
  const shipping = subtotal > 500 || subtotal === 0 ? 0 : 25;
  const total = subtotal + shipping;

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-velora-black pt-32 pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-10">
            <p className="text-xs uppercase tracking-[0.3em] text-violet-400">
              Your Bag
            </p>
            <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
              Shopping Cart
            </h1>
          </div>

          {items.length === 0 ? (
            <EmptyCart />
          ) : (
            <div className="grid gap-10 lg:grid-cols-[1fr_380px]">
              <div>
                <div className="mb-6 flex items-center justify-between">
                  <p className="text-sm text-white/50">
                    {items.length} {items.length === 1 ? "item" : "items"}
                  </p>
                  <button
                    onClick={clearCart}
                    className="text-xs uppercase tracking-wider text-white/40 hover:text-red-400"
                  >
                    Clear cart
                  </button>
                </div>

                <ul className="space-y-4">
                  <AnimatePresence>
                    {items.map((item) => (
                      <motion.li
                        key={item.id}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -40 }}
                        transition={{ duration: 0.3 }}
                        className="flex gap-4 rounded-2xl border border-white/5 bg-velora-ink/50 p-4 backdrop-blur"
                      >
                        <Link
                          href={`/shop/${item.slug}`}
                          className="relative h-28 w-24 flex-shrink-0 overflow-hidden rounded-xl border border-white/10 bg-black"
                        >
                          <Image
                            src={item.image || FALLBACK_IMAGE}
                            alt={item.name}
                            fill
                            unoptimized
                            sizes="96px"
                            className="object-cover"
                          />
                        </Link>

                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <Link
                                href={`/shop/${item.slug}`}
                                className="font-display text-lg font-semibold text-white hover:text-violet-300"
                              >
                                {item.name}
                              </Link>
                              <p className="mt-1 text-xs uppercase tracking-wider text-white/40">
                                {item.category}
                              </p>
                            </div>
                            <button
                              onClick={() => removeItem(item.id)}
                              aria-label="Remove item"
                              className="text-white/40 transition-colors hover:text-red-400"
                            >
                              <X size={16} />
                            </button>
                          </div>

                          <div className="mt-auto flex items-center justify-between">
                            <div className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-0.5">
                              <button
                                onClick={() =>
                                  updateQuantity(item.id, item.quantity - 1)
                                }
                                aria-label="Decrease quantity"
                                className="flex h-7 w-7 items-center justify-center rounded-full text-white/70 hover:bg-white/10"
                              >
                                <Minus size={12} />
                              </button>
                              <span className="w-8 text-center text-sm font-semibold text-white">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(item.id, item.quantity + 1)
                                }
                                aria-label="Increase quantity"
                                className="flex h-7 w-7 items-center justify-center rounded-full text-white/70 hover:bg-white/10"
                              >
                                <Plus size={12} />
                              </button>
                            </div>

                            <p className="font-display text-lg font-semibold text-white">
                              ${(item.price * item.quantity).toLocaleString()}
                            </p>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
              </div>

              <aside className="h-fit rounded-2xl border border-white/10 bg-velora-ink/60 p-6 backdrop-blur lg:sticky lg:top-28">
                <h2 className="font-display text-xl font-semibold text-white">
                  Order Summary
                </h2>

                <dl className="mt-6 space-y-3 text-sm">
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

                <Link
                  href="/checkout"
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-4 text-sm font-semibold uppercase tracking-wider text-white shadow-[0_4px_15px_rgba(139,92,246,0.4)] transition-all hover:shadow-[0_4px_25px_rgba(139,92,246,0.6)]"
                >
                  Proceed to Checkout
                  <ArrowRight size={16} />
                </Link>

                <Link
                  href="/shop"
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-white/15 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white/70 hover:border-violet-400 hover:text-white"
                >
                  Continue Shopping
                </Link>
              </aside>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}

function EmptyCart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center rounded-3xl border border-white/5 bg-velora-ink/50 py-24 text-center"
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-white/5">
        <ShoppingBag className="h-6 w-6 text-white/40" />
      </div>
      <h2 className="mt-6 font-display text-2xl font-semibold text-white">
        Your cart is empty
      </h2>
      <p className="mt-2 max-w-sm text-sm text-white/50">
        Looks like you haven&apos;t added anything yet. Explore the collection
        and find something extraordinary.
      </p>
      <Link
        href="/shop"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white"
      >
        Start Shopping <ArrowRight size={14} />
      </Link>
    </motion.div>
  );
}