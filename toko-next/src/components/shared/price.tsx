import { useFormatter } from "next-intl";
import type { Money } from "@/lib/money";

export const Price = ({ money }: { money: Money }) => {
    const format = useFormatter();
    return (
        <span className="font-semibold tabular-nums">
            {format.number(money.amount, { style: "currency", currency: money.currency })}
        </span>
    )
}
