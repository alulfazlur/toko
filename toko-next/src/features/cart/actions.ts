"use server";

import { revalidatePath } from "next/cache";
import { getLocale } from "next-intl/server";
import { toLocale } from "@/i18n/locale";
import { redirect } from "@/i18n/navigation";
import { addLine, removeLine } from "./api";

const readField = (formData: FormData, key: string): string => {
    const value = formData.get(key);
    if (typeof value !== "string") {
        throw new Error(`Form field "${key}" is required`);
    }
    return value;
};

export const addToCart = async (formData: FormData): Promise<void> => {
    const locale = toLocale(await getLocale());
    await addLine(readField(formData, "variantId"), 1, locale);
    redirect({ href: "/cart", locale });
};

export const removeFromCart = async (formData: FormData): Promise<void> => {
    await removeLine(readField(formData, "lineId"));
    revalidatePath("/[locale]/cart", "page");
};
