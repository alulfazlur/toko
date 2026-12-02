import { useTranslations } from "next-intl";
import { LinkButton } from "@/components/shared/link-button";

export default function NotFound() {
    const t = useTranslations("NotFound");

    return (
        <div className="flex flex-col items-start gap-4">
            <h1 className="text-2xl font-bold">{t("title")}</h1>
            <LinkButton href="/" variant="outline">{t("backHome")}</LinkButton>
        </div>
    );
}