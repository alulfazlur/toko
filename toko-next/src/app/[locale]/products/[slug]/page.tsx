import type { Metadata } from "next";
import Image from "next/image";
import { setRequestLocale } from "next-intl/server";
import { AddToCartForm } from "@/features/cart/components/add-to-cart-form";
import { getProductDetail } from "@/features/products/api";
import { toLocale } from "@/i18n/locale";

type Props = PageProps<"/[locale]/products/[slug]">;

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
    const { locale, slug } = await params;
    const product = await getProductDetail(slug, toLocale(locale));
    return { title: product.name, description: product.description };
};

export default async function Page({ params }: Props) {
    const { locale: rawLocale, slug } = await params;
    const locale = toLocale(rawLocale);
    setRequestLocale(locale);

    const product = await getProductDetail(slug, locale);

    return (
        <article className="grid gap-8 md:grid-cols-2">
            <div className="relative aspect-square overflow-hidden rounded-xl bg-muted">
                {product.image && (
                    <Image
                        src={product.image.url}
                        alt={product.image.alt || product.name}
                        fill
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className="object-cover"
                    />
                )}
            </div>
            <div className="space-y-6">
                <div className="space-y-2">
                    <h1 className="text-3xl font-bold tracking-tight">{product.name}</h1>
                    {product.description && (
                        <p className="text-muted-foreground">{product.description}</p>
                    )}
                </div>
                <AddToCartForm variants={product.variants} />
            </div>
        </article>
    );
}
