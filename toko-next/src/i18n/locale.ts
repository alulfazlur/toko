import { hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import type { LanguageCodeEnum } from "@/gql/graphql";
import { routing, type Locale } from "./routing";

export const toLocale = (value: string): Locale => {
    if (!hasLocale(routing.locales, value)) {
        notFound();
    }
    return value
}

export const saleorLanguageCode: Record<Locale, LanguageCodeEnum> = {
    en: "EN",
    id: "ID",
}
