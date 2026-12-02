import "server-only";
import { notFound } from "next/navigation";
import { cache } from "react"
import { saleorLanguageCode } from "@/i18n/locale";
import type { Locale } from "@/i18n/routing";
import { env } from "@/lib/env"
import { executeGraphql } from "@/lib/graphql/execute";
import { toProductDetail, toProductSummary } from "./mappers";
import { productDetailDocument, productListDocument } from "./queries";
import type { ProductDetail, ProductSummary } from "./types";

export const getProductSummaries = async (locale: Locale): Promise<ProductSummary[]> => {
    const data = await executeGraphql(productListDocument, {
        variables: { channel: env.SALEOR_CHANNEL, languageCode: saleorLanguageCode[locale], first: 12 },
        cache: "catalog",
    });

    if (!data.products) {
        throw new Error(`The product list is empty for the channel "${env.SALEOR_CHANNEL}". Check SALEOR_CHANNEL.`)
    }

    return data.products.edges.map(({ node }) => toProductSummary(node))
}

export const getProductDetail = cache(async (slug: string, locale: Locale): Promise<ProductDetail> => {
    const data = await executeGraphql(productDetailDocument, {
        variables: { slug, channel: env.SALEOR_CHANNEL, languageCode: saleorLanguageCode[locale], first: 12 },
        cache: "catalog",
    });

    if (!data.product) {
        notFound();
    }

    return toProductDetail(data.product)
})