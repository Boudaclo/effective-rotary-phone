import { NextRequest, NextResponse } from "next/server";
export declare function GET(req: NextRequest): Promise<NextResponse<{
    error: string;
}> | NextResponse<({
    user: {
        id: string;
        email: string;
        name: string | null;
        createdAt: Date;
    } | null;
    items: {
        id: string;
        orderId: string;
        productId: string;
        name: string;
        price: number;
        quantity: number;
    }[];
} & {
    id: string;
    userId: string | null;
    total: number;
    currency: import("@prisma/client").$Enums.Currency;
    status: string;
    createdAt: Date;
})[]>>;
export declare function PUT(req: NextRequest): Promise<NextResponse<{
    error: string;
}> | NextResponse<{
    id: string;
    userId: string | null;
    total: number;
    currency: import("@prisma/client").$Enums.Currency;
    status: string;
    createdAt: Date;
}>>;
//# sourceMappingURL=route.d.ts.map