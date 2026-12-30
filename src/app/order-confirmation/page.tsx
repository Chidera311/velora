"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Clock, XCircle } from "lucide-react";
import Navbar from "@/components/layout/Navbar";

type Status = "loading" | "paid" | "pending" | "failed";

function OrderConfirmationInner() {
  const params = useSearchParams();
  const orderId = params.get("orderId");
  const pending = params.get("pending") === "1";
  const reference = params.get("reference") ?? params.get("trxref");

  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    if (!orderId) {
      setStatus("failed");
      return;
    }

    if (pending || !reference) {
      setStatus("pending");
      return;
    }

    (async () => {
      try {
        const res = await fetch(
          `/api/orders/verify?reference=${encodeURIComponent(reference)}&orderId=${encodeURIComponent(orderId)}`
        );
        const data = await res.json();
        if (data.success) setStatus("paid");
        else setStatus("failed");
      } catch {
        setStatus("failed");
      }
    })();
  }, [orderId, reference, pending]);

  return (
    <>
      <Navbar />
      <main className="flex min-h-screen items-center justify-center bg-velora-black px-6 pt-32 pb-24">
        <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-velora-ink/60 p-10 text-center backdrop-blur">
          {status === "loading" && (
            <>
              <div className="mx-auto h-12 w-12 animate-spin rounded-full border-2 border-violet-500 border-t-transparent" />
              <p className="mt-6 text-sm text-white/60">Verifying payment...</p>
            </>
          )}

          {status === "paid" && (
            <>
              <CheckCircle2 className="mx-auto h-14 w-14 text-green-400" />
              <h1 className="mt-6 font-display text-3xl font-bold text-white">
                Payment successful
              </h1>
              <p className="mt-3 text-sm text-white/60">
                Thank you for your order. A confirmation email will be sent shortly.
              </p>
              <p className="mt-4 text-xs text-white/40">
                Order ID: <span className="font-mono">{orderId}</span>
              </p>
              <div className="mt-8 flex flex-col gap-3">
                <Link
                  href="/account/orders"
                  className="rounded-full bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white"
                >
                  View My Orders
                </Link>
                <Link
                  href="/shop"
                  className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white/70 hover:border-violet-400 hover:text-white"
                >
                  Continue Shopping
                </Link>
              </div>
            </>
          )}

          {status === "pending" && (
            <>
              <Clock className="mx-auto h-14 w-14 text-amber-400" />
              <h1 className="mt-6 font-display text-3xl font-bold text-white">
                Order placed — payment pending
              </h1>
              <p className="mt-3 text-sm text-white/60">
                Your order has been saved. Payment processing is not yet
                enabled — a store administrator will contact you to complete
                payment.
              </p>
              <p className="mt-4 text-xs text-white/40">
                Order ID: <span className="font-mono">{orderId}</span>
              </p>
              <div className="mt-8 flex flex-col gap-3">
                <Link
                  href="/account/orders"
                  className="rounded-full bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white"
                >
                  View My Orders
                </Link>
                <Link
                  href="/shop"
                  className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white/70 hover:border-violet-400 hover:text-white"
                >
                  Continue Shopping
                </Link>
              </div>
            </>
          )}

          {status === "failed" && (
            <>
              <XCircle className="mx-auto h-14 w-14 text-red-400" />
              <h1 className="mt-6 font-display text-3xl font-bold text-white">
                Payment could not be verified
              </h1>
              <p className="mt-3 text-sm text-white/60">
                If you were charged, please contact support. Otherwise, try
                checkout again.
              </p>
              <div className="mt-8 flex flex-col gap-3">
                <Link
                  href="/cart"
                  className="rounded-full bg-gradient-to-r from-violet-600 to-purple-600 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white"
                >
                  Back to Cart
                </Link>
                <Link
                  href="/shop"
                  className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-white/70 hover:border-violet-400 hover:text-white"
                >
                  Continue Shopping
                </Link>
              </div>
            </>
          )}
        </div>
      </main>
    </>
  );
}

export default function OrderConfirmationPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-velora-black" />}>
      <OrderConfirmationInner />
    </Suspense>
  );
}