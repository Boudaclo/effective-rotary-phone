import { NextRequest, NextResponse } from "next/server";
import stripe from "@/lib/stripe";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const productId = form.get("productId") as string;

  const product = await prisma.product.findUnique({ where: { id: productId } });
  if (!product) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    payment_method_types: ["card"],
    line_items: [
      {
        price_data: {
          currency: product.currency.toLowerCase(),
          product_data: {
            name: product.name
          },
          unit_amount: product.price
        },
        quantity: 1
      }
    ],
    success_url: `${process.env.NEXTAUTH_URL}/?success=1`,
    cancel_url: `${process.env.NEXTAUTH_URL}/products/${product.slug}`
  });

  return NextResponse.redirect(session.url || "/");
}