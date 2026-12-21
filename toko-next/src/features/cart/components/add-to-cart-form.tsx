import { useTranslations } from "next-intl";
import { Price } from "@/components/shared/price";
import { SubmitButton } from "@/components/shared/submit-button";
import {
    Field,
    FieldContent,
    FieldDescription,
    FieldLabel,
    FieldLegend,
    FieldSet,
    FieldTitle,
} from "@/components/ui/field";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { addToCart } from "../actions";
import type { VariantOption } from "../types";
import { Input } from "@/components/ui/input";

export const AddToCartForm = ({ variants }: { variants: VariantOption[] }) => {
    const t = useTranslations("Product");
    const firstVariant = variants[0];
    if (!firstVariant) {
        throw new Error("A product without variants cannot be bought. Check the product data.");
    }

    return (
        <form action={addToCart} className="space-y-6">
            <FieldSet>
                <FieldLegend>{t("chooseVariant")}</FieldLegend>
                <RadioGroup name="variantId" defaultValue={firstVariant.id}>
                    {variants.map((variant) => (
                        <FieldLabel key={variant.id} htmlFor={`variant-${variant.id}`}>
                            <Field orientation="horizontal">
                                <FieldContent>
                                    <FieldTitle>{variant.name}</FieldTitle>
                                    <FieldDescription>
                                        <Price money={variant.price} />
                                    </FieldDescription>
                                </FieldContent>
                                <RadioGroupItem value={variant.id} id={`variant-${variant.id}`} />
                            </Field>
                        </FieldLabel>
                    ))}
                </RadioGroup>
            </FieldSet>
            <Field>
                <FieldLabel htmlFor="quantity">{t("quantity")}</FieldLabel>
                <Input
                    id="quantity"
                    name="quantity"
                    type="number"
                    min={1}
                    max={99}
                    defaultValue={1}
                    required
                    className="w-24"
                />
            </Field>
            <SubmitButton pendingLabel={t("adding")}>{t("addToCart")}</SubmitButton>
        </form>
    );
};
