"use server";

import { getusertoken } from "@/components/Helpers/getusertoken";

export async function GetWishlistAction() {
    
    const token = await getusertoken();

    if (!token) {
        return {
            ok: false,
            data: { message: "Not authenticated. Please login again." },
        };
    }

    try {
        const response = await fetch("https://ecommerce.routemisr.com/api/v1/wishlist", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                "token": token, 
            },
        });

        const data = await response.json();

        return {
            ok: response.ok,
            data,
        };
    } catch (error) {
        console.error("Get Wishlist failed:", error);
        return {
            ok: false,
            data: { message: "Something went wrong while fetching wishlist." },
        };
    }
}
