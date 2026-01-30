import { NextRequest, NextResponse } from "next/server";
import stripe from "@/lib/stripe";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const buf = await req.arrayBuffer();
  const rawBody = Buffer.from(buf);
  const sig = req.headers.get("stripe-signature") || "";
  let event;

  try {
    event = stripe.webhooks.constructEvent(rawBody, sig, process.env.STRIPE_WEBHOOK_SECRET || "");
  } catch (err) {
    return NextResponse.json({ error: "Webhook signature mismatch" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as any;
    const productId = session.metadata?.productId;
    
    if (productId && session.amount_total) {
      const lineItems = await stripe.checkout.sessions.listLineItems(session.id);
      
      await prisma.order.create({
        data: {
          total: session.amount_total,
          currency: (session.currency?.toUpperCase() || "XOF") as any,
          status: "paid",
          items: {
            create: lineItems.data.map((item) => ({
              productId: productId,
              name: item.description || "Product",
              price: item.price?.unit_amount || 0,
              quantity: item.quantity || 1
            }))
          }
        }
      });
    }
  }

  return NextResponse.json({ received: true });
}