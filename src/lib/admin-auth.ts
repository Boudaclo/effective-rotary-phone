import { NextRequest, NextResponse } from "next/server";

/**
 * Simple admin authentication middleware
 * In production, use proper auth like NextAuth or Clerk
 */
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";

export function checkAdminAuth(req: NextRequest): boolean {
  const authHeader = req.headers.get("authorization");
  const password = req.headers.get("x-admin-password");

  // Check basic auth or x-admin-password header
  if (password === ADMIN_PASSWORD) return true;

  if (authHeader?.startsWith("Bearer ")) {
    const token = authHeader.substring(7);
    return token === ADMIN_PASSWORD;
  }

  return false;
}

export function requireAdminAuth(req: NextRequest) {
  if (!checkAdminAuth(req)) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }
  return null;
}
