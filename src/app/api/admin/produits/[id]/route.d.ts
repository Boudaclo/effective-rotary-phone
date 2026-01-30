import { NextRequest, NextResponse } from "next/server";
type Params = {
    id: string;
};
export declare function GET(_req: NextRequest, { params }: {
    params: Params;
}): Promise<NextResponse<{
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
}> | NextResponse<{
    error: string;
}>>;
export declare function PUT(req: NextRequest, { params }: {
    params: Params;
}): Promise<NextResponse<{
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
export declare function DELETE(req: NextRequest, { params }: {
    params: Params;
}): Promise<NextResponse<{
    error: string;
}> | NextResponse<{
    success: boolean;
}>>;
export {};
//# sourceMappingURL=route.d.ts.map