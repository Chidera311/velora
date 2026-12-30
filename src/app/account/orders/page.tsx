"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Package, ArrowLeft } from "lucide-react";
import Navbar from "@/components/layout/Navbar";

interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string | null;
}

interface Order {
  id: string;
  status: string;
  subtotal: number;
  shipping: number;
  total: number;
  reference: string | null;
  createdAt: string;
  items: OrderItem[];
}

const STATUS_COLORS: Record<string, string> = {
  pending: "text-amber-400 border-amber-400/40",
  paid: "text-green-400 border-green-400/40",
  shipped: "text-blue-400 border-blue-400/40",
  delivered: "text-violet-400 border-violet-400/40",
  cancelled: "text-red-400 border-red-400/40",
};

export default function OrdersPage() {
  const router = useRouter();
  const { status } = useSession();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login?callbackUrl=/account/orders");
  }, [status, router]);

  useEffect(() => {
    if (status !== "authenticated") return;
    (async () => {
      try {
        const res = await fetch("/api/orders");
        const data = await res.json();
        setOrders(data.orders ?? []);
      } catch {
        setOrders([]);
      } finally {
        setLoading(false);
      }
    })();
  }, [status]);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-velora-black pt-32 pb-24">
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <Link
            href="/account"
            className="mb-8 inline-flex items-center gap-2 text-xs uppercase tracking-wider text-white/50 hover:text-violet-400"
          >
            <ArrowLeft size={14} /> Back to Account
          </Link>

          <h1 className="mb-10 font-display text-4xl font-bold text-white">
            Order History
          </h1>

          {loading ? (
            <p className="text-sm text-white/50">Loading orders...</p>
          ) : orders.length === 0 ? (
            <div className="rounded-3xl border border-white/5 bg-velora-ink/50 p-12 text-center">
              <Package className="mx-auto h-12 w-12 text-white/30" />
              <h2 className="mt-4 font-display text-xl font-semibold text-white">
                No orders yet
              </h2>
              <p className="mt-2 text-sm text-white/50">
                Once you place an order, it will appear here.
              </p>
              <Link
                href="/shop"
                className="mt-6 inline-flex rounded-full bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white"
              >
                Start Shopping
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {orders.map((order) => (
                <li
                  key={order.id}
                  className="rounded-2xl border border-white/10 bg-velora-ink/60 p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="font-mono text-xs text-white/40">
                        Order {order.id.slice(0, 8)}
                      </p>
                      <p className="mt-1 text-sm text-white/60">
                        {new Date(order.createdAt).toLocaleDateString()} ·{" "}
                        {order.items.length} item
                        {order.items.length === 1 ? "" : "s"}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span
                        className={`rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-wider ${
                          STATUS_COLORS[order.status] ?? "text-white/60 border-white/20"
                        }`}
                      >
                        {order.status}
                      </span>
                      <span className="font-display text-lg font-bold text-white">
                        ${order.total.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                    {order.items.map((item) => (
                      <li key={item.id} className="flex justify-between text-sm">
                        <span className="text-white/70">
                          {item.name} × {item.quantity}
                        </span>
                        <span className="text-white">
                          ${(item.price * item.quantity).toLocaleString()}
                        </span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          )}
        </div>
      </main>
    </>
  );
}