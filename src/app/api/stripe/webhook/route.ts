import { NextRequest, NextResponse } from "next/server";
import stripe from "@/lib/stripe";
import { prisma } from "@/lib/prisma";

export const config = {
  api: {
    bodyParser: false
  }
};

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
    // Exemple: créer une commande en base (simplifié)
    // Ici on devrait récupérer les line_items + user, etc.
    await prisma.order.create({
      data: {
        total: (session.amount_total || 0),
        currency: session.currency?.toUpperCase() || "XOF",
        status: "paid"
      }
    });
  }

  return NextResponse.json({ received: true });
}