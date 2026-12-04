import "server-only";
import { saleorLanguageCode } from "@/i18n/locale";
import type { Locale } from "@/i18n/routing";
import { env } from "@/lib/env";
import { executeGraphql } from "@/lib/graphql/execute";
import { readCheckoutId, saveCheckoutId } from "./cookie";
import { toCart } from "./mappers";
import {
    checkoutDocument,
    checkoutCreateDocument,
    checkoutLinesAddDocument,
    checkoutLineDeleteDocument,
} from "./queries";
import type { Cart } from "./types";

type MutationError = { field?: string | null; message?: string | null };

const assertNoErrors = (errors: readonly MutationError[], operation: string): void => {
    if (errors.length > 0) {
        const detailedErrors = errors
            .map((e) => `${e.field ?? "-"}: ${e.message ?? "unknown error"}`)
            .join(", ");
        throw new Error(`${operation} failed: ${detailedErrors}`);
    }
};

export const getCart = async (locale: Locale): Promise<Cart | null> => {
    const checkoutId = await readCheckoutId();
    if (!checkoutId) {
        return null;
    }

    const data = await executeGraphql(checkoutDocument, {
        variables: { id: checkoutId, languageCode: saleorLanguageCode[locale] },
        cache: "live",
    });

    return data.checkout ? toCart(data.checkout) : null;
};

export const addLine = async (
    variantId: string,
    quantity: number,
    locale: Locale,
): Promise<void> => {
    const cart = await getCart(locale);

    if (cart) {
        const data = await executeGraphql(checkoutLinesAddDocument, {
            variables: { id: cart.id, variantId, quantity },
            cache: "live",
        });

        if (!data.checkoutLinesAdd) {
            throw new Error(`checkoutLinesAdd returned null`);
        }
        assertNoErrors(data.checkoutLinesAdd.errors, "Adding line");
        return;
    }

    const data = await executeGraphql(checkoutCreateDocument, {
        variables: { channel: env.SALEOR_CHANNEL, variantId, quantity },
        cache: "live",
    });

    if (!data.checkoutCreate) {
        throw new Error(`checkoutCreate returned null`);
    }
    assertNoErrors(data.checkoutCreate.errors, "Creating checkout");
    if (!data.checkoutCreate.checkout) {
        throw new Error(`checkoutCreate returned no checkout `);
    }
    await saveCheckoutId(data.checkoutCreate.checkout.id);
};

export const removeLine = async (lineId: string): Promise<void> => {
    const checkoutId = await readCheckoutId();
    if (!checkoutId) {
        throw new Error(`No cart to remove lines from`);
    }

    const data = await executeGraphql(checkoutLineDeleteDocument, {
        variables: { id: checkoutId, lineId },
        cache: "live",
    });

    if (!data.checkoutLinesDelete) {
        throw new Error(`checkoutLinesDelete returned null`);
    }

    assertNoErrors(data.checkoutLinesDelete.errors, "Removing line");
};
