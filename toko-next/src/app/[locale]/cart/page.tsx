import { getTranslations, setRequestLocale } from "next-intl/server";
import { getCart } from "@/features/cart/api";
import { CartView } from "@/features/cart/components/cart-view";
import { toLocale } from "@/i18n/locale";

export default async function Page({ params }: PageProps<"/[locale]/cart">) {
    const locale = toLocale((await params).locale);
    setRequestLocale(locale);

    const [t, cart] = await Promise.all([getTranslations("Cart"), getCart(locale)]);

    return (
        <section className="mx-auto max-w-2xl">
            <h1 className="mb-6 text-2xl font-bold">{t("title")}</h1>
            <CartView cart={cart} />
        </section>
    );
}
