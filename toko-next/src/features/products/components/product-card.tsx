import Image from "next/image";
import { Price } from "@/components/shared/price";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "@/i18n/navigation"
import type { ProductSummary } from "../types";

export const ProductCard = ({ product }: { product: ProductSummary }) => (
    <Link
        href={`/products/${product.slug}`}
        className="group block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
        <Card className="h-full pt-0">
            <div className="relative aspect-square overflow-hidden bg-muted">
                {product.image && (
                    <Image
                        src={product.image.url}
                        alt={product.image.alt ?? product.name}
                        fill
                        sizes="(min-width: 1024px) 25vw, 50vw"
                        className="object-cover transition duration-300 group-hover:scale-105"
                    />
                )}
            </div>
            <CardHeader>
                <CardTitle>{product.name}</CardTitle>
            </CardHeader>
            <CardContent>
                <Price money={product.price} />
            </CardContent>
        </Card>
    </Link>
)