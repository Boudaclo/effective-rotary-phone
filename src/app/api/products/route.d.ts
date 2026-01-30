import { NextRequest, NextResponse } from "next/server";
export declare function GET(): Promise<NextResponse<{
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
}[]>>;
export declare function POST(req: NextRequest): Promise<NextResponse<{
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
//# sourceMappingURL=route.d.ts.map