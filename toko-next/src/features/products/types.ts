import type { Money } from "@/lib/money";

export type ProductImage = { url: string; alt: string }

export type ProductSummary = {
    id: string;
    slug: string;
    name: string;
    image: ProductImage | null;
    price: Money;
};

export type ProductVariant = {
    id: string;
    name: string;
    price: Money;
};

export type ProductDetail = {
    id: string;
    name: string;
    description: string | null;
    image: ProductImage | null;
    variants: ProductVariant[]
};
