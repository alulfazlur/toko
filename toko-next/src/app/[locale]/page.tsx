import { getTranslations, setRequestLocale } from "next-intl/server";
import { getProductSummaries } from "@/features/products/api";
import { ProductGrid } from "@/features/products/components/product-grid";
import { toLocale } from "@/i18n/locale";

export default async function Page({ params }: PageProps<"/[locale]">) {
    const locale = toLocale((await params).locale);
    setRequestLocale(locale);

    const [t, products] = await Promise.all([getTranslations("Home"), getProductSummaries(locale)])

    return (
        <section>
            <h1 className="mb-6 text-2xl font-bold">{t("title")}</h1>
            <ProductGrid products={products} />
        </section>
    );
}