import { CartResponse } from "@/intefaces";
import { NextResponse } from "next/server";


export async function GET() {

    const response = await fetch('https://ecommerce.routemisr.com/api/v1/cart', {

        method: 'GET',

        headers: {

            token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY4YmRmNjkxYzE1YTViMTQ3MzY5ZjBmYiIsIm5hbWUiOiJIYXplbSBIYW1keSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzU3Mjc5ODkwLCJleHAiOjE3NjUwNTU4OTB9.1JqegwtOUWVwN9Ac-kqX6-67b-HiMw-EK9RBJHFFL0Y",

        }
    })

    const data: CartResponse = await response.json();

    return NextResponse.json(data);

}