"use client";

import { CartResponse } from "@/intefaces";
import { useSession } from "next-auth/react";
import { createContext, ReactNode, useEffect, useState } from "react";

export const CartContext = createContext<{
    cartdata: CartResponse | null;
    setCartdata: (value: CartResponse | null) => void;
    isloading: boolean;
    setIsloading: (value: boolean) => void;
    getcart: () => Promise<void>;
    refreshCart: () => Promise<void>;

}>({
    cartdata: null,
    setCartdata: () => { },
    isloading: false,
    setIsloading: () => { },
    getcart: async () => { },
    refreshCart: async () => { },

});

export default function CartContextProvider({
    children,
}: {
    children: ReactNode;
}) {
    const [cartdata, setCartdata] = useState<CartResponse | null>(null);
    const [isloading, setIsloading] = useState<boolean>(true);
    const [userid, setUserid] = useState<string>("");

    async function getcart() {

        if (session.status == 'authenticated') {
            try {
                setIsloading(true);

                const response = await fetch("http://localhost:3000/api/getcart");

                if (!response.ok) throw new Error("Failed to fetch cart");

                const data: CartResponse = await response.json();
                setCartdata(data);
                if (cartdata?.data.cartOwner) {

                    localStorage.setItem("userid", cartdata?.data.cartOwner);
                }
            } catch (error) {
                console.error("Error fetching cart:", error);
                setCartdata(null);
            }



        }



        setIsloading(false);
    }



    async function refreshCart() {
        await getcart();
    }

    const session = useSession()

    useEffect(() => {



        getcart();



    }, [session.status]);

    return (
        <CartContext.Provider
            value={{ cartdata, setCartdata, isloading, setIsloading, getcart, refreshCart }}
        >
            {children}
        </CartContext.Provider>
    );
}



