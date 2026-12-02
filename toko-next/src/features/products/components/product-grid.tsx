import type { ProductSummary } from "../types";
import { ProductCard } from "./product-card";

export const ProductGrid = ({ products }: { products: ProductSummary[] }) => (
    <ul className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
            <li key={product.id}>
                <ProductCard product={product} />
            </li>
        ))}
    </ul>
)
