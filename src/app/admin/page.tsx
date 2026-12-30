"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Package, ShoppingCart, DollarSign, Users } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";

interface Stats { products: number; orders: number; revenue: number; customers: number; }

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    (async () => {
      try {
        const [pRes, oRes] = await Promise.all([fetch("/api/products"), fetch("/api/admin/orders")]);
        const pData = await pRes.json();
        const oData = await oRes.json();
        const orders = oData.orders ?? [];
        const revenue = orders
          .filter((o: { status: string }) => ["paid", "shipped", "delivered"].includes(o.status))
          .reduce((s: number, o: { total: number }) => s + o.total, 0);
        setStats({ products: pData.products?.length ?? 0, orders: orders.length, revenue, customers: 0 });
      } catch (e) { console.error(e); }
    })();
  }, []);

  return (
    <AdminShell>
      <h1 className="mb-8 font-display text-3xl font-bold text-white">Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Package} label="Products" value={stats?.products ?? "—"} />
        <StatCard icon={ShoppingCart} label="Orders" value={stats?.orders ?? "—"} />
        <StatCard icon={DollarSign} label="Revenue" value={stats ? `$${stats.revenue.toLocaleString()}` : "—"} />
        <StatCard icon={Users} label="Customers" value={stats?.customers ?? "—"} />
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <Link href="/admin/products" className="rounded-2xl border border-white/10 bg-velora-ink/60 p-6 transition-all hover:border-violet-400/50">
          <Package className="mb-3 h-6 w-6 text-violet-400" />
          <h2 className="font-display text-lg font-semibold text-white">Manage Products</h2>
          <p className="mt-1 text-sm text-white/50">Add, edit, or delete products.</p>
        </Link>
        <Link href="/admin/orders" className="rounded-2xl border border-white/10 bg-velora-ink/60 p-6 transition-all hover:border-violet-400/50">
          <ShoppingCart className="mb-3 h-6 w-6 text-violet-400" />
          <h2 className="font-display text-lg font-semibold text-white">Manage Orders</h2>
          <p className="mt-1 text-sm text-white/50">View orders and update statuses.</p>
        </Link>
      </div>
    </AdminShell>
  );
}

function StatCard({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string | number }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-velora-ink/60 p-5">
      <div className="flex items-center justify-between">
        <p className="text-[10px] uppercase tracking-wider text-white/40">{label}</p>
        <Icon size={16} className="text-violet-400" />
      </div>
      <p className="mt-3 font-display text-2xl font-bold text-white">{value}</p>
    </div>
  );
}