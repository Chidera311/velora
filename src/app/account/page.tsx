"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { motion } from "framer-motion";
import { User, LogOut, Package, MapPin, Heart, ArrowRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useWishlistStore } from "@/store/wishlist";

export default function AccountPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const wishlistCount = useWishlistStore((s) => s.ids.length);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login");
  }, [status, router]);

  if (status === "loading") {
    return (
      <>
        <Navbar />
        <main className="flex min-h-screen items-center justify-center bg-velora-black">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-violet-500 border-t-transparent" />
        </main>
        <Footer />
      </>
    );
  }

  if (!session?.user) return null;

  const handleLogout = async () => {
    await signOut({ redirect: false });
    router.push("/");
    router.refresh();
  };

  const userName = session.user.name ?? session.user.email?.split("@")[0] ?? "Member";

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-velora-black pt-32 pb-24">
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-purple-700">
                  <User className="h-7 w-7 text-white" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-violet-400">
                    Account
                  </p>
                  <h1 className="mt-1 font-display text-3xl font-bold text-white">
                    {userName}
                  </h1>
                  <p className="text-sm text-white/50">{session.user.email}</p>
                </div>
              </div>

              <button
                onClick={handleLogout}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white/70 transition-all hover:border-red-500/50 hover:text-red-400"
              >
                <LogOut size={14} />
                Log out
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <StatCard label="Orders" value="0" />
              <StatCard label="Wishlist" value={String(wishlistCount)} />
              <StatCard label="Addresses" value="0" />
              <StatCard label="Status" value="Active" />
            </div>

            <div className="mt-10 space-y-4">
              <AccountRow
                icon={Package}
                title="Order History"
                description="View past orders and track shipments."
                href="/account/orders"
                badge="Phase 8"
              />
              <AccountRow
                icon={MapPin}
                title="Addresses"
                description="Manage your delivery addresses."
                href="/account/addresses"
                badge="Phase 8"
              />
              <AccountRow
                icon={Heart}
                title="Wishlist"
                description="Your saved items, ready when you are."
                href="/wishlist"
                badge={`${wishlistCount} items`}
              />
            </div>

            <p className="mt-10 rounded-xl border border-white/5 bg-white/[0.02] p-4 text-xs leading-relaxed text-white/50">
              Your session is now secured with NextAuth and stored in PostgreSQL.
              Order history and addresses are wired in Phase 8 (checkout flow).
            </p>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-velora-ink/60 p-5">
      <p className="text-[10px] uppercase tracking-wider text-white/40">{label}</p>
      <p className="mt-2 font-display text-2xl font-bold text-white">{value}</p>
    </div>
  );
}

function AccountRow({
  icon: Icon,
  title,
  description,
  href,
  badge,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  href: string;
  badge?: string;
}) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-velora-ink/60 p-5 transition-all hover:border-violet-400/50 hover:bg-velora-ink"
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/15 text-violet-400">
        <Icon size={18} />
      </div>
      <div className="flex-1">
        <h3 className="font-display text-base font-semibold text-white">
          {title}
        </h3>
        <p className="text-xs text-white/50">{description}</p>
      </div>
      {badge && (
        <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-white/50">
          {badge}
        </span>
      )}
      <ArrowRight
        size={16}
        className="text-white/40 transition-transform group-hover:translate-x-1 group-hover:text-violet-400"
      />
    </Link>
  );
}