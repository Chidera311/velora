"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useEffect } from "react";
import { LayoutDashboard, Package, ShoppingCart, ArrowLeft, ShieldAlert } from "lucide-react";

const NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/orders", label: "Orders", icon: ShoppingCart },
];

export default function AdminShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, status } = useSession();

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login?callbackUrl=/admin");
  }, [status, router]);

  useEffect(() => {
    if (status === "authenticated") {
      const role = session?.user?.role;
      if (role !== "admin") router.push("/");
    }
  }, [status, session, router]);

  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-velora-black">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-violet-500 border-t-transparent" />
      </div>
    );
  }
  const role = session?.user?.role;
  if (role !== "admin") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-velora-black px-6 text-center">
        <ShieldAlert className="mb-4 h-12 w-12 text-red-400" />
        <h1 className="font-display text-2xl font-bold text-white">Access denied</h1>
        <p className="mt-2 text-sm text-white/60">
          You don&apos;t have permission to view this area.
        </p>
        <Link
          href="/"
          className="mt-6 rounded-full bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-velora-black">
      <div className="flex">
        <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 flex-col border-r border-white/5 bg-velora-ink/50 backdrop-blur-md lg:flex">
          <div className="p-6">
            <Link href="/" className="flex items-center gap-2 text-white/60 hover:text-white">
              <ArrowLeft size={14} />
              <span className="font-display text-sm">Back to store</span>
            </Link>
          </div>
          <div className="px-6">
            <p className="mb-4 text-xs uppercase tracking-[0.25em] text-violet-400">Admin</p>
            <nav className="space-y-1">
              {NAV.map((item) => {
                const Icon = item.icon;
                const active =
                  pathname === item.href ||
                  (item.href !== "/admin" && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                      active
                        ? "bg-violet-500/15 text-white"
                        : "text-white/60 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <Icon size={16} />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </aside>
        <div className="flex-1 lg:ml-64">
          <div className="mx-auto max-w-6xl px-6 py-10">{children}</div>
        </div>
      </div>
    </div>
  );
}