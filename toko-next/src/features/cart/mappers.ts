import type { CheckoutQuery } from "@/gql/graphql";
import { toMoney } from "@/lib/money";
import type { Cart } from "./types";

type CheckoutData = NonNullable<CheckoutQuery["checkout"]>;

export const toCart = (checkout: CheckoutData): Cart => ({
    id: checkout.id,
    lines: checkout.lines.map((line) => ({
        id: line.id,
        productName: line.variant.product.translation?.name ?? line.variant.product.name,
        variantName: line.variant.name,
        quantity: line.quantity,
        total: toMoney(line.totalPrice.gross, `line ${line.id}`),
    })),
    total: toMoney(checkout.totalPrice.gross, `checkout ${checkout.id}`),
});
