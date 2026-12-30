import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import type { PaystackInitResponse } from "@/types/paystack";

const orderSchema = z.object({
  items: z
    .array(
      z.object({
        productId: z.string(),
        name: z.string(),
        image: z.string().optional().nullable(),
        price: z.number().int().positive(),
        quantity: z.number().int().positive(),
      })
    )
    .min(1),
  subtotal: z.number().int().nonnegative(),
  shipping: z.number().int().nonnegative(),
  total: z.number().int().positive(),
  email: z.string().email(),
  address: z.object({
    line1: z.string().min(1),
    line2: z.string().optional().nullable(),
    city: z.string().min(1),
    state: z.string().min(1),
    postalCode: z.string().optional().nullable(),
    country: z.string().min(1),
    phone: z.string().optional().nullable(),
  }),
});

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = orderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid input" },
        { status: 400 }
      );
    }

    const { items, subtotal, shipping, total, email, address } = parsed.data;

    // @ts-expect-error — id on session user
    const userId: string = session.user.id;

    const order = await prisma.order.create({
      data: {
        userId,
        status: "pending",
        subtotal,
        shipping,
        total,
        items: {
          create: items.map((i) => ({
            productId: i.productId,
            name: i.name,
            image: i.image ?? null,
            price: i.price,
            quantity: i.quantity,
          })),
        },
      },
      include: { items: true },
    });

    await prisma.address.create({
      data: {
        userId,
        label: "Checkout",
        line1: address.line1,
        line2: address.line2 ?? null,
        city: address.city,
        state: address.state,
        postalCode: address.postalCode ?? null,
        country: address.country,
        phone: address.phone ?? null,
      },
    });

    const secret = process.env.PAYSTACK_SECRET_KEY;
    const paystackConfigured =
      !!secret && secret.startsWith("sk_test_") && !secret.includes("YOUR_SECRET_KEY");

    // If Paystack is not configured, return the order without a payment URL.
    // The user lands on the confirmation page with a "pending payment" notice.
    if (!paystackConfigured) {
      return NextResponse.json({
        orderId: order.id,
        authorizationUrl: null,
        reference: null,
        paystackConfigured: false,
      });
    }

    const callbackUrl = `${process.env.NEXT_PUBLIC_SITE_URL}/order-confirmation?orderId=${order.id}`;

    const paystackRes = await fetch("https://api.paystack.co/transaction/initialize", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secret}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        amount: total * 100,
        reference: `VELORA-${order.id}-${Date.now()}`,
        callback_url: callbackUrl,
        metadata: { orderId: order.id, userId },
      }),
    });

    const paystackData = (await paystackRes.json()) as PaystackInitResponse;

    if (!paystackData.status) {
      return NextResponse.json({
        orderId: order.id,
        authorizationUrl: null,
        reference: null,
        paystackConfigured: true,
        gatewayError: paystackData.message ?? "Payment initialization failed",
      });
    }

    await prisma.order.update({
      where: { id: order.id },
      data: { reference: paystackData.data.reference },
    });

    return NextResponse.json({
      orderId: order.id,
      authorizationUrl: paystackData.data.authorization_url,
      reference: paystackData.data.reference,
      paystackConfigured: true,
    });
  } catch (err) {
    console.error("POST /api/orders error:", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}

export async function GET() {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  // @ts-expect-error — id on session user
  const userId: string = session.user.id;

  const orders = await prisma.order.findMany({
    where: { userId },
    include: { items: true },
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json({ orders });
}