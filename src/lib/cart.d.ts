import React from "react";
type CartItem = {
    id: string;
    name: string;
    price: number;
    currency: string;
    quantity: number;
    image?: string;
};
type CartContextType = {
    items: CartItem[];
    add: (item: CartItem) => void;
    remove: (id: string) => void;
    clear: () => void;
    open: () => void;
    close: () => void;
    isOpen: boolean;
};
export declare function useCart(): CartContextType;
export declare const CartProvider: ({ children }: {
    children?: React.ReactNode;
}) => React.JSX.Element;
export {};
//# sourceMappingURL=cart.d.ts.map