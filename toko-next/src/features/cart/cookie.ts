import "server-only";
import { cookies } from "next/headers";

const COOKIE_NAME = "checkoutId";
const THIRDY_DAYS_IN_SECONDS = 30 * 24 * 60 * 60;

export const readCheckoutId = async (): Promise<string | null> => (await cookies()).get(COOKIE_NAME)?.value ?? null;

export const saveCheckoutId = async (id: string): Promise<void> => {
    (await cookies()).set(COOKIE_NAME, id, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: THIRDY_DAYS_IN_SECONDS,
    })
}