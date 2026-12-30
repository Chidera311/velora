"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Plus, Trash2 } from "lucide-react";
import AdminShell from "@/components/admin/AdminShell";

interface Product {
  id: string; name: string; slug: string; category: string;
  price: number; image: string; inStock: boolean;
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/products");
      const data = await res.json();
      setProducts(data.products ?? []);
    } catch { setProducts([]); } finally { setLoading(false); }
  }

  useEffect(() => { load(); }, []);

  async function handleDelete(id: string) {
    if (!confirm("Delete this product?")) return;
    const res = await fetch(`/api/admin/products/${id}`, { method: "DELETE" });
    if (res.ok) load();
  }

  return (
    <AdminShell>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="font-display text-3xl font-bold text-white">Products</h1>
        <Link href="/admin/products/new" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white">
          <Plus size={14} /> Add Product
        </Link>
      </div>
      {loading ? (
        <p className="text-sm text-white/50">Loading...</p>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-white/10">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-white/10 bg-white/[0.02]">
              <tr>
                <th className="px-4 py-3 text-xs uppercase tracking-wider text-white/40">Product</th>
                <th className="px-4 py-3 text-xs uppercase tracking-wider text-white/40">Category</th>
                <th className="px-4 py-3 text-xs uppercase tracking-wider text-white/40">Price</th>
                <th className="px-4 py-3 text-xs uppercase tracking-wider text-white/40"></th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-b border-white/5 last:border-0">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="relative h-10 w-10 overflow-hidden rounded-lg bg-black">
                        <Image src={p.image} alt={p.name} fill unoptimized className="object-cover" />
                      </div>
                      <span className="font-medium text-white">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-white/60">{p.category}</td>
                  <td className="px-4 py-3 text-white">${p.price.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <button onClick={() => handleDelete(p.id)} className="rounded-lg border border-white/15 p-2 text-white/70 hover:border-red-500/50 hover:text-red-400">
                      <Trash2 size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AdminShell>
  );
}