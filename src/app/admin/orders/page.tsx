"use client";

import { useEffect, useState } from "react";
import AdminShell from "@/components/admin/AdminShell";

interface Order {
  id: string;
  status: string;
  total: number;
  createdAt: string;
  items: { id: string; name: string; price: number; quantity: number }[];
  user: { email: string; name: string | null };
}

const STATUSES = ["pending", "paid", "shipped", "delivered", "cancelled"];
const COLORS: Record<string, string> = {
  pending: "text-amber-400 border-amber-400/40",
  paid: "text-green-400 border-green-400/40",
  shipped: "text-blue-400 border-blue-400/40",
  delivered: "text-violet-400 border-violet-400/40",
  cancelled: "text-red-400 border-red-400/40",
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/orders");
      const data = await res.json();
      setOrders(data.orders ?? []);
    } catch { setOrders([]); } finally { setLoading(false); }
  }

  useEffect(() => { load(); }, []);

  async function updateStatus(id: string, status: string) {
    const res = await fetch(`/api/admin/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    if (res.ok) load();
  }

  return (
    <AdminShell>
      <h1 className="mb-8 font-display text-3xl font-bold text-white">Orders</h1>
      {loading ? (
        <p className="text-sm text-white/50">Loading...</p>
      ) : orders.length === 0 ? (
        <p className="text-sm text-white/50">No orders yet.</p>
      ) : (
        <ul className="space-y-4">
          {orders.map((o) => (
            <li key={o.id} className="rounded-2xl border border-white/10 bg-velora-ink/60 p-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-xs text-white/40">{o.id.slice(0, 8)}</p>
                  <p className="mt-1 text-sm text-white/70">{o.user?.email ?? "—"}</p>
                  <p className="text-xs text-white/40">{new Date(o.createdAt).toLocaleString()}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-wider ${COLORS[o.status] ?? "text-white/60 border-white/20"}`}>
                    {o.status}
                  </span>
                  <span className="font-display text-lg font-bold text-white">${o.total.toLocaleString()}</span>
                </div>
              </div>
              <ul className="mt-3 space-y-1 border-t border-white/10 pt-3 text-sm">
                {o.items.map((it) => (
                  <li key={it.id} className="flex justify-between text-white/70">
                    <span>{it.name} × {it.quantity}</span>
                    <span className="text-white">${(it.price * it.quantity).toLocaleString()}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center gap-2">
                <span className="text-xs text-white/40">Status:</span>
                <select
                  value={o.status}
                  onChange={(e) => updateStatus(o.id, e.target.value)}
                  className="rounded-full border border-white/15 bg-white/[0.03] px-3 py-1.5 text-xs text-white outline-none focus:border-violet-500/50"
                >
                  {STATUSES.map((s) => <option key={s} value={s} className="bg-black">{s}</option>)}
                </select>
              </div>
            </li>
          ))}
        </ul>
      )}
    </AdminShell>
  );
}