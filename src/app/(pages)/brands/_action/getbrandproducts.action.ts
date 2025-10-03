"use server";

export async function GetBrandProductsAction(brandId: string) {
    try {
        const response = await fetch(`https://ecommerce.routemisr.com/api/v1/products?brand=${brandId}`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        });

        const data = await response.json();

        return {
            ok: response.ok,
            data,
        };
    } catch (error) {
        console.error("Get Brand Products failed:", error);
        return {
            ok: false,
            data: { message: "Something went wrong while fetching brand products." },
        };
    }
}
