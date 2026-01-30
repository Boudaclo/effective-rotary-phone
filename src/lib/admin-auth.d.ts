import { NextRequest, NextResponse } from "next/server";
export declare function checkAdminAuth(req: NextRequest): boolean;
export declare function requireAdminAuth(req: NextRequest): NextResponse<{
    error: string;
}> | null;
//# sourceMappingURL=admin-auth.d.ts.map