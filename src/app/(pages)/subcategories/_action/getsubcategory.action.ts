"use server";

export async function GetSubcategoryAction(subcategoryId: string) {
    try {
        const response = await fetch(`https://ecommerce.routemisr.com/api/v1/subcategories/${subcategoryId}`, {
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
        console.error("Get Subcategory failed:", error);
        return {
            ok: false,
            data: { message: "Something went wrong while fetching subcategory." },
        };
    }
}
