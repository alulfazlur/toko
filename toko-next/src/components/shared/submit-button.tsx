"use client";

import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

type Props = { children: ReactNode; pendingLabel: string };

export const SubmitButton = ({ children, pendingLabel }: Props) => {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" disabled={pending} size="lg" className="w-full">
            {pending && <Spinner data-icon="inline-start" />}
            {pending ? pendingLabel : children}
        </Button>
    );
};
