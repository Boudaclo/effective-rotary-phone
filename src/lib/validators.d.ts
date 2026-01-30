import { NextRequest, NextResponse } from "next/server";
export declare function POST(req: NextRequest): Promise<NextResponse<{
    error: string;
}> | NextResponse<{
    message: string;
    productId: string;
}>>;
//# sourceMappingURL=validators.d.ts.map