import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";

export async function getusertoken() {
    try {
        const cookieStore = cookies();
        const cookie =
            (await cookieStore).get("next-auth.session-token") ||
            (await cookieStore).get("__Secure-next-auth.session-token"); 

        if (!cookie?.value) return null;

        const decoded = await decode({
            token: cookie.value,
            secret: process.env.NEXTAUTH_SECRET!,
        });

        
        if (!decoded || !(decoded as any).token) return null;

        return (decoded as any).token; 
    } catch (error) {
        console.error("Failed to decode user token:", error);
        return null;
    }
}

