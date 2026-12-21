import { useTranslations } from "next-intl";
import { Price } from "@/components/shared/price";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { removeFromCart } from "../actions";
import type { Cart } from "../types";

export const CartView = ({ cart }: { cart: Cart | null }) => {
    const t = useTranslations("Cart");

    if (!cart || cart.lines.length === 0) {
        return <p className="text-muted-foreground">{t("empty")}</p>;
    }

    return (
        <Card>
            <CardContent>
                <ul>
                    {cart.lines.map((line, index) => (
                        <li key={line.id}>
                            {index > 0 && <Separator className="my-4" />}
                            <div className="flex items-center justify-between gap-4">
                                <div>
                                    <p className="font-medium">{line.productName}</p>
                                    <p className="text-sm text-muted-foreground">
                                        {line.variantName} x {line.quantity}
                                    </p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Price money={line.total} />
                                    <form action={removeFromCart}>
                                        <input type="hidden" name="lineId" value={line.id} />
                                        <Button type="submit" variant="ghost" size="sm">
                                            {t("remove")}
                                        </Button>
                                    </form>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            </CardContent>
            <CardFooter className="justify-between text-base">
                <span>{t("total")}</span>
                <Price money={cart.total} />
            </CardFooter>
        </Card>
    );
};
