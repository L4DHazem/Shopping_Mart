

"use client";

import { Toaster } from "react-hot-toast";
import { HeroUIProvider } from "@heroui/react";
import CartContextProvider from "./Context/Cartcontext";
import Navbar from "./Navbar/Navbar";
import Footer from "./footer/footer";
import { SessionProvider } from "next-auth/react";

export default function ClientLayout({ children }: { children: React.ReactNode }) {
    return (

        <SessionProvider>

            <CartContextProvider>
                <Navbar />
                <Toaster />
                <HeroUIProvider>{children}</HeroUIProvider>
                <Footer />
            </CartContextProvider>
        </SessionProvider>
    );
}
