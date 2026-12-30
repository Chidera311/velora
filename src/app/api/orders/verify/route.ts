import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import type { PaystackVerifyResponse } from "@/types/paystack";

export async function GET(req: Request) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  const url = new URL(req.url);
  const reference = url.searchParams.get("reference");
  const orderId = url.searchParams.get("orderId");

  if (!reference || !orderId) {
    return NextResponse.json(
      { error: "reference and orderId are required" },
      { status: 400 }
    );
  }

  const secret = process.env.PAYSTACK_SECRET_KEY;
  if (!secret) {
    return NextResponse.json(
      { error: "Payment gateway not configured" },
      { status: 500 }
    );
  }

  try {
    // Verify with Paystack server-side (never trust the client)
    const res = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      {
        headers: { Authorization: `Bearer ${secret}` },
      }
    );
    const data = (await res.json()) as PaystackVerifyResponse;

    if (!data.status || data.data.status !== "success") {
      return NextResponse.json(
        { error: "Payment not verified" },
        { status: 400 }
      );
    }

    // Confirm the amount matches the order total
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: { items: true },
    });

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    if (data.data.amount !== order.total * 100) {
      return NextResponse.json(
        { error: "Amount mismatch" },
        { status: 400 }
      );
    }

    // Mark the order as paid (only if not already paid)
    if (order.status !== "paid") {
      await prisma.order.update({
        where: { id: order.id },
        data: { status: "paid" },
      });
    }

    return NextResponse.json({
      success: true,
      orderId: order.id,
      status: "paid",
    });
  } catch (err) {
    console.error("Verify error:", err);
    return NextResponse.json(
      { error: "Verification failed" },
      { status: 500 }
    );
  }
}