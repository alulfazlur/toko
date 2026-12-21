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

const parsedQuantity = (value: string): number => {
    const quantity = Number(value);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
        throw new Error(`Quantity must be an integer from 1 to 99, got: ${value}`);
    }
    return quantity;
};

export const addToCart = async (formData: FormData): Promise<void> => {
    const locale = toLocale(await getLocale());
    const quantity = parsedQuantity(readField(formData, "quantity"));
    await addLine(readField(formData, "variantId"), quantity, locale);
    redirect({ href: "/cart", locale });
};

export const removeFromCart = async (formData: FormData): Promise<void> => {
    await removeLine(readField(formData, "lineId"));
    revalidatePath("/[locale]/cart", "page");
};
