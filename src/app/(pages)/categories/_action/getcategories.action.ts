"use server";

export async function GetCategoriesAction() {
    try {
        const response = await fetch("https://ecommerce.routemisr.com/api/v1/categories", {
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
        console.error("Get Categories failed:", error);
        return {
            ok: false,
            data: { message: "Something went wrong while fetching categories." },
        };
    }
}


