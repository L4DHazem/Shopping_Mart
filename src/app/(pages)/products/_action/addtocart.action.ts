"use server";

import { getusertoken } from "@/components/Helpers/getusertoken";



export async function AddToCartAction(productId: string) {
    
    const token = await getusertoken();

    if (!token) {
        return {
            ok: false,
            data: { message: "Not authenticated. Please login again." },
        };
    }

    try {
        const response = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "token": token, 
            },
            body: JSON.stringify({ productId }),
        });

        const data = await response.json();

        return {
            ok: response.ok,
            data,
        };
    } catch (error) {
        console.error("Add to Cart failed:", error);
        return {
            ok: false,
            data: { message: "Something went wrong while adding to cart." },
        };
    }
}
