import type { Money } from "@/lib/money";

export type VariantOption = {
    id: string;
    name: string;
    price: Money;
};

export type CartLine = {
    id: string;
    productName: string;
    variantName: string;
    quantity: number;
    total: Money;
};

export type Cart = {
    id: string;
    lines: CartLine[];
    total: Money;
};