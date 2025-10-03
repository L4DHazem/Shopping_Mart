"use server";

export async function GetBrandAction(brandId: string) {
    try {
        const response = await fetch(`https://ecommerce.routemisr.com/api/v1/brands/${brandId}`, {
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
        console.error("Get Brand failed:", error);
        return {
            ok: false,
            data: { message: "Something went wrong while fetching brand." },
        };
    }
}
