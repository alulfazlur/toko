import type { ProductDetailQuery, ProductListQuery } from "@/gql/graphql"
import { toMoney } from "@/lib/money"
import type { ProductDetail, ProductImage, ProductSummary } from "./types"


type ProductListNode = NonNullable<ProductListQuery["products"]>["edges"][number]["node"];
type ProductDetailData = NonNullable<ProductDetailQuery["product"]>

const toImage = (thumbnail: { url: string } | null | undefined, name: string): ProductImage | null => thumbnail ? { url: thumbnail.url, alt: name } : null;

export const toProductSummary = (node: ProductListNode): ProductSummary => {
    const name = node.translation?.name ?? node.name;
    return {
        id: node.id,
        name,
        slug: node.slug,
        image: toImage(node.thumbnail, name),
        price: toMoney(node.pricing?.priceRange?.start?.gross, node.slug),
    }
}

export const toProductDetail = (product: ProductDetailData): ProductDetail => {
    const name = product.translation?.name ?? product.name;
    return {
        id: product.id,
        name,
        description: product.translation?.seoDescription ?? product.seoDescription,
        image: toImage(product.thumbnail, name),
        variants: (product.variants || []).map((variant) => ({
            id: variant.id,
            name: variant.name,
            price: toMoney(variant.pricing?.price?.gross, `${name} / ${variant.name}`),
        }))
    }
}