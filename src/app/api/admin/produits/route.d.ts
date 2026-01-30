import { NextRequest, NextResponse } from "next/server";
export declare function POST(req: NextRequest): Promise<NextResponse<{
    error: string;
}> | NextResponse<{
    id: string;
    name: string;
    slug: string;
    description: string;
    price: number;
    currency: import("@prisma/client").$Enums.Currency;
    images: string[];
    createdAt: Date;
    updatedAt: Date;
    inStock: number;
}>>;
export declare function PUT(req: NextRequest): Promise<NextResponse<{
    error: string;
}> | NextResponse<{
    id: string;
    name: string;
    slug: string;
    description: string;
    price: number;
    currency: import("@prisma/client").$Enums.Currency;
    images: string[];
    createdAt: Date;
    updatedAt: Date;
    inStock: number;
}>>;
export declare function DELETE(req: NextRequest): Promise<NextResponse<{
    error: string;
}> | NextResponse<{
    success: boolean;
}>>;
//# sourceMappingURL=route.d.ts.map