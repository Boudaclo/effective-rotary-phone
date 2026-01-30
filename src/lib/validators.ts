import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    // Validate content-type
    const contentType = req.headers.get("content-type");
    if (!contentType?.includes("application/x-www-form-urlencoded")) {
      return NextResponse.json(
        { error: "Invalid content-type" },
        { status: 400 }
      );
    }

    const form = await req.formData();
    const productId = form.get("productId") as string;

    // Validate productId is provided and is a valid string
    if (!productId || typeof productId !== "string" || productId.trim() === "") {
      return NextResponse.json(
        { error: "productId is required and must be a non-empty string" },
        { status: 400 }
      );
    }

    // Response - in real scenario would validate product exists
    // and create Stripe session
    return NextResponse.json(
      { message: "Validation passed", productId },
      { status: 200 }
    );
  } catch (error) {
    console.error("Validation error:", error);
    return NextResponse.json(
      { error: "Validation failed" },
      { status: 500 }
    );
  }
}
